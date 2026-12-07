import type { Metadata } from "next";
import { Be_Vietnam_Pro, Noto_Naskh_Arabic, Noto_Serif } from "next/font/google";
import "../../for/taozone-edxigh6k/taozone.css";
import Taozone from "../../for/taozone-edxigh6k/Taozone";
import { PUBLIC_DEMOS } from "@/lib/public-demos";
import { UAE_ORIGIN } from "@/lib/region";

// Public, redacted version of a lead demo: no company name. Same page, same
// made-up data. The private lead link keeps its own path under /for.
const demo = PUBLIC_DEMOS.find((d) => d.slug === "vietnam-gulf-trade");
const URL = `${UAE_ORIGIN}/demos/vietnam-gulf-trade`;

const serif = Noto_Serif({ subsets: ["latin", "vietnamese"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--tz-serif", display: "swap" });
const sans = Be_Vietnam_Pro({ subsets: ["latin", "vietnamese"], weight: ["400", "500", "600", "700"], variable: "--tz-sans", display: "swap" });
const arabic = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: ["400", "600"], variable: "--tz-ar", display: "swap" });

export const metadata: Metadata = {
  title: `${demo?.title} · Deeper Designs`,
  description: demo?.description,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <Taozone variant="public" fonts={`${serif.variable} ${sans.variable} ${arabic.variable}`} />;
}
