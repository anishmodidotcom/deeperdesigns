import type { Metadata } from "next";
import { headers } from "next/headers";
import Academy from "@/components/lab/academy/Academy";
import { ACADEMY_CAPTIONS, ACADEMY_EDGES, ACADEMY_NODES } from "@/components/lab/academy/flow";
import FlowStage from "@/components/lab/FlowStage";
import LabAnalytics from "@/components/lab/LabAnalytics";
import LabCTA from "@/components/lab/LabCTA";
import LabHeader from "@/components/lab/LabHeader";
import { StructuredData } from "@/components/StructuredData";
import { labSystem } from "@/lib/lab";
import { REGION_HEADER, regionFor } from "@/lib/region";

// v41: the fifth Lab flagship. One student from the parent's first message
// to the certificate, on the operating system we run for a multi-centre
// education business, with sample data in place of theirs.

const SYSTEM = labSystem("academy");
const URL = "https://www.deeperdesigns.in/lab/academy";
const TITLE = "Academy OS · Systems Lab · Deeper Designs";
const DESCRIPTION =
  "A working demo: one student from the parent's first WhatsApp message to the certificate. Enquiry, counselling, enrolment, fees, learning, tests and certificates in one system an institute can run itself.";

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
  name: "Academy OS (demo)",
  description: DESCRIPTION,
  url: URL,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Web",
  isPartOf: { "@type": "Organization", name: "Deeper Designs", url: "https://www.deeperdesigns.in" },
};

export default async function AcademyPage({ searchParams }: { searchParams: Promise<{ region?: string }> }) {
  const region = regionFor((await headers()).get("host"), (await searchParams).region, (await headers()).get(REGION_HEADER));
  const currency = region === "ae" ? "AED" : "INR";
  return (
    <main id="main" style={{ paddingTop: "120px" }}>
      <StructuredData data={LD} />
      <LabAnalytics system={SYSTEM.slug} />

      <LabHeader name={SYSTEM.name} title="First message to certificate, {serif}in one system.{/serif}">
        <p>
          An academy with four centres. A parent writes on a Tuesday evening; by Saturday the student is counselled,
          enrolled and paid for, and the term runs itself: attendance, lessons, tests, reminders, the certificate. Built
          on the operating system we run for a multi-centre education business, with sample data in place of theirs.
        </p>
      </LabHeader>

      <section style={{ padding: "56px 0 0" }}>
        <div className="container">
          <FlowStage
            nodes={ACADEMY_NODES}
            edges={ACADEMY_EDGES}
            captions={ACADEMY_CAPTIONS}
            accent={SYSTEM.accent}
            title="How Academy OS works: WhatsApp, forms, payments and classes feed four agents, and counsellors, centre heads and parents get what they need"
          />
        </div>
      </section>

      <section style={{ padding: "var(--section-py) 0 0" }} id="try">
        <div className="container">
          <h2 className="lab-h2">Follow one student through the term.</h2>
          <p className="lab-sub">
            On the left, the parent&rsquo;s phone. On the right, the screen the academy&rsquo;s staff see. Play it
            through, or jump to any stage.
          </p>
          <Academy currency={currency} />
        </div>
      </section>

      <div className="container">
        <LabCTA
          system={SYSTEM.slug}
          heading="Run an institute, a coaching centre or a training business? This one is already built."
          body="The free AI strategy audit is a proper working session. You tell us how a student moves from enquiry to certificate today, we tell you which stages the system would take off your team first."
        />
      </div>
    </main>
  );
}
