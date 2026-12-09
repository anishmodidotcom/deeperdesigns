import type { Metadata } from "next";
import { headers } from "next/headers";
import HomeHero from "./_home/HomeHero";
import { HOOK_FORCED_HEADER, HOOK_HEADER, normaliseHook } from "@/lib/hero-hooks";
import { UAE_DOMAIN_LIVE, UAE_ORIGIN } from "@/lib/region";
import HomeQuestionBand from "./_home/HomeQuestionBand";
import HomeSystem from "./_home/HomeSystem";
import Scenarios from "@/components/Scenarios";
import HomeBuildIntegrate from "./_home/HomeBuildIntegrate";
import HomeTrust from "./_home/HomeTrust";
import HomeNumbers from "./_home/HomeNumbers";
import HomeConfusion from "./_home/HomeConfusion";
import HomeHowItWorks from "./_home/HomeHowItWorks";
import HomeLab from "./_home/HomeLab";
import HomeStudioMind from "./_home/HomeStudioMind";
import HomeFAQ from "./_home/HomeFAQ";
import HomeCTA from "./_home/HomeCTA";
import { HomeCompare, HomeDoors, HomeWhyNow } from "./_home/HomeSkeleton";
import ProductsStrip from "@/components/home/ProductsStrip";
import DemosSection from "@/components/home/DemosSection";
import PilotTeaser from "@/components/home/PilotTeaser";
import { GapBand } from "@/components/home/RollingLines";
import StoryPath from "@/components/home/StoryPath";
import IllusBreak from "@/components/home/IllusBreak";

// v52: the India home, rebuilt on the UAE home's skeleton (Anish, 4 Dec
// 2026). One buyer: the owner of an Indian manufacturing, trading or
// distribution business. The title and description say what the system
// does for that owner; the free offer is the AI strategy audit.
const TITLE = "Deeper Designs · AI systems for Indian businesses";
const DESCRIPTION =
  "One AI system built around how your business runs. It answers enquiries, sends quotes and chases payments. Fixed price. Free AI strategy audit.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  // v40: the India home's one home is .in. v52: the UAE home is live and
  // indexable at /uae on this host, so hreflang points UAE searchers there
  // until deeperdesigns.studio serves it.
  alternates: {
    canonical: "https://www.deeperdesigns.in/",
    languages: {
      "en-IN": "https://www.deeperdesigns.in/",
      "en-AE": UAE_DOMAIN_LIVE ? `${UAE_ORIGIN}/` : "https://www.deeperdesigns.in/uae",
      "x-default": "https://www.deeperdesigns.in/",
    },
  },
  openGraph: {
    title: TITLE,
    siteName: "Deeper Designs",
    description: DESCRIPTION,
    url: "https://www.deeperdesigns.in/",
    type: "website",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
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
      {/* v53 (Anish, 5 Dec 2026): the cuts. Long is fine; repetition is
          not. Nine sections came off the home because each said something
          the page already says elsewhere: the promise strip, the "next
          level" block, "never start from zero", the live log, "what we
          bring", the wall of tool names, the founder quote, the second
          "pick a system" block and the community ask. Their files are
          kept. The proof moved up, to right after the comparison.

          1. The outcome, and the market today. */}
      <HomeHero hook={hook} forced={forced} />
      <GapBand market="in" />
      <StoryPath />

      {/* 2. The problem: where the owner is today, and what they want to fix. */}
      <HomeDoors />
      <HomeQuestionBand />

      {/* 3. The cost of waiting: dated third-party numbers. */}
      <HomeWhyNow />

      {/* 4. Why our way: one system against a stack of subscriptions. */}
      <HomeCompare />

      {/* 5. Proof: real work, the company facts, and our own products. */}
      <Scenarios />
      <IllusBreak />
      <HomeNumbers />
      <ProductsStrip />
      <DemosSection />

      {/* 6. How it is built, owned, secured and run, and who is behind it. */}
      <HomeSystem />
      <HomeTrust />
      <HomeConfusion />
      <HomeBuildIntegrate />
      <HomeHowItWorks />
      <HomeStudioMind />
      <HomeLab />

      {/* 7. A clear next step: the paid pilot, the questions, then the audit. */}
      <PilotTeaser />
      <HomeFAQ />
      <HomeCTA />
    </main>
  );
}
