import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import FlowStage, { type FlowEdge, type FlowNode } from "@/components/lab/FlowStage";
import { renderSerif } from "@/components/industry/text";
import { StructuredData } from "@/components/StructuredData";
import { isUaeHost, IN_ORIGIN, UAE_ORIGIN } from "@/lib/region";
import { UAE_PRICES, UAE_PRICES_APPROVED } from "@/lib/uae-prices";
import { AuditButton, CallButton, LabLink, WhatsAppLink } from "./UaeLinks";

// v39: the UAE home. Served at the root of deeperdesigns.studio by the
// proxy rewrite, and reachable at /uae on the India site for previews.
// Indexable only on the .studio host and only once the AED price list is
// approved; everywhere else it is noindex, so nothing half-ready ranks.

const TITLE = "Deeper Designs · AI systems for UAE businesses";
const DESCRIPTION =
  "Ready-made agents do one task. We build the system they work in: connected to your WhatsApp, CRM, accounts and approvals, with your data in your control. Free AI audit, fixed prices in dirhams.";

export async function generateMetadata(): Promise<Metadata> {
  const live = isUaeHost((await headers()).get("host")) && UAE_PRICES_APPROVED;
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: live ? { index: true, follow: true } : { index: false, follow: false },
    alternates: {
      canonical: `${UAE_ORIGIN}/`,
      languages: { "en-AE": `${UAE_ORIGIN}/`, "en-IN": `${IN_ORIGIN}/` },
    },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${UAE_ORIGIN}/`,
      siteName: "Deeper Designs",
      images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: TITLE }],
      type: "website",
    },
  };
}

const LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Deeper Designs",
  url: `${UAE_ORIGIN}/`,
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  telephone: "+971586268178",
  description: DESCRIPTION,
};

// The flow under the hero: what a business already runs, including a
// Chamber agent, feeding the system we build, which briefs its people.
const NODES: FlowNode[] = [
  { id: "wa", label: "WhatsApp", sub: "enquiries and orders", col: 0 },
  { id: "crm", label: "CRM", sub: "leads and customers", col: 0 },
  { id: "books", label: "Accounts", sub: "invoices and ledgers", col: 0 },
  { id: "hub", label: "Chamber agent", sub: "one ready-made task", col: 0 },
  { id: "sales", label: "Sales desk", col: 1 },
  { id: "match", label: "Invoice matcher", col: 1 },
  { id: "gate", label: "Approval gate", col: 1 },
  { id: "owner", label: "Owner", sub: "one morning brief", col: 2 },
  { id: "team", label: "Sales team", sub: "warm leads only", col: 2 },
  { id: "acc", label: "Accounts", sub: "exceptions only", col: 2 },
];
const EDGES: FlowEdge[] = [
  { from: "wa", to: "sales", delay: 0 },
  { from: "crm", to: "sales", delay: 1.1 },
  { from: "hub", to: "sales", delay: 2.0 },
  { from: "books", to: "match", delay: 0.5 },
  { from: "hub", to: "match", delay: 1.5 },
  { from: "sales", to: "gate", delay: 2.4 },
  { from: "match", to: "gate", delay: 0.9 },
  { from: "sales", to: "team", delay: 1.7 },
  { from: "gate", to: "owner", delay: 0.3 },
  { from: "match", to: "acc", delay: 2.2 },
  { from: "gate", to: "acc", delay: 1.3 },
];

const WHY_NOW = [
  {
    date: "26 October 2026",
    text: "Dubai Chambers opened the Chamber AI Hub: 22 ready-made agents for compliance, procurement, operations, finance, sales, HR and logistics.",
    source: "Entrepreneur Middle East",
    href: "https://mena.entrepreneur.com/business-news/dubai-chambers-unveils-worlds-first-chamber-led-agentic-ai-marketplace",
  },
  {
    date: "27 November 2026",
    text: "The UAE launched a national agentic AI project, aiming to move nearly half of federal operations onto agents within two years.",
    source: "N Globe",
    href: "https://nglobenews.com/en/article/uae-national-agentic-ai-project-80000-workers-2026-11-27",
  },
  {
    date: "31 March 2027",
    text: "Businesses under AED 50 million in revenue must appoint an e-invoicing provider, then go live on 1 July 2027.",
    source: "BDO",
    href: "https://www.bdo.global/en-gb/insights/tax/indirect-tax/united-arab-emirates-e-invoicing-the-regulatory-build-out-and-the-road-ahead",
  },
];

const COMPARE = [
  { row: "Where it sits", theirs: "Next to your business, waiting to be fed", ours: "Inside it, connected to your WhatsApp, CRM and accounts" },
  { row: "Whose rules", theirs: "The platform's defaults", ours: "Your rules, your approvals, your price list" },
  { row: "Your data", theirs: "Where the platform keeps it", ours: "With you, and every system can switch AI providers" },
  { row: "When something breaks", theirs: "A support queue", ours: "A written protocol for every block, and a person who answers" },
  { row: "What it costs", theirs: "Free credits, then usage packages", ours: "A fixed price in dirhams, agreed before we start" },
];

const EINVOICE = [
  { when: "Now", what: "Readiness check: where your invoice data lives, what is missing, and what will break." },
  { when: "By 31 March 2027", what: "A provider appointed, your accounts and invoicing connected, test invoices flowing." },
  { when: "1 July 2027", what: "Live, with nobody re-typing an invoice." },
];

export default async function UaeHome() {
  return (
    <main id="main" className="uae" style={{ paddingTop: "120px" }}>
      <StructuredData data={LD} />

      {/* Hero */}
      <section className="uae-hero">
        <div className="container">
          <p className="uae-place mono">Dubai and Delhi</p>
          <h1 className="uae-h1">
            {renderSerif("Ready-made agents do one task. {serif}We build the system they work in.{/serif}")}
          </h1>
          <p className="uae-lead">
            Every business in Dubai is being told to adopt AI agents. We connect them to your WhatsApp, your CRM, your
            accounts and your approvals, so they work the way your business already runs, and your data stays in
            your control.
          </p>
          <div className="uae-actions">
            <AuditButton />
            <CallButton />
          </div>
          <p className="uae-fine">
            A working prototype in as little as seven days. A fixed price in dirhams, agreed in writing before we
            start.
          </p>
          <p className="uae-fine uae-fine-link">
            <WhatsAppLink />
          </p>
          <div className="uae-stage">
            <FlowStage
              nodes={NODES}
              edges={EDGES}
              accent="#7C6CFF"
              captions={["What you already run", "The system we build", "Your people"]}
              title="A Chamber agent and your existing tools feed the system we build, which briefs your people"
            />
          </div>
        </div>
      </section>

      {/* Why now */}
      <section className="uae-section">
        <div className="container">
          <h2 className="uae-h2">{renderSerif("The push is real. {serif}So is the deadline.{/serif}")}</h2>
          <ol className="uae-dates">
            {WHY_NOW.map((w) => (
              <li key={w.date}>
                <p className="uae-date">{w.date}</p>
                <p className="uae-date-text">{w.text}</p>
                <a className="uae-source" href={w.href} target="_blank" rel="noopener noreferrer">
                  Source: {w.source}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Their agents, our layer */}
      <section className="uae-section">
        <div className="container">
          <h2 className="uae-h2">
            {renderSerif("Use their agents for the generic work. {serif}Call us for the work that makes you money.{/serif}")}
          </h2>
          <div className="uae-table-wrap">
            <table className="uae-table">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Question</span></th>
                  <th scope="col">A ready-made agent</th>
                  <th scope="col">The system we build</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((c) => (
                  <tr key={c.row}>
                    <th scope="row">{c.row}</th>
                    <td>{c.theirs}</td>
                    <td>{c.ours}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="uae-package">
            <h3>Chamber AI Hub setup, plus the custom layer</h3>
            <p>
              We set up the Chamber agents you need on your own data, then build the part that is specific to how you
              sell, buy and get paid. Their agents do the generic tasks; the layer connects them to the rest of the
              business.
            </p>
          </div>
        </div>
      </section>

      {/* E-invoicing */}
      <section className="uae-section">
        <div className="container">
          <h2 className="uae-h2">{renderSerif("E-invoicing is a systems job {serif}with a fixed date.{/serif}")}</h2>
          <p className="uae-body">
            Under the UAE mandate, a business under AED 50 million in revenue appoints an accredited provider by 31
            March 2027 and goes live on 1 July 2027. The provider sends the invoices. Getting your invoicing,
            accounting and customer data clean and connected before then is the work, and that is what we do. We are
            not a provider; we get you ready for one.
          </p>
          <ol className="uae-timeline">
            {EINVOICE.map((e) => (
              <li key={e.when}>
                <p className="uae-when">{e.when}</p>
                <p className="uae-what">{e.what}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Lab */}
      <section className="uae-section">
        <div className="container">
          <div className="uae-lab">
            <div>
              <h2 className="uae-h2">Try a system before you call us.</h2>
              <p className="uae-body">
                The demand and cash forecaster puts the next ninety days of sales, stock and cash on one screen. Make
                a supplier late or land a big order and watch it re-plan, in dirhams. Simulated numbers, real logic.
              </p>
            </div>
            <LabLink />
          </div>
        </div>
      </section>

      {/* Prices */}
      <section className="uae-section" id="prices">
        <div className="container">
          <h2 className="uae-h2">{renderSerif("Fixed prices, {serif}in dirhams.{/serif}")}</h2>
          <p className="uae-body">A fraction of a Dubai agency quote, and agreed in writing before we start.</p>
          <ul className="uae-prices">
            {UAE_PRICES.map((p) => (
              <li key={p.name}>
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.body}</p>
                </div>
                <p className="uae-price">{p.price}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Control and founder */}
      <section className="uae-section">
        <div className="container uae-founder">
          <div className="uae-founder-photo">
            <Image
              src="/images/about/anish-modi.webp"
              alt="Anish Modi, founder of Deeper Designs"
              width={480}
              height={600}
              sizes="(max-width: 767px) 60vw, 320px"
            />
          </div>
          <div>
            <h2 className="uae-h2">{renderSerif("Founder-led, {serif}from Dubai and Delhi.{/serif}")}</h2>
            <p className="uae-body">
              Anish Modi has spent a decade in business strategy. He is in every engagement, from the first call to
              the system running.
            </p>
            <ul className="uae-control">
              <li>Your data stays with you.</li>
              <li>Every system can switch AI providers.</li>
              <li>Every block comes with a written protocol.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="uae-section uae-close">
        <div className="container">
          <h2 className="uae-h2">{renderSerif("Start with the free AI audit. {serif}A number, not a pitch.{/serif}")}</h2>
          <p className="uae-body">
            Thirty minutes. You tell us what you want to improve; we tell you which number to move first and what it
            would take to build the system around how you already work. If building will not pay for itself, we say
            so.
          </p>
          <div className="uae-actions">
            <AuditButton label="Book your free AI audit" />
            <CallButton />
          </div>
        </div>
      </section>

      <style>{`
        .uae { --uae-gold: #C9921F; }
        .uae-hero { padding: 40px 0 0; }
        .uae-place {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--fg-dim);
          margin: 0 0 24px;
        }
        .uae-h1 {
          font-size: var(--fs-display);
          font-weight: 500;
          line-height: 1.02;
          letter-spacing: -0.025em;
          max-width: 1040px;
          margin: 0 0 28px;
        }
        .uae-lead { font-size: 19px; line-height: 1.6; color: var(--fg-muted); max-width: 720px; margin: 0 0 32px; }
        .uae-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .uae-fine { font-size: 14px; line-height: 1.6; color: var(--fg-dim); margin: 18px 0 0; max-width: 720px; }
        .uae-text-link { color: var(--accent); }
        .uae-fine-link { margin-top: 8px; }
        .uae-stage { margin-top: 64px; }

        .uae-section { padding: var(--section-py) 0 0; }
        .uae-h2 { font-size: var(--fs-h2); font-weight: 500; letter-spacing: -0.02em; line-height: 1.12; margin: 0 0 20px; max-width: 900px; }
        .uae-body { font-size: 17px; line-height: 1.65; color: var(--fg-muted); max-width: 720px; margin: 0 0 32px; }

        .uae-dates { list-style: none; margin: 32px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 14px; overflow: hidden; }
        .uae-dates li { background: var(--bg-elev); padding: 28px 24px; display: flex; flex-direction: column; gap: 12px; }
        .uae-date { font-size: 28px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; margin: 0; color: var(--fg); }
        .uae-dates li:last-child .uae-date { color: var(--uae-gold); }
        .uae-date-text { font-size: 15px; line-height: 1.55; color: var(--fg-muted); margin: 0; flex: 1; }
        .uae-source { font-size: 12px; color: var(--fg-dim); text-decoration: underline; text-underline-offset: 3px; }

        .uae-table-wrap { overflow-x: auto; margin-top: 24px; }
        .uae-table { width: 100%; border-collapse: collapse; min-width: 640px; }
        .uae-table th, .uae-table td { text-align: left; padding: 16px 18px; border-bottom: 1px solid var(--border); font-size: 15px; line-height: 1.5; vertical-align: top; }
        .uae-table thead th { font-size: 13px; font-weight: 500; color: var(--fg-muted); border-bottom: 1px solid var(--border-strong); }
        .uae-table thead th:last-child { color: var(--accent); }
        .uae-table tbody th { font-weight: 500; color: var(--fg); width: 22%; }
        .uae-table td { color: var(--fg-muted); }
        .uae-table td:last-child { color: var(--fg); background: rgba(124,108,255,0.05); }
        .uae-package { margin-top: 32px; padding: 28px; border: 1px solid var(--border); border-left: 3px solid var(--accent); border-radius: 14px; background: var(--bg-elev); max-width: 860px; }
        .uae-package h3 { font-size: 20px; font-weight: 500; margin: 0 0 10px; }
        .uae-package p { font-size: 15px; line-height: 1.6; color: var(--fg-muted); margin: 0; }

        .uae-timeline { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; position: relative; }
        .uae-timeline li { border-top: 2px solid var(--border-strong); padding-top: 18px; }
        .uae-timeline li:nth-child(2) { border-top-color: var(--uae-gold); }
        .uae-when { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; color: var(--fg); margin: 0 0 8px; }
        .uae-what { font-size: 15px; line-height: 1.55; color: var(--fg-muted); margin: 0; }

        .uae-lab { display: flex; justify-content: space-between; align-items: center; gap: 32px; flex-wrap: wrap; padding: 36px; border: 1px solid var(--border); border-left: 3px solid var(--uae-gold); border-radius: 16px; background: var(--bg-elev); }
        .uae-lab .uae-body { margin-bottom: 0; }

        .uae-prices { list-style: none; margin: 0; padding: 0; border-top: 1px solid var(--border); }
        .uae-prices li { display: grid; grid-template-columns: 1fr auto; gap: 32px; padding: 20px 0; border-bottom: 1px solid var(--border); align-items: baseline; }
        .uae-prices h3 { font-size: 18px; font-weight: 500; margin: 0 0 4px; }
        .uae-prices p { font-size: 14px; line-height: 1.55; color: var(--fg-muted); margin: 0; max-width: 620px; }
        .uae-price { font-size: 18px !important; font-weight: 500; color: var(--uae-gold) !important; white-space: nowrap; text-align: right; }

        .uae-founder { display: grid; grid-template-columns: 320px 1fr; gap: 48px; align-items: center; }
        .uae-founder-photo img { width: 100%; height: auto; border-radius: 14px; display: block; filter: grayscale(1); }
        .uae-control { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
        .uae-control li { font-size: 16px; color: var(--fg); padding-left: 18px; position: relative; }
        .uae-control li::before { content: ""; position: absolute; left: 0; top: 0.6em; width: 8px; height: 2px; background: var(--accent); }

        .uae-close { padding-bottom: 40px; }
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0; }

        @media (max-width: 1023px) {
          .uae-dates, .uae-timeline { grid-template-columns: 1fr; }
          .uae-founder { grid-template-columns: 1fr; }
          .uae-founder-photo { max-width: 280px; }
        }
        @media (max-width: 639px) {
          .uae-prices li { grid-template-columns: 1fr; gap: 8px; }
          .uae-price { text-align: left; }
          .uae-lab { padding: 24px; }
        }
      `}</style>
    </main>
  );
}
