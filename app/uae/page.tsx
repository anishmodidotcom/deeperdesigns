import type { Metadata } from "next";
import { headers } from "next/headers";
import Image from "next/image";
import AgentShelf from "@/components/system/AgentShelf";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import { renderSerif } from "@/components/industry/text";
import { Blob, Ghost, Strip } from "@/components/brand/Surfaces";
import KpiCards from "@/components/brand/KpiCards";
import { StructuredData } from "@/components/StructuredData";
import { AGENT_GROUPS_AE, AGENT_SEGMENTS_AE } from "@/lib/agents";
import { isInHost, isUaeHost, IN_ORIGIN, UAE_DOMAIN_LIVE, UAE_ORIGIN } from "@/lib/region";
import {
  UAE_PRICES_APPROVED,
  UAE_QUOTE_LINE,
  UAE_SITE_PRICES,
  UAE_SYSTEM_RANGE,
} from "@/lib/uae-prices";
import { SYSTEM_EXAMPLE_AE, SYSTEM_LINE } from "@/lib/offer";
import { AuditButton, LabLink, WhatsAppLink } from "./UaeLinks";

// v39: the UAE home. Served at the root of deeperdesigns.studio by the
// proxy rewrite, and reachable at /uae on the India site for previews.
// Indexable only on the .studio host and only once the AED price list is
// approved; everywhere else it is noindex, so nothing half-ready ranks.

const TITLE = "Deeper Designs · AI systems for UAE businesses";
const DESCRIPTION =
  "Ready-made agents do one task. We build the system they work in: connected to your WhatsApp, CRM, accounts and approvals, with your data in your control. Free AI audit, fixed prices in dirhams.";

// v46: deeperdesigns.studio now sends its root here with a 308, so the
// one home of this page is deeperdesigns.in/uae. The canonical and the
// en-AE alternate point there, and the page is indexable on that home
// once the AED prices are approved.
const HOME = UAE_DOMAIN_LIVE ? `${UAE_ORIGIN}/` : `${IN_ORIGIN}/uae`;

export async function generateMetadata(): Promise<Metadata> {
  const host = (await headers()).get("host");
  const onHome = UAE_DOMAIN_LIVE ? isUaeHost(host) : isInHost(host);
  const live = onHome && UAE_PRICES_APPROVED;
  return {
    title: TITLE,
    description: DESCRIPTION,
    robots: live ? { index: true, follow: true } : { index: false, follow: false },
    alternates: {
      canonical: HOME,
      languages: { "en-AE": HOME, "en-IN": `${IN_ORIGIN}/` },
    },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: HOME,
      siteName: "Deeper Designs",
      images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: TITLE }],
      type: "website",
    },
    // v51: without its own twitter block this page inherited the root
    // layout's "Custom tools for Indian businesses" card.
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: DESCRIPTION,
      images: ["/brand/og-deeperdesigns.png"],
    },
  };
}

const LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Deeper Designs",
  url: HOME,
  areaServed: { "@type": "Country", name: "United Arab Emirates" },
  telephone: "+971586268178",
  description: DESCRIPTION,
};

// v40: the hero map. What a business already runs, a Chamber agent
// included, feeding one system with named agents inside it, which hands
// each result to the person who needs it. Built on the Dubai playbook:
// one system, many agents, and the owner's approval points.
const TOOLS: MapNode[] = [
  { id: "wa", label: "WhatsApp", sub: "enquiries, orders" },
  { id: "crm", label: "CRM", sub: "leads, customers" },
  { id: "hub", label: "Chamber agent", sub: "one ready-made task" },
  { id: "acc", label: "Accounts", sub: "invoices, ledgers" },
  { id: "bank", label: "Bank", sub: "payments in" },
];
const AGENTS: MapNode[] = [
  { id: "frontdesk", label: "WhatsApp Front Desk" },
  { id: "score", label: "Lead Scorer" },
  { id: "proposal", label: "Proposal Writer" },
  { id: "approve", label: "Approval Desk" },
  { id: "match", label: "Invoice Matcher" },
  { id: "collect", label: "Collections Chaser" },
  { id: "einv", label: "E-invoice Readiness Check" },
  { id: "brief", label: "Owner's Morning Brief" },
];
const PEOPLE: MapNode[] = [
  { id: "sales", label: "Sales team", sub: "warm leads only" },
  { id: "owner", label: "Owner", sub: "one morning brief" },
  { id: "accounts", label: "Accounts", sub: "exceptions only" },
];
const ROUTES: MapRoute[] = [
  { from: "wa", via: ["frontdesk"], to: "sales", status: "done", action: "Answered a new enquiry after hours and booked a call for sales." },
  { from: "crm", via: ["score"], to: "sales", status: "done", action: "Moved a returning buyer to the top of today's call list." },
  { from: "crm", via: ["proposal", "approve"], to: "owner", status: "waiting", action: "Holding a proposal below your margin floor until you approve it." },
  { from: "hub", via: ["match"], to: "accounts", status: "done", action: "Matched a supplier invoice from the Chamber agent to its purchase order." },
  { from: "acc", via: ["collect"], to: "accounts", status: "flagged", action: "Sent reminders on overdue invoices and flagged one dispute for accounts." },
  { from: "acc", via: ["einv"], to: "owner", status: "flagged", action: "Found invoices missing a TRN, ahead of the e-invoicing go-live." },
  { from: "bank", via: ["brief"], to: "owner", status: "done", action: "Sent the morning brief: cash, orders and what needs you today." },
];

// v40: the four ways in, from the playbook's segments. Each headline is a
// line from the Dubai copy bank.
const DOORS = [
  {
    title: "You already pay for AI. Now make it run something.",
    body: "29% of UAE businesses pay for at least one AI tool. Most of it is a chat window someone opens when they remember. We connect it to your WhatsApp, CRM and accounts, so it does the work by itself.",
    source: { label: "Pemo SME Spend Index, Q3 2026", href: "https://menafn.com/1111963407/The-UAEs-AI-Adoption-Is-A-World-Record-Paying-For-It-Is-Another-Story" },
  },
  {
    title: "Hearing about agents every week? Start with one system, and see how it pays you back.",
    body: "Real estate, professional services, trading, clinics, logistics, retail and F&B. The free AI audit finds the first build worth doing, and tells you if there is none yet.",
  },
  {
    title: "Your invoices, accounts and payments, finally talking to each other, before 1 July 2027.",
    body: "Not thinking about AI at all? E-invoicing is the reason to connect what you already run. Appoint a provider by 31 March 2027; go live on 1 July 2027.",
    link: { label: "See the e-invoicing plan", href: "#einvoicing" },
  },
  {
    title: "Half your team in Dubai, half in India? One system for both.",
    body: "We work from Dubai and Delhi. One system for both offices, both currencies and both sets of suppliers.",
  },
];

// v40: why ready-made agents stall. Sourced, and fair: nothing here names
// a provider.
const STALL = [
  {
    stat: "Over 40%",
    text: "of agentic AI projects will be cancelled by the end of 2027, for rising costs, unclear value or weak risk controls.",
    source: { label: "Gartner, June 2025", href: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027" },
  },
  {
    stat: "27%",
    text: "of the 957 applications an enterprise runs on average are connected to each other.",
    source: { label: "MuleSoft Connectivity Benchmark, 2026", href: "https://www.salesforce.com/news/stories/connectivity-report-announcement-2026/" },
  },
  {
    stat: "About 130",
    text: "of the thousands of vendors selling agentic AI are the real thing, by Gartner's estimate. The rest are rebranded chatbots and automation.",
    source: { label: "Gartner, June 2025", href: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027" },
  },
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
  { row: "How much it does", theirs: "One task per agent", ours: "Many agents in one system, handing work to each other" },
  { row: "Where it sits", theirs: "Next to your business, waiting to be fed", ours: "Inside it, connected to your WhatsApp, CRM and accounts" },
  { row: "Whose rules", theirs: "The platform's defaults", ours: "Your rules, your approvals, your price list" },
  { row: "Your data", theirs: "Hosted by the platform", ours: "In your own accounts. Every system can switch AI providers" },
  { row: "When something breaks", theirs: "A support queue", ours: "A written protocol for every block, and a person who answers" },
  { row: "What it costs", theirs: "Free credits, then usage packages", ours: "A fixed price in dirhams, agreed in writing before we start" },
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
        {/* v45: dd/studio atmosphere and the floating chart card (Sample data). */}
        <Blob tone="warm" style={{ width: 560, height: 560, right: -140, top: -160 }} />
        <Ghost text="systems" size="clamp(160px, 23vw, 330px)" style={{ top: 120 }} />
        <div className="container" style={{ position: "relative" }}>
          <div className="uae-hero-grid">
          <div className="uae-hero-copy">
          <p className="uae-place mono">
            Dubai and Delhi ·{" "}
            <span lang="ar" dir="rtl" className="uae-ar">
              أهلاً وسهلاً
            </span>
          </p>
          <h1 className="uae-h1">
            {renderSerif("Ready-made agents do one task. {serif}We build the system they work in.{/serif}")}
          </h1>
          <p className="uae-lead">
            Every business in Dubai is being told to adopt AI agents. We build one system around how yours already
            runs, with many agents inside it, connected to your WhatsApp, your CRM, your accounts and your approval
            rules.
          </p>
          {/* v47.1: no Call button (Anish, 2 Dec 2026). The audit form and
              WhatsApp are the ways in. */}
          <div className="uae-actions">
            <AuditButton />
          </div>
          <p className="uae-fine">
            A working prototype in as little as seven days. Fixed price. You own it. No meter running.
          </p>
          <p className="uae-fine uae-fine-link">
            <WhatsAppLink />
          </p>
          {/* v47: a little Arabic, in the right places: the welcome above
              and the offer here. */}
          <p className="uae-fine">
            <span lang="ar" dir="rtl">
              تدقيق مجاني بالذكاء الاصطناعي لمدة ٣٠ دقيقة
            </span>
          </p>
          </div>
          <div className="uae-hero-card">
            {/* v47: the same three owner KPIs as the India home. */}
            <KpiCards />
          </div>
          </div>
          <div className="uae-stage">
            <SystemMap
              tools={TOOLS}
              agents={AGENTS}
              people={PEOPLE}
              routes={ROUTES}
              title="Work moves from WhatsApp, the CRM, a Chamber agent, the accounts and the bank, through named agents in one system, to the sales team, the owner and accounts. A proposal below the margin floor waits for the owner."
              towerNote="A demo. The activity is simulated and no real business is shown."
            />
          </div>
        </div>
      </section>

      {/* v45: the lime strip, straight after the hero. */}
      <Strip items={["Strategy before software", "Fixed price", "You own the system", "One business OS"]} />

      {/* Four ways in */}
      <section className="uae-section">
        <div className="container">
          <h2 className="uae-h2 sd-rise">{renderSerif("Wherever you are with AI, {serif}there is a first system worth building.{/serif}")}</h2>
          <ul className="uae-doors">
            {DOORS.map((d) => (
              <li key={d.title}>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
                {d.source ? (
                  <a className="uae-source" href={d.source.href} target="_blank" rel="noopener noreferrer">
                    Source: {d.source.label}
                  </a>
                ) : null}
                {d.link ? (
                  <a className="uae-door-link" href={d.link.href}>
                    {d.link.label}
                  </a>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why now */}
      <section className="uae-section">
        <div className="container">
          <h2 className="uae-h2 sd-rise">{renderSerif("The push is real. {serif}So is the deadline.{/serif}")}</h2>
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

      {/* Why agents stall, and their agents with our layer */}
      <section className="uae-section">
        <div className="container">
          <h2 className="uae-h2 sd-rise">
            {renderSerif("Most agent projects die for one reason: {serif}nobody connected them to the business.{/serif}")}
          </h2>
          <ul className="uae-stall">
            {STALL.map((f) => (
              <li key={f.stat}>
                <p className="uae-stall-stat">{f.stat}</p>
                <p className="uae-stall-text">{f.text}</p>
                <a className="uae-source" href={f.source.href} target="_blank" rel="noopener noreferrer">
                  Source: {f.source.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="uae-pull">Rent an agent and it waits to be fed. Build a system and it runs.</p>
          <h3 className="uae-h3">
            {renderSerif("Use their agents for the generic work. {serif}Bring us the work that makes you money.{/serif}")}
          </h3>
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

      {/* Agents as features */}
      <section className="uae-section">
        <div className="container">
          <h2 className="uae-h2 sd-rise">
            {renderSerif("Many agents. One system. {serif}Built around how your business already runs.{/serif}")}
          </h2>
          <p className="uae-body">
            Every agent is a feature of one system built for your business. They read the same data, hand work to each
            other, and stop at your approval points. Tap a name to see what it does.
          </p>
          <AgentShelf groups={AGENT_GROUPS_AE} />
          <h3 className="uae-h3 uae-h3-gap">By kind of business</h3>
          <AgentShelf groups={AGENT_SEGMENTS_AE} accent="#FF6D31" />
        </div>
      </section>

      {/* E-invoicing */}
      <section className="uae-section" id="einvoicing">
        <div className="container">
          <h2 className="uae-h2 sd-rise">{renderSerif("E-invoicing is a systems job {serif}with a fixed date.{/serif}")}</h2>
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
              <h2 className="uae-h2">Try a system before you talk to us.</h2>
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
          <h2 className="uae-h2">{renderSerif("Typical ranges, {serif}in dirhams.{/serif}")}</h2>
          <p className="uae-body">A fraction of a Dubai agency quote, and agreed in writing before we start.</p>
          {/* Anish, 2 Dec 2026 (B3): custom systems as their own offer, with
              the typical range he approved. */}
          <div className="uae-system dd-glass">
            <p className="dd-label-sm">Custom system</p>
            <p className="uae-system-line">{SYSTEM_LINE}</p>
            <p className="uae-system-eg">{SYSTEM_EXAMPLE_AE}</p>
            <div>
              <p className="dd-label-sm uae-range">Typical range</p>
              <p className="uae-price">{UAE_SYSTEM_RANGE}</p>
            </div>
          </div>
          {/* The site shows three typical ranges (Anish, 2 Dec 2026); the
              full list is for proposals (lib/uae-prices.ts). */}
          <ul className="uae-prices">
            {UAE_SITE_PRICES.map((p) => (
              <li key={p.name}>
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.body}</p>
                </div>
                <div>
                  <p className="dd-label-sm uae-range">Typical range</p>
                  <p className="uae-price">{p.price}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="uae-quote">{UAE_QUOTE_LINE}</p>
        </div>
      </section>

      {/* Control and founder */}
      <section className="uae-section">
        <div className="container uae-founder">
          <div className="uae-founder-photo">
            <Image
              src="/images/about/anish-modi-studio.webp"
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
            <p className="uae-pull uae-pull-tight">Strategy first. Sometimes the honest answer is: do not build anything yet.</p>
            <ul className="uae-control">
              <li>Your data stays in your accounts.</li>
              <li>Every system can switch AI providers.</li>
              <li>Every block comes with a written protocol.</li>
              <li>You own the code and the data.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="uae-section uae-close">
        <div className="container">
          <h2 className="uae-h2">{renderSerif("Start with the free AI audit. {serif}A number, not a pitch.{/serif}")}</h2>
          <p className="uae-body">
            Thirty minutes. The person who builds it is on the call. You tell us what you want to improve; we tell you
            which number to move first and what it would take. Every quote shows how the system pays you back: lower costs, better margins or more revenue.
          </p>
          <div className="uae-actions">
            <AuditButton label="Book your free AI audit" />
          </div>
          <p className="uae-fine uae-fine-link">
            <WhatsAppLink />
          </p>
        </div>
      </section>

      <style>{`
        .uae { --uae-gold: var(--tangerine); }
        .uae-hero { position: relative; overflow: hidden; padding: 40px 0 0; }
        .uae-hero-grid { display: flex; flex-wrap: wrap; align-items: center; gap: 40px; }
        .uae-hero-copy { flex: 1 1 680px; min-width: 0; }
        .uae-hero-card { flex: 1 1 400px; min-width: 0; max-width: 500px; }
        @media (max-width: 767px) { .uae-hero-card { flex-basis: 100%; max-width: none; } }
        .uae-place {
          font-size: 11px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: var(--fg-dim);
          margin: 0 0 24px;
        }
        .uae-h1 {
          font-size: clamp(44px, 5.4vw, 80px);
          font-weight: 700;
          line-height: 0.98;
          letter-spacing: -0.055em;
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
        .uae-h2 { font-size: var(--fs-h1); margin: 0 0 20px; max-width: 1000px; }
        .uae-body { font-size: 17px; line-height: 1.65; color: var(--fg-muted); max-width: 720px; margin: 0 0 32px; }

        .uae-dates { list-style: none; margin: 32px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
        .uae-dates li { background: var(--tile-75); border: 1px solid var(--line); border-radius: var(--radius-tile); padding: 28px; display: flex; flex-direction: column; gap: 12px; }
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
        .uae-table td:last-child { color: var(--fg); background: rgba(0, 191, 255,0.05); }
        .uae-package { margin-top: 32px; padding: 28px; border: 1px solid var(--line-glass); border-radius: var(--radius-tile); background: linear-gradient(135deg, var(--glass-top), var(--glass-bottom)); box-shadow: var(--shadow-glass); max-width: 860px; }
        .uae-package h3 { font-size: 20px; font-weight: 500; margin: 0 0 10px; }
        .uae-package p { font-size: 15px; line-height: 1.6; color: var(--fg-muted); margin: 0; }

        .uae-timeline { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; position: relative; }
        .uae-timeline li { border-top: 2px solid var(--border-strong); padding-top: 18px; }
        .uae-timeline li:nth-child(2) { border-top-color: var(--uae-gold); }
        .uae-when { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 12px; letter-spacing: 0.08em; color: var(--fg); margin: 0 0 8px; }
        .uae-what { font-size: 15px; line-height: 1.55; color: var(--fg-muted); margin: 0; }

        .uae-lab { display: flex; justify-content: space-between; align-items: center; gap: 32px; flex-wrap: wrap; padding: 36px; border-radius: var(--radius-tile); background: linear-gradient(140deg, var(--violet), var(--violet-deep)); }
        .uae-lab .uae-body { color: var(--paper); }
        .uae-lab .uae-body { margin-bottom: 0; }

        .uae-prices { list-style: none; margin: 32px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        .uae-prices li { display: flex; flex-direction: column-reverse; justify-content: flex-end; gap: 14px; padding: 28px; border-radius: var(--radius-tile); border: 1px solid var(--line-glass); background: linear-gradient(135deg, var(--glass-top), var(--glass-bottom)); }
        .uae-prices li:nth-child(2) { background: linear-gradient(140deg, var(--violet), var(--violet-deep)); border-color: transparent; }
        .uae-prices li:nth-child(3) { background: var(--tangerine); color: var(--ink); border-color: transparent; }
        .uae-prices li:nth-child(3) p, .uae-prices li:nth-child(3) .uae-price { color: var(--ink) !important; }
        .uae-prices li:nth-child(2) p { color: var(--paper); }
        .uae-prices h3 { font-size: 13px !important; font-family: var(--font-geist-mono); font-weight: 400 !important; letter-spacing: 0.1em !important; text-transform: uppercase; margin: 0 0 8px; }
        .uae-prices p { font-size: 15px; line-height: 1.55; color: var(--muted-80); margin: 0; max-width: 620px; }
        .uae-quote { font-size: 17px; color: var(--fg); margin: 24px 0 0; }
        .uae-system { display: flex; flex-direction: column; gap: 12px; padding: 28px; margin: 0 0 16px; border-radius: var(--radius-tile); border: 1px solid var(--line-glass); }
        .uae-system p { margin: 0; }
        .uae-system-line { font-size: clamp(20px, 2vw, 26px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.3; color: var(--paper); max-width: 900px; }
        .uae-system-eg { font-size: 16px; line-height: 1.6; color: var(--muted-80); max-width: 820px; }
        .uae-system .uae-range, .uae-prices .uae-range { font-size: 11px; color: var(--muted-75); margin: 0 0 6px; }
        .uae-price { font-size: clamp(26px, 2.2vw, 32px) !important; font-weight: 700 !important; letter-spacing: -0.04em; color: var(--paper) !important; white-space: normal; text-wrap: balance; text-align: left; }

        .uae-founder { display: grid; grid-template-columns: 320px 1fr; gap: 48px; align-items: center; }
        .uae-founder-photo img { width: 100%; height: auto; border-radius: 14px; display: block; filter: grayscale(1); }
        .uae-control { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
        .uae-control li { font-size: 16px; color: var(--fg); padding-left: 18px; position: relative; }
        .uae-control li::before { content: ""; position: absolute; left: 0; top: 0.6em; width: 8px; height: 2px; background: var(--accent); }

        .uae-close { padding-bottom: 40px; }

        .uae-h3 { font-size: clamp(22px, 2.2vw, 30px); font-weight: 500; letter-spacing: -0.015em; line-height: 1.2; margin: 56px 0 8px; max-width: 900px; }
        .uae-h3-gap { margin-top: 64px; margin-bottom: 20px; }
        .uae-pull { font-weight: 600 !important; letter-spacing: -0.03em; font-size: clamp(24px, 2.6vw, 34px); line-height: 1.2; color: var(--fg); margin: 48px 0 0; max-width: 760px; }
        .uae-pull-tight { font-size: clamp(20px, 2vw, 26px); margin: 0 0 24px; }

        .uae-doors { list-style: none; margin: 36px 0 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
        .uae-doors li { padding: 28px; border-radius: var(--radius-tile); border: 1px solid var(--line-glass); border-top: 3px solid var(--sky); background: linear-gradient(135deg, var(--glass-top), var(--glass-bottom)); display: flex; flex-direction: column; gap: 10px; }
        .uae-doors li:nth-child(3) { border-top-color: var(--uae-gold); }
        .uae-doors h3 { font-size: 24px; line-height: 1.15; margin: 0; max-width: 520px; }
        .uae-doors p { font-size: 15.5px; line-height: 1.6; color: var(--fg-muted); margin: 0; max-width: 540px; }
        .uae-door-link { font-size: 14px; color: var(--accent); text-decoration: underline; text-underline-offset: 3px; align-self: flex-start; }

        .uae-stall { list-style: none; margin: 32px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 32px; }
        .uae-stall li { display: flex; flex-direction: column; gap: 10px; padding: 28px; border-radius: var(--radius-tile); background: var(--tile-75); border: 1px solid var(--line); }
        .uae-stall-stat { font-size: clamp(40px, 4.4vw, 64px); font-weight: 700; letter-spacing: -0.05em; line-height: 1; margin: 0; color: var(--fg); }
        .uae-stall li:nth-child(1) .uae-stall-stat { color: var(--lime); }
        .uae-stall li:nth-child(2) .uae-stall-stat { color: var(--tangerine); }
        .uae-stall li:nth-child(3) .uae-stall-stat { color: var(--sky); }
        .uae-stall-text { font-size: 15px; line-height: 1.55; color: var(--fg-muted); margin: 0; flex: 1; }
        .sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); border: 0; }

        @media (max-width: 1023px) {
          .uae-dates, .uae-timeline, .uae-stall { grid-template-columns: 1fr; }
          .uae-doors { grid-template-columns: 1fr; gap: 32px; }
          .uae-founder { grid-template-columns: 1fr; }
          .uae-founder-photo { max-width: 280px; }
        }
        @media (max-width: 639px) {
          .uae-prices { grid-template-columns: 1fr; }
          .uae-lab { padding: 24px; }
        }
      `}</style>
    </main>
  );
}
