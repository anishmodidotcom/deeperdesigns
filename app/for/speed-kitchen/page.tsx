import type { Metadata } from "next";
import SpeedKitchenDemo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/speed-kitchen link keeps working with the real name. The public,
// redacted version lives at /demos/cloud-kitchens.
export const metadata: Metadata = {
  title: "Prepared for Speed Kitchen by Deeper Designs",
  description: "A concept demo: every complaint from the first message to the fix on the ground.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function SpeedKitchenPage() {
  return <SpeedKitchenDemo variant="private" />;
}
