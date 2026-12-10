import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import Followup from "./Followup";
import "./fu.css";

// Private lead page, prepared only for Voidra. Noindex, not linked from
// anywhere, not in the sitemap, and without the Deeper Designs site chrome
// (see SiteChrome). One screen, sample data only: every buyer, vendor,
// order and message is invented. It sits beside /for/voidra, which stays live.
const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--fu-serif", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--fu-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Voidra follow-up agent, prepared by dd/studio",
  description: "Confidential, prepared only for Voidra.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return (
    <div className={`fu ${serif.variable} ${sans.variable}`}>
      <Followup />
    </div>
  );
}
