import { type Currency, full, inCur, rate } from "../money";

// v41: the sales desk's morning. One packaging maker, four enquiries that
// arrive before eleven, each worked by the same six agents. Amounts are
// written in rupees and shown in dirhams to a UAE visitor. Nothing here is
// a real business; every buyer is described by role, never by name.

export type Channel = "WhatsApp" | "Email" | "Website form";

export type QuoteLine = { item: string; spec: string; qty: number; unit: string; rate: number };

export type Check = { rule: string; detail: string; ok: boolean };

export type Factor = { label: string; points: number };

export type Enquiry = {
  id: string;
  channel: Channel;
  at: string;
  from: string;
  subject: string;
  text: string;
  fields: [string, string][];
  research: [string, string][];
  score: number;
  factors: Factor[];
  lines: QuoteLine[];
  // Product revenue's margin at list price, before any discount.
  margin: number;
  checks: Check[];
  outcome: "auto" | "you";
  verdict: string;
  reply: string;
  followups: [string, string][];
  // Simulated seconds the desk spends before the reply or the hand-off.
  seconds: number;
};

type Place = { hub: string; city: string; region: string; states: string };

const PLACES: Record<Currency, Place> = {
  INR: { hub: "Bhiwandi", city: "Pune", region: "Maharashtra", states: "four states" },
  AED: { hub: "Jebel Ali", city: "Sharjah", region: "the northern emirates", states: "four emirates" },
};

// Tokens: {hub} {city} {region} {states} {taxid} {tax}, {n:1234} for a
// count, {m:1234} for money, {r:12.5} for a unit rate. {total} is filled
// by the desk from the quote, because the tax differs by country.
export function localise(s: string, cur: Currency): string {
  const p = PLACES[cur];
  const locale = cur === "INR" ? "en-IN" : "en-US";
  return s
    .replace(/\{hub\}/g, p.hub)
    .replace(/\{city\}/g, p.city)
    .replace(/\{region\}/g, p.region)
    .replace(/\{states\}/g, p.states)
    .replace(/\{taxid\}/g, cur === "INR" ? "GSTIN" : "TRN")
    .replace(/\{tax\}/g, cur === "INR" ? "GST" : "VAT")
    .replace(/\{n:(\d+)\}/g, (_, n) => Number(n).toLocaleString(locale))
    .replace(/\{m:(\d+)\}/g, (_, n) => full(Number(n), cur))
    .replace(/\{r:([\d.]+)\}/g, (_, n) => rate(Number(n), cur));
}

export const MARGIN_FLOOR = 0.18;
export const OWN_SIGNING_LIMIT = 2500000;
export const CREDIT_LIMIT_DAYS = 30;
export const INTEREST = 0.12;

export const ENQUIRIES: Enquiry[] = [
  {
    id: "e1",
    channel: "WhatsApp",
    at: "09:12",
    from: "Procurement lead, online home-goods seller",
    subject: "Rates for 12,000 five-ply boxes",
    text: "Hi, need rates for {n:12000} nos 5-ply corrugated boxes, 18 x 12 x 10 in, 2-colour print on two sides. Delivery to our {hub} warehouse by the 20th. Please share best price and lead time.",
    fields: [
      ["Product", "5-ply corrugated box, regular slotted"],
      ["Size", "18 × 12 × 10 in"],
      ["Quantity", "{n:12000}"],
      ["Print", "2 colours, 2 sides"],
      ["Deliver to", "{hub} warehouse"],
      ["Needed by", "20 Dec, 19 days from today"],
      ["Customer", "New"],
    ],
    research: [
      ["Registration", "{taxid} active since 2019"],
      ["Public listings", "{n:1140} products on three marketplaces"],
      ["CRM", "First enquiry, no history"],
      ["Similar buyers", "6 accounts, first order {m:410000} on average"],
      ["Paper stock", "Kraft for 15,000 boxes in the yard"],
    ],
    score: 82,
    factors: [
      { label: "Base for any complete enquiry", points: 20 },
      { label: "Clear size, print and quantity", points: 22 },
      { label: "Matches six accounts we already serve", points: 18 },
      { label: "Deadline inside our lead time", points: 16 },
      { label: "Business active for seven years", points: 14 },
      { label: "New customer, no payment history", points: -8 },
    ],
    lines: [
      { item: "5-ply box", spec: "18 × 12 × 10 in, 2-colour", qty: 12000, unit: "box", rate: 38.6 },
      { item: "Printing plates", spec: "2 colours, one time", qty: 1, unit: "set", rate: 9800 },
      { item: "Freight to {hub}", spec: "2 trucks", qty: 2, unit: "trip", rate: 6500 },
    ],
    margin: 0.234,
    checks: [
      { rule: "Margin", detail: "23.4% against your 18% floor", ok: true },
      { rule: "Discount", detail: "None given; your limit is 8%", ok: true },
      { rule: "Payment", detail: "50% advance, the rule for new customers", ok: true },
      { rule: "Capacity", detail: "Corrugator free 9 to 14 Dec", ok: true },
      { rule: "Delivery", detail: "Ready 14 Dec, at {hub} on 16 Dec", ok: true },
    ],
    outcome: "auto",
    verdict: "Inside every rule you set. Sent without you.",
    reply:
      "Thank you for the enquiry. For {n:12000} five-ply boxes, 18 × 12 × 10 in, two-colour print: {r:38.6} a box, plates {m:9800} one time, freight to {hub} {m:13000}. Total {total} with {tax}. Ready 14 Dec, at your warehouse 16 Dec. A 50% advance books the slot. The quote is attached; shall I hold the slot for you?",
    followups: [
      ["Thu, 10:00", "If unread: a two-line nudge with the slot date"],
      ["Sat, 11:30", "A photo of a two-colour print on a box this size"],
      ["Next Tue", "Tells them the slot is released unless they confirm"],
    ],
    seconds: 41,
  },
  {
    id: "e2",
    channel: "Website form",
    at: "09:40",
    from: "Unknown sender, personal email",
    subject: "price for 500 boxes?",
    text: "price for 500 boxes?",
    fields: [
      ["Product", "Not stated"],
      ["Size", "Not stated"],
      ["Quantity", "500"],
      ["Deliver to", "Not stated"],
      ["Customer", "Unknown"],
    ],
    research: [
      ["Sender", "Personal email address, no business name"],
      ["CRM", "No match"],
      ["Minimum run", "{n:3000} boxes on our machines"],
    ],
    score: 18,
    factors: [
      { label: "Base for any enquiry", points: 20 },
      { label: "Wrote to us directly from the site", points: 10 },
      { label: "Quantity a sixth of our minimum run", points: -6 },
      { label: "No size, print or address", points: -6 },
    ],
    lines: [],
    margin: 0,
    checks: [
      { rule: "Minimum order", detail: "500 is under the {n:3000} minimum", ok: false },
      { rule: "Quote", detail: "Not built: no size to price", ok: true },
      { rule: "Reply", detail: "Minimum and a price band, asks for the size", ok: true },
    ],
    outcome: "auto",
    verdict: "Too small to quote. Answered politely, nobody's time spent.",
    reply:
      "Thanks for writing. Our minimum run is {n:3000} boxes. At that quantity a plain 3-ply box is usually {r:14} to {r:22}, depending on size. Send the size (L × W × H) and any print, and a full quote comes back within the hour.",
    followups: [
      ["Fri, 10:00", "One reminder asking for the size"],
      ["Next Mon", "Closes the enquiry if there is no answer"],
    ],
    seconds: 9,
  },
  {
    id: "e3",
    channel: "Email",
    at: "10:05",
    from: "Stores manager, customer since 2022",
    subject: "Repeat PO 2291, 8,000 this time",
    text: "Please repeat PO 2291 (same 3-ply boxes, 14 x 10 x 8) but {n:8000} this time instead of {n:6000}. Same delivery address.",
    fields: [
      ["Repeat of", "PO 2291, September"],
      ["Product", "3-ply box, 1-colour print"],
      ["Size", "14 × 10 × 8 in"],
      ["Quantity", "{n:8000}, up from {n:6000}"],
      ["Deliver to", "Address on file, {city}"],
    ],
    research: [
      ["History", "14 orders since 2022"],
      ["Pays in", "27 days on average, terms 30"],
      ["Last price", "{r:17.2} a box in September"],
      ["Kraft paper", "Up 3% since September"],
    ],
    score: 91,
    factors: [
      { label: "Base for any complete enquiry", points: 20 },
      { label: "Repeat of a known order", points: 30 },
      { label: "Pays inside terms", points: 22 },
      { label: "Quantity up a third", points: 12 },
      { label: "Ships in the slot already planned", points: 7 },
    ],
    lines: [
      { item: "3-ply box", spec: "14 × 10 × 8 in, 1-colour", qty: 8000, unit: "box", rate: 17.7 },
      { item: "Freight to {city}", spec: "1 truck", qty: 1, unit: "trip", rate: 4200 },
    ],
    margin: 0.218,
    checks: [
      { rule: "Margin", detail: "21.8% against your 18% floor", ok: true },
      { rule: "Price change", detail: "+2.9% on September, inside the 5% you allow", ok: true },
      { rule: "Credit", detail: "30 days; they pay in 27", ok: true },
      { rule: "Plates", detail: "On the shelf from PO 2291", ok: true },
    ],
    outcome: "auto",
    verdict: "A repeat order inside your price rule. Sent without you.",
    reply:
      "Thank you, repeating PO 2291 at {n:8000} boxes. Kraft paper is up 3% since September, so the rate is {r:17.7} a box (was {r:17.2}); freight {m:4200}. Total {total} with {tax}, 30 days as usual. Dispatch Monday, with you Tuesday. Reply yes and the order confirmation follows.",
    followups: [
      ["Today, 16:00", "If no reply: a one-line check that the new rate is fine"],
      ["Mon, 09:00", "Dispatch note with the truck number"],
    ],
    seconds: 22,
  },
  {
    id: "e4",
    channel: "Email",
    at: "10:31",
    from: "Head of procurement, regional FMCG distributor",
    subject: "2027 packaging contract, quote by Friday",
    text: "We are consolidating packaging vendors for 2027. Annual requirement approx. {n:240000} boxes across 6 sizes, monthly call-offs. We need 60 days credit and your best rates for a 12-month contract. Please quote by Friday.",
    fields: [
      ["Volume", "{n:240000} boxes a year"],
      ["Mix", "6 sizes, 3-ply and 5-ply"],
      ["Call-offs", "Monthly, about {n:20000}"],
      ["Term", "12 months from January"],
      ["They ask", "60 days credit, best rates"],
      ["Reply by", "Friday"],
    ],
    research: [
      ["Business", "Distributor across {states}, since 2011"],
      ["CRM", "Quoted once in 2024, lost on price"],
      ["Trade references", "Pays suppliers in 52 days on average"],
      ["Our load", "61% of corrugator capacity booked for Q1"],
      ["Contract value", "{m:5961000} a year before {tax}"],
    ],
    score: 88,
    factors: [
      { label: "Base for any complete enquiry", points: 20 },
      { label: "Twelve months of steady volume", points: 28 },
      { label: "Fits spare capacity in Q1", points: 18 },
      { label: "Business active for fifteen years", points: 14 },
      { label: "Already knows us: quoted in 2024", points: 8 },
    ],
    lines: [
      { item: "3-ply boxes", spec: "4 sizes, 1-colour", qty: 150000, unit: "box", rate: 16.9 },
      { item: "5-ply boxes", spec: "2 sizes, 2-colour", qty: 90000, unit: "box", rate: 36.8 },
      { item: "Freight", spec: "Monthly call-offs", qty: 12, unit: "month", rate: 9500 },
    ],
    margin: 0.226,
    checks: [
      { rule: "Margin", detail: "22.6% at list, against your 18% floor", ok: true },
      { rule: "Credit", detail: "They ask 60 days; your limit is 30", ok: false },
      { rule: "Contract size", detail: "Over the {m:2500000} you sign off yourself", ok: false },
      { rule: "Capacity", detail: "{n:20000} a month fits beside Q1 orders", ok: true },
    ],
    outcome: "you",
    verdict: "Credit terms and contract size are yours to decide. Everything else is ready.",
    reply: "",
    followups: [
      ["Thu, 10:00", "Confirms they received the rate card"],
      ["Fri, 15:00", "Offers a call before their deadline"],
      ["Next Wed", "Sample boxes in all six sizes, if they ask"],
    ],
    seconds: 64,
  },
];

// ---------- quote arithmetic ----------

export function quoteTotals(e: Enquiry, cur: Currency, discount = 0) {
  const product = e.lines.filter((l) => l.unit !== "trip" && l.unit !== "month" && l.unit !== "set");
  const pass = e.lines.filter((l) => !product.includes(l));
  const productValue = product.reduce((a, l) => a + l.qty * l.rate, 0) * (1 - discount);
  const passValue = pass.reduce((a, l) => a + l.qty * l.rate, 0);
  const subtotal = productValue + passValue;
  const taxRate = cur === "INR" ? 0.18 : 0.05;
  const tax = subtotal * taxRate;
  return { productValue, passValue, subtotal, tax, total: subtotal + tax, taxRate };
}

// ---------- the negotiation on the contract ----------

export type Terms = { discount: number; credit: 30 | 45 | 60 };

export function negotiate(e: Enquiry, t: Terms) {
  const list = e.lines.filter((l) => l.unit === "box").reduce((a, l) => a + l.qty * l.rate, 0);
  const cost = list * (1 - e.margin);
  const revenue = list * (1 - t.discount);
  const margin = (revenue - cost) / revenue;
  // Money tied up with the customer, carried at the bank's rate.
  const creditCost = revenue * (t.credit / 365) * INTEREST;
  const profit = revenue - cost - creditCost;
  // The desk's read of the buyer: they said price lost it last time and
  // they pay their suppliers in fifty-two days.
  const win = Math.min(0.92, 0.28 + t.discount * 4.2 + (t.credit === 45 ? 0.12 : t.credit === 60 ? 0.24 : 0));
  return { list, revenue, margin, creditCost, profit, win, belowFloor: margin < MARGIN_FLOOR };
}

export function suggest(e: Enquiry): Terms {
  let best: Terms = { discount: 0, credit: 30 };
  let bestValue = -1;
  for (const credit of [30, 45, 60] as const) {
    for (let d = 0; d <= 0.1001; d += 0.005) {
      const r = negotiate(e, { discount: d, credit });
      if (r.belowFloor) continue;
      const value = r.win * r.profit;
      if (value > bestValue) {
        bestValue = value;
        best = { discount: Math.round(d * 1000) / 1000, credit };
      }
    }
  }
  return best;
}

export function contractReply(t: Terms, cur: Currency): string {
  const pct = (t.discount * 100).toFixed(t.discount * 100 % 1 === 0 ? 0 : 1);
  const r3 = 16.9 * (1 - t.discount);
  const r5 = 36.8 * (1 - t.discount);
  return localise(
    `Thank you for including us. For the 12-month contract: 3-ply from ${rate(r3, cur)} and 5-ply from ${rate(r5, cur)} a box${
      t.discount > 0 ? `, ${pct}% under our list` : ""
    }, ${t.credit} days from invoice, monthly call-offs of about {n:20000} boxes, freight included at {m:9500} a month. The rate card for all six sizes is attached. Rates hold until 31 Dec. Would a call on Thursday help before your Friday deadline?`,
    cur,
  );
}

export function inCurrency(inr: number, cur: Currency) {
  return inCur(inr, cur);
}
