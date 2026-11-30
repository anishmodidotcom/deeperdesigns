import type { Metadata } from "next";
import { renderSerif } from "@/components/industry/text";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import { Billing, Search } from "./Counter";

// Lead demo for Jewel Casa (OS Brain spec, 30 Nov 2026, approved by
// Anish). A one-page concept prepared for one warm lead and sent to them
// directly: noindex, not linked from anywhere, not in the sitemap. Sample
// data only, labelled as such.

export const metadata: Metadata = {
  title: "Prepared for Jewel Casa by Deeper Designs",
  description: "A concept demo with sample data: try-on, live rate billing, the vault and catalogue search.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent(
  "Hi Anish, I went through the Jewel Casa demo. Can we find thirty minutes?",
)}`;
const BOOKING = "https://calendly.com/modianish";

// The flow: what a jewellery counter already runs, the agents inside one
// system, and the people who need each result. The last stop is the
// owner's approval point.
const TOOLS: MapNode[] = [
  { id: "ig", label: "Instagram, WhatsApp", sub: "enquiries, photos" },
  { id: "rate", label: "Gold rate", sub: "today's rate" },
  { id: "pos", label: "Billing counter", sub: "quotes and bills" },
  { id: "stock", label: "Stock register", sub: "every tagged piece" },
  { id: "photos", label: "Phone photos", sub: "new pieces" },
];
const AGENTS: MapNode[] = [
  { id: "search", label: "Catalogue Search" },
  { id: "tryon", label: "Try-on Studio" },
  { id: "billing", label: "Live Rate Billing" },
  { id: "approve", label: "Approval Desk" },
  { id: "vault", label: "The Vault" },
  { id: "photo", label: "Photo Studio" },
  { id: "follow", label: "Follow-up Closer" },
];
const PEOPLE: MapNode[] = [
  { id: "customer", label: "Customer", sub: "sees it on herself" },
  { id: "counter", label: "Counter staff", sub: "bills in seconds" },
  { id: "owner", label: "Owner", sub: "approves big discounts" },
  { id: "stockmgr", label: "Stock manager", sub: "moving and sitting" },
];
const ROUTES: MapRoute[] = [
  { from: "ig", via: ["search", "tryon"], to: "customer", status: "done", action: "Found three light temple necklaces for a wedding and showed them on her photo." },
  { from: "rate", via: ["billing"], to: "counter", status: "done", action: "Today's rate loaded; every quote and bill at the counter repriced." },
  { from: "pos", via: ["billing", "approve"], to: "owner", status: "waiting", action: "Making discount above the counter limit. Waiting for your approval." },
  { from: "stock", via: ["vault"], to: "stockmgr", status: "flagged", action: "Kundan chokers sitting past their window at one store, flagged." },
  { from: "photos", via: ["photo"], to: "customer", status: "done", action: "Three new pieces shot on a model from phone photos, ready for the catalogue." },
  { from: "ig", via: ["follow"], to: "counter", status: "done", action: "Followed up a customer who tried bangles on but has not visited yet." },
];

const SYSTEMS = [
  { name: "A try-on studio", body: "Customers see pieces on themselves before they visit, from a photo, on the phone they already use." },
  { name: "Live rate billing", body: "Every quote and bill pulls today's gold rate, with making charges and GST worked out, and the same numbers go to the invoice." },
  { name: "The vault", body: "Every piece tracked from stock to sale: what is moving, what is sitting, and where." },
  { name: "Catalogue search", body: "Understands how customers ask, like a light temple necklace for a wedding, and answers with the right pieces." },
  { name: "Studio photos", body: "Studio-quality product and model photos made with AI from a phone shot, for every new piece." },
];

const MAP_VARS = {
  "--sm-accent": "#D4AF5A",
  "--sm-gold": "#E39B5C",
  "--sm-ok": "#6BC59A",
  "--sm-red": "#F08A8A",
  "--sm-node": "#1C1619",
  "--sm-node-stroke": "rgba(243,237,230,0.14)",
  "--sm-node-lit": "rgba(243,237,230,0.6)",
  "--sm-agent": "#211A1D",
  "--sm-agent-stroke": "rgba(212,175,90,0.35)",
  "--sm-agent-lit": "#33281A",
  "--sm-wait-fill": "#2A1C12",
  "--sm-text": "#F3EDE6",
  "--sm-sub": "#A89C94",
  "--sm-line": "rgba(243,237,230,0.11)",
  "--sm-frame": "rgba(212,175,90,0.04)",
  "--sm-frame-stroke": "rgba(212,175,90,0.32)",
  "--sm-frame-label": "#D4AF5A",
  "--sm-icon": "rgba(243,237,230,0.75)",
  "--sm-tower": "#17121A",
  "--sm-tower-border": "rgba(243,237,230,0.12)",
  "--sm-tower-text": "#F3EDE6",
  "--sm-tower-muted": "#BDB2AA",
  "--sm-tower-agent": "#D4AF5A",
  "--sm-tower-rule": "rgba(243,237,230,0.06)",
};

const NUMBERS = [
  { name: "Walk-ins that convert", body: "Customers who tried a piece on before visiting, and how many of them bought. The try-on earns its place or it does not." },
  { name: "Billing time", body: "From the customer choosing a piece to the bill in hand, with today's rate, making and GST already worked out." },
  { name: "Stock turn", body: "How fast each kind of piece moves, by store. What is sitting gets flagged while it can still be reworked or moved." },
];

export default function JewelCasaDemo() {
  return (
    <main id="main" className="sk jc">
      <section className="sk-hero">
        <div className="container sk-wrap">
          <p className="sk-for">Prepared for Jewel Casa by Deeper Designs</p>
          <h1 className="sk-h1">{renderSerif("Customers decide before they walk in. {serif}The counter should be ready when they do.{/serif}")}</h1>
          <p className="sk-lead">
            A concept for Jewel Casa: customers try pieces on before they visit, every bill pulls today's gold rate, and
            every piece is tracked from the vault to the sale.
          </p>
          <div className="sk-hero-row">
            <a className="sk-btn sk-btn-main" href="#try">
              Bill a piece yourself
            </a>
            <p className="sk-sample">Concept demo with sample data.</p>
          </div>
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("One system, many agents, {serif}built around how your counter already runs.{/serif}")}</h2>
          <p className="sk-body">
            Enquiries, the gold rate, the billing counter and the stock register already exist. Each agent is a feature
            of the same system: one finds the piece, one shows it on the customer, one prices it at today's rate, one
            tracks it in the vault, and any discount above your limit stops for you.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["What you already run", "Your people"]}
            towerName="Counter board"
            title="Instagram and WhatsApp, the gold rate, the billing counter, the stock register and phone photos feed Catalogue Search, the Try-on Studio, Live Rate Billing, the Vault, the Photo Studio and the Follow-up Closer, which serve the customer, counter staff and the stock manager. A discount above the limit waits at the Approval Desk for the owner."
            towerNote="Sample data. Pieces and events are made up for the demo."
          />
        </div>
      </section>

      <section className="sk-section" id="try">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Bill a piece {serif}at today's rate.{/serif}")}</h2>
          <p className="sk-body">The rate here is a sample, not today's. Change the weight, purity, making or discount and the bill follows.</p>
          <Billing />
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Search the way {serif}customers ask.{/serif}")}</h2>
          <p className="sk-body">Fourteen sample pieces. Type a request in your own words, or tap an example.</p>
          <Search />
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Five systems, {serif}one counter.{/serif}")}</h2>
          <ul className="sk-nums jc-systems">
            {SYSTEMS.map((n) => (
              <li key={n.name}>
                <h3>{n.name}</h3>
                <p>{n.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">The three numbers this system moves.</h2>
          <ul className="sk-nums">
            {NUMBERS.map((n) => (
              <li key={n.name}>
                <h3>{n.name}</h3>
                <p>{n.body}</p>
              </li>
            ))}
          </ul>
          <p className="sk-body sk-nums-note">
            We measure all three from your own messages for the first two weeks, before we change anything, so the
            starting line is yours and not ours.
          </p>
        </div>
      </section>

      <section className="sk-section sk-close">
        <div className="container sk-wrap">
          <h2 className="sk-h2">Thirty minutes to walk you through it.</h2>
          <p className="sk-body">
            We would start with the billing counter and your best-selling hundred pieces, then add try-on and search on
            top of the same catalogue.
          </p>
          <div className="sk-actions">
            <a className="sk-btn sk-btn-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
            <a className="sk-btn sk-btn-line" href={BOOKING} target="_blank" rel="noopener noreferrer">
              Book a time
            </a>
          </div>
          <p className="sk-sample sk-sample-end">
            Concept demo with sample data. Pieces, weights, the gold rate and events are made up for the demo; no Jewel
            Casa data is used.
          </p>
        </div>
      </section>

      <style>{`
        .sk {
          --sk-bg: #E8EBED; --sk-paper: #FAFAF7; --sk-ink: #14171A; --sk-muted: #4A5158; --sk-dim: #59616A;
          --sk-rule: #C8CED3; --sk-heat: #C23E15; --sk-heat-soft: #FCE9E1; --sk-ok: #157A61; --sk-ok-soft: #E1F2EC;
          --sk-wait: #94600A; --sk-wait-soft: #FBF1DC;
          background: var(--sk-bg); color: var(--sk-ink); padding-top: 96px; min-height: 100vh;
        }
        .sk .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; }
        .sk-wrap { max-width: 1120px; }
        .sk-hero { padding: 48px 0 24px; }
        .sk-for { font-size: 14px; color: var(--sk-dim); margin: 0 0 20px; }
        .sk-h1 { font-size: clamp(38px, 7vw, 76px); font-weight: 500; line-height: 1.02; letter-spacing: -0.03em; margin: 0 0 24px; max-width: 980px; }
        .sk-lead { font-size: clamp(17px, 1.4vw, 20px); line-height: 1.6; color: var(--sk-muted); margin: 0 0 28px; max-width: 680px; }
        .sk-hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; }
        .sk-sample { font-size: 13px; color: var(--sk-dim); margin: 0; padding: 6px 10px; border: 1px dashed var(--sk-rule); border-radius: 8px; background: rgba(255,255,255,0.4); }
        .sk-sample-end { display: inline-block; margin-top: 32px; }

        .sk-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 999px; font-size: 15px; font-weight: 500; text-decoration: none; transition: transform 160ms ease, background 160ms ease; }
        .sk-btn:active { transform: scale(0.98); }
        .sk-btn:focus-visible { outline: 2px solid var(--sk-heat); outline-offset: 3px; }
        .sk-btn-main { background: var(--sk-ink); color: #FFFFFF; }
        .sk-btn-main:hover { background: #2A2F34; }
        .sk-btn-wa { background: #25D366; color: #0B2416; }
        .sk-btn-line { border: 1px solid var(--sk-ink); color: var(--sk-ink); }

        .sk-section { padding: clamp(56px, 9vw, 112px) 0 0; }
        .sk-h2 { font-size: clamp(28px, 4vw, 44px); font-weight: 500; line-height: 1.1; letter-spacing: -0.02em; margin: 0 0 16px; max-width: 860px; }
        .sk-body { font-size: 16.5px; line-height: 1.6; color: var(--sk-muted); margin: 0 0 32px; max-width: 680px; }

        .sk-nums { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
        .sk-nums li { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 14px; padding: 22px; border-top: 4px solid var(--sk-heat); }
        .sk-nums h3 { font-size: 19px; font-weight: 600; margin: 0 0 8px; letter-spacing: -0.01em; }
        .sk-nums p { font-size: 15px; line-height: 1.55; color: var(--sk-muted); margin: 0; }
        .sk-nums-note { margin-top: 24px; }
        .sk-close { padding-bottom: 96px; }
        .sk-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        .jc { --sk-bg: #120E10; --sk-paper: #1C1619; --sk-ink: #F3EDE6; --sk-muted: #BDB2AA; --sk-dim: #A89C94; --sk-rule: rgba(243,237,230,0.14); --sk-heat: #D4AF5A; --sk-heat-soft: rgba(212,175,90,0.14); --jc-hold: #E39B5C; --jc-ok: #6BC59A; }
        .jc .sk-btn-main { background: #D4AF5A; color: #17110A; }
        .jc .sk-btn-main:hover { background: #E0BD6A; }
        .jc .sk-btn-line { border-color: rgba(243,237,230,0.5); color: #F3EDE6; }
        .jc .sk-sample { background: rgba(243,237,230,0.04); }
        .jc .sk-h1 { font-weight: 400; }
        .jc-systems { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .jc-systems li { border-top-color: #D4AF5A; }

        .jc-label { display: block; font-size: 14px; color: var(--sk-dim); margin: 0 0 10px; padding: 0; width: 100%; }
        .jc-pick { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 18px; padding: 0; border: 0; min-width: 0; }
        .jc-chip { min-height: 42px; padding: 8px 16px; border-radius: 999px; border: 1px solid var(--sk-rule); background: var(--sk-paper); color: var(--sk-ink); font-size: 14.5px; cursor: pointer; text-align: left; }
        .jc-chip:hover { border-color: rgba(243,237,230,0.4); }
        .jc-chip.is-on { border-color: var(--sk-heat); background: var(--sk-heat-soft); }
        .jc-chip-s { font-size: 13.5px; min-height: 38px; }
        .jc-chip:focus-visible, .jc-seg:focus-visible, .bl-approve:focus-visible, .sr-go:focus-visible { outline: 2px solid var(--sk-heat); outline-offset: 2px; }

        .bl-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: start; }
        .bl-form { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 16px; padding: 22px; display: grid; gap: 18px; }
        .bl-field label, .bl-purity legend { display: block; font-size: 15px; font-weight: 500; margin: 0 0 8px; padding: 0; }
        .bl-field input[type="number"] { width: 100%; min-height: 46px; padding: 8px 12px; border-radius: 10px; border: 1px solid var(--sk-rule); background: #120E10; color: var(--sk-ink); font-size: 17px; font-family: var(--font-geist-mono), ui-monospace, monospace; }
        .bl-field input[type="number"]:focus { outline: 2px solid var(--sk-heat); outline-offset: 1px; }
        .bl-field input[type="range"] { width: 100%; accent-color: #D4AF5A; min-height: 28px; }
        .bl-note { font-size: 12.5px; color: var(--sk-dim); margin: 6px 0 0; }
        .bl-purity { margin: 0; padding: 0; border: 0; display: flex; flex-wrap: wrap; gap: 6px; min-width: 0; }
        .bl-purity legend { width: 100%; }
        .jc-seg { min-width: 64px; min-height: 42px; border-radius: 10px; border: 1px solid var(--sk-rule); background: #120E10; color: var(--sk-ink); font-size: 15px; font-weight: 500; cursor: pointer; }
        .jc-seg.is-on { border-color: var(--sk-heat); background: var(--sk-heat-soft); color: #F3D995; }

        .bl-slip { background: #F7F2EA; color: #1B1416; border-radius: 6px; padding: 22px; font-family: var(--font-geist-mono), ui-monospace, monospace; position: sticky; top: 96px; border-top: 6px solid #D4AF5A; transition: border-color 240ms ease; }
        .bl-slip.is-hold { border-top-color: #E39B5C; }
        .bl-slip-head { display: flex; justify-content: space-between; gap: 10px; font-size: 12px; color: #6E6258; margin: 0 0 14px; padding-bottom: 10px; border-bottom: 1px dashed #CDBFAF; }
        .bl-lines { margin: 0; display: grid; gap: 8px; font-size: 14px; }
        .bl-lines div { display: flex; justify-content: space-between; gap: 12px; }
        .bl-lines dd { margin: 0; font-variant-numeric: tabular-nums; }
        .bl-total { display: flex; justify-content: space-between; margin: 14px 0 0; padding-top: 12px; border-top: 2px solid #1B1416; font-size: 22px; font-weight: 700; font-variant-numeric: tabular-nums; }
        .bl-hold { margin-top: 16px; padding: 12px; border-radius: 10px; background: #FBE6D6; font-family: var(--font-geist-sans), system-ui, sans-serif; }
        .bl-hold p { margin: 0 0 10px; font-size: 14px; line-height: 1.45; color: #6A3410; }
        .bl-approve { min-height: 44px; padding: 0 18px; border-radius: 999px; background: #9A4A12; color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; }
        .bl-ready { margin: 16px 0 0; font-family: var(--font-geist-sans), system-ui, sans-serif; font-size: 14px; color: #2E6B4C; }

        .sr { display: grid; gap: 14px; }
        .sr-row { display: flex; gap: 8px; }
        .sr-input { flex: 1; min-width: 0; min-height: 50px; padding: 10px 16px; border-radius: 12px; border: 1px solid var(--sk-rule); background: var(--sk-paper); color: var(--sk-ink); font-size: 17px; }
        .sr-input:focus { outline: 2px solid var(--sk-heat); outline-offset: 1px; }
        .sr-go { min-height: 50px; padding: 0 22px; border-radius: 12px; background: #D4AF5A; color: #17110A; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; }
        .sr-examples { display: flex; flex-wrap: wrap; gap: 8px; }
        .sr-understood { font-size: 14px; color: #F3D995; margin: 4px 0 0; }
        .sr-results { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
        .sr-results li { display: grid; grid-template-columns: 48px 1fr; gap: 14px; align-items: start; background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 14px; padding: 16px; animation: jcIn 360ms cubic-bezier(0.16,1,0.3,1); }
        @keyframes jcIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .sr-glyph { color: #D4AF5A; width: 48px; height: 48px; border-radius: 12px; background: rgba(212,175,90,0.08); display: grid; place-items: center; }
        .sr-name { font-size: 16px; font-weight: 500; margin: 0 0 2px; }
        .sr-meta { font-size: 13px; color: var(--sk-dim); margin: 0 0 6px; }
        .sr-why { font-size: 13px; color: #F3D995; margin: 0; }
        .sr-empty { grid-column: 1 / -1; display: block !important; color: var(--sk-dim); }

        @media (max-width: 899px) {
          .sk-nums, .jc-systems { grid-template-columns: 1fr; }
          .bl-grid, .sr-results { grid-template-columns: 1fr; }
          .bl-slip { position: relative; top: 0; }
        }
        @media (max-width: 639px) {
          .sk { padding-top: 72px; }
          .sk-actions .sk-btn { width: 100%; }
          .bl-form { padding: 18px; }
          .sr-row { flex-direction: column; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sr-results li { animation: none; }
          .bl-slip { transition: none; }
        }
      `}</style>
    </main>
  );
}
