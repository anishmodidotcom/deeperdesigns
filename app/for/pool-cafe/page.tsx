import type { Metadata } from "next";
import PoolCafeDemo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/pool-cafe link keeps working with the real name. The public,
// redacted version lives at /demos/hospitality-franchise.
export const metadata: Metadata = {
  title: "Prepared for Pool Cafe by Deeper Designs",
  description: "A concept demo: a franchise desk that qualifies each enquiry before your team picks it up.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function PoolCafePage() {
  return <PoolCafeDemo variant="private" />;
}
