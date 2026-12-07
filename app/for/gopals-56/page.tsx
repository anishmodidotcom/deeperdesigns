import type { Metadata } from "next";
import Gopals56Demo from "./Demo";

// Private lead page. Noindex, not linked from anywhere, not in the sitemap.
// The existing /for/gopals-56 link keeps working with the real name. The public,
// redacted version lives at /demos/food-franchise.
export const metadata: Metadata = {
  title: "Prepared for Gopal's 56 by Deeper Designs",
  description: "A concept demo: a franchise pipeline that qualifies itself and one view of every outlet.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Gopals56Page() {
  return <Gopals56Demo variant="private" />;
}
