import type { Metadata } from "next";
import JewelCasaDemo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/jewel-casa link keeps working with the real name. The public,
// redacted version lives at /demos/jewellery-manufacturer.
export const metadata: Metadata = {
  title: "Prepared for Jewel Casa by Deeper Designs",
  description: "A concept demo: photo-to-design search for Jewel Saathi.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function JewelCasaPage() {
  return <JewelCasaDemo variant="private" />;
}
