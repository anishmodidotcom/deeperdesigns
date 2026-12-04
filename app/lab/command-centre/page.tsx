import type { Metadata } from "next";
import { headers } from "next/headers";
import CommandCentre from "@/components/lab/command-centre/CommandCentre";
import { CENTRE_CAPTIONS, CENTRE_EDGES, CENTRE_NODES } from "@/components/lab/command-centre/flow";
import FlowStage from "@/components/lab/FlowStage";
import LabAnalytics from "@/components/lab/LabAnalytics";
import LabCTA from "@/components/lab/LabCTA";
import LabHeader from "@/components/lab/LabHeader";
import { StructuredData } from "@/components/StructuredData";
import { labSystem } from "@/lib/lab";
import { REGION_HEADER, regionFor } from "@/lib/region";

// v41: the fourth Lab flagship. Twelve stores through one trading day;
// each issue is caught in numbers and sent to the person who can fix it.

const SYSTEM = labSystem("command-centre");
const URL = "https://www.deeperdesigns.in/lab/command-centre";
const TITLE = "Multi-branch command centre · Systems Lab · Deeper Designs";
const DESCRIPTION =
  "A working demo: twelve stores trade through one day on one screen. When a store falls behind plan, refunds spike, a best-seller runs out or a till goes quiet, the right person hears about it in minutes.";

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
  name: "Multi-branch command centre (demo)",
  description: DESCRIPTION,
  url: URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  isPartOf: { "@type": "Organization", name: "Deeper Designs", url: "https://www.deeperdesigns.in" },
};

export default async function CommandCentrePage({ searchParams }: { searchParams: Promise<{ region?: string }> }) {
  const region = regionFor((await headers()).get("host"), (await searchParams).region, (await headers()).get(REGION_HEADER));
  const currency = region === "ae" ? "AED" : "INR";
  return (
    <main id="main" style={{ paddingTop: "120px" }}>
      <StructuredData data={LD} />
      <LabAnalytics system={SYSTEM.slug} />

      <LabHeader name={SYSTEM.name} title="Twelve stores. One screen. {serif}The right person, in minutes.{/serif}">
        <p>
          A chain of twelve stores on a Tuesday. Every bill, every refund and every shelf count lands in one place.
          When a store bends away from its plan, the system works out what happened and tells the one person who can fix
          it. The owner hears once, at close.
        </p>
      </LabHeader>

      <section style={{ padding: "56px 0 0" }}>
        <div className="container">
          <FlowStage
            nodes={CENTRE_NODES}
            edges={CENTRE_EDGES}
            captions={CENTRE_CAPTIONS}
            accent={SYSTEM.accent}
            title="How the command centre works: tills, stock, plan and refunds feed three agents, and each issue goes to the person who can fix it"
          />
        </div>
      </section>

      <section style={{ padding: "var(--section-py) 0 0" }} id="try">
        <div className="container">
          <h2 className="lab-h2">The day is running. Make a store drift.</h2>
          <p className="lab-sub">
            Four things go wrong on their own today. Pick any store and add your own: watch the tile turn, the message go
            out with the numbers in it, and the trail move from sent to seen to fixed.
          </p>
          <CommandCentre currency={currency} />
        </div>
      </section>

      <div className="container">
        <LabCTA
          system={SYSTEM.slug}
          heading="More than one branch? This is usually the first system worth building."
          body="The free AI strategy audit is a proper working session. You tell us how you hear about a bad day at a branch today, we tell you which numbers would catch it by lunchtime and who should get the message."
        />
      </div>
    </main>
  );
}
