"use client";

import { createContext, useContext } from "react";

// The same page serves two places: the private lead link (with the company
// name) and the public demo under /demos (company name taken out). This
// context tells the parts which one they are in, and `nm` swaps the name
// for a plain word in the right language.
export const PublicCtx = createContext(false);
export const usePublic = () => useContext(PublicCtx);

const PLAIN = { en: "Platform", vi: "nền tảng", ar: "المنصة" } as const;

export function nm(s: string, pub: boolean, lang: "en" | "vi" | "ar"): string {
  if (!pub) return s;
  return s.replace(lang === "ar" ? /تاو زون/g : /Taozone/g, PLAIN[lang]);
}
