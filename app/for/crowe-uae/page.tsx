import type { Metadata } from "next";
import CroweDemo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/crowe-uae link keeps working with the real name. The public,
// redacted version lives at /demos/tax-advisory.
export const metadata: Metadata = {
  title: "Prepared for Crowe UAE by Deeper Designs",
  description: "A concept demo: a tax desk that keeps each client ready for the e-invoicing go-live and the Q4 VAT return.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function CrowePage() {
  return <CroweDemo variant="private" />;
}
