import type { Metadata } from "next";
import "./uae-home.css";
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
import { AUDIT_CTA, AUDIT_NAME, AUDIT_NAME_AR, SYSTEM_EXAMPLE_AE, SYSTEM_LINE } from "@/lib/offer";
import { SRC_GARTNER, SRC_MICROSOFT, SRC_PEMO, SRC_PEMO_Q3, TRENDS, UAE } from "@/lib/research";
import Scenarios from "@/components/Scenarios";
import HomeNumbers from "../_home/HomeNumbers";
import { HOME_H1 } from "../_home/HomeHero";
import ProductsStrip from "@/components/home/ProductsStrip";
import PilotTeaser from "@/components/home/PilotTeaser";
import { AuditButton, LabLink, WhatsAppLink } from "./UaeLinks";

// v39: the UAE home. Served at the root of deeperdesigns.studio by the
// proxy rewrite, and reachable at /uae on the India site for previews.
// Indexable only on the .studio host and only once the AED price list is
// approved; everywhere else it is noindex, so nothing half-ready ranks.

const TITLE = "Deeper Designs · AI systems for UAE businesses";
const DESCRIPTION =
  "Enquiries answered, quotes sent and payments chased, without it all running through you. One system built around how your business runs, connected to your WhatsApp, CRM, accounts and approvals. Free AI strategy audit, fixed prices in dirhams.";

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
      languages: { "en-AE": HOME, "en-IN": `${IN_ORIGIN}/`, "x-default": `${IN_ORIGIN}/` },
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
    // v52: figures from the research base, Opened rows only. The Q3 2026
    // spend index was opened on 4 Dec 2026, so the 29% line is back.
    title: "You already pay for AI. Now make it run something.",
    body: `${UAE.paidQ3} of UAE businesses paid for at least one AI tool in the third quarter of 2026. In the businesses we see, it is often a chat window someone opens when they remember. We connect it to your WhatsApp, CRM and accounts, so it does the work by itself.`,
    source: SRC_PEMO_Q3,
  },
  {
    title: "Hearing about agents every week? Start with one system.",
    body: `Real estate, professional services, trading, clinics, logistics, retail and F&B. The free ${AUDIT_NAME} finds the first build worth doing, and tells you if there is none yet.`,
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
// v52: every tile carries a figure the research base marks Opened. The
// Gartner "over 40%" line and the Pemo Q3 index were opened on 4 Dec 2026
// and are back. The MuleSoft figure and Gartner's vendor count are not
// rows in the research base, so they stay out.
const STALL = [
  {
    stat: "Nearly two thirds",
    text: `of the UAE businesses that adopted AI still rely on a single tool. Only ${UAE.twoPlusShare} use two or more.`,
    source: SRC_PEMO,
  },
  {
    stat: UAE.typicalSpend,
    text: "a month is the typical spend of a UAE business that pays for an AI tool.",
    source: SRC_PEMO_Q3,
  },
  {
    stat: TRENDS.agentProjectsCancelled,
    text: "of agentic AI projects will be cancelled by the end of 2027, for rising costs, unclear value or weak risk controls.",
    source: SRC_GARTNER,
  },
];

const WHY_NOW = [
  // v52.3 (OS Brain, 4 Dec 2026): the Dubai Chambers tile is off the
  // preview until its primary source is opened. The Microsoft figure for
  // the second quarter of 2026 is Opened (research base 5C) and leads.
  {
    date: "Q2 2026",
    text: `${UAE.genAiUse} of people aged 15 to 64 in the UAE used a generative AI product. The world figure was ${UAE.genAiUseWorld}.`,
    source: SRC_MICROSOFT.label,
    href: SRC_MICROSOFT.href,
  },
  // v52.2 (review, 4 Dec 2026): the national agentic AI line is off the
  // preview until OS Brain opens a primary source. When it returns it
  // must say "50% of government sectors, services and operations within
  // two years, announced 23 April 2026", never "nearly half". The e-invoicing deadline, which is Opened, now
  // carries two dated tiles.
  {
    date: "31 March 2027",
    text: "Businesses under AED 50 million in revenue must appoint an accredited e-invoicing provider.",
    source: "BDO",
    href: "https://www.bdo.global/en-gb/insights/tax/indirect-tax/united-arab-emirates-e-invoicing-the-regulatory-build-out-and-the-road-ahead",
  },
  {
    date: "1 July 2027",
    text: "Mandatory e-invoicing goes live for those businesses.",
    source: "BDO",
    href: "https://www.bdo.global/en-gb/insights/tax/indirect-tax/united-arab-emirates-e-invoicing-the-regulatory-build-out-and-the-road-ahead",
  },
];

const COMPARE = [
  { row: "How much it does", theirs: "One task per agent", ours: "Many agents in one system, handing work to each other" },
  { row: "Where it sits", theirs: "Next to your business, waiting to be fed", ours: "Inside it, connected to your WhatsApp, CRM and accounts" },
  { row: "Whose rules", theirs: "The platform's defaults", ours: "Your rules, your approvals, your price list" },
  { row: "Your data", theirs: "Hosted by the platform", ours: "In your own accounts. Every system can switch AI providers" },
  { row: "Who runs it", theirs: "Whoever remembers to open it", ours: "Your team, trained to run it and change it" },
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
      <section className="uae-hero uae-hero-outcome">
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
            {renderSerif(HOME_H1)}
          </h1>
          {/* v52.2 (review, 4 Dec 2026): the outcome leads, as on the India
              home; the category line moves to second place. */}
          <p className="uae-lead">
            Businesses in Dubai are being told to adopt AI agents. Ready-made agents do one task. We build the system
            they work in, around how your business already runs, connected to your WhatsApp, your CRM, your accounts
            and your approval rules.
          </p>
          {/* v47.1: no Call button (Anish, 2 Dec 2026). The audit form and
              WhatsApp are the ways in. */}
          <div className="uae-actions">
            <AuditButton />
          </div>
          <p className="uae-fine">
            A working prototype in as little as seven days. Fixed price. You own it. We train your team to run it.
          </p>
          <p className="uae-fine uae-fine-link">
            <WhatsAppLink />
          </p>
          {/* v47: a little Arabic, in the right places: the welcome above
              and the offer here. */}
          <p className="uae-fine">
            <span lang="ar" dir="rtl">
              {AUDIT_NAME_AR}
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
      <Strip items={["Strategy before software", "Fixed price", "You own the system", "Your team runs it"]} />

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
            {renderSerif("Most UAE businesses that adopt AI stop at one tool. {serif}A tool is not a system.{/serif}")}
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
                    <td data-label="A ready-made agent">{c.theirs}</td>
                    <td data-label="The system we build">{c.ours}</td>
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
            other, and stop at your approval points. We train your team to run them, change them and trust them. Tap a
            name to see what it does.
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

      {/* v52 (Anish, 4 Dec 2026): proof on the UAE home. The same real work,
          countable figures and product links as the India home. */}
      <Scenarios market="ae" />
      <HomeNumbers />
      <ProductsStrip />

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
          <p className="uae-body">Agreed in writing before we start.</p>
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
              Anish Modi has spent a decade in business strategy. He is in every engagement, from the first session to
              the system running.
            </p>
            <p className="uae-pull uae-pull-tight">Strategy first. Sometimes the honest answer is: do not build anything yet.</p>
            <ul className="uae-control">
              <li>Your data stays in your accounts.</li>
              <li>Every system can switch AI providers.</li>
              <li>Every block comes with a written protocol.</li>
              <li>You own the code and the data.</li>
              <li>Your team is trained to run it.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* v52: the paid pilot, with no price on the home. */}
      <PilotTeaser />

      {/* Close */}
      <section className="uae-section uae-close">
        <div className="container">
          <h2 className="uae-h2">{renderSerif("Start with the free AI strategy audit. {serif}A number, not a pitch.{/serif}")}</h2>
          <p className="uae-body">
            A proper working session, run by the person who builds it. You tell us what you want to improve; we tell
            you which number to move first and what it would take, and you keep the plan in writing.
          </p>
          <div className="uae-actions">
            <AuditButton label={AUDIT_CTA} />
          </div>
          <p className="uae-fine uae-fine-link">
            <WhatsAppLink />
          </p>
        </div>
      </section>

    </main>
  );
}
