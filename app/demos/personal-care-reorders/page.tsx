import type { Metadata } from "next";
import EasyWayDemo from "../../for/easy-way/Demo";
import { PUBLIC_DEMOS } from "@/lib/public-demos";
import { UAE_ORIGIN } from "@/lib/region";

// Public, redacted version of a lead demo: no company name, logo or product
// names. Same page, same made-up data. Listed on /demos.
const demo = PUBLIC_DEMOS.find((d) => d.slug === "personal-care-reorders");
const URL = `${UAE_ORIGIN}/demos/personal-care-reorders`;

export const metadata: Metadata = {
  title: `${demo?.title} · Deeper Designs`,
  description: demo?.description,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <EasyWayDemo variant="public" />;
}
