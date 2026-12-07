import type { Metadata } from "next";
import GivmiDemo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/givmi link keeps working with the real name. The public,
// redacted version lives at /demos/packaged-food-trade.
export const metadata: Metadata = {
  title: "Prepared for GIVMI by Deeper Designs",
  description: "A concept demo: a trade desk that qualifies each distributor enquiry and sends the right pack.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function GivmiPage() {
  return <GivmiDemo variant="private" />;
}
