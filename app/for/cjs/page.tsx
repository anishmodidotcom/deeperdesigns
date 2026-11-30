import type { Metadata } from "next";
import { renderSerif } from "@/components/industry/text";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import LandedCost from "./LandedCost";

// Lead demo for CJS (OS Brain spec, 30 Nov 2026, approved by Anish). A
// one-page concept prepared for one warm lead and sent to them directly:
// noindex, not linked from anywhere, not in the sitemap. Sample data only,
// labelled as such. The buy-timing idea comes from the June prototypes in
// the mumbaidemo repo; this page rebuilds it on the Lab components.

export const metadata: Metadata = {
  title: "Prepared for CJS by Deeper Designs",
  description: "A concept demo with sample data: buy timing, enquiry to quote, and stock that does not sit.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent(
  "Hi Anish, I went through the CJS demo. Can we find thirty minutes?",
)}`;
const BOOKING = "https://calendly.com/modianish";

// The flow: what CJS already runs, the agents inside one system, and the
// people who need each result. The last stop is the approval point.
const TOOLS: MapNode[] = [
  { id: "prices", label: "Principal price lists", sub: "what you pay" },
  { id: "feeds", label: "Market feeds", sub: "crude, freight, USD/INR" },
  { id: "web", label: "Website and email", sub: "enquiries" },
  { id: "phones", label: "Sales phones", sub: "WhatsApp enquiries" },
  { id: "tally", label: "Tally", sub: "stock and ageing" },
];
const AGENTS: MapNode[] = [
  { id: "landed", label: "Landed Cost Calculator" },
  { id: "buy", label: "Buy-Timing Desk" },
  { id: "match", label: "Enquiry Matcher" },
  { id: "quote", label: "Quote Builder" },
  { id: "approve", label: "Approval Desk" },
  { id: "follow", label: "Follow-up Closer" },
  { id: "ageing", label: "Ageing Stock Watch" },
  { id: "forecast", label: "Demand Forecaster" },
];
const PEOPLE: MapNode[] = [
  { id: "proc", label: "Procurement", sub: "buy or wait, with why" },
  { id: "sales", label: "Sales team", sub: "quotes in minutes" },
  { id: "owner", label: "Owner", sub: "approves the exceptions" },
  { id: "credit", label: "Accounts and credit", sub: "credit lines freed" },
];
const ROUTES: MapRoute[] = [
  { from: "feeds", via: ["landed", "buy"], to: "proc", status: "done", action: "Epoxy resin landing under the month's average. Signal: buy the next lot now." },
  { from: "web", via: ["match", "quote"], to: "sales", status: "done", action: "Website enquiry matched to the right grade and principal; quote drafted." },
  { from: "phones", via: ["quote", "approve"], to: "owner", status: "waiting", action: "Large order quoted below your margin floor. Waiting for your approval." },
  { from: "tally", via: ["ageing"], to: "credit", status: "flagged", action: "Pigment stock in coatings ageing past its window, flagged before it ties up credit." },
  { from: "prices", via: ["landed"], to: "proc", status: "done", action: "A principal's new price list loaded; landed cost re-worked for every product." },
  { from: "web", via: ["follow"], to: "sales", status: "done", action: "Followed up last week's quote that had no reply." },
  { from: "tally", via: ["forecast"], to: "owner", status: "done", action: "Next quarter's demand by vertical: what to reorder and what to hold." },
];

const SYSTEMS = [
  {
    name: "Buy-timing intelligence",
    body: "Landed cost tracked against crude, freight and the rupee for every product you import, with a buy-now-or-wait signal and the reason behind it.",
  },
  {
    name: "Enquiry to quote in minutes",
    body: "Every enquiry from the website, email or a salesperson's phone captured, matched to the right product and principal, quoted, and followed up.",
  },
  {
    name: "Stock that does not sit",
    body: "Ageing stock flagged by vertical before it ties up credit lines, with a demand forecast by industry so the next buy is the right size.",
  },
];

const MAP_VARS = {
  "--sm-accent": "#2747C9",
  "--sm-gold": "#9A5B00",
  "--sm-ok": "#12703B",
  "--sm-red": "#A3261A",
  "--sm-node": "#FFFFFF",
  "--sm-node-stroke": "#CDD2D6",
  "--sm-node-lit": "#101418",
  "--sm-agent": "#FFFFFF",
  "--sm-agent-stroke": "rgba(39,71,201,0.32)",
  "--sm-agent-lit": "#E7ECFB",
  "--sm-wait-fill": "#FBF0DE",
  "--sm-text": "#101418",
  "--sm-sub": "#4B535B",
  "--sm-line": "rgba(16,20,24,0.16)",
  "--sm-frame": "rgba(39,71,201,0.035)",
  "--sm-frame-stroke": "rgba(39,71,201,0.30)",
  "--sm-frame-label": "#2747C9",
  "--sm-icon": "#3A4046",
  "--sm-tower": "#FFFFFF",
  "--sm-tower-border": "#CDD2D6",
  "--sm-tower-text": "#101418",
  "--sm-tower-muted": "#4B535B",
  "--sm-tower-agent": "#2747C9",
  "--sm-tower-rule": "rgba(16,20,24,0.07)",
};

const NUMBERS = [
  {
    name: "Buy price versus the month's average",
    body: "For every product you import, what you paid against what the market averaged that month. Timing shows up as money.",
  },
  {
    name: "Quote turnaround",
    body: "From the enquiry landing to the quote going out, by channel and by salesperson. The slow step shows itself.",
  },
  {
    name: "Value of ageing stock",
    body: "Stock past its window, by vertical, in rupees. Flagged early enough to move it before it sits on a credit line.",
  },
];

export default function CjsDemo() {
  return (
    <main id="main" className="sk cj" data-theme="light">
      <section className="sk-hero">
        <div className="container sk-wrap">
          <p className="sk-for">Prepared for CJS by Deeper Designs</p>
          <h1 className="sk-h1">{renderSerif("Landed cost moves with crude, freight and the rupee. {serif}The buy decision should move with it.{/serif}")}</h1>
          <p className="sk-lead">
            A concept for CJS: one system that tells procurement when to buy, turns every enquiry into a quote in
            minutes, and flags stock before it ties up a credit line.
          </p>
          <div className="sk-hero-row">
            <a className="sk-btn sk-btn-main" href="#try">
              Move the market yourself
            </a>
            <p className="sk-sample">Concept demo with sample data.</p>
          </div>
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("One system, many agents, {serif}built around how your desk already runs.{/serif}")}</h2>
          <p className="sk-body">
            Prices, enquiries and stock already live in your price lists, inboxes, phones and Tally. Each agent is a
            feature of the same system: one works out landed cost, one calls the timing, one matches and quotes, one
            watches ageing stock, and anything below your margin floor stops for you to approve.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["What you already run", "Your people"]}
            towerName="Desk board"
            title="Price lists, market feeds, website and email, sales phones and Tally feed the Landed Cost Calculator, Buy-Timing Desk, Enquiry Matcher, Quote Builder, Follow-up Closer, Ageing Stock Watch and Demand Forecaster, which brief procurement, sales, the owner and accounts. A quote below the margin floor waits at the Approval Desk for the owner."
            towerNote="Sample data. Products and events are made up for the demo."
          />
        </div>
      </section>

      <section className="sk-section" id="try">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Move crude, freight and the rupee. {serif}Watch the call change.{/serif}")}</h2>
          <p className="sk-body">The signal compares today's landed cost with the month's average. Sample prices throughout.</p>
          <LandedCost />
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Three systems, {serif}one desk.{/serif}")}</h2>
          <ul className="sk-nums cj-systems">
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
            We would start with your ten most-imported products and a year of what you actually paid for them, then
            add enquiries and stock once the buy signal has earned its place.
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
            Concept demo with sample data. Products, prices, duty rates and events are made up for the demo; no CJS
            or principal data is used.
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

        .cj { --sk-bg: #F2F3EF; --sk-paper: #FFFFFF; --sk-ink: #101418; --sk-muted: #4B535B; --sk-dim: #59616A; --sk-rule: #CDD2D6; --sk-heat: #2747C9; --sk-heat-soft: #E7ECFB; --cj-buy: #12703B; --cj-buy-soft: #E2F2E8; --cj-wait: #9A5B00; --cj-wait-soft: #FBF0DE; }
        .cj .sk-btn-main { background: #101418; }
        .cj-systems li { border-top-color: #101418; }

        /* Landed cost desk */
        .lc { display: grid; gap: 22px; }
        .lc-products { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; min-width: 0; }
        .lc-label { font-size: 14px; color: var(--sk-dim); margin: 0 0 10px; padding: 0; width: 100%; }
        .lc-chip { display: grid; gap: 2px; text-align: left; min-height: 52px; padding: 8px 16px; border-radius: 12px; border: 1px solid var(--sk-rule); background: var(--sk-paper); color: var(--sk-ink); cursor: pointer; }
        .lc-chip.is-on { border-color: var(--sk-heat); background: var(--sk-heat-soft); }
        .lc-chip:focus-visible, .lc-reset:focus-visible { outline: 2px solid var(--sk-heat); outline-offset: 2px; }
        .lc-chip-name { font-size: 15px; font-weight: 600; }
        .lc-chip-sub { font-size: 12.5px; color: var(--sk-dim); }
        .lc-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 20px; align-items: start; }
        .lc-controls { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 16px; padding: 22px; display: grid; gap: 22px; }
        .lc-slider-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin-bottom: 10px; }
        .lc-slider-head label { font-size: 16px; font-weight: 600; }
        .lc-slider-head output { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 18px; font-weight: 600; color: var(--sk-ink); }
        .lc-track { position: relative; height: 28px; }
        .lc-track input { -webkit-appearance: none; appearance: none; width: 100%; height: 28px; background: transparent; margin: 0; position: relative; z-index: 2; cursor: pointer; }
        .lc-track::before { content: ""; position: absolute; left: 0; right: 0; top: 12px; height: 4px; border-radius: 2px; background: linear-gradient(to right, var(--sk-heat) var(--p), var(--sk-rule) var(--p)); }
        .lc-base { position: absolute; left: var(--b); top: 6px; width: 2px; height: 16px; background: var(--sk-ink); opacity: 0.5; transform: translateX(-1px); z-index: 1; }
        .lc-track input::-webkit-slider-thumb { -webkit-appearance: none; width: 24px; height: 24px; border-radius: 50%; background: #FFFFFF; border: 2px solid var(--sk-heat); box-shadow: 0 1px 3px rgba(16,20,24,0.2); }
        .lc-track input::-moz-range-thumb { width: 22px; height: 22px; border-radius: 50%; background: #FFFFFF; border: 2px solid var(--sk-heat); }
        .lc-track input:focus-visible::-webkit-slider-thumb { outline: 2px solid var(--sk-ink); outline-offset: 2px; }
        .lc-unit { font-size: 12.5px; color: var(--sk-dim); margin: 6px 0 0; }
        .lc-reset { justify-self: start; min-height: 40px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--sk-rule); background: transparent; color: var(--sk-ink); font-size: 14px; cursor: pointer; }

        .lc-out { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 16px; padding: 24px; border-top: 6px solid var(--sk-dim); transition: border-color 240ms ease; }
        .lc-out.sig-buy { border-top-color: var(--cj-buy); }
        .lc-out.sig-wait { border-top-color: var(--cj-wait); }
        .lc-out-label { font-size: 14px; color: var(--sk-dim); margin: 0 0 6px; }
        .lc-out-big { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: clamp(36px, 5vw, 52px); font-weight: 600; letter-spacing: -0.02em; margin: 0; line-height: 1.05; font-variant-numeric: tabular-nums; }
        .lc-out-big span { font-family: var(--font-geist-sans), system-ui, sans-serif; font-size: 18px; font-weight: 500; color: var(--sk-dim); letter-spacing: 0; }
        .lc-out-avg { font-size: 14px; color: var(--sk-muted); margin: 8px 0 18px; font-variant-numeric: tabular-nums; }
        .lc-signal { display: grid; grid-template-columns: auto 1fr; gap: 6px 14px; align-items: center; padding: 14px; border-radius: 12px; background: #F2F3EF; }
        .sig-buy .lc-signal { background: var(--cj-buy-soft); }
        .sig-wait .lc-signal { background: var(--cj-wait-soft); }
        .lc-signal-flag { font-size: 15px; font-weight: 700; color: #FFFFFF; background: var(--sk-dim); padding: 8px 14px; border-radius: 999px; white-space: nowrap; transition: background 240ms ease; }
        .sig-buy .lc-signal-flag { background: var(--cj-buy); }
        .sig-wait .lc-signal-flag { background: var(--cj-wait); }
        .lc-signal p { margin: 0; font-size: 15px; line-height: 1.45; color: var(--sk-ink); }
        .lc-reason, .lc-lot { font-size: 15px; line-height: 1.55; color: var(--sk-muted); margin: 14px 0 0; }
        .lc-break { margin: 18px 0 0; padding-top: 14px; border-top: 1px dashed var(--sk-rule); display: grid; grid-template-columns: 1fr 1fr; gap: 10px 16px; }
        .lc-break dt { font-size: 12.5px; color: var(--sk-dim); }
        .lc-break dd { margin: 2px 0 0; font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 14px; }
        .lc-note { font-size: 13px; color: var(--sk-dim); margin: 0; }

        @media (max-width: 899px) {
          .sk-nums { grid-template-columns: 1fr; }
          .lc-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 639px) {
          .sk { padding-top: 72px; }
          .sk-actions .sk-btn { width: 100%; }
          .lc-controls, .lc-out { padding: 18px; }
          .lc-signal { grid-template-columns: 1fr; }
          .lc-signal-flag { justify-self: start; }
        }
        @media (prefers-reduced-motion: reduce) {
          .lc-out, .lc-signal-flag { transition: none; }
        }
      `}</style>
    </main>
  );
}
