import type { Metadata } from "next";
import { renderSerif } from "@/components/industry/text";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import { Enquiry, OutletMap } from "./Franchise";

// Lead demo for Gopal's 56 (OS Brain spec, 30 Nov 2026, approved by
// Anish). A one-page concept prepared for one warm lead and sent to them
// directly: noindex, not linked from anywhere, not in the sitemap. Sample
// data only, labelled as such. Public facts used: an Ayurvedic frozen
// dessert brand from Delhi, with outlets in California and Ontario, now
// offering master franchises by state.

export const metadata: Metadata = {
  title: "Prepared for Gopal's 56 by Deeper Designs",
  description: "A concept demo with sample data: a franchise pipeline that qualifies itself and one view of every outlet.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent(
  "Hi Anish, I went through the Gopal's 56 demo. Can we find thirty minutes?",
)}`;
const BOOKING = "https://calendly.com/modianish";

// The flow: where franchise and outlet data already lives, the agents in
// one system, and the people who need each result. The last stop is the
// founder's approval point.
const TOOLS: MapNode[] = [
  { id: "forms", label: "Franchise enquiries", sub: "website, expos, ads" },
  { id: "wa", label: "WhatsApp and email", sub: "every conversation" },
  { id: "pos", label: "Outlet billing", sub: "daily sales" },
  { id: "stock", label: "Stock and wastage", sub: "per outlet" },
  { id: "docs", label: "Recipes and SOPs", sub: "brand standards" },
];
const AGENTS: MapNode[] = [
  { id: "qualify", label: "Franchise Qualifier" },
  { id: "approve", label: "Approval Desk" },
  { id: "follow", label: "Follow-up Closer" },
  { id: "watch", label: "Outlet Watch" },
  { id: "forecast", label: "Demand Forecaster" },
  { id: "train", label: "Training Desk" },
  { id: "story", label: "Story Writer" },
];
const PEOPLE: MapNode[] = [
  { id: "founder", label: "Founder", sub: "approves the shortlist" },
  { id: "franchise", label: "Franchise team", sub: "calls the right leads" },
  { id: "managers", label: "Outlet managers", sub: "answers on demand" },
  { id: "ops", label: "Head of operations", sub: "one view of outlets" },
];
const ROUTES: MapRoute[] = [
  { from: "forms", via: ["qualify", "approve"], to: "founder", status: "waiting", action: "Master franchise enquiry for Rajasthan scored 84. Waiting for your approval to call." },
  { from: "wa", via: ["follow"], to: "franchise", status: "done", action: "Followed up a unit franchise lead from last week's expo." },
  { from: "pos", via: ["watch"], to: "ops", status: "flagged", action: "Noida outlet wastage three times the network's level, flagged with its order history." },
  { from: "stock", via: ["forecast"], to: "managers", status: "done", action: "Next week's order sized for each outlet, with the summer flavours stocked up." },
  { from: "docs", via: ["train"], to: "managers", status: "done", action: "Answered a new outlet's question on the probiotic shake recipe, from the SOP." },
  { from: "docs", via: ["story"], to: "franchise", status: "done", action: "The brand story rewritten for the Ontario launch, from the same product knowledge." },
];

const SYSTEMS = [
  { name: "A franchise pipeline that qualifies itself", body: "Every master franchise enquiry scored on capital, region and experience, routed to the right person and followed up on time." },
  { name: "One view of every outlet", body: "Daily sales, stock and wastage across franchisees in India and abroad, with the outlet that needs attention flagged." },
  { name: "Onboarding that runs itself", body: "Recipes, SOPs and brand standards answered the moment a new outlet asks, so the founder is not the training department." },
  { name: "Demand by outlet and season", body: "Each outlet's next order sized from its own sales, the season and the flavours that move there." },
  { name: "The story, told for each market", body: "The Ayurvedic story written for Delhi, California or Ontario from one product knowledge base, in the brand's voice." },
];

const MAP_VARS = {
  "--sm-accent": "#1E6A43",
  "--sm-gold": "#9A5B00",
  "--sm-ok": "#1E6A43",
  "--sm-red": "#A3261A",
  "--sm-node": "#FFFFFF",
  "--sm-node-stroke": "#CFD6CF",
  "--sm-node-lit": "#13201A",
  "--sm-agent": "#FFFFFF",
  "--sm-agent-stroke": "rgba(30,106,67,0.32)",
  "--sm-agent-lit": "#E3F1E8",
  "--sm-wait-fill": "#FBF0DE",
  "--sm-text": "#13201A",
  "--sm-sub": "#4C5A52",
  "--sm-line": "rgba(19,32,26,0.16)",
  "--sm-frame": "rgba(30,106,67,0.04)",
  "--sm-frame-stroke": "rgba(30,106,67,0.30)",
  "--sm-frame-label": "#1E6A43",
  "--sm-icon": "#3A4640",
  "--sm-tower": "#FFFFFF",
  "--sm-tower-border": "#CFD6CF",
  "--sm-tower-text": "#13201A",
  "--sm-tower-muted": "#4C5A52",
  "--sm-tower-agent": "#1E6A43",
  "--sm-tower-rule": "rgba(19,32,26,0.07)",
};

const NUMBERS = [
  { name: "Enquiries qualified", body: "Every enquiry scored the day it arrives, so the team calls the people who can actually take a state, and nobody good waits a week." },
  { name: "Wastage by outlet", body: "Each outlet against the network, every day. The one throwing product away is flagged while the fix is still a smaller order." },
  { name: "Time to onboard a new outlet", body: "From signing to the first good day of sales, with recipes and standards answered on demand instead of by the founder." },
];

export default function GopalsDemo() {
  return (
    <main id="main" className="sk gp" data-theme="light">
      <section className="sk-hero">
        <div className="container sk-wrap">
          <p className="sk-for">Prepared for Gopal's 56 by Deeper Designs</p>
          <h1 className="sk-h1">{renderSerif("More states, more countries, more enquiries. {serif}One view of all of it.{/serif}")}</h1>
          <p className="sk-lead">
            A concept for Gopal's 56: a franchise pipeline that qualifies itself, one view of every outlet in India and
            abroad, and onboarding that does not need the founder in the room.
          </p>
          <div className="sk-hero-row">
            <a className="sk-btn sk-btn-main" href="#try">
              Score a franchise enquiry
            </a>
            <p className="sk-sample">Concept demo with sample data.</p>
          </div>
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("One system, many agents, {serif}built around how your franchise already runs.{/serif}")}</h2>
          <p className="sk-body">
            Enquiries, conversations, outlet sales and your recipes already exist. Each agent is a feature of the same
            system: one scores and follows up enquiries, one watches every outlet, one sizes the next order, one trains
            new outlets, and every master franchise shortlist stops for the founder.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["What you already run", "Your people"]}
            towerName="Franchise board"
            title="Franchise enquiries, WhatsApp and email, outlet billing, stock and wastage, and recipes feed the Franchise Qualifier, Follow-up Closer, Outlet Watch, Demand Forecaster, Training Desk and Story Writer, which serve the franchise team, outlet managers and the head of operations. A priority master franchise lead waits at the Approval Desk for the founder."
            towerNote="Sample data. Scores, outlets and events are made up for the demo."
          />
        </div>
      </section>

      <section className="sk-section" id="try">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Enter an enquiry. {serif}Watch it qualify itself.{/serif}")}</h2>
          <p className="sk-body">Capital, region and experience become a score, a route and a follow-up plan. Sample criteria.</p>
          <Enquiry />
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Every outlet, {serif}one map.{/serif}")}</h2>
          <p className="sk-body">Sample outlets, placed by region rather than to scale. Tap any outlet; one is flagged.</p>
          <OutletMap />
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Five systems, {serif}one brand.{/serif}")}</h2>
          <ul className="sk-nums gp-systems">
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
            We would start with the franchise pipeline, connected to the forms and WhatsApp numbers enquiries already
            arrive on, then add the outlet view.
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
            Concept demo with sample data. Scores, criteria, outlets and figures are made up for the demo; no Gopal's 56
            data is used.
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

        .gp { --sk-bg: #F1F4EF; --sk-paper: #FFFFFF; --sk-ink: #13201A; --sk-muted: #44524A; --sk-dim: #56645B; --sk-rule: #CFD6CF; --sk-heat: #1E6A43; --sk-heat-soft: #E3F1E8; --gp-saffron: #B8650A; --gp-saffron-soft: #FCEBD6; }
        .gp .sk-btn-main { background: #1E6A43; }
        .gp .sk-btn-main:hover { background: #185837; }
        .gp-systems { grid-template-columns: repeat(3, minmax(0, 1fr)); }

        .fq { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px; align-items: start; }
        .fq-form { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 16px; padding: 22px; display: grid; gap: 18px; }
        .fq-seg { margin: 0; padding: 0; border: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; min-width: 0; }
        .fq-seg legend, .fq-field label { display: block; font-size: 15px; font-weight: 600; margin: 0 0 8px; padding: 0; }
        .gp-seg { min-height: 52px; padding: 8px 12px; border-radius: 12px; border: 1px solid var(--sk-rule); background: #F7F9F6; color: var(--sk-ink); font-size: 14.5px; font-weight: 500; cursor: pointer; text-align: left; }
        .gp-seg.is-on { border-color: var(--sk-heat); background: var(--sk-heat-soft); }
        .fq-field input[type="range"] { width: 100%; accent-color: #1E6A43; min-height: 28px; }
        .fq-field select { width: 100%; min-height: 48px; padding: 8px 12px; border-radius: 10px; border: 1px solid var(--sk-rule); background: #FFFFFF; color: var(--sk-ink); font-size: 16px; }
        .gp-seg:focus-visible, .fq-field select:focus-visible, .fq-approve:focus-visible, .om-hit:focus-visible { outline: 2px solid var(--sk-heat); outline-offset: 2px; }
        .fq-note { font-size: 12.5px; color: var(--sk-dim); margin: 0; }
        .fq-card { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 16px; padding: 24px; border-top: 6px solid #8A968F; position: sticky; top: 96px; transition: border-color 240ms ease; }
        .fq-card.g-priority { border-top-color: #1E6A43; }
        .fq-card.g-nurture { border-top-color: var(--gp-saffron); }
        .fq-score { display: flex; align-items: baseline; gap: 8px; flex-wrap: wrap; margin-bottom: 14px; }
        .fq-num { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 56px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
        .fq-of { font-size: 16px; color: var(--sk-dim); }
        .fq-grade { margin-left: auto; font-size: 14px; font-weight: 700; padding: 6px 12px; border-radius: 999px; background: #E8ECE9; color: #44524A; }
        .g-priority .fq-grade { background: #1E6A43; color: #FFFFFF; }
        .g-nurture .fq-grade { background: var(--gp-saffron-soft); color: #7A4207; }
        .fq-reasons { margin: 0 0 14px; padding-left: 18px; font-size: 15px; line-height: 1.6; color: var(--sk-muted); }
        .fq-route { font-size: 15px; margin: 0 0 12px; }
        .fq-route span { color: var(--sk-dim); margin-right: 6px; }
        .fq-plan { margin: 0; padding: 12px 12px 12px 30px; background: #F7F9F6; border-radius: 12px; font-size: 14.5px; line-height: 1.6; color: var(--sk-ink); }
        .fq-hold { margin-top: 14px; padding: 12px; border-radius: 12px; background: var(--gp-saffron-soft); border: 1px solid rgba(184,101,10,0.3); }
        .fq-hold p { margin: 0 0 10px; font-size: 14px; line-height: 1.45; color: #7A4207; }
        .fq-approve { min-height: 44px; padding: 0 18px; border-radius: 999px; background: #9A5408; color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; }
        .fq-ok { margin: 14px 0 0; font-size: 14px; color: #1E6A43; font-weight: 500; }

        .om { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 20px; align-items: start; }
        .om-panels { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .om-panel { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 16px; padding: 12px; }
        .om-title { font-size: 14px; font-weight: 600; margin: 4px 6px 8px; }
        .om-svg { width: 100%; height: auto; display: block; }
        .om-grid { fill: rgba(19,32,26,0.12); }
        .om-dot { fill: #1E6A43; stroke: #FFFFFF; stroke-width: 2; transition: r 200ms ease; }
        .om-flag { fill: #B8650A; }
        .om-pulse { fill: rgba(184,101,10,0.25); animation: gpPulse 1.8s ease-out infinite; transform-origin: center; transform-box: fill-box; }
        @keyframes gpPulse { 0% { transform: scale(0.6); opacity: 0.9; } 100% { transform: scale(1.6); opacity: 0; } }
        .om-label { font: 600 12px var(--font-geist-sans), system-ui, sans-serif; fill: #13201A; paint-order: stroke; stroke: #FFFFFF; stroke-width: 4px; }
        .om-hit { width: 28px; height: 28px; border: 0; border-radius: 50%; background: transparent; cursor: pointer; padding: 0; }
        .om-card { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 16px; padding: 22px; border-top: 6px solid #1E6A43; }
        .om-card.is-flag { border-top-color: #B8650A; }
        .om-name { font-size: 18px; font-weight: 600; margin: 0 0 12px; }
        .om-stats { margin: 0 0 12px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .om-stats dt { font-size: 12px; color: var(--sk-dim); }
        .om-stats dd { margin: 2px 0 0; font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 18px; font-weight: 600; }
        .is-flag .om-stats div:nth-child(2) dd, .is-flag .om-stats div:nth-child(3) dd { color: #9A5408; }
        .om-line { font-size: 15px; line-height: 1.55; color: var(--sk-muted); margin: 0; }

        @media (max-width: 899px) {
          .sk-nums, .gp-systems { grid-template-columns: 1fr; }
          .fq, .om { grid-template-columns: 1fr; }
          .fq-card { position: relative; top: 0; }
        }
        @media (max-width: 639px) {
          .sk { padding-top: 72px; }
          .sk-actions .sk-btn { width: 100%; }
          .fq-form, .fq-card { padding: 18px; }
          .om-panels { grid-template-columns: 1fr; }
        }
        @media (prefers-reduced-motion: reduce) {
          .om-pulse { animation: none; }
          .fq-card { transition: none; }
        }
      `}</style>
    </main>
  );
}
