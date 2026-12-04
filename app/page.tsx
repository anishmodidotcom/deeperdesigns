import type { Metadata } from "next";
import { headers } from "next/headers";
import HomeHero from "./_home/HomeHero";
import { LiveLog, Strip, type LogLine } from "@/components/brand/Surfaces";
import { HOOK_FORCED_HEADER, HOOK_HEADER, normaliseHook } from "@/lib/hero-hooks";
import { UAE_DOMAIN_LIVE, UAE_ORIGIN } from "@/lib/region";
import HomeQuestionBand from "./_home/HomeQuestionBand";
import HomeSystem from "./_home/HomeSystem";
import Scenarios from "@/components/Scenarios";
import HomeOwnership from "./_home/HomeOwnership";
import HomeBuildIntegrate from "./_home/HomeBuildIntegrate";
import HomeStack from "./_home/HomeStack";
import HomeArchitecture from "./_home/HomeArchitecture";
import HomeTrust from "./_home/HomeTrust";
import HomeNumbers from "./_home/HomeNumbers";
import HomeConfusion from "./_home/HomeConfusion";
import HomeHowItWorks from "./_home/HomeHowItWorks";
import HomeOutcomes from "./_home/HomeOutcomes";
import HomeFounderQuote from "./_home/HomeFounderQuote";
import HomeLab from "./_home/HomeLab";
import HomeStudioMind from "./_home/HomeStudioMind";
import HomeBrings from "./_home/HomeBrings";
import HomeFAQ from "./_home/HomeFAQ";
import HomeCommunity from "./_home/HomeCommunity";
import HomeCTA from "./_home/HomeCTA";
import { HomeCompare, HomeDoors, HomeWhyNow } from "./_home/HomeSkeleton";
import ProductsStrip from "@/components/home/ProductsStrip";
import PilotTeaser from "@/components/home/PilotTeaser";

// v52: the India home, rebuilt on the UAE home's skeleton (Anish, 4 Dec
// 2026). One buyer: the owner of an Indian manufacturing, trading or
// distribution business. The title and description say what the system
// does for that owner; the free offer is the AI strategy audit.
const TITLE = "Deeper Designs · AI agents and systems for Indian businesses";
const DESCRIPTION =
  "One system built around how your business runs, with AI agents that answer enquiries, send quotes and chase payments. Fixed price. Free AI strategy audit.";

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

// v45: sample lines for the live log. Agents named for the work they do.
const HOME_LOG: LogLine[] = [
  { t: "19:42", who: "WhatsApp Front Desk", verb: "replied", state: "done", what: "new dealer enquiry, Ludhiana" },
  { t: "19:43", who: "Quote Builder", verb: "sent", state: "done", what: "Q-1182, ₹1,84,000" },
  { t: "19:43", who: "Approval Desk", verb: "waiting for you", state: "waiting", what: "discount 12%" },
  { t: "19:44", who: "Collections Chaser", verb: "reminded", state: "done", what: "INV-0931, 2 of 3" },
  { t: "19:45", who: "Invoice Matcher", verb: "matched", state: "done", what: "28 of 28" },
  { t: "19:46", who: "Follow-up Closer", verb: "handed off", state: "done", what: "3 warm leads" },
  { t: "19:47", who: "Branch Watch", verb: "flagged", state: "flagged", what: "Jaipur stock low" },
  { t: "08:00", who: "Owner's Morning Brief", verb: "sent", state: "done", what: "14 enquiries, ₹8,42,000 in" },
];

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
      {/* v52: the six sales-page steps, in order. Nothing from the old home
          is removed except the "we run our own products" section, which is
          now one small strip (Anish, 4 Dec 2026).

          1. The outcome. */}
      <HomeHero hook={hook} forced={forced} />
      <Strip items={["Strategy before software", "Fixed price", "You own the system", "Your team runs it"]} />

      {/* 2. The problem: where the owner is today, and what they want to fix. */}
      <HomeDoors />
      <HomeQuestionBand />

      {/* 3. The cost of waiting: dated third-party numbers. */}
      <HomeWhyNow />

      {/* 4. Why our way: one system against ten subscriptions, then how it
          is built, owned, secured and run. */}
      <HomeCompare />
      <HomeSystem />
      <HomeOwnership hook={hook} />
      <HomeArchitecture />
      <HomeTrust />
      <HomeConfusion />
      <HomeBuildIntegrate />
      <HomeHowItWorks />
      {/* v45: the control tower's live log. Sample data. */}
      <section style={{ padding: "0 0 var(--section-py)" }}>
        <div className="container">
          <LiveLog title="dd/os · control tower · live log" lines={HOME_LOG} footer="1 approval waiting for you" />
        </div>
      </section>
      <HomeBrings />
      <HomeStack />

      {/* 5. Proof: real work, countable figures, the founder, and systems
          you can try yourself. */}
      <Scenarios />
      <HomeNumbers />
      <ProductsStrip />
      <HomeFounderQuote />
      <HomeStudioMind />
      <HomeLab />

      {/* 6. A clear next step: pick a first system, the paid pilot, the
          questions, then the audit. */}
      <HomeOutcomes />
      <PilotTeaser />
      <HomeFAQ />
      <HomeCommunity />
      <HomeCTA />
    </main>
  );
}
