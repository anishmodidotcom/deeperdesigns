import type { Metadata } from "next";
import { renderSerif } from "@/components/industry/text";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import PhotoMatch from "./PhotoMatch";

// Lead demo for Jewel Casa (OS Brain spec, 30 Nov 2026; corrected the same
// day: Jewel Casa now sells Jewel Saathi, its own software for jewellers).
// The demo is photo-to-design search as a feature of Jewel Saathi. A
// one-page concept sent to one warm lead directly: noindex, not linked
// from anywhere, not in the sitemap. Sample designs only, labelled.

export const metadata: Metadata = {
  title: "Prepared for Jewel Casa by Deeper Designs",
  description: "A concept demo with sample data: photo-to-design search for Jewel Saathi.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent(
  "Hi Anish, I went through the Jewel Saathi photo search demo. Can we find thirty minutes?",
)}`;
const BOOKING = "https://calendly.com/modianish";

// The flow: what a jeweller on Jewel Saathi already has, the agents inside
// the one system, and the people each result is for. The last stop is
// Jewel Casa's own approval point.
const TOOLS: MapNode[] = [
  { id: "phone", label: "Retailer's phone", sub: "photos customers bring" },
  { id: "wa", label: "WhatsApp", sub: "customer chats" },
  { id: "app", label: "Jewel Saathi app", sub: "the retailer's store" },
  { id: "cat", label: "Design catalogue", sub: "every design, CAD" },
  { id: "orders", label: "Order management", sub: "orders and dispatch" },
];
const AGENTS: MapNode[] = [
  { id: "match", label: "Photo Match" },
  { id: "replies", label: "WhatsApp Replies" },
  { id: "desk", label: "Order Desk" },
  { id: "shots", label: "Model Shots" },
  { id: "nudge", label: "Reorder Nudge" },
  { id: "approve", label: "Approval Desk" },
];
const PEOPLE: MapNode[] = [
  { id: "customer", label: "Customer", sub: "sees the match" },
  { id: "retailer", label: "Retailer", sub: "orders in a tap" },
  { id: "workshop", label: "Workshop", sub: "makes it" },
  { id: "owner", label: "Jewel Casa team", sub: "approves custom work" },
];
const ROUTES: MapRoute[] = [
  { from: "phone", via: ["match"], to: "retailer", status: "done", action: "A customer's Instagram screenshot matched to three catalogue designs in two seconds." },
  { from: "wa", via: ["replies"], to: "customer", status: "done", action: "Customer asked about the match; answered with weight, purity and making time." },
  { from: "app", via: ["desk"], to: "workshop", status: "done", action: "Order placed from the match; workshop slot booked for nine days." },
  { from: "cat", via: ["shots"], to: "retailer", status: "done", action: "A plain product photo turned into a model shot for the retailer's WhatsApp catalogue." },
  { from: "orders", via: ["nudge"], to: "retailer", status: "flagged", action: "A retailer's best-seller is down to its last piece; reorder suggested." },
  { from: "app", via: ["desk", "approve"], to: "owner", status: "waiting", action: "Retailer wants the match in 18K and lighter. Custom change waiting for your design team." },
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
  {
    name: "Time to find a matching design",
    body: "From the photo a customer brings to a shortlist the retailer can show and price, measured on every search.",
  },
  {
    name: "Retailer reorders",
    body: "How often a retailer who finds designs this way orders from you again, by retailer and by month.",
  },
];

export default function JewelCasaDemo() {
  return (
    <main id="main" className="sk jc">
      <section className="sk-hero">
        <div className="container sk-wrap">
          <p className="sk-for">Prepared for Jewel Casa by Deeper Designs</p>
          <h1 className="sk-h1">{renderSerif("A customer shows a photo. {serif}Jewel Saathi finds the design.{/serif}")}</h1>
          <p className="sk-lead">
            A concept for Jewel Saathi. A jeweller on Jewel Saathi picks or uploads the photo a customer brings in, from
            Instagram, a wedding album or a printout, and the closest designs in the catalogue come back in seconds, with
            weight, purity and making time. One tap later it is an order with you.
          </p>
          <div className="sk-hero-row">
            <a className="sk-btn sk-btn-main" href="#try">
              Try a photo
            </a>
            <p className="sk-sample">Concept demo with sample data.</p>
          </div>
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("One system, many agents, {serif}inside Jewel Saathi.{/serif}")}</h2>
          <p className="sk-body">
            The retailer&rsquo;s phone, WhatsApp, the Jewel Saathi app, your design catalogue and order management
            already exist. Each agent is a feature of the same system: one matches the photo, one answers the customer,
            one places the order, one turns a plain product photo into a model shot, and any custom change stops for
            your design team.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["What a jeweller already has", "Who it is for"]}
            towerName="Saathi board"
            title="The retailer's phone, WhatsApp, the Jewel Saathi app, the design catalogue and order management feed Photo Match, WhatsApp Replies, the Order Desk, Model Shots and the Reorder Nudge, which serve the customer, the retailer and the workshop. A custom change waits at the Approval Desk for the Jewel Casa team."
            towerNote="Sample data. Designs and events are made up for the demo."
          />
        </div>
      </section>

      <section className="sk-section" id="try">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Pick a customer’s photo. {serif}Watch the match come back.{/serif}")}</h2>
          <p className="sk-body">
            Five sample photos and sixteen sample designs. Pick a photo, then send the closest design to the customer or
            order it, the way a retailer would.
          </p>
          <PhotoMatch />
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">The two numbers this moves.</h2>
          <ul className="sk-nums jc-systems">
            {NUMBERS.map((n) => (
              <li key={n.name}>
                <h3>{n.name}</h3>
                <p>{n.body}</p>
              </li>
            ))}
          </ul>
          <p className="sk-body sk-nums-note">
            We measure both from Jewel Saathi&rsquo;s own searches and orders for the first two weeks, before we change
            anything, so the starting line is yours and not ours.
          </p>
        </div>
      </section>

      <section className="sk-section sk-close">
        <div className="container sk-wrap">
          <h2 className="sk-h2">Thirty minutes to walk you through it.</h2>
          <p className="sk-body">
            We would start with photo match on your best-selling designs inside Jewel Saathi, then add WhatsApp replies
            and model shots on the same catalogue.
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
            Concept demo with sample data. Designs, weights, photos and counts are drawn for the demo; no Jewel Casa or
            Jewel Saathi data is used.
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
        .jc-systems { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .jc-systems li { border-top-color: #D4AF5A; }

        @media (max-width: 899px) {
          .sk-nums, .jc-systems { grid-template-columns: 1fr; }
        }
        @media (max-width: 639px) {
          .sk { padding-top: 72px; }
          .sk-actions .sk-btn { width: 100%; }

        }
      `}</style>
    </main>
  );
}
