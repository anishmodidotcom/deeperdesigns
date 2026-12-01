import type { Metadata } from "next";
import { headers } from "next/headers";
import HomeHero from "./_home/HomeHero";
import { Strip } from "@/components/brand/Surfaces";
import { HOOK_FORCED_HEADER, HOOK_HEADER, normaliseHook } from "@/lib/hero-hooks";
import { UAE_DOMAIN_LIVE, UAE_ORIGIN } from "@/lib/region";
import HomeQuestionBand from "./_home/HomeQuestionBand";
import HomeSystem from "./_home/HomeSystem";
import Scenarios from "@/components/Scenarios";
import HomeOwnership from "./_home/HomeOwnership";
import HomeBuildIntegrate from "./_home/HomeBuildIntegrate";
import HomeArchitecture from "./_home/HomeArchitecture";
import HomeTrust from "./_home/HomeTrust";
import HomeNumbers from "./_home/HomeNumbers";
import HomeConfusion from "./_home/HomeConfusion";
import HomeProof from "./_home/HomeProof";
import HomeHowItWorks from "./_home/HomeHowItWorks";
import HomeOutcomes from "./_home/HomeOutcomes";
import HomeFounderQuote from "./_home/HomeFounderQuote";
import HomeLab from "./_home/HomeLab";
import HomeStudioMind from "./_home/HomeStudioMind";
import HomeBrings from "./_home/HomeBrings";
import HomeFAQ from "./_home/HomeFAQ";
import HomeCommunity from "./_home/HomeCommunity";
import HomeCTA from "./_home/HomeCTA";

// v22: outcome-first metadata (part of the de-tech sweep). The old
// description led with "AI-led build studio ... AI agents"; the audience
// is owners, so the promise leads with what the software does, not what
// it is made of.
export const metadata: Metadata = {
  title: "Deeper Designs · Software that quietly runs your business",
  description:
    "We build working tools for how your business actually runs. Enquiries answered, follow-ups that never slip, payments chased without you. From ₹25,000.",
  // v40: the India home's one home is .in. Once deeperdesigns.studio is
  // live, hreflang points UAE searchers at its root.
  alternates: {
    canonical: "https://www.deeperdesigns.in/",
    ...(UAE_DOMAIN_LIVE
      ? {
          languages: {
            "en-IN": "https://www.deeperdesigns.in/",
            "en-AE": `${UAE_ORIGIN}/`,
            "x-default": "https://www.deeperdesigns.in/",
          },
        }
      : {}),
  },
  openGraph: {
    title: "Deeper Designs · Software that quietly runs your business",
    siteName: "Deeper Designs",
    description: "Working tools for how your business actually runs. Enquiries answered, follow-ups that never slip. From ₹25,000.",
    url: "https://www.deeperdesigns.in/",
    type: "website",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: "Deeper Designs · Custom tools, built around how your business actually works." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Deeper Designs · Software that quietly runs your business",
    description: "Working tools for how your business actually runs. Enquiries answered, follow-ups that never slip. From ₹25,000.",
    images: ["/brand/og-deeperdesigns.png"],
  },
};

// v35 part 1: reading the hook header makes the homepage render per
// request rather than at build time. That is the price of having the
// chosen H1 already in the HTML, which is what keeps the rotation free
// of layout shift. Noted in the PR.
export default async function Home() {
  const h = await headers();
  const hook = normaliseHook(h.get(HOOK_HEADER)) ?? 1;
  const forced = h.get(HOOK_FORCED_HEADER) === "1";
  return (
    <main id="main">
      <HomeHero hook={hook} forced={forced} />
      {/* v45: the lime strip, straight after the hero, as on the dd/studio board. */}
      <Strip items={["Strategy before software", "Fixed price", "You own the system", "One business OS"]} />
      {/* v30 part 2: the question band sits directly under the hero, with
          the seven segments promoted beneath it. */}
      <HomeQuestionBand />
      {/* v40: one system, many agents. The answer to the question band,
          drawn as the thing we build. */}
      <HomeSystem />
      {/* v26: the ownership layer, directly beneath the untouched hero. */}
      <HomeOwnership hook={hook} />
      {/* v27: why a build can cost a fraction, placed before the confusion
          block so the claim above it is answered immediately. */}
      <HomeArchitecture />
      {/* v28: the trust summary, linking to the full /trust page. */}
      <HomeTrust />
      <HomeConfusion />
      <HomeOutcomes />
      <HomeProof />
      {/* v30 part 6: six real scenarios, between the proof strip and the
          numbers. Also rendered on /about. */}
      <Scenarios />
      {/* v28: countable figures only, each verified against the repo. */}
      <HomeNumbers />
      {/* v26: what we build and what we integrate, after the proof strip. */}
      <HomeBuildIntegrate />
      <HomeFounderQuote />
      {/* v37: the 24-card concept gallery and the "currently building"
          strip are retired. The four real systems are the proof strip
          above. v38: the Systems Lab takes the demo role in this slot. */}
      <HomeLab />
      <HomeStudioMind />
      <HomeBrings />
      <HomeHowItWorks />
      <HomeFAQ />
      <HomeCommunity />
      <HomeCTA />
    </main>
  );
}
