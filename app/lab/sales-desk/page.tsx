import type { Metadata } from "next";
import { headers } from "next/headers";
import FlowStage from "@/components/lab/FlowStage";
import LabAnalytics from "@/components/lab/LabAnalytics";
import LabCTA from "@/components/lab/LabCTA";
import LabHeader from "@/components/lab/LabHeader";
import SalesDesk from "@/components/lab/sales-desk/SalesDesk";
import { SALES_CAPTIONS, SALES_EDGES, SALES_NODES } from "@/components/lab/sales-desk/flow";
import { StructuredData } from "@/components/StructuredData";
import { labSystem } from "@/lib/lab";
import { REGION_HEADER, regionFor } from "@/lib/region";

// v41: the second Lab flagship. A packaging maker's morning inbox, worked
// by six agents; the owner is asked only for the contract terms.

const SYSTEM = labSystem("sales-desk");
const URL = "https://www.deeperdesigns.in/lab/sales-desk";
const TITLE = "Autonomous sales desk · Systems Lab · Deeper Designs";
const DESCRIPTION =
  "A working demo: four enquiries arrive before eleven. Agents read each one, check who is asking, score it, price it from the list, check your rules and reply. A person is asked only when it is time to negotiate.";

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
  name: "Autonomous sales desk (demo)",
  description: DESCRIPTION,
  url: URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  isPartOf: { "@type": "Organization", name: "Deeper Designs", url: "https://www.deeperdesigns.in" },
};

export default async function SalesDeskPage({ searchParams }: { searchParams: Promise<{ region?: string }> }) {
  const region = regionFor((await headers()).get("host"), (await searchParams).region, (await headers()).get(REGION_HEADER));
  const currency = region === "ae" ? "AED" : "INR";
  return (
    <main id="main" style={{ paddingTop: "120px" }}>
      <StructuredData data={LD} />
      <LabAnalytics system={SYSTEM.slug} />

      <LabHeader name={SYSTEM.name} title="Every enquiry answered. {serif}You only negotiate.{/serif}">
        <p>
          A packaging maker. Four enquiries arrive before eleven: a new buyer on WhatsApp, a vague form, a repeat order
          and a year-long contract. Six agents work each one the same way your best salesperson would. The owner is asked
          once, for the one decision that is actually theirs.
        </p>
      </LabHeader>

      <section style={{ padding: "56px 0 0" }}>
        <div className="container">
          <FlowStage
            nodes={SALES_NODES}
            edges={SALES_EDGES}
            captions={SALES_CAPTIONS}
            accent={SYSTEM.accent}
            title="How the sales desk works: enquiries feed six agents, agents answer the buyer and ask the owner only to negotiate"
          />
        </div>
      </section>

      <section style={{ padding: "var(--section-py) 0 0" }} id="try">
        <div className="container">
          <h2 className="lab-h2">Watch the desk work the morning. Then make the call it hands you.</h2>
          <p className="lab-sub">
            Pick any enquiry to watch it again. The contract at 10:31 stops for you: set the credit and the discount, and
            see the margin, the cost of the credit and the desk&rsquo;s read on winning move together.
          </p>
          <SalesDesk currency={currency} />
        </div>
      </section>

      <div className="container">
        <LabCTA
          system={SYSTEM.slug}
          heading="Your price list, your rules, your inbox. The first version in a few weeks."
          body="The free AI strategy audit is a proper working session. You tell us where enquiries arrive and where they get stuck, we tell you what the desk would answer on its own and what it should always bring to you."
        />
      </div>
    </main>
  );
}
