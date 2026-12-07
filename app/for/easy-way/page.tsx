import type { Metadata } from "next";
import EasyWayDemo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/easy-way link keeps working with the real name. The public,
// redacted version lives at /demos/personal-care-reorders.
export const metadata: Metadata = {
  title: "Prepared for Easy Way by Deeper Designs",
  description: "A concept demo: a reorder desk that sends one WhatsApp message at the right moment, timed to what each shopper did.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function EasyWayPage() {
  return <EasyWayDemo variant="private" />;
}
