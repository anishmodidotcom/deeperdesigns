"use client";

import { createContext, useContext } from "react";

// The same page serves two places: the private lead link (with the company
// name) and the public demo at /demos/vietnam-gulf-trade (company name
// taken out). This context tells the parts which one they are in, and `nm`
// swaps the name for a plain word, keeping a capital at a sentence start.
export const PublicCtx = createContext(false);
export const usePublic = () => useContext(PublicCtx);

const PLAIN = { en: "the owner", vi: "chủ doanh nghiệp" } as const;

export function nm(s: string, pub: boolean, lang: "en" | "vi"): string {
  if (!pub || !s.includes("Taozone")) return s;
  const plain = PLAIN[lang];
  const cap = plain.charAt(0).toUpperCase() + plain.slice(1);
  return s.replace(/(^|[.:] )?Taozone/g, (_m, lead: string | undefined) => (lead === undefined ? plain : `${lead}${cap}`));
}
