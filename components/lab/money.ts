import { type Currency, fmtMoney, INR_PER_AED } from "./forecaster/sim";

// v41: money for every Lab system. Sample data is written in rupees; a UAE
// visitor sees the same business in dirhams at the forecaster's rate. Full
// figures for invoices and quotes, short ones for tiles.

export type { Currency };

export function inCur(inr: number, cur: Currency): number {
  return cur === "INR" ? inr : inr / INR_PER_AED;
}

export function full(inr: number, cur: Currency): string {
  const v = inCur(inr, cur);
  const sign = v < 0 ? "-" : "";
  const a = Math.round(Math.abs(v));
  if (cur === "INR") return `${sign}₹${a.toLocaleString("en-IN")}`;
  return `${sign}AED ${a.toLocaleString("en-US")}`;
}

// Prices below a hundred keep their paise or fils.
export function rate(inr: number, cur: Currency): string {
  const v = inCur(inr, cur);
  if (v >= 100) return full(inr, cur);
  const s = v.toFixed(2);
  return cur === "INR" ? `₹${s}` : `AED ${s}`;
}

export function short(inr: number, cur: Currency): string {
  return fmtMoney(inr, cur);
}

export const TAX: Record<Currency, { name: string; rate: number; id: string }> = {
  INR: { name: "GST", rate: 0.18, id: "GSTIN" },
  AED: { name: "VAT", rate: 0.05, id: "TRN" },
};

// Fills {n:1234} with a count, {m:1234} with money and {r:12.5} with a unit
// rate, each in the visitor's currency and number style.
export function fill(s: string, cur: Currency): string {
  const locale = cur === "INR" ? "en-IN" : "en-US";
  return s
    .replace(/\{n:(\d+)\}/g, (_, n) => Number(n).toLocaleString(locale))
    .replace(/\{m:(\d+)\}/g, (_, n) => full(Number(n), cur))
    .replace(/\{r:([\d.]+)\}/g, (_, n) => rate(Number(n), cur));
}
