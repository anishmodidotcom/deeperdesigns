import type { Metadata } from "next";
import { headers } from "next/headers";
import ControlTower from "@/components/lab/control-tower/ControlTower";
import { TOWER_CAPTIONS, TOWER_EDGES, TOWER_NODES } from "@/components/lab/control-tower/flow";
import FlowStage from "@/components/lab/FlowStage";
import LabAnalytics from "@/components/lab/LabAnalytics";
import LabCTA from "@/components/lab/LabCTA";
import LabHeader from "@/components/lab/LabHeader";
import { StructuredData } from "@/components/StructuredData";
import { labSystem } from "@/lib/lab";
import { REGION_HEADER, regionFor } from "@/lib/region";

// v41: the third Lab flagship. Eight agents at work in one trading
// business, every access and every action on one screen, with the owner's
// approve, pause and revoke.

const SYSTEM = labSystem("control-tower");
const URL = "https://www.deeperdesigns.in/lab/control-tower";
const TITLE = "Agent control tower · Systems Lab · Deeper Designs";
const DESCRIPTION =
  "A working demo: eight AI agents in one business, what each may reach, what each did today, what is waiting for a person and what a rule stopped. Approve, hold, pause or revoke, and watch the log.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Deeper Designs",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: TITLE }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/brand/og-deeperdesigns.png"] },
};

const LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Agent control tower (demo)",
  description: DESCRIPTION,
  url: URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  isPartOf: { "@type": "Organization", name: "Deeper Designs", url: "https://www.deeperdesigns.in" },
};

export default async function ControlTowerPage({ searchParams }: { searchParams: Promise<{ region?: string }> }) {
  const region = regionFor((await headers()).get("host"), (await searchParams).region, (await headers()).get(REGION_HEADER));
  const currency = region === "ae" ? "AED" : "INR";
  return (
    <main id="main" style={{ paddingTop: "120px" }}>
      <StructuredData data={LD} />
      <LabAnalytics system={SYSTEM.slug} />

      <LabHeader name={SYSTEM.name} title="Every agent, every action, {serif}on one screen.{/serif}">
        <p>
          A trading business with eight agents at work. Each one has the systems it may read, the ones it may change, and
          a rule it cannot cross. Anything past the rule comes to a person. Anything outside its reach is stopped and
          written down.
        </p>
      </LabHeader>

      <section style={{ padding: "56px 0 0" }}>
        <div className="container">
          <FlowStage
            nodes={TOWER_NODES}
            edges={TOWER_EDGES}
            captions={TOWER_CAPTIONS}
            accent={SYSTEM.accent}
            title="How the control tower works: every agent passes through rules, one log and one approval queue on the way to the people who own the risk"
          />
        </div>
      </section>

      <section style={{ padding: "var(--section-py) 0 0" }} id="try">
        <div className="container">
          <h2 className="lab-h2">The morning, live. You hold the controls.</h2>
          <p className="lab-sub">
            Approve the final notice, hold the payment, decline the discount. Pause the quote builder, revoke the
            collections chaser, or stop every agent at once. The log records each decision with your name on it.
          </p>
          <ControlTower currency={currency} />
        </div>
      </section>

      <div className="container">
        <LabCTA
          system={SYSTEM.slug}
          heading="Already running AI tools? Put them on one screen first."
          body="The free AI strategy audit is a proper working session. You tell us which tools and agents your team already uses, we tell you what each can reach today and which rules we would put around them first."
        />
      </div>
    </main>
  );
}
