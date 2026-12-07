import type { Metadata } from "next";
import JustWhatWorksDemo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/justwhatworks link keeps working with the real name. The public,
// redacted version lives at /demos/health-supplements-growth.
export const metadata: Metadata = {
  title: "Prepared for Just What Works by Deeper Designs",
  description: "A concept demo: one set of orders that shows what to scale and what to show investors.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function JustWhatWorksPage() {
  return <JustWhatWorksDemo variant="private" />;
}
