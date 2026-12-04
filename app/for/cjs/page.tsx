import type { Metadata } from "next";
import { Be_Vietnam_Pro, Roboto, Roboto_Mono } from "next/font/google";
import LeadBrief from "@/components/system/LeadBrief";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import BuyDesk from "./BuyDesk";
import LandedCost from "./LandedCost";

// v2 (30 Nov, Anish's notes): the page wears CJS's own brand: Be Vietnam
// Pro and Roboto from their site, their navy and blue, their logo small in
// the prepared-for line. The hero opens on a running buy desk.
const display = Be_Vietnam_Pro({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--cj-display" });
const body = Roboto({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--cj-body" });
const mono = Roboto_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--sk-mono" });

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
  "Hi Anish, I went through the CJS demo. Let's set up a working session.",
)}`;
const BOOKING = "https://calendly.com/modianish";

// The flow: what CJS already runs, the agents inside one system, and the
// people who need each result. The last stop is the approval point.
const TOOLS: MapNode[] = [
  { id: "prices", label: "Principal price lists", sub: "what you pay" },
  { id: "feeds", label: "Market feeds", sub: "crude, freight, USD/INR" },
  { id: "web", label: "Website and email", sub: "enquiries" },
  { id: "phones", label: "Sales phones", sub: "WhatsApp enquiries" },
  { id: "books", label: "Books", sub: "stock and ageing" },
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
  { id: "sales", label: "Sales team", sub: "quotes drafted for them" },
  { id: "owner", label: "Owner", sub: "approves the exceptions" },
  { id: "credit", label: "Accounts and credit", sub: "credit lines freed" },
];
const ROUTES: MapRoute[] = [
  { from: "feeds", via: ["landed", "buy"], to: "proc", status: "done", action: "Epoxy resin landing under the month's average. Signal: buy the next lot now." },
  { from: "web", via: ["match", "quote"], to: "sales", status: "done", action: "Website enquiry matched to the right grade and principal; quote drafted." },
  { from: "phones", via: ["quote", "approve"], to: "owner", status: "waiting", action: "Large order quoted below your margin floor. Waiting for your approval." },
  { from: "books", via: ["ageing"], to: "credit", status: "flagged", action: "Pigment stock in coatings ageing past its window, flagged before it ties up credit." },
  { from: "prices", via: ["landed"], to: "proc", status: "done", action: "A principal's new price list loaded; landed cost re-worked for every product." },
  { from: "web", via: ["follow"], to: "sales", status: "done", action: "Followed up last week's quote that had no reply." },
  { from: "books", via: ["forecast"], to: "owner", status: "done", action: "Next quarter's demand by vertical: what to reorder and what to hold." },
];

const SYSTEMS = [
  {
    name: "Buy-timing intelligence",
    body: "Landed cost tracked against crude, freight and the rupee for every product you import, with a buy-now-or-wait signal and the reason behind it.",
  },
  {
    name: "Enquiry to drafted quote",
    body: "Each enquiry from the website, email or a salesperson's phone is captured, matched to the right product and principal, drafted as a quote for your salesperson to check, and followed up.",
  },
  {
    name: "Stock that does not sit",
    body: "Ageing stock flagged by vertical before it ties up credit lines, with a demand forecast by industry so the next buy is the right size.",
  },
];

const MAP_VARS = {
  "--sm-accent": "#1F64D6",
  "--sm-gold": "#9A5B00",
  "--sm-ok": "#12703B",
  "--sm-red": "#A3261A",
  "--sm-node": "#FFFFFF",
  "--sm-node-stroke": "#CDD2D6",
  "--sm-node-lit": "#0B2340",
  "--sm-agent": "#FFFFFF",
  "--sm-agent-stroke": "rgba(31,100,214,0.35)",
  "--sm-agent-lit": "#E8F0FD",
  "--sm-wait-fill": "#FBF0DE",
  "--sm-text": "#0B2340",
  "--sm-sub": "#4B535B",
  "--sm-line": "rgba(16,20,24,0.16)",
  "--sm-frame": "rgba(93,151,239,0.06)",
  "--sm-frame-stroke": "rgba(31,100,214,0.35)",
  "--sm-frame-label": "#1F64D6",
  "--sm-icon": "#3A4046",
  "--sm-tower": "#FFFFFF",
  "--sm-tower-border": "#CDD2D6",
  "--sm-tower-text": "#0B2340",
  "--sm-tower-muted": "#4B535B",
  "--sm-tower-agent": "#1F64D6",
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
    <main id="main" className={`sk cj ${display.variable} ${body.variable} ${mono.variable}`} data-theme="light">
      <section className="sk-hero">
        <div className="container sk-wrap">
          <p className="sk-for">
            <span>Prepared for</span>
            <img src="/for/cjs/logo.png" alt="CJS Specialty Chemicals" width={212} height={35} />
            <span>by Deeper Designs</span>
          </p>
          <div className="sk-hero-grid">
            <h1 className="sk-h1">
              Landed cost moves with crude, freight and the rupee.{" "}
              <span className="sk-accent">The buy decision should move with it.</span>
            </h1>
            <div>
              <p className="sk-lead">
                A concept for CJS: one system that gives procurement a buy-now-or-wait signal with the reason behind it,
                turns each enquiry into a drafted quote, and flags stock before it ties up a credit line.
              </p>
              <div className="sk-hero-row">
                <a className="sk-btn sk-btn-main" href="#try">
                  Move the market yourself
                </a>
                <p className="sk-sample">Concept demo with sample data.</p>
              </div>
            </div>
          </div>
          <LeadBrief
            problem="Landed cost on imported products moves with crude, freight and the rupee, while the numbers behind a buy decision sit in price lists, inboxes and the books."
            cost="On distribution margins, buying one large lot a few weeks early or late changes what that product earns. Stock that sits past its window ties up working capital."
            shows="Pick a product below, move crude, freight and the rupee, and watch landed cost and the buy-now-or-wait signal change. Sample prices throughout."
            next="A proper working session with you and whoever leads procurement, on your ten most-imported products and what you paid for them last year."
            tone={{ accent: "#003060", next: "#1F64D6", paper: "#F7FAFE", rule: "#D6DFEA", ink: "#0B2340", text: "#44546A" }}
          />
          <BuyDesk />
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">
            One system, many agents, <span className="sk-accent">built around how your desk already runs.</span>
          </h2>
          <p className="sk-body">
            Prices, enquiries and stock already live in your price lists, inboxes, phones and the books. Each agent is a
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
            title="Price lists, market feeds, website and email, sales phones and the books feed the Landed Cost Calculator, Buy-Timing Desk, Enquiry Matcher, Quote Builder, Follow-up Closer, Ageing Stock Watch and Demand Forecaster, which brief procurement, sales, the owner and accounts. A quote below the margin floor waits at the Approval Desk for the owner."
            towerNote="Sample data. Products and events are made up for the demo."
          />
        </div>
      </section>

      <section className="sk-section" id="try">
        <div className="container sk-wrap">
          <h2 className="sk-h2">
            Move crude, freight and the rupee. <span className="sk-accent">Watch the call change.</span>
          </h2>
          <p className="sk-body">The signal compares today's landed cost with the month's average. Sample prices throughout.</p>
          <LandedCost />
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">
            Three systems, <span className="sk-accent">one desk.</span>
          </h2>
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
            We measure all three from your own purchase records, enquiries and stock for the first two weeks, before we change anything, so the
            starting line is yours and not ours.
          </p>
        </div>
      </section>

      <section className="sk-section sk-close">
        <div className="container sk-wrap">
          <h2 className="sk-h2">A proper working session.</h2>
          <p className="sk-body">
            With you and whoever leads procurement. We would start with your ten most-imported products and a year of what you actually paid for them, then
            add enquiries and stock once the buy signal has earned its place.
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

        .cj { --sk-bg: #FFFFFF; --sk-paper: #F7FAFE; --sk-ink: #0B2340; --sk-muted: #44546A; --sk-dim: #5A6A80; --sk-rule: #D6DFEA; --sk-heat: #1F64D6; --sk-heat-soft: #E8F0FD; --cj-buy: #12703B; --cj-buy-soft: #E2F2E8; --cj-wait: #9A5B00; --cj-wait-soft: #FBF0DE; font-family: var(--cj-body), system-ui, sans-serif; }
        .cj .sk-h1, .cj .sk-h2, .cj h3 { font-family: var(--cj-display), system-ui, sans-serif; }
        .cj .sk-btn-main { background: #003060; color: #FFFFFF; }
        .cj .sk-btn-main:hover { background: #0B3F7A; }
        .cj-systems li { border-top-color: #5D97EF; }
        .cj .sk-nums li { border-top-color: #003060; }
        .sk-for { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 13px; font-weight: 500; }
        .sk-for img { height: 35px; width: auto; display: block; }
        .sk-hero-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .cj .sk-hero { padding: 20px 0 24px; }
        .cj .sk-h1 { font-size: clamp(32px, 4.2vw, 54px); font-weight: 700; line-height: 1.06; letter-spacing: -0.03em; margin: 0; color: #003060; }
        .cj .sk-h2 { font-weight: 700; letter-spacing: -0.025em; color: #003060; }
        .sk-accent { color: #1F64D6; }
        .cj .sk-lead { font-size: 17px; max-width: 520px; margin-bottom: 22px; }

        /* Buy desk, the hero */
        .bd { background: #061A30; color: #EAF1FB; border-radius: 18px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(0,48,96,0.55); }
        .bd-top { display: flex; justify-content: space-between; align-items: center; margin: 0 4px 14px; gap: 12px; }
        .bd-title { display: flex; align-items: center; gap: 10px; font-size: 14px; flex-wrap: wrap; }
        .bd-title strong { font-family: var(--cj-display), system-ui, sans-serif; font-weight: 700; }
        .bd-sub { color: #8FA6C4; font-size: 12px; }
        .bd-tag { font-size: 11px; color: #8FA6C4; border: 1px solid rgba(143,166,196,0.35); border-radius: 999px; padding: 3px 9px; white-space: nowrap; }
        .bd-live { width: 8px; height: 8px; border-radius: 50%; background: #5A6A80; }
        .bd-live.is-on { background: #5D97EF; animation: bdLive 1.6s ease-out infinite; }
        @keyframes bdLive { 0% { box-shadow: 0 0 0 0 rgba(93,151,239,0.6); } 100% { box-shadow: 0 0 0 10px rgba(93,151,239,0); } }
        .bd-market { margin: 0 0 14px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 12px; overflow: hidden; }
        .bd-market > div { background: #0A2442; padding: 12px 14px; }
        .bd-market dt { font-size: 11px; color: #8FA6C4; margin-bottom: 4px; }
        .bd-market dd { margin: 0; display: flex; align-items: baseline; gap: 10px; }
        .bd-v { font-family: var(--sk-mono), ui-monospace, monospace; font-size: 24px; font-weight: 500; font-variant-numeric: tabular-nums; }
        .bd-d { font-family: var(--sk-mono), ui-monospace, monospace; font-size: 12px; color: #8FA6C4; }
        .bd-d.is-up, .bd-diff.is-up, .bd-foot .is-up { color: #FFB27A; }
        .bd-d.is-down, .bd-diff.is-down, .bd-foot .is-down { color: #7FD8A6; }
        .bd-unit { font-size: 11px; color: #6F86A6; }
        .bd-table { border-radius: 12px; overflow: hidden; background: #0A2442; }
        .bd-table table { width: 100%; border-collapse: collapse; }
        .bd-table th { text-align: left; font-weight: 400; font-size: 11px; color: #8FA6C4; padding: 12px 14px 8px; }
        .bd-table td { padding: 10px 14px; border-top: 1px solid rgba(255,255,255,0.06); vertical-align: middle; }
        .bd-table tr { transition: background 400ms; }
        .bd-table .num { text-align: right; }
        .bd-table tr.is-buy td { background: rgba(30,138,82,0.08); }
        .bd-spark { width: 22%; }
        .bd-name strong { display: block; font-size: 14px; font-weight: 500; }
        .bd-name small { font-size: 11.5px; color: #8FA6C4; }
        .bd-price { font-family: var(--sk-mono), ui-monospace, monospace; font-size: 15px; font-variant-numeric: tabular-nums; }
        .bd-diff { font-family: var(--sk-mono), ui-monospace, monospace; font-size: 13px; font-variant-numeric: tabular-nums; }
        .bd-spark svg { width: 100%; height: 28px; display: block; }
        .bd-line { fill: none; stroke: #5D97EF; stroke-width: 1.6; vector-effect: non-scaling-stroke; }
        .bd-avg { stroke: rgba(234,241,251,0.3); stroke-width: 1; stroke-dasharray: 2 3; vector-effect: non-scaling-stroke; }
        .bd-sig { display: inline-block; font-size: 12px; font-weight: 500; padding: 4px 10px; border-radius: 999px; white-space: nowrap; animation: bdSig 500ms cubic-bezier(0.16,1,0.3,1); }
        @keyframes bdSig { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: none; } }
        .bd-sig.is-buy { background: #1E8A52; color: #FFFFFF; }
        .bd-sig.is-need { background: rgba(234,241,251,0.12); color: #EAF1FB; }
        .bd-sig.is-wait { background: #B86A00; color: #FFFFFF; }
        .bd-foot { margin: 12px 4px 0; font-size: 13px; color: #B9C9DE; }
        .bd-foot strong { color: #EAF1FB; font-weight: 500; }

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
        .lc-slider-head output { font-family: var(--sk-mono), ui-monospace, monospace; font-size: 18px; font-weight: 600; color: var(--sk-ink); }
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
        .lc-out-big { font-family: var(--sk-mono), ui-monospace, monospace; font-size: clamp(36px, 5vw, 52px); font-weight: 600; letter-spacing: -0.02em; margin: 0; line-height: 1.05; font-variant-numeric: tabular-nums; }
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
        .lc-break dd { margin: 2px 0 0; font-family: var(--sk-mono), ui-monospace, monospace; font-size: 14px; }
        .lc-note { font-size: 13px; color: var(--sk-dim); margin: 0; }

        @media (max-width: 899px) {
          .sk-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .bd-market { grid-template-columns: 1fr; }
          .bd-hide { display: none; }
          .bd-table th, .bd-table td { padding-left: 10px; padding-right: 10px; }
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
          .bd-sig, .bd-live.is-on { animation: none; }
          .lc-out, .lc-signal-flag { transition: none; }
        }
      `}</style>
    </main>
  );
}
