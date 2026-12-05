import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import LeadBrief from "@/components/system/LeadBrief";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import NudgeDesk from "./NudgeDesk";
import NudgeTry from "./NudgeTry";

// Lead demo for Swaraj Gole, founder of Easy Way (sanitary pads sold
// mainly through the brand's own website). On 1 Oct 2026 he asked how we
// would approach sales, customer retention and automation, with pricing
// and what is included. On 8 Oct he said the website is the primary
// channel. Our 15 Oct note described WhatsApp messages that follow what a
// shopper does: a cart reminder, a reorder prompt timed to the pack, a
// win-back, and the pack upgrade shown at the moment she reorders. This
// page makes that one idea clickable and answers his price question with
// the paid pilot.
//
// Real: the pack ladder and pack prices, and free shipping on prepaid
// orders, as listed on the brand's site on 5 Dec 2026. Invented and
// labelled sample: shopper names, cities, days, the timing rules and the
// win-back offer. The demo times messages from the pack bought, not from
// anything personal, and shows no message without a number given at
// checkout. The page does not copy the brand's colours or logo.
//
// A one-page concept prepared for one lead and sent to him directly:
// noindex, not linked from anywhere, not in the sitemap.
// This static route sits beside the /for/[slug] industry pages and takes
// precedence over it.
const display = Archivo({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--ew-display" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--ew-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--ew-mono" });

export const metadata: Metadata = {
  title: "Prepared for Easy Way by Deeper Designs",
  description: "A concept demo: a reorder desk that sends one WhatsApp message at the right moment, timed to what each shopper did.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent(
  "Hi Anish, I went through the Easy Way reorder desk demo. Let's set up a working session.",
)}`;
const BOOKING = "https://calendly.com/modianish";

const TOOLS: MapNode[] = [
  { id: "store", label: "Your website store", sub: "visits, carts, orders" },
  { id: "videos", label: "Creator videos", sub: "who brought her" },
  { id: "wa", label: "WhatsApp", sub: "your official number" },
  { id: "stock", label: "Stock sheet", sub: "packs on hand" },
];
const AGENTS: MapNode[] = [
  { id: "visit", label: "Visit Reader" },
  { id: "cart", label: "Cart Nudge" },
  { id: "clock", label: "Reorder Clock" },
  { id: "upgrade", label: "Pack Upgrade" },
  { id: "approve", label: "Approval Desk" },
  { id: "count", label: "Creator Count" },
  { id: "forecast", label: "Stock Forecast" },
];
const PEOPLE: MapNode[] = [
  { id: "customer", label: "Customer", sub: "hears from you at the right time" },
  { id: "you", label: "You", sub: "approve offers" },
  { id: "creator", label: "Creators", sub: "judged on orders" },
  { id: "packing", label: "Packing and dispatch", sub: "knows next month" },
];
const ROUTES: MapRoute[] = [
  { from: "store", via: ["visit", "cart"], to: "customer", status: "done", action: "Cart left at payment. A reminder went within the hour, and she finished the order." },
  { from: "store", via: ["clock", "upgrade"], to: "customer", status: "done", action: "A 1-pack bought 24 days ago. Reorder prompt sent, with what the 3-pack saves per pack." },
  { from: "store", via: ["clock", "approve"], to: "you", status: "waiting", action: "A customer has been quiet for 60 days. The win-back offer is waiting for your yes." },
  { from: "videos", via: ["count"], to: "creator", status: "done", action: "A sample creator brought 14 first orders and 6 reorders this month. Counted on orders, not views." },
  { from: "wa", via: ["cart"], to: "customer", status: "done", action: "She replied to the reminder with a question. Answered from your product notes, and the order went through." },
  { from: "stock", via: ["forecast"], to: "packing", status: "flagged", action: "Reorders due next month are above the packs on hand. Flagged before it becomes a stock-out." },
];

const MAP_VARS = {
  "--sm-accent": "#5B3A9E",
  "--sm-gold": "#B07C10",
  "--sm-ok": "#2F7A55",
  "--sm-red": "#B3261E",
  "--sm-node": "#FFFFFF",
  "--sm-node-stroke": "#E2DCCD",
  "--sm-node-lit": "#231733",
  "--sm-agent": "#FFFFFF",
  "--sm-agent-stroke": "rgba(91,58,158,0.40)",
  "--sm-agent-lit": "#EFE9FA",
  "--sm-wait-fill": "#FBEFD2",
  "--sm-text": "#1E1729",
  "--sm-sub": "#554E63",
  "--sm-line": "rgba(35,23,51,0.16)",
  "--sm-frame": "rgba(91,58,158,0.04)",
  "--sm-frame-stroke": "rgba(91,58,158,0.30)",
  "--sm-frame-label": "#5B3A9E",
  "--sm-icon": "#2B2238",
  "--sm-tower": "#FFFFFF",
  "--sm-tower-border": "#E2DCCD",
  "--sm-tower-text": "#1E1729",
  "--sm-tower-muted": "#554E63",
  "--sm-tower-agent": "#5B3A9E",
  "--sm-tower-rule": "rgba(35,23,51,0.07)",
};

const NUMBERS = [
  {
    name: "Carts that come back",
    body: "Of the carts left at payment, how many finish the order after one message, and after two.",
  },
  {
    name: "First-time buyers who reorder",
    body: "How many order a second time, how many days it takes, and which pack they move to.",
  },
  {
    name: "Orders per creator",
    body: "Which creators bring buyers who come back, counted on orders and reorders, not views.",
  },
];

export default function EasyWayDemo() {
  return (
    <main id="main" className={`ew ${display.variable} ${sans.variable} ${mono.variable}`} data-theme="light">
      <section className="ew-hero">
        <div className="container ew-wrap">
          <p className="ew-for">
            <span>Prepared for</span>
            <span className="ew-mark">Easy Way</span>
            <span>by Deeper Designs</span>
          </p>
          <div className="ew-hero-grid">
            <h1 className="ew-h1">
              More second orders, <em>without you chasing each customer.</em>
            </h1>
            <div>
              <p className="ew-lead">
                A concept for Easy Way: a reorder desk that reads what each shopper did on your store, sends one
                WhatsApp message at the right moment from your official number, and keeps every offer for your yes.
              </p>
              <div className="ew-hero-row">
                <a className="ew-btn ew-btn-main" href="#try">
                  Pick a sample shopper
                </a>
                <p className="ew-sample">Concept demo. Shoppers and timing rules are sample data.</p>
              </div>
            </div>
          </div>
          <LeadBrief
            problem="Your store already knows who left at payment and who is about to finish a pack. Acting on that by hand, shopper by shopper, stops working once orders grow past a few a day."
            cost="Pads are bought again and again. A first-time buyer who is not reminded when her pack runs low may buy her next one from whichever brand is closest."
            shows="Pick a shopper below. What she did on the store becomes one WhatsApp message, timed to her pack, and any offer waits for your yes."
            next="A proper working session with you, on last month's orders and carts."
            tone={{ accent: "#5B3A9E", next: "#E3A72F", paper: "#FFFFFF", rule: "#E2DCCD", ink: "#1E1729", text: "#554E63" }}
          />
          <NudgeDesk />
        </div>
      </section>

      <section className="ew-section">
        <div className="container ew-wrap">
          <h2 className="ew-h2">
            One system for sales and retention, <em>from the first visit to the fifth order.</em>
          </h2>
          <p className="ew-body">
            It starts from the store you already run. Each part is a feature of the same system: one reads the visit,
            one brings back a cart, one times the reorder, one shows the bigger pack at the right moment, and any
            offer stops for you. The same system can later count orders per creator and tell packing what next month
            needs.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["Where it starts", "Who it is for"]}
            towerName="Reorder desk"
            title="Your website store, creator videos and WhatsApp feed the Visit Reader, Cart Nudge, Reorder Clock and Pack Upgrade, which serve the customer. A win-back offer waits at the Approval Desk for you. Creator videos feed Creator Count for creators, and the stock sheet feeds the Stock Forecast for packing and dispatch."
            towerNote="Sample data. Shoppers, days and events are made up for the demo."
          />
        </div>
      </section>

      <section className="ew-section" id="try">
        <div className="container ew-wrap">
          <h2 className="ew-h2">
            Pick a shopper. <em>See the one message she gets.</em>
          </h2>
          <p className="ew-body">
            Messages go only to customers who gave their number at checkout, are timed from the pack they bought, and
            stop on one word from them. The timing rules here are samples; yours replace them. Nothing you type leaves
            this page.
          </p>
          <NudgeTry />
        </div>
      </section>

      <section className="ew-section">
        <div className="container ew-wrap">
          <h2 className="ew-h2">The three numbers this system moves.</h2>
          <ul className="ew-nums">
            {NUMBERS.map((n) => (
              <li key={n.name}>
                <h3>{n.name}</h3>
                <p>{n.body}</p>
              </li>
            ))}
          </ul>
          <p className="ew-body ew-nums-note">
            We measure all three from your own store first, before changing anything, so the starting line is yours
            and not ours.
          </p>
        </div>
      </section>

      <section className="ew-section">
        <div className="container ew-wrap">
          <h2 className="ew-h2">
            You asked what it costs <em>and what is included.</em>
          </h2>
          <p className="ew-body">
            We would start with a paid pilot: the first part of the system, on your accounts, working in 3 working days,
            with one number we measure. For Easy Way that task is the cart reminder and the reorder prompt, and the number
            is how many of those shoppers order. The pilot is INR 30,000, credited against the build if you go ahead.
            If we cannot deliver what we promised, you get a refund.
          </p>
          <p className="ew-body">
            What we build sits on your accounts and is yours to keep. The price of anything larger is agreed before we
            start, and we teach your team to run it. Support after that is there if you want it.
          </p>
        </div>
      </section>

      <section className="ew-section ew-close">
        <div className="container ew-wrap">
          <h2 className="ew-h2">A proper working session.</h2>
          <p className="ew-body">
            With you, on last month&rsquo;s orders and carts and your real pack ladder. The session is free, and you
            get a written one-page plan within 48 hours.
          </p>
          <div className="ew-actions">
            <a className="ew-btn ew-btn-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
            <a className="ew-btn ew-btn-line" href={BOOKING} target="_blank" rel="noopener noreferrer">
              Book a working session
            </a>
          </div>
          <p className="ew-sample ew-sample-end">
            Concept demo. Pack prices are as listed on your site on 5 Dec 2026. Shoppers, cities, days, timing rules
            and the offer are made up for the demo; no Easy Way customer data is used.
          </p>
        </div>
      </section>

      <style>{`
        .ew {
          --ew-bg: #F7F3EA; --ew-paper: #FFFFFF; --ew-ink: #1E1729; --ew-muted: #554E63; --ew-dim: #6A627A;
          --ew-rule: #E2DCCD; --ew-violet: #5B3A9E; --ew-deep: #231733; --ew-amber: #E3A72F; --ew-amber-soft: #FBEFD2;
          --ew-ok: #2F7A55; --ew-ok-soft: #E3F1E9; --ew-flag: #8A5A00; --ew-violet-soft: #EFE9FA;
          background: var(--ew-bg); color: var(--ew-ink); padding-top: 96px; min-height: 100vh;
          font-family: var(--ew-sans), system-ui, sans-serif;
        }
        .ew-wrap { max-width: 1160px; }
        .ew-hero { padding: 20px 0 24px; }
        .ew-for { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 500; color: var(--ew-dim); margin: 0 0 20px; }
        .ew-mark { font-family: var(--ew-display), sans-serif; font-weight: 800; color: var(--ew-deep); font-size: 16px; letter-spacing: -0.01em; padding: 4px 10px; border-radius: 6px; background: var(--ew-paper); border: 1px solid var(--ew-rule); }
        .ew-hero-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .ew-h1 { font-family: var(--ew-display), sans-serif; font-size: clamp(34px, 4.6vw, 60px); font-weight: 800; line-height: 1.02; letter-spacing: -0.03em; margin: 0; color: var(--ew-deep); }
        .ew-h1 em, .ew-h2 em { font-style: normal; color: var(--ew-violet); }
        .ew-lead { font-size: clamp(16px, 1.3vw, 18px); line-height: 1.6; color: var(--ew-muted); margin: 0 0 22px; max-width: 520px; }
        .ew-hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; }
        .ew-sample { font-size: 13px; color: var(--ew-dim); margin: 0; padding: 6px 10px; border: 1px dashed var(--ew-rule); border-radius: 8px; background: rgba(255,255,255,0.6); }
        .ew-sample-end { display: inline-block; margin-top: 32px; }

        .ew-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 999px; font-size: 15px; font-weight: 600; text-decoration: none; transition: transform 160ms ease, background 160ms ease; }
        .ew-btn:active { transform: scale(0.98); }
        .ew-btn:focus-visible { outline: 2px solid var(--ew-violet); outline-offset: 3px; }
        .ew-btn-main { background: var(--ew-violet); color: #FFFFFF; }
        .ew-btn-main:hover { background: #47297F; }
        .ew-btn-wa { background: #25D366; color: #0B2416; }
        .ew-btn-line { border: 1px solid var(--ew-deep); color: var(--ew-deep); }

        .ew-section { padding: clamp(56px, 9vw, 112px) 0 0; }
        .ew-h2 { font-family: var(--ew-display), sans-serif; font-size: clamp(28px, 3.6vw, 44px); font-weight: 800; line-height: 1.06; letter-spacing: -0.025em; margin: 0 0 16px; max-width: 900px; color: var(--ew-deep); }
        .ew-body { font-size: 16.5px; line-height: 1.6; color: var(--ew-muted); margin: 0 0 32px; max-width: 700px; }
        .ew-nums { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
        .ew-nums li { background: var(--ew-paper); border: 1px solid var(--ew-rule); border-radius: 12px; padding: 22px; border-top: 4px solid var(--ew-amber); }
        .ew-nums h3 { font-family: var(--ew-display), sans-serif; font-size: 20px; font-weight: 700; margin: 0 0 8px; color: var(--ew-deep); letter-spacing: -0.01em; }
        .ew-nums p { font-size: 15px; line-height: 1.55; color: var(--ew-muted); margin: 0; }
        .ew-nums-note { margin-top: 24px; }
        .ew-close { padding-bottom: 96px; }
        .ew-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        /* Reorder desk, the hero */
        .fd { background: var(--ew-deep); color: #F1EDF7; border-radius: 16px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(35,23,51,0.6); }
        .fd-top { display: flex; justify-content: space-between; align-items: center; margin: 0 4px 14px; }
        .fd-title { display: flex; align-items: center; gap: 10px; font-size: 14px; }
        .fd-sub { color: #B9AECF; font-size: 12px; }
        .fd-live { width: 8px; height: 8px; border-radius: 50%; background: #80739A; }
        .fd-live.is-on { background: var(--ew-amber); animation: fdLive 1.6s ease-out infinite; }
        @keyframes fdLive { 0% { box-shadow: 0 0 0 0 rgba(227,167,47,0.6); } 100% { box-shadow: 0 0 0 10px rgba(227,167,47,0); } }
        .fd-clock { font-family: var(--ew-mono), ui-monospace, monospace; font-size: 15px; color: var(--ew-amber); font-variant-numeric: tabular-nums; }
        .fd-kpis { margin: 0 0 14px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden; }
        .fd-kpis > div { background: #2E1F45; padding: 12px 14px; }
        .fd-kpis dt { font-size: 11px; color: #B9AECF; margin-bottom: 4px; }
        .fd-kpis dd { margin: 0; font-size: 26px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
        .fd-kpis .is-wait dd { color: #F3C766; }
        .fd-main { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 14px; }
        .fd-cols { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; align-content: start; }
        .fd-col { background: #2E1F45; border-radius: 10px; padding: 10px 8px; min-height: 230px; }
        .fd-col-h { display: flex; justify-content: space-between; align-items: center; margin: 0 2px 8px; font-size: 12px; font-weight: 600; color: #E7E0F2; }
        .fd-col-n { font-family: var(--ew-mono), ui-monospace, monospace; font-size: 11px; color: #B9AECF; }
        .fd-cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        .fd-card { display: grid; gap: 2px; background: #3A2957; border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 8px; animation: fdIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .fd-card.is-wait { border-color: rgba(243,199,102,0.6); background: rgba(243,199,102,0.12); }
        .fd-card.is-pulse { animation: fdPulse 900ms ease-out; }
        @keyframes fdPulse { 0% { box-shadow: 0 0 0 0 rgba(227,167,47,0.7); } 100% { box-shadow: 0 0 0 10px rgba(227,167,47,0); } }
        @keyframes fdIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .fd-card-top { display: flex; justify-content: space-between; align-items: center; }
        .fd-card-id { font-family: var(--ew-mono), ui-monospace, monospace; font-size: 10px; color: #B9AECF; }
        .fd-card-score { font-family: var(--ew-mono), ui-monospace, monospace; font-size: 10px; white-space: nowrap; font-weight: 500; color: var(--ew-deep); background: var(--ew-amber); border-radius: 4px; padding: 0 5px; }
        .fd-card-city { font-size: 13px; font-weight: 600; color: #F8F5FC; line-height: 1.25; }
        .fd-card-item { font-size: 11.5px; color: #CFC5E0; line-height: 1.3; }
        .fd-card-flag { justify-self: start; margin-top: 4px; font-size: 10px; font-weight: 600; background: #F3C766; color: var(--ew-deep); border-radius: 3px; padding: 1px 5px; }
        .fd-feed { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .fd-ev { background: #2E1F45; border: 1px solid rgba(255,255,255,0.06); border-left: 3px solid #B79BEA; border-radius: 8px; padding: 9px 12px; animation: fdIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .fd-ev.tone-wait { border-left-color: #F3C766; }
        .fd-ev.tone-flag { border-left-color: #B9AECF; }
        .fd-ev-top { display: flex; justify-content: space-between; gap: 8px; font-family: var(--ew-mono), ui-monospace, monospace; font-size: 11px; color: #B9AECF; }
        .fd-ev-agent { color: var(--ew-amber); }
        .fd-ev p { margin: 4px 0 0; font-size: 13px; line-height: 1.45; color: #F1EDF7; }
        .fd-note { margin: 12px 4px 0; font-size: 11px; color: #A093B8; }

        /* Qualify, the try-it */
        .ql { display: grid; gap: 20px; }
        .ql-label { font-size: 14px; color: var(--ew-dim); margin: 0 0 12px; padding: 0; width: 100%; }
        .ql-presets { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; min-width: 0; }
        .ql-chip { min-height: 44px; padding: 8px 16px; border-radius: 999px; border: 1px solid var(--ew-rule); background: var(--ew-paper); color: var(--ew-ink); font-size: 14px; cursor: pointer; text-align: left; }
        .ql-chip:hover { border-color: var(--ew-violet); }
        .ql-chip:focus-visible, .ql-go:focus-visible, .ql-approve-yes:focus-visible { outline: 2px solid var(--ew-violet); outline-offset: 2px; }
        .ql-form { display: grid; grid-template-columns: 1.2fr 1.4fr 1fr 0.9fr 1fr auto; gap: 10px; align-items: end; background: var(--ew-paper); border: 1px solid var(--ew-rule); border-radius: 12px; padding: 14px; }
        .ql-form label { display: grid; gap: 4px; min-width: 0; }
        .ql-form label span { font-size: 12px; color: var(--ew-dim); }
        .ql-form input, .ql-form select { min-height: 44px; width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--ew-rule); background: #FFFFFF; color: var(--ew-ink); font-size: 16px; font-family: inherit; }
        .ql-form input:focus, .ql-form select:focus { outline: 2px solid var(--ew-deep); outline-offset: 1px; }
        .ql-go { min-height: 44px; padding: 0 20px; border-radius: 999px; background: var(--ew-violet); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; white-space: nowrap; }
        .ql-stage { scroll-margin-top: 88px; display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 28px; align-items: start; margin-top: 8px; }
        .ql-slip { position: sticky; top: 96px; background: var(--ew-paper); border: 1px solid var(--ew-rule); border-radius: 12px; padding: 18px; animation: qlIn 520ms cubic-bezier(0.16,1,0.3,1); }
        @keyframes qlIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ql-slip-top { display: flex; justify-content: space-between; gap: 10px; font-family: var(--ew-mono), ui-monospace, monospace; font-size: 12px; color: var(--ew-dim); border-bottom: 1px solid var(--ew-rule); padding-bottom: 10px; margin-bottom: 12px; }
        .ql-slip-status { font-weight: 500; padding: 2px 8px; border-radius: 4px; }
        .tone-open .ql-slip-status { background: var(--ew-violet-soft); color: var(--ew-violet); }
        .tone-wait .ql-slip-status { background: var(--ew-amber-soft); color: var(--ew-flag); }
        .tone-ok .ql-slip-status { background: var(--ew-ok-soft); color: var(--ew-ok); }
        .ql-slip-city { font-family: var(--ew-display), sans-serif; font-size: 24px; font-weight: 800; color: var(--ew-deep); margin: 0 0 12px; letter-spacing: -0.02em; }
        .ql-score { display: flex; align-items: baseline; gap: 8px; margin: 0 0 14px; }
        .ql-score-n { font-family: var(--ew-display), sans-serif; font-size: 52px; font-weight: 800; line-height: 1; color: var(--ew-violet); font-variant-numeric: tabular-nums; letter-spacing: -0.03em; }
        .ql-score-of { font-size: 13px; color: var(--ew-dim); }
        .ql-slip-fields { margin: 0; display: grid; gap: 6px; font-size: 13.5px; }
        .ql-slip-fields div { display: grid; grid-template-columns: 92px 1fr; gap: 8px; }
        .ql-slip-fields dt { color: var(--ew-dim); }
        .ql-slip-fields dd { margin: 0; color: var(--ew-ink); }
        .ql-slip-note { margin: 12px 0 0; font-size: 12px; color: var(--ew-dim); }
        .ql-bubble { margin-top: 14px; background: #E9F7E1; border: 1px solid #CFE8C2; border-radius: 4px 12px 12px 12px; padding: 10px 12px; animation: qlIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .ql-bubble-h { margin: 0 0 4px; font-size: 11px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; color: #3C5B2E; }
        .ql-bubble-t { margin: 0; font-size: 14px; line-height: 1.5; color: #1D2A17; overflow-wrap: anywhere; }
        .ql-steps { list-style: none; margin: 0; padding: 0; display: grid; }
        .ql-step { display: grid; grid-template-columns: 20px 1fr; gap: 14px; padding-bottom: 20px; position: relative; animation: qlIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .ql-step::before { content: ""; position: absolute; left: 6px; top: 16px; bottom: 0; width: 2px; background: var(--ew-rule); }
        .ql-step:last-child::before { display: none; }
        .ql-dot { width: 14px; height: 14px; border-radius: 50%; background: var(--ew-paper); border: 3px solid var(--ew-violet); margin-top: 3px; position: relative; z-index: 1; }
        .ql-step.is-wait .ql-dot { border-color: var(--ew-amber); }
        .ql-step.is-done .ql-dot { border-color: var(--ew-ok); background: var(--ew-ok); }
        .ql-step.is-flag .ql-dot { border-color: var(--ew-dim); background: var(--ew-dim); }
        .ql-step-head { display: flex; justify-content: space-between; gap: 12px; margin: 0 0 4px; }
        .ql-step-title { font-size: 16px; font-weight: 600; }
        .ql-time { font-family: var(--ew-mono), ui-monospace, monospace; font-size: 13px; color: var(--ew-dim); }
        .ql-step-body { font-size: 15px; line-height: 1.55; color: var(--ew-muted); margin: 0; }
        .ql-approve { scroll-margin-bottom: 96px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 12px; border-radius: 10px; background: var(--ew-amber-soft); border: 1px solid rgba(138,90,0,0.3); }
        .ql-approve-yes { min-height: 44px; padding: 0 18px; border-radius: 999px; background: var(--ew-deep); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; animation: qlPulse 1.6s ease-in-out infinite; }
        @keyframes qlPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(35,23,51,0.35); } 50% { box-shadow: 0 0 0 8px rgba(35,23,51,0); } }
        .ql-approve-note { font-size: 13px; color: var(--ew-flag); }

        @media (max-width: 1099px) {
          .ql-form { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (max-width: 999px) {
          .fd-main { grid-template-columns: 1fr; }
        }
        @media (max-width: 899px) {
          .ew-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .fd-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .fd-cols { grid-template-columns: repeat(5, minmax(150px, 1fr)); overflow-x: auto; padding-bottom: 6px; }
          .ew-nums { grid-template-columns: 1fr; }
          .ql-stage { grid-template-columns: 1fr; }
          .ql-slip { position: relative; top: 0; }
        }
        @media (max-width: 639px) {
          .ew { padding-top: 72px; }
          .ql-form { grid-template-columns: 1fr 1fr; }
          .ql-go { grid-column: 1 / -1; }
          .ew-actions .ew-btn { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fd-live.is-on, .fd-card, .fd-card.is-pulse, .fd-ev, .ql-slip, .ql-step, .ql-approve-yes, .ql-bubble { animation: none; }
        }
      `}</style>
    </main>
  );
}
