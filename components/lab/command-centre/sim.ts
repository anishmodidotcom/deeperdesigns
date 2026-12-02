import { type Currency, full } from "../money";

// v41: one trading day across twelve stores, in five-minute steps from
// 10:00 to 22:00. Every number comes from a seeded generator, so the server
// and the browser draw the same day. Issues bend a store's numbers; the
// rules below notice the bend and route it to the person who can fix it.

export const OPEN = 10 * 60;
export const STEP_MIN = 5;
export const STEPS = 144;

// Share of the day's sales in each trading hour, 10:00 to 21:00.
const HOURS = [3, 5, 7, 9, 8, 6, 6, 8, 11, 13, 12, 7];
const HOURS_SUM = HOURS.reduce((a, b) => a + b, 0);

export type StoreDef = { name: string; area: "North" | "South"; plan: number; bill: number; near: number };

const NAMES: Record<Currency, string[]> = {
  INR: ["Andheri West", "Bandra", "Powai", "Thane", "Vashi", "Borivali", "Lower Parel", "Malad", "Chembur", "Ghatkopar", "Kandivali", "Colaba"],
  AED: ["Al Barsha", "JLT", "Deira", "Business Bay", "Dubai Marina", "Al Quoz", "Mirdif", "Karama", "Jumeirah", "Silicon Oasis", "Al Nahda", "Motor City"],
};

// Daily plan in rupees, average bill in rupees, the nearest store for a
// stock transfer.
const SHAPE: [number, number, number][] = [
  [284000, 1240, 7],
  [312000, 1480, 6],
  [236000, 1150, 9],
  [258000, 1090, 4],
  [204000, 980, 8],
  [226000, 1020, 10],
  [298000, 1520, 1],
  [214000, 1060, 0],
  [188000, 940, 9],
  [222000, 1010, 8],
  [196000, 990, 5],
  [242000, 1380, 6],
];

export function stores(cur: Currency): StoreDef[] {
  return NAMES[cur].map((name, i) => ({
    name,
    area: i % 2 === 0 ? "North" : "South",
    plan: SHAPE[i][0],
    bill: SHAPE[i][1],
    near: SHAPE[i][2],
  }));
}

export function hhmm(step: number) {
  const m = OPEN + step * STEP_MIN;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

function rand(seed: number) {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// The share of a whole day's plan that falls in one five-minute step.
export function planShare(step: number) {
  const hour = Math.min(11, Math.floor((step * STEP_MIN) / 60));
  return HOURS[hour] / HOURS_SUM / 12;
}

export function planAt(s: StoreDef, step: number) {
  return s.plan * planShare(step);
}

export type IssueType = "behind" | "refunds" | "stockout" | "offline";

export const ISSUE_LABEL: Record<IssueType, string> = {
  behind: "Sales falling behind plan",
  refunds: "Refunds spiking",
  stockout: "Best-seller running out",
  offline: "Till stops sending bills",
};

export type Issue = {
  id: number;
  store: number;
  type: IssueType;
  start: number;
  by: "script" | "you";
  detected?: number;
  seen?: number;
  fixed?: number;
  to?: string;
  channel?: string;
  title?: string;
  message?: string;
  fix?: string;
};

export type StoreState = {
  actual: number;
  plan: number;
  bills: number;
  refunds: number;
  // Per step: sales, bills, refunds.
  s: number[];
  b: number[];
  r: number[];
  stock: number;
};

export type Day = { step: number; st: StoreState[]; issues: Issue[]; nextId: number };

export const SCRIPTED: Omit<Issue, "id">[] = [
  { store: 3, type: "behind", start: 32, by: "script" },
  { store: 2, type: "refunds", start: 62, by: "script" },
  { store: 4, type: "stockout", start: 84, by: "script" },
  { store: 7, type: "offline", start: 118, by: "script" },
];

export function newDay(defs: StoreDef[]): Day {
  return {
    step: 0,
    st: defs.map(() => ({ actual: 0, plan: 0, bills: 0, refunds: 0, s: [], b: [], r: [], stock: 0 })),
    issues: SCRIPTED.map((x, i) => ({ ...x, id: i + 1 })),
    nextId: SCRIPTED.length + 1,
  };
}

const active = (x: Issue, step: number) => step >= x.start && (x.fixed === undefined || step < x.fixed);

function sum(a: number[], from: number) {
  let t = 0;
  for (let i = Math.max(0, from); i < a.length; i++) t += a[i];
  return t;
}

// Advance the day by one step. Pure: returns a new Day.
export function advance(day: Day, defs: StoreDef[], cur: Currency): Day {
  const step = day.step;
  if (step >= STEPS) return day;
  const issues = day.issues.map((x) => ({ ...x }));
  const st = day.st.map((x, i) => {
    const d = defs[i];
    const mine = issues.filter((x2) => x2.store === i && active(x2, step));
    const noise = (rand(i * 977 + step * 13) - 0.5) * 0.36;
    let factor = 1 + noise;
    if (mine.some((m) => m.type === "behind")) factor *= 0.6;
    const spike = mine.some((m) => m.type === "refunds");
    const stockIssue = mine.find((m) => m.type === "stockout");
    let stock = x.stock;
    if (stockIssue && step === stockIssue.start) stock = 22;
    if (stockIssue) {
      stock = Math.max(0, stock - (2 + Math.round(rand(i + step) * 2)));
      if (stock === 0) factor *= 0.78;
    }
    const offline = mine.some((m) => m.type === "offline");
    const plan = planAt(d, step);
    const sales = offline ? 0 : plan * factor;
    const bills = offline ? 0 : Math.max(0, Math.round(sales / (d.bill * (1 + (rand(i * 31 + step) - 0.5) * 0.2))));
    // About one refund in three hours on a normal day; with a bad batch on
    // the shelf, one or two in most five-minute steps.
    const roll = rand(i * 7 + step * 3);
    const refunds = offline ? 0 : spike ? (roll < 0.7 ? 1 + (roll < 0.25 ? 1 : 0) : 0) : roll < 0.03 ? 1 : 0;
    return {
      actual: x.actual + sales,
      plan: x.plan + plan,
      bills: x.bills + bills,
      refunds: x.refunds + refunds,
      s: [...x.s, sales],
      b: [...x.b, bills],
      r: [...x.r, refunds],
      stock,
    };
  });

  // Detection and routing.
  for (const x of issues) {
    if (step < x.start) continue;
    const s = st[x.store];
    const d = defs[x.store];
    const since = step - x.start;
    if (x.detected === undefined) {
      const hourActual = sum(s.s, step - 11);
      let hourPlan = 0;
      for (let k = Math.max(0, step - 11); k <= step; k++) hourPlan += planAt(d, k);
      const ratio = hourPlan ? hourActual / hourPlan : 1;
      const hit =
        (x.type === "behind" && since >= 6 && ratio < 0.78) ||
        (x.type === "refunds" && since >= 4 && sum(s.r, step - 11) >= 6) ||
        (x.type === "stockout" && since >= 3 && s.stock <= 12) ||
        (x.type === "offline" && since >= 4);
      if (hit) {
        x.detected = step;
        Object.assign(x, route(x, d, defs, s, ratio, cur, step));
      }
    } else {
      if (x.seen === undefined && step >= x.detected + 1 + (x.id % 2)) x.seen = step;
      const lag = { behind: 8, refunds: 6, stockout: 9, offline: 3 }[x.type];
      if (x.fixed === undefined && step >= x.detected + lag) x.fixed = step;
    }
  }

  return { ...day, step: step + 1, st, issues };
}

function route(x: Issue, d: StoreDef, defs: StoreDef[], s: StoreState, ratio: number, cur: Currency, step: number) {
  const pct = Math.round((1 - ratio) * 100);
  const lastHourBills = sum(s.b, step - 11);
  const lastHourSales = sum(s.s, step - 11);
  const avg = lastHourBills ? lastHourSales / lastHourBills : d.bill;
  const near = defs[d.near];
  switch (x.type) {
    case "behind":
      return {
        to: `Area manager, ${d.area}`,
        channel: "WhatsApp",
        title: `${d.name} is ${pct}% behind plan`,
        message: `${d.name} is ${pct}% behind plan over the last hour. ${lastHourBills} bills against about ${Math.round(lastHourBills / Math.max(ratio, 0.1))} planned, while the average bill holds at ${full(avg, cur)}. Fewer people are buying, not smaller baskets. Worth a call to the store manager now.`,
        fix: "Store manager found the entrance display blocked after a delivery; cleared it.",
      };
    case "refunds": {
      const n = sum(s.r, step - 11);
      return {
        to: "Store manager and Ops head",
        channel: "WhatsApp",
        title: `Refunds at ${d.name}: ${n} in an hour`,
        message: `${n} refunds at ${d.name} in the last hour, against fewer than one in a normal hour. Most are on the same product. Hold that batch on the shelf and check it before selling more.`,
        fix: "Ops held the batch at every store; the supplier is collecting it.",
      };
    }
    case "stockout":
      return {
        to: "Inventory desk",
        channel: "Task",
        title: `Best-seller running out at ${d.name}`,
        message: `The best-seller at ${d.name} is down to ${s.stock}, selling about three every five minutes. ${near.name} has spare. Transfer 30 now; it arrives inside the hour.`,
        fix: `30 units transferred from ${near.name}; shelf refilled.`,
      };
    case "offline":
      return {
        to: "IT support",
        channel: "Call",
        title: `Till at ${d.name} has gone quiet`,
        message: `No bills from ${d.name} for twenty minutes during trading. The till's sync looks stuck. Restarting it from here; IT is calling the store if bills do not resume in ten minutes.`,
        fix: "Sync restarted; the till sent its twenty minutes of bills.",
      };
  }
}

export function inject(day: Day, store: number, type: IssueType): Day {
  if (day.issues.some((x) => x.store === store && x.type === type && x.fixed === undefined && x.start <= day.step)) return day;
  return {
    ...day,
    issues: [...day.issues, { id: day.nextId, store, type, start: day.step, by: "you" }],
    nextId: day.nextId + 1,
  };
}

export function runTo(defs: StoreDef[], cur: Currency, step: number): Day {
  let d = newDay(defs);
  while (d.step < step) d = advance(d, defs, cur);
  return d;
}
