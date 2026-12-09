import PilotSection from "@/components/home/PilotSection";
import type { Metadata } from "next";
import AnishNote from "@/components/AnishNote";
import Link from "next/link";
import TrackedTierCTA from "./TrackedTierCTA";
import { StructuredData } from "@/components/StructuredData";
import { Blob, Ghost } from "@/components/brand/Surfaces";
import {
  AUDIT_CTA,
  AUDIT_PLAN_LINE,
  BUILD_FROM_AE,
  BUILD_FROM_IN,
  CARE_FROM_AE,
  CARE_FROM_IN,
  PILOT_CREDIT,
  PILOT_DAYS,
  PILOT_PRICE_AE,
  PILOT_PRICE_IN,
  REFUND_LINE,
  RETURN_LINE,
  SYSTEM_EXAMPLE_AE,
  SYSTEM_EXAMPLE_IN,
  SYSTEM_LINE,
} from "@/lib/offer";
import { ByRegion } from "@/components/Region";

export const metadata: Metadata = {
  title: "Services · Deeper Designs",
  description: "We study your business, find what is holding it back, and build the tools and AI systems that get you to your goal.",
  alternates: { canonical: "https://www.deeperdesigns.in/services" },
  openGraph: {
    title: "Services · Deeper Designs",
    description: "We study your business, find what is holding it back, and build the tools and AI systems that get you to your goal.",
    url: "https://www.deeperdesigns.in/services",
    siteName: "Deeper Designs",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: "Services · Deeper Designs" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Services · Deeper Designs",
    description: "We study your business, find what is holding it back, and build the tools and AI systems that get you to your goal.",
    images: ["/brand/og-deeperdesigns.png"],
  },
};

// v25.5: priceFrom carries the machine-readable number for the JSON-LD
// Offer. schema.org price must be a number, and the human label is not.
//
// v53 (Anish, 5 Dec 2026): the tiers no longer carry ranges. The prices
// are the ladder's: a paid pilot, then a build "from" price.
// Before: each tier showed a "Typical range".
// The bottom sits about 30% under our lowest real quote for that tier
// (From ₹25,000, ₹1L, ₹3L, ₹10L), so owners with raw ideas are not scared
// off; real quotes go up from there, never down. The top is the tier's
// existing upper figure.
// v47 (Anish, 2 Dec 2026): a UAE visitor sees each tier's typical range
// in dirhams, from the approved UAE list (lib/uae-prices.ts, option B):
// single tool = the working prototype range, custom build = the single
// system range, custom system = the /uae system card range, operational
// redesign = 30% under its AED 40,000 list price, as for every range.
// v53: the ladder. Prices are Anish's final set (5 Dec 2026).
const LADDER = [
  { name: "AI strategy audit", priceIn: "Free", priceAe: "Free", body: AUDIT_PLAN_LINE },
  {
    name: "Paid pilot",
    priceIn: `${PILOT_PRICE_IN}, ${PILOT_CREDIT}`,
    priceAe: `${PILOT_PRICE_AE}, ${PILOT_CREDIT}`,
    body: `One task, on your own accounts, working in ${PILOT_DAYS}, with one number we measure.`,
  },
  {
    name: "Build",
    priceIn: BUILD_FROM_IN,
    priceAe: BUILD_FROM_AE,
    body: "The system itself, at a fixed price agreed before we start. Built around how you work and connected to the tools you already run.",
  },
  {
    name: "Keep it running",
    priceIn: CARE_FROM_IN,
    priceAe: CARE_FROM_AE,
    body: "Support, updates, fixes and team training, month by month. Or we hand it over to your team.",
  },
];

const TIERS: {
  name: string;
  // The /audit?q= prefill for this tier's button (LeadForm AUDIT_QUESTIONS).
  slug: string;
  body: string;
  examples: string[];
  // v52.2 (review, 4 Dec 2026): a UAE visitor sees UAE examples beside the
  // dirham range, not GST quotes, challans and beat plans.
  examplesAe: string[];
}[] = [
  {
    name: "Single tool",
    slug: "tier-tool",
    body: "One agent or one tool that takes a single daily job off your plate: the reminders, the replies, or the day's numbers on one screen.",
    examples: [
      "A collections reminder system that chases every unpaid invoice on WhatsApp with the payment link included.",
      "A WhatsApp assistant that answers enquiries and books appointments while you sleep.",
      "An owner dashboard that pulls the day's revenue, orders and outstanding into one screen.",
    ],
    examplesAe: [
      "A collections reminder that chases each unpaid invoice on WhatsApp, with the payment link included.",
      "A WhatsApp assistant that answers property or clinic enquiries after hours and books the viewing or the appointment.",
      "An owner dashboard that puts the day's revenue, orders and outstanding on one screen, in dirhams.",
    ],
  },
  {
    name: "Custom build",
    slug: "tier-build",
    body: "One workflow built end to end around how you work, from the first input to the approved output, connected to the tools you already run.",
    examples: [
      "A quotation engine for a manufacturer: specification in, branded GST quote out in minutes, with approvals.",
      "A dealer ordering portal where your buyers see their own rates and credit limit and place orders themselves.",
      "A job-work tracker for material sent out and returned, with challans and conversion charges reconciled.",
    ],
    examplesAe: [
      "A quotation engine for a trading company: specification in, branded VAT quote out, with approvals.",
      "A buyer portal where your customers see their own rates and credit limit and place orders themselves.",
      "A viewing and document tracker for a brokerage: each lead, each viewing and each missing document in one place.",
    ],
  },
  {
    // Anish, 2 Dec 2026: custom systems are their own offer (was
    // "Multi-tool system"; same range and examples).
    name: "Custom system",
    slug: "tier-system",
    body: SYSTEM_LINE,
    examples: [
      "A distributor's order-to-cash: retailer ordering portal, dispatch tracking, scheme reconciliation and an owner dashboard, connected to the accounts.",
      "An exporter's document engine: shipping documents generated from data entered once, with obligation dates tracked.",
      "A field sales system with offline order booking, beat plans and a live view of what the team did today.",
    ],
    examplesAe: [
      "A trading company's order-to-cash: buyer ordering portal, delivery tracking, collections and an owner dashboard, connected to the accounts.",
      "An importer's document engine: shipping and customs documents generated from data entered once, with deadlines tracked.",
      "A brokerage's lead system: portal enquiries answered, viewings booked, documents chased, and a live view of what the team did today.",
    ],
  },
  {
    name: "Operational redesign",
    slug: "tier-redesign",
    body: "The systems a whole business runs on, rebuilt around how it actually works, from the first enquiry to the money in the bank.",
    examples: [
      "A manufacturer's enquiry-to-invoice: lead filter, quotation, production job cards, job-work challans, dispatch and collections, with the owner's numbers on one screen.",
      "A distributor's full stack: retailer ordering, secondary sales visibility, scheme reconciliation, collections and dispatch, connected to the accounts.",
      "A packaging unit's estimation-to-dispatch: per-job costing by material and wastage, a die library, scheduling and invoicing.",
    ],
    examplesAe: [
      "A trading group's enquiry-to-invoice: lead filter, quotation, purchase orders, delivery and collections, with the owner's numbers on one screen and invoice data ready for e-invoicing.",
      "A clinic group's front desk to accounts: bookings, reminders, follow-ups, billing and collections across branches, connected to the accounts.",
      "A logistics company's job-to-invoice: job costing, scheduling, proof of delivery and invoicing in one system.",
    ],
  },
];

// v18: emit a Service-typed JSON-LD entry per tier so each priced
// offering is independently indexable. ItemList wraps the four so
// Google reads them as a coherent product line.
const SERVICES_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: TIERS.map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: t.name,
      description: t.body,
      provider: {
        "@type": "Organization",
        name: "Deeper Designs",
        url: "https://www.deeperdesigns.in",
      },
      areaServed: ["IN", "AE"],
      // v25.5: a numeric lowPrice in a PriceSpecification, since these are
      // "from" figures and open-ended bands, not a single fixed price.
    },
  })),
};

export default function Services() {
  return (
    <main id="main" style={{ paddingTop: "120px", position: "relative", overflow: "hidden" }}>
      {/* v45: dd/studio atmosphere behind the page hero. */}
      <Blob tone="warm" style={{ width: 520, height: 520, right: -160, top: -140 }} />
      <Ghost text="systems" size="clamp(120px, 20vw, 300px)" style={{ top: 150 }} />
      <StructuredData data={SERVICES_LD} />
      <section style={{ padding: "80px 0 var(--section-py)" }}>
        <div className="container" style={{ maxWidth: "880px" }}>
          <p className="eyebrow" style={{ marginBottom: "24px" }}>SERVICES</p>
          <h1 style={{ fontSize: "var(--fs-display)", fontWeight: 500, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "32px" }}>
            What we build, and what it costs.
          </h1>
          <p style={{ fontSize: "21px", color: "var(--fg-muted)", lineHeight: 1.6 }}>
            We study your business, find what is holding it back, and build what gets you to your goal.
            <br />
            Start free, prove it on one task, then build. Every price is agreed in writing first.
          </p>
          <p style={{ fontSize: "18px", color: "var(--fg-muted)", lineHeight: 1.6, marginTop: 20 }}>
            Why not build it yourself? You can. What we add is responsibility: when something breaks, we own the fix, and
            your team keeps its time.
          </p>
          <p style={{ fontSize: "18px", color: "var(--fg-muted)", lineHeight: 1.6, marginTop: 12 }}>
            And the system is yours. It runs on your own accounts, so no single AI company or platform holds your
            business. Tools and prices will keep changing; we keep the system current, and you stay in control.
          </p>
        </div>
      </section>

      {/* v53 (Anish, 5 Dec 2026): the final offers, one ladder of four
          steps, with the prices. This is also how we work, so /process
          now lands here. */}
      <section id="how-we-work" style={{ padding: "0 0 var(--section-py)", scrollMarginTop: 80 }}>
        <div className="container">
          <h2 style={{ fontSize: "var(--fs-h2)", fontWeight: 500, lineHeight: 1.1, margin: "0 0 28px" }}>
            How it works, and what each step costs.
          </h2>
          <ol className="svc-ladder">
            {LADDER.map((l, i) => (
              <li key={l.name} className="dd-tile dd-glass">
                <p className="dd-label-sm" style={{ margin: "0 0 10px" }}>{`Step ${i + 1}`}</p>
                <h3>{l.name}</h3>
                <p className="svc-price">
                  <ByRegion india={l.priceIn} uae={l.priceAe} />
                </p>
                <p className="svc-body">{l.body}</p>
              </li>
            ))}
          </ol>
          <p style={{ fontSize: "17px", lineHeight: 1.6, color: "var(--fg)", margin: "28px 0 0", maxWidth: 760 }}>
            {REFUND_LINE} Whatever we build sits on your accounts and is yours to keep, and we train your team to run
            it.
          </p>
        </div>
        <style>{`
          .svc-ladder { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
          .svc-ladder li { padding: 28px 24px; }
          .svc-ladder h3 { font-size: 22px; font-weight: 600; letter-spacing: -0.02em; margin: 0 0 10px; }
          .svc-price { font-size: 20px; font-weight: 600; color: var(--lime); margin: 0 0 14px; line-height: 1.25; }
          .svc-body { font-size: 15px; line-height: 1.6; color: var(--fg-muted); margin: 0; }
          @media (max-width: 1023px) { .svc-ladder { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
          @media (max-width: 599px) { .svc-ladder { grid-template-columns: 1fr; } }
        `}</style>
      </section>

      {/* Anish, 2 Dec 2026 (B3): custom systems as their own offer, in his
          words, with one plain example per market. */}
      <section style={{ padding: "0 0 var(--section-py)" }}>
        <div className="container" style={{ maxWidth: "880px" }}>
          <p className="dd-label" style={{ marginBottom: "18px" }}>
            dd/os · custom systems
          </p>
          <h2 style={{ fontSize: "var(--fs-h2)", fontWeight: 500, lineHeight: 1.1, margin: "0 0 20px" }}>
            Custom systems are an offer of their own.
          </h2>
          <p style={{ fontSize: "20px", color: "var(--fg)", lineHeight: 1.55, margin: "0 0 32px", textWrap: "pretty" }}>
            {SYSTEM_LINE}
          </p>
          <div className="svc-sys-eg">
            <div className="dd-tile dd-glass">
              <p className="dd-label-sm" style={{ margin: "0 0 10px" }}>
                In India
              </p>
              <p style={{ fontSize: "16px", lineHeight: 1.6, margin: 0 }}>{SYSTEM_EXAMPLE_IN}</p>
            </div>
            <div className="dd-tile dd-glass ae-first">
              <p className="dd-label-sm" style={{ margin: "0 0 10px" }}>
                In the UAE
              </p>
              <p style={{ fontSize: "16px", lineHeight: 1.6, margin: 0 }}>{SYSTEM_EXAMPLE_AE}</p>
            </div>
          </div>
        </div>
        <style>{`
          .svc-sys-eg { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
          @media (max-width: 767px) { .svc-sys-eg { grid-template-columns: minmax(0, 1fr); } }
        `}</style>
      </section>

      {/* v52: the paid pilot, the first paid step, before the ranges. */}
      <PilotSection />

      <section style={{ padding: "var(--section-py) 0", background: "var(--bg-elev)" }}>
        <div className="container">
          {/* v35 part 3.1: what the price ladder is an alternative to,
              stated before the ladder itself. This is also the one place
              on the site where the pricing mechanic is named. */}
          <div style={{ maxWidth: "880px", marginBottom: "40px" }}>
            <p
              style={{
                fontSize: "18px",
                lineHeight: 1.65,
                color: "var(--fg-muted)",
                margin: "0 0 20px",
                textWrap: "pretty",
              }}
            >
              A lot of businesses run on a handful of subscriptions that each almost fit.
              <br />
              We build one system shaped to how the business runs. It connects to what works and replaces what does not.
              <br />
              One-time cost instead of monthly rent. Data that stays with you.
            </p>
            <p
              style={{
                fontSize: "18px",
                lineHeight: 1.65,
                color: "var(--fg)",
                margin: "0 0 40px",
              }}
            >
              One price, agreed in writing before we start. {RETURN_LINE}
            </p>
          </div>
          <div style={{ maxWidth: "880px", marginBottom: "40px" }}>
            <AnishNote
              text="These are the four sizes a build usually takes. We quote after a working session: one fixed price, in writing."
              align="left"
              variant="margin"
            />
          </div>
          <div style={{ clear: "both", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1px", background: "var(--border)", border: "1px solid var(--border)" }}>
            {TIERS.map(t => (
              <div key={t.name} style={{ background: "var(--bg)", padding: "48px 32px" }}>
                <h3 style={{ fontSize: "var(--fs-h3)", fontWeight: 500, marginBottom: "12px" }}>{t.name}</h3>
                <p style={{ fontSize: "15px", color: "var(--fg-muted)", lineHeight: 1.6 }}>{t.body}</p>
                <p style={{
                  fontFamily: "var(--font-geist-mono), ui-monospace, monospace",
                  fontSize: "11px",
                  fontWeight: 500,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  // F2: was --dd-text-faint (#3A3A48, ~1.7:1 on near-black, AA fail). Lifted.
                  color: "var(--dd-eyebrow-on-dark)",
                  marginTop: "24px",
                  marginBottom: "10px",
                }}>
                  Examples
                </p>
                {([["r-in", t.examples], ["r-ae", t.examplesAe]] as const).map(([cls, list]) => (
                  <ul key={cls} className={cls} style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {list.map(ex => (
                      <li
                        key={ex}
                        style={{
                          fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                          fontSize: "14px",
                          color: "var(--dd-text-mid)",
                          lineHeight: 1.6,
                          marginBottom: "4px",
                        }}
                      >
                        ·&nbsp;{ex}
                      </li>
                    ))}
                  </ul>
                ))}
                <TrackedTierCTA tierName={t.name} tierPriceBand={BUILD_FROM_IN} tierSlug={t.slug} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "var(--section-py) 0" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "880px" }}>
          <h2 style={{ fontSize: "var(--fs-h1)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "32px" }}>
            What could you build next?
          </h2>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            {/* v52: /#gallery was retired in v37 and went nowhere; the Systems
                Lab is where ideas can be tried. The next step is the audit. */}
            <Link href="/lab" className="btn-outline">Try a working system</Link>
            <Link href="/audit" className="btn-whatsapp">{AUDIT_CTA}</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
