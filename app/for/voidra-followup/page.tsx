import type { Metadata } from "next";
import Guided from "./Guided";
import "./fu.css";

// Private lead page, prepared only for Voidra. Noindex, not linked from
// anywhere, not in the sitemap, and without the site chrome (see
// SiteChrome). v65 (Anish, 11 Dec 2026): rebuilt as a six-step guided demo
// in the dd/studio look (ink, lime, Sora), with none of Voidra's own
// colours or logo. Every buyer, vendor, order and message is invented.
export const metadata: Metadata = {
  title: "A follow-up agent, prepared for Voidra by dd/studio",
  description: "Confidential. Sample data.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return <Guided />;
}
