import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Mono, DM_Sans } from "next/font/google";
import LeadBrief from "@/components/system/LeadBrief";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import MatchReel from "./MatchReel";
import PhotoMatch from "./PhotoMatch";

// v2 (30 Nov, Anish's notes): the page wears Jewel Casa's own brand:
// Cormorant Garamond and DM Sans from their site, their maroon, cream and
// gold, their wordmark small in the prepared-for line. The hero opens on
// photo match running by itself.
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--jc-display" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--jc-body" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--jc-mono" });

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
  "Hi Anish, I went through the Jewel Saathi photo search demo. Let's set up a working session.",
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
  { id: "workshop", label: "Manufacturer", sub: "makes it" },
  { id: "owner", label: "Jewel Casa team", sub: "approves custom work" },
];
const ROUTES: MapRoute[] = [
  { from: "phone", via: ["match"], to: "retailer", status: "done", action: "A customer's Instagram screenshot matched to three catalogue designs in two seconds." },
  { from: "wa", via: ["replies"], to: "customer", status: "done", action: "Customer asked about the match; answered with weight, purity and making time." },
  { from: "app", via: ["desk"], to: "workshop", status: "done", action: "Order placed from the match; the manufacturer confirmed delivery in nine days." },
  { from: "cat", via: ["shots"], to: "retailer", status: "done", action: "A plain product photo turned into a model shot for the retailer's WhatsApp catalogue." },
  { from: "orders", via: ["nudge"], to: "retailer", status: "flagged", action: "A retailer's best-seller is down to its last piece; reorder suggested." },
  { from: "app", via: ["desk", "approve"], to: "owner", status: "waiting", action: "Retailer wants the match in 18K and lighter. Custom change waiting for your team's yes." },
];

const MAP_VARS = {
  "--sm-accent": "#7A1F2B",
  "--sm-gold": "#9C7B3C",
  "--sm-ok": "#2E7D4F",
  "--sm-red": "#B3261E",
  "--sm-node": "#FFFFFF",
  "--sm-node-stroke": "#E8DCD3",
  "--sm-node-lit": "#1E1A1B",
  "--sm-agent": "#FFFFFF",
  "--sm-agent-stroke": "rgba(122,31,43,0.35)",
  "--sm-agent-lit": "#F6E9EA",
  "--sm-wait-fill": "#F7EEDC",
  "--sm-text": "#1E1A1B",
  "--sm-sub": "#6E6466",
  "--sm-line": "rgba(30,26,27,0.16)",
  "--sm-frame": "rgba(156,123,60,0.06)",
  "--sm-frame-stroke": "rgba(156,123,60,0.45)",
  "--sm-frame-label": "#8A6A2F",
  "--sm-icon": "#4A4144",
  "--sm-tower": "#FFFFFF",
  "--sm-tower-border": "#E8DCD3",
  "--sm-tower-text": "#1E1A1B",
  "--sm-tower-muted": "#4A4144",
  "--sm-tower-agent": "#7A1F2B",
  "--sm-tower-rule": "rgba(30,26,27,0.07)",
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
    <main id="main" className={`sk jc ${display.variable} ${body.variable} ${mono.variable}`} data-theme="light">
      <section className="sk-hero">
        <div className="container sk-wrap">
          <p className="sk-for">
            <span>Prepared for</span>
            <img src="/for/jewel-casa/logo.png" alt="Jewel Casa" width={183} height={36} />
            <span>by Deeper Designs</span>
          </p>
          <div className="sk-hero-grid">
            <h1 className="sk-h1">
              A customer shows a photo. <span className="sk-accent">Jewel Saathi finds the design.</span>
            </h1>
            <div>
              <p className="sk-lead">
                A concept for Jewel Saathi. A jeweller on Jewel Saathi picks or uploads the photo a customer brings in, from
                Instagram, a wedding album or a printout, and the closest designs in the catalogue come back in seconds,
                with weight, purity and making time. One tap later it is an order with you.
              </p>
              <div className="sk-hero-row">
                <a className="sk-btn sk-btn-main" href="#try">
                  Try a photo
                </a>
                <p className="sk-sample">Concept demo with sample data.</p>
              </div>
            </div>
          </div>
          <LeadBrief
            problem="A customer walks into a retailer's showroom with a photo. Finding the closest design across manufacturers' catalogues means scrolling, messaging and waiting."
            cost="A retailer who cannot show a close match while the customer is in the shop may lose the sale, and that is an order that never reaches your manufacturers."
            shows="Pick a sample photo below and see the closest designs come back with weight, purity and making time, then send one to the customer or order it."
            next="A proper working session with you and your product team, on where photo search would sit inside Jewel Saathi."
            tone={{ accent: "#7A1F2B", next: "#B08A3C", paper: "#FFFFFF", rule: "#E8DCD3", ink: "#1E1A1B", text: "#4A4144" }}
          />
          <MatchReel />
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">
            One system, many agents, <span className="sk-accent">inside Jewel Saathi.</span>
          </h2>
          <p className="sk-body">
            The retailer&rsquo;s phone, WhatsApp, the Jewel Saathi app, the design catalogue and order management
            already exist. Each agent is a feature of the same system: one matches the photo, one answers the customer,
            one places the order, one turns a plain product photo into a model shot, and any custom change stops for
            your team.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["What a jeweller already has", "Who it is for"]}
            towerName="Saathi board"
            title="The retailer's phone, WhatsApp, the Jewel Saathi app, the design catalogue and order management feed Photo Match, WhatsApp Replies, the Order Desk, Model Shots and the Reorder Nudge, which serve the customer, the retailer and the manufacturer. A custom change waits at the Approval Desk for the Jewel Casa team."
            towerNote="Sample data. Designs and events are made up for the demo."
          />
        </div>
      </section>

      <section className="sk-section" id="try">
        <div className="container sk-wrap">
          <h2 className="sk-h2">
            Pick a customer’s photo. <span className="sk-accent">Watch the match come back.</span>
          </h2>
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
          <h2 className="sk-h2">A proper working session.</h2>
          <p className="sk-body">
            With you and your product team. We would start with photo match on your best-selling designs inside Jewel Saathi, then add WhatsApp replies
            and model shots on the same catalogue.
          </p>
          <div className="sk-actions">
            <a className="sk-btn sk-btn-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
            <a className="sk-btn sk-btn-line" href={BOOKING} target="_blank" rel="noopener noreferrer">
              Book a working session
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

        .jc { --sk-bg: #FBF7F3; --sk-paper: #FFFFFF; --sk-ink: #1E1A1B; --sk-muted: #4A4144; --sk-dim: #6E6466; --sk-rule: #E8DCD3; --sk-heat: #7A1F2B; --sk-heat-soft: #F6E9EA; font-family: var(--jc-body), system-ui, sans-serif; }
        .jc .sk-h1, .jc .sk-h2, .jc h3 { font-family: var(--jc-display), Georgia, serif; }
        .sk-for { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 13px; font-weight: 500; }
        .sk-for img { height: 36px; width: auto; display: block; }
        .sk-hero-grid { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .jc .sk-hero { padding: 20px 0 24px; }
        .jc .sk-h1 { font-size: clamp(40px, 5.4vw, 72px); font-weight: 600; line-height: 1.0; letter-spacing: -0.015em; margin: 0; color: #1E1A1B; }
        .jc .sk-h2 { font-weight: 600; letter-spacing: -0.01em; font-size: clamp(30px, 4vw, 48px); }
        .sk-accent { color: #7A1F2B; }
        .jc .sk-lead { font-size: 17px; max-width: 520px; margin-bottom: 22px; }
        .jc .sk-nums li { border-top-color: #9C7B3C; }

        /* Match reel, the hero */
        .mr { display: grid; grid-template-columns: minmax(260px, 340px) minmax(0, 1fr); gap: 22px; background: #4A121B; color: #F7F1EC; border-radius: 18px; padding: 22px; box-shadow: 0 24px 60px -28px rgba(74,18,27,0.6); }
        .mr-phone { background: #F4EFE7; color: #1E1A1B; border-radius: 22px; padding: 10px; display: flex; flex-direction: column; min-height: 420px; }
        .mr-phone-top { display: flex; gap: 10px; align-items: center; padding: 6px 8px 10px; border-bottom: 1px solid #E3D9CC; }
        .mr-phone-top strong { display: block; font-size: 13px; }
        .mr-phone-top small { font-size: 11px; color: #6E6466; }
        .mr-dot { width: 28px; height: 28px; border-radius: 50%; background: #7A1F2B; }
        .mr-chat { flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 12px 4px 4px; }
        .mr-msg { max-width: 88%; border-radius: 12px; padding: 8px 10px 6px; font-size: 13px; line-height: 1.45; animation: mrIn 400ms cubic-bezier(0.16,1,0.3,1) both; }
        .mr-msg p { margin: 0 0 4px; }
        .mr-msg.is-in { align-self: flex-start; background: #FFFFFF; border-bottom-left-radius: 4px; }
        .mr-msg.is-out { align-self: flex-end; background: #DCF3E3; border-bottom-right-radius: 4px; }
        .mr-photo { display: block; width: 150px; aspect-ratio: 1; background: #2A2019; color: #D4AF5A; border-radius: 6px; margin: 2px 0 8px; overflow: hidden; }
        .mr-photo svg { width: 100%; height: 100%; display: block; }
        .mr-time { display: block; text-align: right; font-size: 10.5px; color: #6E6466; }
        .mr-typing { display: flex; gap: 4px; padding: 12px 14px; }
        .mr-typing i { width: 6px; height: 6px; border-radius: 50%; background: #6E6466; animation: mrDot 1s ease-in-out infinite; }
        .mr-typing i:nth-child(2) { animation-delay: 150ms; }
        .mr-typing i:nth-child(3) { animation-delay: 300ms; }
        @keyframes mrDot { 50% { transform: translateY(-3px); opacity: 0.4; } }
        @keyframes mrIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .mr-results { min-width: 0; display: flex; flex-direction: column; }
        .mr-head { display: flex; justify-content: space-between; align-items: baseline; margin: 2px 2px 12px; font-size: 13px; color: #E3CFC2; }
        .mr-clock { font-family: var(--jc-mono), ui-monospace, monospace; font-size: 22px; color: #E8C77A; }
        .mr-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; flex: 1; }
        .mr-grid li { background: #5A1A24; border: 1px solid rgba(232,199,122,0.25); border-radius: 14px; padding: 10px 10px 12px; display: flex; flex-direction: column; gap: 3px; transition: opacity 400ms; }
        .mr-grid li.is-wait { opacity: 0.35; }
        .mr-grid li.is-in { animation: mrIn 480ms cubic-bezier(0.16,1,0.3,1) both; }
        .mr-art { display: block; aspect-ratio: 1.15; background: #3A0E15; color: #E8C77A; border-radius: 9px; margin-bottom: 6px; }
        .mr-art svg { width: 100%; height: 100%; display: block; }
        .mr-code { font-family: var(--jc-mono), ui-monospace, monospace; font-size: 11px; color: #D9B9A8; }
        .mr-name { font-family: var(--jc-display), Georgia, serif; font-size: 19px; font-weight: 600; line-height: 1.15; }
        .mr-meta { font-size: 12px; color: #E3CFC2; }
        .mr-match { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; margin-top: 6px; font-family: var(--jc-mono), ui-monospace, monospace; font-size: 12px; color: #E8C77A; }
        .mr-bar { height: 4px; border-radius: 2px; background: rgba(247,241,236,0.12); overflow: hidden; }
        .mr-bar span { display: block; height: 100%; background: #E8C77A; transition: width 800ms cubic-bezier(0.16,1,0.3,1); }
        .mr-note { margin: 12px 2px 0; font-size: 11px; color: #C9A99A; }
        .jc .sk-btn-main { background: #7A1F2B; color: #FFFFFF; }
        .jc .sk-btn-main:hover { background: #8E2634; }
        .jc .sk-btn-line { border-color: #1E1A1B; color: #1E1A1B; }
        .jc-systems { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .jc-systems li { border-top-color: #9C7B3C; }

        @media (max-width: 899px) {
          .sk-nums, .jc-systems { grid-template-columns: 1fr; }
          .sk-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .mr { grid-template-columns: 1fr; padding: 14px; }
          .mr-phone { min-height: 0; }
          .mr-grid { grid-template-columns: repeat(3, minmax(120px, 1fr)); overflow-x: auto; }
        }
        @media (max-width: 639px) {
          .sk { padding-top: 72px; }
          .sk-actions .sk-btn { width: 100%; }

        }
      `}</style>
    </main>
  );
}
