import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import FlowStage from "@/components/lab/FlowStage";
import LabAnalytics from "@/components/lab/LabAnalytics";
import LabCTA from "@/components/lab/LabCTA";
import Forecaster from "@/components/lab/forecaster/Forecaster";
import { FORECASTER_CAPTIONS, FORECASTER_EDGES, FORECASTER_NODES } from "@/components/lab/forecaster/flow";
import { StructuredData } from "@/components/StructuredData";
import { renderSerif } from "@/components/industry/text";
import { LAB_DEMO_NOTE, labSystem } from "@/lib/lab";
import { REGION_HEADER, regionFor } from "@/lib/region";

// v38: the first Lab flagship. Opens on the flow, then hands over the
// controls. Every number on the page is generated in the browser from the
// simulation in components/lab/forecaster/sim.ts.

const SYSTEM = labSystem("forecaster");
const TITLE = "Demand and cash forecaster · Systems Lab · Deeper Designs";
const DESCRIPTION =
  "A working demo: the next ninety days of sales, stock and cash on one screen. Raise prices, make a supplier late, land a big order, change payment terms, and watch the system re-plan.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.deeperdesigns.in/lab/forecaster" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.deeperdesigns.in/lab/forecaster",
    siteName: "Deeper Designs",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: TITLE }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/brand/og-deeperdesigns.png"] },
};

const LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Demand and cash forecaster (demo)",
  description: DESCRIPTION,
  url: "https://www.deeperdesigns.in/lab/forecaster",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  isPartOf: { "@type": "Organization", name: "Deeper Designs", url: "https://www.deeperdesigns.in" },
};

// v39: UAE visitors (the .studio host, or ?region=ae) see the same demo
// in dirhams. Reading the host makes this page render per request.
export default async function ForecasterPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string }>;
}) {
  const region = regionFor((await headers()).get("host"), (await searchParams).region, (await headers()).get(REGION_HEADER));
  const currency = region === "ae" ? "AED" : "INR";
  return (
    <main id="main" style={{ paddingTop: "120px" }}>
      <StructuredData data={LD} />
      <LabAnalytics system={SYSTEM.slug} />

      <section style={{ padding: "40px 0 0" }}>
        <div className="container">
          <div className="lab-crumb">
            <Link href="/lab">Systems Lab</Link>
            <span aria-hidden="true">/</span>
            <span>{SYSTEM.name}</span>
          </div>
          <h1 className="lab-title">
            {renderSerif("The next ninety days, {serif}before they happen.{/serif}")}
          </h1>
          <div className="lab-lead">
            <p>
              One distributor. One warehouse, one supplier, customers on credit. Every night three agents read the
              books and the stock sheet; every morning the owner gets one message with the week ahead and the three
              decisions that are theirs to make.
            </p>
            <p className="lab-demo-note">{LAB_DEMO_NOTE}</p>
          </div>
        </div>
      </section>

      <section style={{ padding: "56px 0 0" }}>
        <div className="container">
          <FlowStage
            nodes={FORECASTER_NODES}
            edges={FORECASTER_EDGES}
            captions={FORECASTER_CAPTIONS}
            accent={SYSTEM.accent}
            title="How the forecaster works: tools feed three agents, agents brief three people"
          />
        </div>
      </section>

      <section style={{ padding: "var(--section-py) 0 0" }} id="try">
        <div className="container">
          <h2 className="lab-h2">Try it. Move something and watch the system re-plan.</h2>
          <p className="lab-sub">
            Four things that actually happen to a business like this. The sales, the stock and the cash answer
            together, and the system writes down what it would do about it.
          </p>
          <Forecaster currency={currency} />
        </div>
      </section>

      <div className="container">
        <LabCTA
          system={SYSTEM.slug}
          heading="This runs on your numbers in about three months. The first screen, in a week."
          body="The free AI strategy audit is a proper working session. You tell us what you want to improve, we tell you which number to move first and what it would take to build this around how you already work."
        />
      </div>

      <style>{`
        .lab-crumb {
          display: flex;
          gap: 10px;
          align-items: center;
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--fg-dim);
          margin-bottom: 28px;
        }
        .lab-crumb a { color: var(--fg-muted); }
        .lab-crumb a:hover { color: var(--fg); }
        .lab-title {
          font-size: var(--fs-display);
          font-weight: 500;
          line-height: 1.02;
          letter-spacing: -0.025em;
          max-width: 980px;
          margin: 0 0 28px;
        }
        .lab-lead { max-width: 720px; }
        .lab-lead p { font-size: 18px; line-height: 1.6; color: var(--fg-muted); margin: 0 0 14px; }
        .lab-demo-note {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 11px !important;
          letter-spacing: 0.08em;
          color: var(--fg-dim) !important;
          border-left: 2px solid #FF6D31;
          padding-left: 10px;
        }
        .lab-h2 { font-size: var(--fs-h2); font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; margin: 0 0 14px; max-width: 760px; }
        .lab-sub { font-size: 17px; line-height: 1.6; color: var(--fg-muted); margin: 0 0 36px; max-width: 640px; }
      `}</style>
    </main>
  );
}
