import type { Metadata } from "next";
import { Be_Vietnam_Pro, Noto_Naskh_Arabic, Noto_Serif } from "next/font/google";
import "./taozone.css";
import Taozone from "./Taozone";

// Private lead page for Taozone. Noindex, not linked from anywhere, not in
// the sitemap. The slug carries a random token so it cannot be guessed.
// Sample data only. Vietnamese and English throughout, with an Arabic touch
// for the Gulf buyer side.
const serif = Noto_Serif({ subsets: ["latin", "vietnamese"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--tz-serif", display: "swap" });
const sans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--tz-sans", display: "swap" });
const arabic = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: ["400", "600"], variable: "--tz-ar", display: "swap" });

export const metadata: Metadata = {
  title: "Taozone Phase 1 prototype · Deeper Designs",
  description: "A concept prototype: verified suppliers, a buyer request matched and translated, a quote, and one shared trade record.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <Taozone fonts={`${serif.variable} ${sans.variable} ${arabic.variable}`} />;
}
