import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import LeadBrief from "@/components/system/LeadBrief";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import FranchiseDesk from "./FranchiseDesk";
import Qualify from "./Qualify";

// Lead demo for Srideep Ghosh, founder of Pool Cafe Club & Hospitality
// (Kolkata). He said yes to a pitch on 18 Nov 2026 after we noticed he was
// hiring a Business Development Executive; the 30 Nov pitch led with a
// franchise pipeline that qualifies itself so the new hire speaks only to
// serious investors. This page makes that one idea clickable, and shows
// the outlet side (bookings, regulars) only on the system map.
//
// Public facts used: games and food together since 2017; snooker and
// 8 ball pool, party bookings and memberships; franchise formats across
// cafe, club, hotel and resort. Their site could not be opened when this
// was built, so the page does not copy their colours or logo: baize green,
// chalk and amber, with the name in plain type. Investment figures differ
// between public listings, so every threshold here is labelled sample.
//
// A one-page concept prepared for one lead and sent to him directly:
// noindex, not linked from anywhere, not in the sitemap. Sample data only.
// This static route sits beside the /for/[slug] industry pages and takes
// precedence over it.
const display = Archivo({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--pc-display" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--pc-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--pc-mono" });

export const metadata: Metadata = {
  title: "Prepared for Pool Cafe by Deeper Designs",
  description: "A concept demo with sample data: a franchise desk that qualifies each enquiry before your team picks it up.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent(
  "Hi Anish, I went through the Pool Cafe franchise desk demo. Let's set up a working session.",
)}`;
const BOOKING = "https://calendly.com/modianish";

const TOOLS: MapNode[] = [
  { id: "portals", label: "Franchise listings", sub: "portals and marketplaces" },
  { id: "web", label: "Website and WhatsApp", sub: "direct enquiries" },
  { id: "bookings", label: "Outlet bookings", sub: "tables and parties" },
  { id: "billing", label: "Outlet billing", sub: "games and food" },
];
const AGENTS: MapNode[] = [
  { id: "reader", label: "Enquiry Reader" },
  { id: "match", label: "Format Match" },
  { id: "pack", label: "Proposal Pack" },
  { id: "approve", label: "Approval Desk" },
  { id: "follow", label: "Follow-up" },
  { id: "desk", label: "Booking Desk" },
  { id: "regulars", label: "Regulars" },
];
const PEOPLE: MapNode[] = [
  { id: "investor", label: "Investor", sub: "gets a straight answer" },
  { id: "bd", label: "Business development", sub: "speaks to serious investors" },
  { id: "founder", label: "Founder", sub: "approves large projects" },
  { id: "managers", label: "Outlet managers", sub: "fuller tables" },
];
const ROUTES: MapRoute[] = [
  { from: "portals", via: ["reader", "match"], to: "bd", status: "done", action: "Enquiry from a sample city: budget and space fit the club format. Passed on with the full brief." },
  { from: "web", via: ["reader"], to: "investor", status: "done", action: "Enquiry under the sample minimum: sent a clear note on what the smallest format needs." },
  { from: "portals", via: ["match", "approve"], to: "founder", status: "waiting", action: "A hotel project enquiry is waiting for your yes before anyone replies." },
  { from: "web", via: ["pack", "follow"], to: "investor", status: "done", action: "Proposal pack sent, with a nudge planned if there is no reply in three days." },
  { from: "bookings", via: ["desk"], to: "managers", status: "done", action: "Saturday evening tables confirmed with reminders, so a booked table does not sit empty." },
  { from: "billing", via: ["regulars"], to: "managers", status: "flagged", action: "A sample outlet's weekday regulars have dropped off. Flagged with a tournament night suggested." },
];

const MAP_VARS = {
  "--sm-accent": "#0F5A41",
  "--sm-gold": "#B07C10",
  "--sm-ok": "#2F7A55",
  "--sm-red": "#B3261E",
  "--sm-node": "#FFFFFF",
  "--sm-node-stroke": "#E2DCCD",
  "--sm-node-lit": "#0B2A20",
  "--sm-agent": "#FFFFFF",
  "--sm-agent-stroke": "rgba(15,90,65,0.40)",
  "--sm-agent-lit": "#E5F0EA",
  "--sm-wait-fill": "#FBEFD2",
  "--sm-text": "#14231C",
  "--sm-sub": "#4F5A53",
  "--sm-line": "rgba(11,42,32,0.16)",
  "--sm-frame": "rgba(15,90,65,0.04)",
  "--sm-frame-stroke": "rgba(15,90,65,0.30)",
  "--sm-frame-label": "#0F5A41",
  "--sm-icon": "#22332B",
  "--sm-tower": "#FFFFFF",
  "--sm-tower-border": "#E2DCCD",
  "--sm-tower-text": "#14231C",
  "--sm-tower-muted": "#4F5A53",
  "--sm-tower-agent": "#0F5A41",
  "--sm-tower-rule": "rgba(11,42,32,0.07)",
};

const NUMBERS = [
  {
    name: "Serious enquiries, by source",
    body: "How many enquiries from each listing and channel can actually take a format, so you know which listings earn their place.",
  },
  {
    name: "Time to the first proper answer",
    body: "From the enquiry landing to the investor holding a pack or a clear note, measured on each one.",
  },
  {
    name: "Enquiry to signed",
    body: "Where investors drop out between the first reply, the site visit and the agreement, so the weak step shows itself.",
  },
];

export default function PoolCafeDemo() {
  return (
    <main id="main" className={`pc ${display.variable} ${sans.variable} ${mono.variable}`} data-theme="light">
      <section className="pc-hero">
        <div className="container pc-wrap">
          <p className="pc-for">
            <span>Prepared for</span>
            <span className="pc-mark">Pool Cafe Club &amp; Hospitality</span>
            <span>by Deeper Designs</span>
          </p>
          <div className="pc-hero-grid">
            <h1 className="pc-h1">
              Your new business development hire <em>should only meet serious investors.</em>
            </h1>
            <div>
              <p className="pc-lead">
                A concept for Pool Cafe: a franchise desk that reads each enquiry, matches it to the cafe, club or
                hotel and resort format, scores it, and hands your team a short list worth their day.
              </p>
              <div className="pc-hero-row">
                <a className="pc-btn pc-btn-main" href="#try">
                  Qualify a sample enquiry
                </a>
                <p className="pc-sample">Concept demo with sample data.</p>
              </div>
            </div>
          </div>
          <LeadBrief
            problem="Franchise enquiries arrive from listing portals, the website and WhatsApp. An investor with the money and the space looks the same as a casual browser until someone speaks to them."
            cost="A new business development hire spends the day on enquiries that will not sign, while an investor who could take a club format waits for a reply."
            shows="Qualify a sample enquiry below: city, budget, space and experience become a format, a score and a next step for your team."
            next="A proper working session with you and your business development lead, on last month's franchise enquiries."
            tone={{ accent: "#0F5A41", next: "#E3A72F", paper: "#FFFFFF", rule: "#E2DCCD", ink: "#14231C", text: "#4F5A53" }}
          />
          <FranchiseDesk />
        </div>
      </section>

      <section className="pc-section">
        <div className="container pc-wrap">
          <h2 className="pc-h2">
            One system, many agents, <em>from the first enquiry to a full table.</em>
          </h2>
          <p className="pc-body">
            Enquiries and bookings arrive where they already do. Each agent is a feature of the same system: one reads
            the enquiry, one matches the format, one sends the pack and follows up, and a large project stops for the
            founder. The same system can later keep tables booked and regulars coming back.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["Where it starts", "Who it is for"]}
            towerName="Franchise desk"
            title="Franchise listings, the website and WhatsApp feed the Enquiry Reader, Format Match, the Proposal Pack and Follow-up, which serve the investor and business development. A large project waits at the Approval Desk for the founder. Outlet bookings and billing feed the Booking Desk and Regulars for outlet managers."
            towerNote="Sample data. Cities, formats and events are made up for the demo."
          />
        </div>
      </section>

      <section className="pc-section" id="try">
        <div className="container pc-wrap">
          <h2 className="pc-h2">
            Enter an enquiry. <em>See who should pick it up.</em>
          </h2>
          <p className="pc-body">
            The thresholds are sample criteria, made up for the demo. Yours replace them. Nothing you type leaves this
            page.
          </p>
          <Qualify />
        </div>
      </section>

      <section className="pc-section">
        <div className="container pc-wrap">
          <h2 className="pc-h2">The three numbers this system moves.</h2>
          <ul className="pc-nums">
            {NUMBERS.map((n) => (
              <li key={n.name}>
                <h3>{n.name}</h3>
                <p>{n.body}</p>
              </li>
            ))}
          </ul>
          <p className="pc-body pc-nums-note">
            We measure all three from your own enquiries first, before changing anything, so the starting line is
            yours and not ours.
          </p>
        </div>
      </section>

      <section className="pc-section pc-close">
        <div className="container pc-wrap">
          <h2 className="pc-h2">A proper working session.</h2>
          <p className="pc-body">
            With you and your business development lead. We would start with last month&rsquo;s franchise enquiries and
            your real criteria for each format, then add bookings and regulars once the desk has earned its place.
          </p>
          <div className="pc-actions">
            <a className="pc-btn pc-btn-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
            <a className="pc-btn pc-btn-line" href={BOOKING} target="_blank" rel="noopener noreferrer">
              Book a working session
            </a>
          </div>
          <p className="pc-sample pc-sample-end">
            Concept demo with sample data. Cities, budgets, criteria, scores and times are made up for the demo; no
            Pool Cafe data is used.
          </p>
        </div>
      </section>

      <style>{`
        .pc {
          --pc-bg: #F7F3EA; --pc-paper: #FFFFFF; --pc-ink: #14231C; --pc-muted: #4F5A53; --pc-dim: #6F7A73;
          --pc-rule: #E2DCCD; --pc-green: #0F5A41; --pc-deep: #0B2A20; --pc-amber: #E3A72F; --pc-amber-soft: #FBEFD2;
          --pc-ok: #2F7A55; --pc-ok-soft: #E3F1E9; --pc-flag: #8A5A00; --pc-green-soft: #E5F0EA;
          background: var(--pc-bg); color: var(--pc-ink); padding-top: 96px; min-height: 100vh;
          font-family: var(--pc-sans), system-ui, sans-serif;
        }
        .pc-wrap { max-width: 1160px; }
        .pc-hero { padding: 20px 0 24px; }
        .pc-for { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 500; color: var(--pc-dim); margin: 0 0 20px; }
        .pc-mark { font-family: var(--pc-display), sans-serif; font-weight: 800; color: var(--pc-deep); font-size: 16px; letter-spacing: -0.01em; padding: 4px 10px; border-radius: 6px; background: var(--pc-paper); border: 1px solid var(--pc-rule); }
        .pc-hero-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .pc-h1 { font-family: var(--pc-display), sans-serif; font-size: clamp(34px, 4.6vw, 60px); font-weight: 800; line-height: 1.02; letter-spacing: -0.03em; margin: 0; color: var(--pc-deep); }
        .pc-h1 em, .pc-h2 em { font-style: normal; color: var(--pc-green); }
        .pc-lead { font-size: clamp(16px, 1.3vw, 18px); line-height: 1.6; color: var(--pc-muted); margin: 0 0 22px; max-width: 520px; }
        .pc-hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; }
        .pc-sample { font-size: 13px; color: var(--pc-dim); margin: 0; padding: 6px 10px; border: 1px dashed var(--pc-rule); border-radius: 8px; background: rgba(255,255,255,0.6); }
        .pc-sample-end { display: inline-block; margin-top: 32px; }

        .pc-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 999px; font-size: 15px; font-weight: 600; text-decoration: none; transition: transform 160ms ease, background 160ms ease; }
        .pc-btn:active { transform: scale(0.98); }
        .pc-btn:focus-visible { outline: 2px solid var(--pc-green); outline-offset: 3px; }
        .pc-btn-main { background: var(--pc-green); color: #FFFFFF; }
        .pc-btn-main:hover { background: #0B4734; }
        .pc-btn-wa { background: #25D366; color: #0B2416; }
        .pc-btn-line { border: 1px solid var(--pc-deep); color: var(--pc-deep); }

        .pc-section { padding: clamp(56px, 9vw, 112px) 0 0; }
        .pc-h2 { font-family: var(--pc-display), sans-serif; font-size: clamp(28px, 3.6vw, 44px); font-weight: 800; line-height: 1.06; letter-spacing: -0.025em; margin: 0 0 16px; max-width: 900px; color: var(--pc-deep); }
        .pc-body { font-size: 16.5px; line-height: 1.6; color: var(--pc-muted); margin: 0 0 32px; max-width: 700px; }
        .pc-nums { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
        .pc-nums li { background: var(--pc-paper); border: 1px solid var(--pc-rule); border-radius: 12px; padding: 22px; border-top: 4px solid var(--pc-amber); }
        .pc-nums h3 { font-family: var(--pc-display), sans-serif; font-size: 20px; font-weight: 700; margin: 0 0 8px; color: var(--pc-deep); letter-spacing: -0.01em; }
        .pc-nums p { font-size: 15px; line-height: 1.55; color: var(--pc-muted); margin: 0; }
        .pc-nums-note { margin-top: 24px; }
        .pc-close { padding-bottom: 96px; }
        .pc-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        /* Franchise desk, the hero */
        .fd { background: var(--pc-deep); color: #EEF3EF; border-radius: 16px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(11,42,32,0.6); }
        .fd-top { display: flex; justify-content: space-between; align-items: center; margin: 0 4px 14px; }
        .fd-title { display: flex; align-items: center; gap: 10px; font-size: 14px; }
        .fd-sub { color: #9FB3A8; font-size: 12px; }
        .fd-live { width: 8px; height: 8px; border-radius: 50%; background: #6F8379; }
        .fd-live.is-on { background: var(--pc-amber); animation: fdLive 1.6s ease-out infinite; }
        @keyframes fdLive { 0% { box-shadow: 0 0 0 0 rgba(227,167,47,0.6); } 100% { box-shadow: 0 0 0 10px rgba(227,167,47,0); } }
        .fd-clock { font-family: var(--pc-mono), ui-monospace, monospace; font-size: 15px; color: var(--pc-amber); font-variant-numeric: tabular-nums; }
        .fd-kpis { margin: 0 0 14px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden; }
        .fd-kpis > div { background: #123A2C; padding: 12px 14px; }
        .fd-kpis dt { font-size: 11px; color: #9FB3A8; margin-bottom: 4px; }
        .fd-kpis dd { margin: 0; font-size: 26px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
        .fd-kpis .is-wait dd { color: #F3C766; }
        .fd-main { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 14px; }
        .fd-cols { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; align-content: start; }
        .fd-col { background: #123A2C; border-radius: 10px; padding: 10px 8px; min-height: 230px; }
        .fd-col-h { display: flex; justify-content: space-between; align-items: center; margin: 0 2px 8px; font-size: 12px; font-weight: 600; color: #E3ECE6; }
        .fd-col-n { font-family: var(--pc-mono), ui-monospace, monospace; font-size: 11px; color: #9FB3A8; }
        .fd-cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        .fd-card { display: grid; gap: 2px; background: #1A4A39; border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 8px; animation: fdIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .fd-card.is-wait { border-color: rgba(243,199,102,0.6); background: rgba(243,199,102,0.12); }
        .fd-card.is-pulse { animation: fdPulse 900ms ease-out; }
        @keyframes fdPulse { 0% { box-shadow: 0 0 0 0 rgba(227,167,47,0.7); } 100% { box-shadow: 0 0 0 10px rgba(227,167,47,0); } }
        @keyframes fdIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .fd-card-top { display: flex; justify-content: space-between; align-items: center; }
        .fd-card-id { font-family: var(--pc-mono), ui-monospace, monospace; font-size: 10px; color: #9FB3A8; }
        .fd-card-score { font-family: var(--pc-mono), ui-monospace, monospace; font-size: 11px; font-weight: 500; color: var(--pc-deep); background: var(--pc-amber); border-radius: 4px; padding: 0 5px; }
        .fd-card-city { font-size: 13px; font-weight: 600; color: #F4F8F5; line-height: 1.25; }
        .fd-card-item { font-size: 11.5px; color: #C4D3CA; line-height: 1.3; }
        .fd-card-flag { justify-self: start; margin-top: 4px; font-size: 10px; font-weight: 600; background: #F3C766; color: var(--pc-deep); border-radius: 3px; padding: 1px 5px; }
        .fd-feed { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .fd-ev { background: #123A2C; border: 1px solid rgba(255,255,255,0.06); border-left: 3px solid #7FC7A2; border-radius: 8px; padding: 9px 12px; animation: fdIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .fd-ev.tone-wait { border-left-color: #F3C766; }
        .fd-ev.tone-flag { border-left-color: #9FB3A8; }
        .fd-ev-top { display: flex; justify-content: space-between; gap: 8px; font-family: var(--pc-mono), ui-monospace, monospace; font-size: 11px; color: #9FB3A8; }
        .fd-ev-agent { color: var(--pc-amber); }
        .fd-ev p { margin: 4px 0 0; font-size: 13px; line-height: 1.45; color: #EEF3EF; }
        .fd-note { margin: 12px 4px 0; font-size: 11px; color: #8FA398; }

        /* Qualify, the try-it */
        .ql { display: grid; gap: 20px; }
        .ql-label { font-size: 14px; color: var(--pc-dim); margin: 0 0 12px; padding: 0; width: 100%; }
        .ql-presets { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; min-width: 0; }
        .ql-chip { min-height: 44px; padding: 8px 16px; border-radius: 999px; border: 1px solid var(--pc-rule); background: var(--pc-paper); color: var(--pc-ink); font-size: 14px; cursor: pointer; text-align: left; }
        .ql-chip:hover { border-color: var(--pc-green); }
        .ql-chip:focus-visible, .ql-go:focus-visible, .ql-approve-yes:focus-visible { outline: 2px solid var(--pc-green); outline-offset: 2px; }
        .ql-form { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1.3fr 1.2fr auto; gap: 10px; align-items: end; background: var(--pc-paper); border: 1px solid var(--pc-rule); border-radius: 12px; padding: 14px; }
        .ql-form label { display: grid; gap: 4px; min-width: 0; }
        .ql-form label span { font-size: 12px; color: var(--pc-dim); }
        .ql-form input, .ql-form select { min-height: 44px; width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--pc-rule); background: #FFFFFF; color: var(--pc-ink); font-size: 16px; font-family: inherit; }
        .ql-form input:focus, .ql-form select:focus { outline: 2px solid var(--pc-deep); outline-offset: 1px; }
        .ql-go { min-height: 44px; padding: 0 20px; border-radius: 999px; background: var(--pc-green); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; white-space: nowrap; }
        .ql-stage { scroll-margin-top: 88px; display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 28px; align-items: start; margin-top: 8px; }
        .ql-slip { position: sticky; top: 96px; background: var(--pc-paper); border: 1px solid var(--pc-rule); border-radius: 12px; padding: 18px; animation: qlIn 520ms cubic-bezier(0.16,1,0.3,1); }
        @keyframes qlIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ql-slip-top { display: flex; justify-content: space-between; gap: 10px; font-family: var(--pc-mono), ui-monospace, monospace; font-size: 12px; color: var(--pc-dim); border-bottom: 1px solid var(--pc-rule); padding-bottom: 10px; margin-bottom: 12px; }
        .ql-slip-status { font-weight: 500; padding: 2px 8px; border-radius: 4px; }
        .tone-open .ql-slip-status { background: var(--pc-green-soft); color: var(--pc-green); }
        .tone-wait .ql-slip-status { background: var(--pc-amber-soft); color: var(--pc-flag); }
        .tone-ok .ql-slip-status { background: var(--pc-ok-soft); color: var(--pc-ok); }
        .ql-slip-city { font-family: var(--pc-display), sans-serif; font-size: 24px; font-weight: 800; color: var(--pc-deep); margin: 0 0 8px; letter-spacing: -0.02em; }
        .ql-score { display: flex; align-items: baseline; gap: 8px; margin: 0 0 14px; }
        .ql-score-n { font-family: var(--pc-display), sans-serif; font-size: 52px; font-weight: 800; line-height: 1; color: var(--pc-green); font-variant-numeric: tabular-nums; letter-spacing: -0.03em; }
        .ql-score-of { font-size: 13px; color: var(--pc-dim); }
        .ql-slip-fields { margin: 0; display: grid; gap: 6px; font-size: 13.5px; }
        .ql-slip-fields div { display: grid; grid-template-columns: 92px 1fr; gap: 8px; }
        .ql-slip-fields dt { color: var(--pc-dim); }
        .ql-slip-fields dd { margin: 0; color: var(--pc-ink); }
        .ql-slip-note { margin: 12px 0 0; font-size: 12px; color: var(--pc-dim); }
        .ql-steps { list-style: none; margin: 0; padding: 0; display: grid; }
        .ql-step { display: grid; grid-template-columns: 20px 1fr; gap: 14px; padding-bottom: 20px; position: relative; animation: qlIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .ql-step::before { content: ""; position: absolute; left: 6px; top: 16px; bottom: 0; width: 2px; background: var(--pc-rule); }
        .ql-step:last-child::before { display: none; }
        .ql-dot { width: 14px; height: 14px; border-radius: 50%; background: var(--pc-paper); border: 3px solid var(--pc-green); margin-top: 3px; position: relative; z-index: 1; }
        .ql-step.is-wait .ql-dot { border-color: var(--pc-amber); }
        .ql-step.is-done .ql-dot { border-color: var(--pc-ok); background: var(--pc-ok); }
        .ql-step.is-flag .ql-dot { border-color: var(--pc-dim); background: var(--pc-dim); }
        .ql-step-head { display: flex; justify-content: space-between; gap: 12px; margin: 0 0 4px; }
        .ql-step-title { font-size: 16px; font-weight: 600; }
        .ql-time { font-family: var(--pc-mono), ui-monospace, monospace; font-size: 13px; color: var(--pc-dim); }
        .ql-step-body { font-size: 15px; line-height: 1.55; color: var(--pc-muted); margin: 0; }
        .ql-approve { scroll-margin-bottom: 96px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 12px; border-radius: 10px; background: var(--pc-amber-soft); border: 1px solid rgba(138,90,0,0.3); }
        .ql-approve-yes { min-height: 44px; padding: 0 18px; border-radius: 999px; background: var(--pc-deep); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; animation: qlPulse 1.6s ease-in-out infinite; }
        @keyframes qlPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(11,42,32,0.35); } 50% { box-shadow: 0 0 0 8px rgba(11,42,32,0); } }
        .ql-approve-note { font-size: 13px; color: var(--pc-flag); }

        @media (max-width: 1099px) {
          .ql-form { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (max-width: 999px) {
          .fd-main { grid-template-columns: 1fr; }
        }
        @media (max-width: 899px) {
          .pc-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .fd-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .fd-cols { grid-template-columns: repeat(5, minmax(150px, 1fr)); overflow-x: auto; padding-bottom: 6px; }
          .pc-nums { grid-template-columns: 1fr; }
          .ql-stage { grid-template-columns: 1fr; }
          .ql-slip { position: relative; top: 0; }
        }
        @media (max-width: 639px) {
          .pc { padding-top: 72px; }
          .ql-form { grid-template-columns: 1fr 1fr; }
          .ql-go { grid-column: 1 / -1; }
          .pc-actions .pc-btn { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fd-live.is-on, .fd-card, .fd-card.is-pulse, .fd-ev, .ql-slip, .ql-step, .ql-approve-yes { animation: none; }
        }
      `}</style>
    </main>
  );
}
