import type { Metadata } from "next";
import VoidraDemo from "./Demo";

// Private lead page for Voidra. Noindex, not linked from anywhere, not in the
// sitemap. The public, redacted version lives at /demos/custom-merchandise.
export const metadata: Metadata = {
  title: "Prepared for Voidra by Deeper Designs",
  description: "A concept demo: a project brief turned into a priced proposal the same day, then followed through five stages.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function VoidraPage() {
  return <VoidraDemo variant="private" />;
}
