import type { Metadata } from "next";
import SpeedKitchenDemo from "../../for/speed-kitchen/Demo";
import { PUBLIC_DEMOS } from "@/lib/public-demos";
import { UAE_ORIGIN } from "@/lib/region";

// Public, redacted version of a lead demo: no company name, logo or product
// names. Same page, same made-up data. Listed on /demos.
const demo = PUBLIC_DEMOS.find((d) => d.slug === "cloud-kitchens");
const URL = `${UAE_ORIGIN}/demos/cloud-kitchens`;

export const metadata: Metadata = {
  title: `${demo?.title} · Deeper Designs`,
  description: demo?.description,
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
};

export default function Page() {
  return <SpeedKitchenDemo variant="public" />;
}
