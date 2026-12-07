import type { Metadata } from "next";
import CjsDemo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/cjs link keeps working with the real name. The public,
// redacted version lives at /demos/chemicals-importer.
export const metadata: Metadata = {
  title: "Prepared for CJS by Deeper Designs",
  description: "A concept demo: buy timing, enquiry to quote, and stock that does not sit.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function CjsPage() {
  return <CjsDemo variant="private" />;
}
