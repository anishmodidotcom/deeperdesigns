// v38: the demand and cash forecaster's simulation. One generic
// distributor: one warehouse, one supplier, customers on credit terms.
// Deterministic, so the same controls always draw the same picture, and
// pure, so it runs on every slider move without a server.
//
// Every number here is invented for the demo. Nothing describes a real
// business.

export type Controls = {
  // Price change applied from day 1, in percent.
  pricePct: number;
  // Extra days every supplier delivery takes.
  supplierLate: number;
  // A single large order arrives on BIG_DAY.
  bigOrder: boolean;
  // Days customers take to pay.
  collectionDays: number;
};

export const DEFAULTS: Controls = {
  pricePct: 0,
  supplierLate: 0,
  bigOrder: false,
  collectionDays: 45,
};

export const DAYS = 90;
export const UNIT_PRICE = 850;
const UNIT_COST = 722;
const BASE_UNITS = 400;
const OPEN_STOCK = 7600;
const LEAD_DAYS = 9;
const SAFETY_DAYS = 5;
const ORDER_COVER_DAYS = 22;
const OPEN_CASH = 7_500_000;
// The opening stock was a delivery a week before day 0; its invoice is
// still open and falls due inside the window like every other one.
const LEGACY_DUE_DAY = 8;
const PAYROLL = 1_150_000;
const OVERHEADS = 240_000;
const ELASTICITY = 0.9;
export const BIG_DAY = 12;
export const BIG_UNITS = 9000;
const BIG_DISPATCH_PER_DAY = 2000;
// The supplier gives fifteen days of credit on every delivery.
const SUPPLIER_TERMS = 15;

// Day 0 is a Monday. Sunday trade is a trickle.
const DOW = [1.0, 1.02, 1.05, 1.03, 1.08, 1.12, 0.35];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Noise is drawn once per day index from a fixed seed, so a slider move
// never reshuffles the weather. Negative indexes cover the weeks before
// day 0, whose receipts land inside the window.
const NOISE: Map<number, number> = new Map();
{
  const rand = mulberry32(20261129);
  for (let d = -90; d < DAYS; d++) NOISE.set(d, 0.93 + rand() * 0.14);
}

function baseUnits(d: number): number {
  const dow = DOW[((d % 7) + 7) % 7];
  const trend = d >= 0 ? 1 + 0.0008 * d : 1;
  return BASE_UNITS * dow * trend * (NOISE.get(d) ?? 1);
}

export type EventKind = "po" | "delivery" | "stockout" | "big" | "paid" | "payroll" | "due";

export type SimEvent = {
  day: number;
  kind: EventKind;
  text: string;
};

export type Day = {
  day: number;
  demand: number;
  sold: number;
  lost: number;
  revenue: number;
  stock: number;
  coverDays: number;
  cash: number;
  receipts: number;
  payments: number;
};

export type SimResult = {
  days: Day[];
  events: SimEvent[];
  revenue: number;
  unitsSold: number;
  lostRevenue: number;
  stockoutDays: number;
  minCash: number;
  minCashDay: number;
  endCash: number;
  grossMargin: number;
  receivablesAtEnd: number;
  bigPaidDay: number | null;
  bigValue: number;
  poCount: number;
  unitPrice: number;
  reorderCoverDays: number;
};

export function simulate(c: Controls, cur: Currency = "INR"): SimResult {
  const money = (n: number) => fmtMoney(n, cur);
  const price = UNIT_PRICE * (1 + c.pricePct / 100);
  const demandFactor = (1 + c.pricePct / 100) ** -ELASTICITY;
  const dailyAvg = BASE_UNITS * 0.95 * demandFactor;
  const lead = LEAD_DAYS + c.supplierLate;

  const days: Day[] = [];
  const events: SimEvent[] = [];
  const revenueByDay: number[] = new Array(DAYS).fill(0);

  let stock = OPEN_STOCK;
  let cash = OPEN_CASH;
  let openPO: { qty: number; due: number } | null = null;
  // Supplier invoices fall due fifteen days after each delivery.
  const supplierDue: number[] = new Array(DAYS + SUPPLIER_TERMS + 1).fill(0);
  // A late supplier is a surprise. The planner keeps using the quoted lead
  // time until the first late delivery lands, then plans around the truth.
  let lateKnown = false;
  supplierDue[LEGACY_DUE_DAY] += OPEN_STOCK * UNIT_COST;
  let bigRemaining = 0;
  let bigDispatchedValue = 0;
  let bigPaidDay: number | null = null;
  let stockoutRun: number | null = null;
  let poCount = 0;
  let unitsSold = 0;
  let lostRevenue = 0;
  let grossMargin = 0;

  const closeStockoutRun = (d: number) => {
    if (stockoutRun === null) return;
    const from = stockoutRun;
    const to = d - 1;
    const lost = days.slice(from, to + 1).reduce((a, x) => a + x.lost, 0) * price;
    events.push({
      day: from,
      kind: "stockout",
      text:
        from === to
          ? `Day ${from + 1}: nothing left to sell. ${money(lost)} of demand missed.`
          : `Days ${from + 1} to ${to + 1}: nothing left to sell. ${money(lost)} of demand missed.`,
    });
    stockoutRun = null;
  };

  for (let d = 0; d < DAYS; d++) {
    let payments = 0;

    // Fixed costs on the first working day of each month.
    if (d % 30 === 0) {
      payments += PAYROLL + OVERHEADS;
      events.push({ day: d, kind: "payroll", text: `Day ${d + 1}: payroll and overheads, ${money(PAYROLL + OVERHEADS)}.` });
    }

    // Supplier invoices that fall due today.
    payments += supplierDue[d];
    if (d === LEGACY_DUE_DAY) {
      events.push({ day: d, kind: "due", text: `Day ${d + 1}: ${money(OPEN_STOCK * UNIT_COST)} due to the supplier for the stock on hand at the start.` });
    }

    // Supplier delivery lands before trade opens.
    if (openPO && openPO.due === d) {
      stock += openPO.qty;
      supplierDue[d + SUPPLIER_TERMS] += openPO.qty * UNIT_COST;
      const lateNote = c.supplierLate > 0 ? `, ${c.supplierLate} day${c.supplierLate === 1 ? "" : "s"} late` : "";
      events.push({
        day: d,
        kind: "delivery",
        text: `Day ${d + 1}: ${fmt(openPO.qty)} units arrive${lateNote}. ${money(openPO.qty * UNIT_COST)} due to the supplier on day ${d + SUPPLIER_TERMS + 1}.`,
      });
      if (c.supplierLate > 0) lateKnown = true;
      openPO = null;
    }

    // The big order books on its day.
    if (c.bigOrder && d === BIG_DAY) {
      bigRemaining = BIG_UNITS;
      events.push({ day: d, kind: "big", text: `Day ${d + 1}: a single order for ${fmt(BIG_UNITS)} units, worth ${money(BIG_UNITS * price)}.` });
    }

    // Regular trade.
    const demand = Math.round(baseUnits(d) * demandFactor);
    const sold = Math.min(stock, demand);
    const lost = demand - sold;
    stock -= sold;
    let revenue = sold * price;
    unitsSold += sold;
    lostRevenue += lost * price;
    grossMargin += sold * (price - UNIT_COST);

    // Then the big order takes what is left, up to a day's dispatch.
    if (bigRemaining > 0) {
      const dispatch = Math.min(stock, bigRemaining, BIG_DISPATCH_PER_DAY);
      stock -= dispatch;
      bigRemaining -= dispatch;
      revenue += dispatch * price;
      unitsSold += dispatch;
      bigDispatchedValue += dispatch * price;
      grossMargin += dispatch * (price - UNIT_COST);
      if (bigRemaining === 0) {
        bigPaidDay = d + c.collectionDays;
        events.push({
          day: d,
          kind: "paid",
          text: `Day ${d + 1}: the big order is fully shipped. Payment lands on day ${bigPaidDay + 1}.`,
        });
      }
    }

    revenueByDay[d] = revenue;

    // Stock-out bookkeeping.
    if (lost > 0 && stockoutRun === null) stockoutRun = d;
    if (lost === 0 && stockoutRun !== null) closeStockoutRun(d);

    // Reorder: cover must reach lead time plus safety, counting what the
    // big order still needs.
    const plannedLead = lateKnown ? lead : LEAD_DAYS;
    const reorderPoint = dailyAvg * (plannedLead + SAFETY_DAYS) + bigRemaining;
    if (!openPO && stock < reorderPoint) {
      const coverDays = Math.max(ORDER_COVER_DAYS, plannedLead + SAFETY_DAYS + 7);
      const qty = Math.round((dailyAvg * coverDays + bigRemaining) / 100) * 100;
      openPO = { qty, due: d + lead };
      poCount += 1;
      events.push({ day: d, kind: "po", text: `Day ${d + 1}: purchase order for ${fmt(qty)} units, expected day ${d + plannedLead + 1}.` });
    }

    // Receipts. Invoices raised before day 0 were on the standing terms
    // and keep landing on that schedule; invoices raised inside the window
    // follow the terms set on the slider. Shortening terms therefore shows
    // as a one-off release while both streams land; lengthening them opens
    // a gap where nothing arrives. That is what actually happens to a
    // business that changes its terms.
    const legacySrc = d - DEFAULTS.collectionDays;
    const legacy = legacySrc < 0 ? Math.round(baseUnits(legacySrc)) * UNIT_PRICE : 0;
    const src = d - c.collectionDays;
    const current = src >= 0 ? revenueByDay[src] : 0;
    const receipts = legacy + current;

    cash += receipts - payments;

    days.push({
      day: d,
      demand,
      sold,
      lost,
      revenue,
      stock,
      coverDays: stock / dailyAvg,
      cash,
      receipts,
      payments,
    });
  }
  closeStockoutRun(DAYS);

  let minCash = Infinity;
  let minCashDay = 0;
  for (const x of days) {
    if (x.cash < minCash) {
      minCash = x.cash;
      minCashDay = x.day;
    }
  }

  const revenue = revenueByDay.reduce((a, b) => a + b, 0);
  // Sales inside the window not yet collected by day 90.
  const receivablesAtEnd = revenueByDay
    .slice(Math.max(0, DAYS - c.collectionDays))
    .reduce((a, b) => a + b, 0);

  events.sort((a, b) => a.day - b.day);

  return {
    days,
    events,
    revenue,
    unitsSold,
    lostRevenue,
    stockoutDays: days.filter((x) => x.lost > 0).length,
    minCash,
    minCashDay,
    endCash: days[DAYS - 1].cash,
    grossMargin,
    receivablesAtEnd,
    bigPaidDay,
    bigValue: bigDispatchedValue,
    poCount,
    unitPrice: price,
    reorderCoverDays: (lateKnown ? lead : LEAD_DAYS) + SAFETY_DAYS,
  };
}

// ---------- formatting ----------

// v39: the forecaster runs in rupees internally and can show its numbers
// in dirhams for UAE visitors. The conversion is presentation only: the
// demo's numbers are simulated either way, and a fixed rate keeps the
// picture identical in both currencies.
export type Currency = "INR" | "AED";
export const INR_PER_AED = 24;

export function fmtMoney(n: number, cur: Currency = "INR"): string {
  if (cur === "INR") return fmtINR(n);
  const v = n / INR_PER_AED;
  const sign = v < 0 ? "-" : "";
  const a = Math.abs(v);
  if (a >= 1e6) return `${sign}AED ${trim((a / 1e6).toFixed(2))}M`;
  if (a >= 1e5) return `${sign}AED ${Math.round(a / 1e3)}K`;
  if (a >= 1e4) return `${sign}AED ${trim((a / 1e3).toFixed(1))}K`;
  return `${sign}AED ${Math.round(a).toLocaleString("en-US")}`;
}

export function fmt(n: number): string {
  return Math.round(n).toLocaleString("en-IN");
}

export function fmtINR(n: number): string {
  const sign = n < 0 ? "-" : "";
  const a = Math.abs(n);
  if (a >= 1e7) return `${sign}₹${trim((a / 1e7).toFixed(2))}Cr`;
  if (a >= 1e5) return `${sign}₹${trim((a / 1e5).toFixed(1))}L`;
  if (a >= 1000) return `${sign}₹${Math.round(a).toLocaleString("en-IN")}`;
  return `${sign}₹${Math.round(a)}`;
}

function trim(s: string): string {
  return s.replace(/\.0+$/, "").replace(/(\.\d*[1-9])0+$/, "$1");
}

export function fmtDelta(n: number, cur: Currency = "INR"): string {
  if (Math.abs(n) < 500) return "no change";
  return `${n > 0 ? "+" : "-"}${fmtMoney(Math.abs(n), cur)}`;
}

export function fmtPct(n: number, digits = 1): string {
  const s = n.toFixed(digits);
  return `${n > 0 ? "+" : ""}${s}%`;
}

// ---------- what the system says about it ----------

export type Action = {
  kind: "plan" | "warn" | "cash" | "price" | "ok";
  text: string;
};

export function narrate(c: Controls, r: SimResult, cur: Currency = "INR"): Action[] {
  const money = (n: number) => fmtMoney(n, cur);
  const out: Action[] = [];

  // Stock planner.
  for (const e of r.events.filter((e) => e.kind === "po")) out.push({ kind: "plan", text: `Stock planner. ${e.text}` });
  if (c.supplierLate > 0) {
    out.push({
      kind: "plan",
      text: `Stock planner. The supplier ran ${c.supplierLate} day${c.supplierLate === 1 ? "" : "s"} late on the first delivery. From then on every reorder point moves ${c.supplierLate} day${c.supplierLate === 1 ? "" : "s"} of cover earlier, and the supplier gets a note.`,
    });
  }
  const outs = r.events.filter((e) => e.kind === "stockout");
  if (outs.length === 0) {
    out.push({ kind: "ok", text: "Stock planner. No stock-outs in ninety days." });
  } else {
    for (const e of outs) out.push({ kind: "warn", text: `Stock planner. ${e.text}` });
  }

  // Cash projector.
  if (r.minCash < 0) {
    out.push({
      kind: "warn",
      text: `Cash projector. The account goes to ${money(r.minCash)} on day ${r.minCashDay + 1}. It asks for a short credit line or an advance before that week, not after.`,
    });
  } else if (r.minCash < PAYROLL + OVERHEADS) {
    out.push({
      kind: "cash",
      text: `Cash projector. Lowest point ${money(r.minCash)} on day ${r.minCashDay + 1}. Covered, but thin. It flags the week and lists the three invoices to chase first.`,
    });
  } else {
    out.push({
      kind: "ok",
      text: `Cash projector. Lowest point ${money(r.minCash)} on day ${r.minCashDay + 1}. Comfortable through the window.`,
    });
  }

  if (c.bigOrder) {
    const advance = Math.round(r.bigValue * 0.3);
    out.push({
      kind: "cash",
      text:
        r.bigPaidDay !== null
          ? `Cash projector. The big order is worth ${money(r.bigValue)} and pays on day ${r.bigPaidDay + 1}. Stock for it is bought weeks earlier. It suggests a 30% advance, ${money(advance)}, in the account before anything ships.`
          : `Cash projector. The big order cannot be fully shipped inside ninety days at the current stock position. It suggests a split delivery and a 30% advance.`,
    });
  }

  // Price.
  if (c.pricePct !== 0) {
    const base = simulate({ ...c, pricePct: 0 }, cur);
    const unitsPct = ((r.unitsSold - base.unitsSold) / base.unitsSold) * 100;
    const salesPct = ((r.revenue - base.revenue) / base.revenue) * 100;
    out.push({
      kind: "price",
      text: `Demand model. Prices ${fmtPct(c.pricePct, 0)}: units ${fmtPct(unitsPct)}, sales ${fmtPct(salesPct)}, gross margin ${fmtDelta(r.grossMargin - base.grossMargin, cur)} over ninety days.`,
    });
  }

  // Collections.
  if (c.collectionDays !== DEFAULTS.collectionDays) {
    const base = simulate({ ...c, collectionDays: DEFAULTS.collectionDays }, cur);
    out.push({
      kind: "cash",
      text: `Cash projector. Customers paying in ${c.collectionDays} days instead of ${DEFAULTS.collectionDays}: ${fmtDelta(r.endCash - base.endCash, cur)} in the account on day 90.`,
    });
  }

  out.push({
    kind: "ok",
    text: "Morning brief. All of this reaches the owner as one message at 7am: today's position, the week's risks, and the three decisions that are theirs to make.",
  });

  return out;
}
