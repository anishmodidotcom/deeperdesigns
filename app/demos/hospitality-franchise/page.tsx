import type { Metadata } from "next";
import PoolCafeDemo from "../../for/pool-cafe/Demo";
import { PUBLIC_DEMOS } from "@/lib/public-demos";
import { UAE_ORIGIN } from "@/lib/region";

// Public, redacted version of a lead demo: no company name, logo or product
// names. Same page, same made-up data. Unlisted.
const demo = PUBLIC_DEMOS.find((d) => d.slug === "hospitality-franchise");
const URL = `${UAE_ORIGIN}/demos/hospitality-franchise`;

export const metadata: Metadata = {
  title: `${demo?.title} · Deeper Designs`,
  description: demo?.description,
  alternates: { canonical: URL },
  // Unlisted: live at this link, not on the /demos index, not indexed.
  robots: { index: false, follow: false },
};

export default function Page() {
  return <PoolCafeDemo variant="public" />;
}
