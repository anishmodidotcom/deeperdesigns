import type { Metadata } from "next";
import { Be_Vietnam_Pro, Noto_Sans_Arabic, Playfair_Display } from "next/font/google";
import "./taozone.css";
import Taozone from "./Taozone";

// A clickable Phase 1 prototype for Taozone Group, built from their
// "Global Digital Trade Ecosystem" concept deck (Strategic Concept 1.0,
// 1 Dec 2026): a Vietnam to Middle East B2B trade platform.
//
// What comes from the deck, word for word in both languages: the nine
// stakeholder groups, the twelve functions, the eight workflow stages, the
// four layers, and the note that blockchain is a later research item.
// Everything else is sample content written for the demo: the eight
// suppliers are fictional, no buyer company or person is named, and there
// are no prices anywhere on the page.
//
// English with Vietnamese beside it throughout, as in the deck. Arabic
// appears on the Gulf buyer's side only, set right to left.
//
// v2 of the page first shipped in PR #122, on the same route. v2 adds the
// ecosystem map, pepper and dragon fruit suppliers, the twelve functions
// and four layers, live translation through /api/taozone/translate with
// the scripted reading as fallback, and removes the price and the buyer
// company name v1 showed.
//
// Noindex, not in the sitemap, and without the Deeper Designs site chrome
// (see SiteChrome). The slug carries a random token so it cannot be
// guessed. This static route sits beside /for/[slug] and takes precedence.
const sans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--tz-sans",
  display: "swap",
});
const display = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700"],
  variable: "--tz-display",
  display: "swap",
});
const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--tz-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Taozone, prepared by Deeper Designs",
  description: "A clickable prototype with sample data: the Vietnam to Middle East trade platform, Phase 1.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  openGraph: {
    title: "Taozone, prepared by Deeper Designs",
    description: "A clickable prototype with sample data.",
  },
};

export default function Page() {
  return <Taozone fonts={`${sans.variable} ${display.variable} ${arabic.variable}`} />;
}
