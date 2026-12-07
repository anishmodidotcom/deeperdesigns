import type { Metadata } from "next";
import KairusDemo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/kairus link keeps working with the real name. The public,
// redacted version lives at /demos/energy-equipment-imports.
export const metadata: Metadata = {
  title: "Prepared for Kairus Energies by Deeper Designs",
  description: "A concept demo: an import desk that checks each shipment against the customer dates you promised.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function KairusPage() {
  return <KairusDemo variant="private" />;
}
