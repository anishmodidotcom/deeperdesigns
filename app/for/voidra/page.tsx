import type { Metadata } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Inter } from "next/font/google";
import LeadBrief from "@/components/system/LeadBrief";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import BriefDesk from "./BriefDesk";
import ProjectBoard from "./ProjectBoard";

// Lead demo for Voidra (OS Brain brief, 3 Dec 2026, Anish's ask: every lead
// we contact gets a demo). The page wears Voidra's own look from voidra.co:
// Cormorant Garamond headlines with an italic accent, Inter for reading, a
// warm paper ground and their copper. The hero opens on a live project
// board across their five stages: Brief, Source, Sample, Brand, Deliver.
//
// A one-page concept prepared for one warm lead and sent to them directly:
// noindex, not linked from anywhere, not in the sitemap. Sample data only,
// labelled as such. This static route sits beside the /for/[slug] industry
// pages and takes precedence over it.
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--vd-serif",
});
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--vd-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--vd-mono" });

export const metadata: Metadata = {
  title: "Prepared for Voidra by Deeper Designs",
  description: "A concept demo with sample data: a project brief turned into a priced proposal the same day, then followed through five stages.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent(
  "Hi Anish, I went through the Voidra demo. Let's set up a working session.",
)}`;
const BOOKING = "https://calendly.com/modianish";

// Where briefs start, the agents inside one system, and the people who
// need each result. The approval point is the founder's margin floor.
const TOOLS: MapNode[] = [
  { id: "form", label: "Start a project", sub: "the form on your site" },
  { id: "wa", label: "WhatsApp", sub: "chats and voice notes" },
  { id: "mail", label: "Email", sub: "briefs and PDFs" },
];
const AGENTS: MapNode[] = [
  { id: "reader", label: "Brief Reader" },
  { id: "match", label: "Vendor Match" },
  { id: "quote", label: "Quote Builder" },
  { id: "approve", label: "Approval Desk" },
  { id: "follow", label: "Follow-up" },
  { id: "track", label: "Order Tracker" },
];
const PEOPLE: MapNode[] = [
  { id: "client", label: "Client", sub: "sees where it stands" },
  { id: "sourcing", label: "Sourcing team", sub: "picks up at sampling" },
  { id: "vendor", label: "Vendor partners", sub: "get clean specs" },
  { id: "founder", label: "Founder", sub: "approves the margin" },
];
const ROUTES: MapRoute[] = [
  { from: "form", via: ["reader", "match"], to: "sourcing", status: "done", action: "200 embroidered polos for a sample coffee brand: read, priced against three vendors, best fit picked." },
  { from: "wa", via: ["reader"], to: "client", status: "done", action: "Asked one question back on WhatsApp: the date they need it by. The answer is filed with the brief." },
  { from: "mail", via: ["quote", "approve"], to: "founder", status: "waiting", action: "The margin on a sample tote order is under your floor. Waiting for your yes before the proposal goes out." },
  { from: "form", via: ["follow"], to: "client", status: "done", action: "No reply in 48 hours: sent a nudge with photos of a similar past order." },
  { from: "wa", via: ["track"], to: "vendor", status: "flagged", action: "A sample embroidery run is two days behind at the vendor. Flagged before it reaches the ship date." },
  { from: "mail", via: ["track"], to: "client", status: "done", action: "Told the client their stoles passed QC and ship on Friday." },
];

const MAP_VARS = {
  "--sm-accent": "#BA7B4F",
  "--sm-gold": "#8C5A2B",
  "--sm-ok": "#4F7A5E",
  "--sm-red": "#B3261E",
  "--sm-node": "#FFFFFF",
  "--sm-node-stroke": "#E6DFD4",
  "--sm-node-lit": "#1A1A1A",
  "--sm-agent": "#FFFFFF",
  "--sm-agent-stroke": "rgba(186,123,79,0.45)",
  "--sm-agent-lit": "#F5EBDF",
  "--sm-wait-fill": "#F6E4D6",
  "--sm-text": "#1A1A1A",
  "--sm-sub": "#5E5850",
  "--sm-line": "rgba(26,26,26,0.16)",
  "--sm-frame": "rgba(72,72,72,0.04)",
  "--sm-frame-stroke": "rgba(72,72,72,0.30)",
  "--sm-frame-label": "#484848",
  "--sm-icon": "#3A3A3A",
  "--sm-tower": "#FFFFFF",
  "--sm-tower-border": "#E6DFD4",
  "--sm-tower-text": "#1A1A1A",
  "--sm-tower-muted": "#4A4A4A",
  "--sm-tower-agent": "#8C5A2B",
  "--sm-tower-rule": "rgba(26,26,26,0.07)",
};

const NUMBERS = [
  {
    name: "Brief to proposal",
    body: "Hours from a brief landing to a priced proposal in the client's inbox, for each brief, by channel. The slow step shows itself.",
  },
  {
    name: "Briefs that go quiet",
    body: "Proposals with no reply after five days, and how many a nudge brings back.",
  },
  {
    name: "On time, by stage",
    body: "Which of the five stages slips most, and with which vendor, so the next order goes to the vendor who lands it.",
  },
];

export default function VoidraDemo() {
  return (
    <main id="main" className={`vd ${display.variable} ${sans.variable} ${mono.variable}`} data-theme="light">
      <section className="vd-hero">
        <div className="container vd-wrap">
          <p className="vd-for">
            <span>Prepared for</span>
            <span className="vd-mark">VOIDRA</span>
            <span>by Deeper Designs</span>
          </p>
          <div className="vd-hero-grid">
            <h1 className="vd-h1">
              A brief comes in. <em>A priced proposal goes out the same day.</em>
            </h1>
            <div>
              <p className="vd-lead">
                A concept for the engine room behind your Start a project form: each brief read, matched to the right
                vendors in your network, priced, followed up and tracked through Brief, Source, Sample, Brand and
                Deliver, with your team stepping in only where judgement matters.
              </p>
              <div className="vd-hero-row">
                <a className="vd-btn vd-btn-main" href="#try">
                  Send a test brief
                </a>
                <p className="vd-sample">Concept demo with sample data.</p>
              </div>
            </div>
          </div>
          <LeadBrief
            problem="A brief arrives through the Start a project form, WhatsApp or email. Turning it into a priced proposal means reading it, checking vendors and working out dates by hand."
            cost="While a brief waits for its proposal, the client is free to ask another supplier. And a proposal that gets no reply needs someone to remember the follow-up."
            shows="Send a test brief below and watch it become a priced proposal: vendors matched, the minimum and the date checked, your margin floor respected, follow-ups planned."
            next="A proper working session on your Start a project form and one product line."
            tone={{ accent: "#BA7B4F", next: "#484848", paper: "#FFFFFF", rule: "#E6DFD4", ink: "#1A1A1A", text: "#4A4640" }}
          />
          <ProjectBoard />
        </div>
      </section>

      <section className="vd-section">
        <div className="container vd-wrap">
          <h2 className="vd-h2">
            One system, many agents, <em>built around your five stages.</em>
          </h2>
          <p className="vd-body">
            Briefs arrive where they already do. Each agent is a feature of the same system: one reads the brief, one
            matches vendors, one builds the quote, one follows up, one tracks the order, and any proposal under your
            margin floor stops for a person to approve.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["Where briefs start", "Your people"]}
            towerName="Project board"
            title="Briefs from the Start a project form, WhatsApp and email move through the Brief Reader, Vendor Match, the Quote Builder, Follow-up and the Order Tracker to the client, the sourcing team and vendor partners. A proposal under the margin floor waits at the Approval Desk for the founder."
            towerNote="Sample data. Clients, vendors and events are made up for the demo."
          />
        </div>
      </section>

      <section className="vd-section" id="try">
        <div className="container vd-wrap">
          <h2 className="vd-h2">
            Send a brief. <em>Watch it become a proposal.</em>
          </h2>
          <p className="vd-body">Vendors, prices and times are sample data. Nothing you type leaves this page.</p>
          <BriefDesk />
        </div>
      </section>

      <section className="vd-section">
        <div className="container vd-wrap">
          <h2 className="vd-h2">The three numbers this system moves.</h2>
          <ul className="vd-nums">
            {NUMBERS.map((n) => (
              <li key={n.name}>
                <h3>{n.name}</h3>
                <p>{n.body}</p>
              </li>
            ))}
          </ul>
          <p className="vd-body vd-nums-note">
            We measure all three from your own enquiries for the first two weeks, before we change anything, so the
            starting line is yours and not ours.
          </p>
        </div>
      </section>

      <section className="vd-section vd-close">
        <div className="container vd-wrap">
          <h2 className="vd-h2">A proper working session.</h2>
          <p className="vd-body">
            We would start with your Start a project form, your WhatsApp line and one product line, and grow
            it from there.
          </p>
          <div className="vd-actions">
            <a className="vd-btn vd-btn-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
            <a className="vd-btn vd-btn-line" href={BOOKING} target="_blank" rel="noopener noreferrer">
              Book a working session
            </a>
          </div>
          <p className="vd-sample vd-sample-end">
            Concept demo with sample data. Clients, vendors, prices, times and history are made up for the demo; no
            Voidra data is used.
          </p>
        </div>
      </section>

      <style>{`
        .vd {
          --vd-bg: #FAF7F2; --vd-paper: #FFFFFF; --vd-ink: #1A1A1A; --vd-muted: #4A4640; --vd-dim: #7A746C;
          --vd-rule: #E6DFD4; --vd-copper: #8C5A2B; --vd-copper-2: #BA7B4F; --vd-copper-soft: #F5EBDF;
          --vd-ok: #4F7A5E; --vd-ok-soft: #E6EFE8; --vd-wait: #A4481F; --vd-wait-soft: #F6E4D6;
          background: var(--vd-bg); color: var(--vd-ink); padding-top: 96px; min-height: 100vh;
          font-family: var(--vd-sans), system-ui, sans-serif;
        }
        .vd .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; }
        .vd-wrap { max-width: 1160px; }
        .vd-hero { padding: 20px 0 24px; }
        .vd-for { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 500; color: var(--vd-dim); margin: 0 0 20px; }
        .vd-mark { font-family: var(--vd-sans), sans-serif; font-weight: 600; letter-spacing: 0.28em; color: var(--vd-ink); font-size: 15px; padding: 6px 0; }
        .vd-hero-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .vd-h1 { font-family: var(--vd-serif), Georgia, serif; font-size: clamp(38px, 5vw, 66px); font-weight: 600; line-height: 1.02; letter-spacing: -0.015em; margin: 0; }
        .vd-h1 em, .vd-h2 em { font-style: italic; color: var(--vd-copper); font-weight: 600; }
        .vd-lead { font-size: clamp(16px, 1.3vw, 18px); line-height: 1.6; color: var(--vd-muted); margin: 0 0 22px; max-width: 520px; }
        .vd-hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; }
        .vd-sample { font-size: 13px; color: var(--vd-dim); margin: 0; padding: 6px 10px; border: 1px dashed var(--vd-rule); border-radius: 8px; background: rgba(255,255,255,0.5); }
        .vd-sample-end { display: inline-block; margin-top: 32px; }

        .vd-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 6px; font-size: 15px; font-weight: 600; text-decoration: none; transition: transform 160ms ease, background 160ms ease; }
        .vd-btn:active { transform: scale(0.98); }
        .vd-btn:focus-visible { outline: 2px solid var(--vd-copper); outline-offset: 3px; }
        .vd-btn-main { background: var(--vd-copper); color: #FAF7F2; }
        .vd-btn-main:hover { background: #774B22; }
        .vd-btn-wa { background: #25D366; color: #0B2416; }
        .vd-btn-line { border: 1px solid var(--vd-ink); color: var(--vd-ink); }

        .vd-section { padding: clamp(56px, 9vw, 112px) 0 0; }
        .vd-h2 { font-family: var(--vd-serif), Georgia, serif; font-size: clamp(30px, 3.8vw, 48px); font-weight: 600; line-height: 1.06; letter-spacing: -0.01em; margin: 0 0 16px; max-width: 900px; }
        .vd-body { font-size: 16.5px; line-height: 1.6; color: var(--vd-muted); margin: 0 0 32px; max-width: 680px; }

        .vd-nums { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
        .vd-nums li { background: var(--vd-paper); border: 1px solid var(--vd-rule); border-radius: 12px; padding: 22px; border-top: 4px solid var(--vd-copper-2); }
        .vd-nums h3 { font-family: var(--vd-serif), Georgia, serif; font-size: 24px; font-weight: 600; margin: 0 0 8px; }
        .vd-nums p { font-size: 15px; line-height: 1.55; color: var(--vd-muted); margin: 0; }
        .vd-nums-note { margin-top: 24px; }
        .vd-close { padding-bottom: 96px; }
        .vd-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        /* Project board, the hero */
        .pb { background: #1F1D1B; color: #F4EFE8; border-radius: 16px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(26,26,26,0.5); }
        .pb-top { display: flex; justify-content: space-between; align-items: center; margin: 0 4px 14px; }
        .pb-title { display: flex; align-items: center; gap: 10px; font-size: 14px; }
        .pb-title strong { font-weight: 600; }
        .pb-sub { color: #A59D92; font-size: 12px; }
        .pb-live { width: 8px; height: 8px; border-radius: 50%; background: #7A746C; }
        .pb-live.is-on { background: #E2B98F; animation: pbLive 1.6s ease-out infinite; }
        @keyframes pbLive { 0% { box-shadow: 0 0 0 0 rgba(226,185,143,0.6); } 100% { box-shadow: 0 0 0 10px rgba(226,185,143,0); } }
        .pb-clock { font-family: var(--vd-mono), ui-monospace, monospace; font-size: 15px; color: #E2B98F; font-variant-numeric: tabular-nums; }
        .pb-kpis { margin: 0 0 14px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden; }
        .pb-kpis > div { background: #282523; padding: 12px 14px; }
        .pb-kpis dt { font-size: 11px; color: #A59D92; margin-bottom: 4px; }
        .pb-kpis dd { margin: 0; font-size: 26px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
        .pb-kpis .is-wait dd { color: #F0A37A; }
        .pb-main { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 14px; }
        .pb-cols { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; align-content: start; }
        .pb-col { background: #282523; border-radius: 10px; padding: 10px 8px; min-height: 230px; }
        .pb-col-h { display: flex; justify-content: space-between; align-items: center; margin: 0 2px 8px; font-size: 12px; font-weight: 600; color: #E9E2D7; }
        .pb-col-n { font-family: var(--vd-mono), ui-monospace, monospace; font-size: 11px; color: #A59D92; }
        .pb-cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        .pb-card { display: grid; gap: 2px; background: #33302D; border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 8px; animation: pbIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .pb-card.is-wait { border-color: rgba(240,163,122,0.6); background: rgba(240,163,122,0.12); }
        .pb-card.is-pulse { animation: pbPulse 900ms ease-out; }
        @keyframes pbPulse { 0% { box-shadow: 0 0 0 0 rgba(226,185,143,0.7); } 100% { box-shadow: 0 0 0 10px rgba(226,185,143,0); } }
        @keyframes pbIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .pb-card-id { font-family: var(--vd-mono), ui-monospace, monospace; font-size: 10px; color: #A59D92; }
        .pb-card-client { font-size: 12.5px; font-weight: 600; color: #F4EFE8; line-height: 1.25; }
        .pb-card-item { font-size: 11.5px; color: #C9C0B4; line-height: 1.3; }
        .pb-card-flag { justify-self: start; margin-top: 4px; font-size: 10px; font-weight: 600; background: #F0A37A; color: #1F1D1B; border-radius: 3px; padding: 1px 5px; }
        .pb-feed { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .pb-ev { background: #282523; border: 1px solid rgba(255,255,255,0.06); border-left: 3px solid #7FA88A; border-radius: 8px; padding: 9px 12px; animation: pbIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .pb-ev.tone-wait { border-left-color: #F0A37A; }
        .pb-ev.tone-flag { border-left-color: #E2B98F; }
        .pb-ev-top { display: flex; justify-content: space-between; gap: 8px; font-family: var(--vd-mono), ui-monospace, monospace; font-size: 11px; color: #A59D92; }
        .pb-ev-agent { color: #E2B98F; }
        .pb-ev p { margin: 4px 0 0; font-size: 13px; line-height: 1.45; color: #F4EFE8; }
        .pb-note { margin: 12px 4px 0; font-size: 11px; color: #958D82; }

        /* Brief desk */
        .bd { display: grid; gap: 28px; }
        .bd-label { font-size: 14px; color: var(--vd-dim); margin: 0 0 12px; padding: 0; width: 100%; }
        .bd-presets { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 14px; padding: 0; border: 0; min-width: 0; }
        .bd-chip { min-height: 40px; padding: 8px 14px; border-radius: 999px; border: 1px solid var(--vd-rule); background: var(--vd-paper); color: var(--vd-ink); font-size: 14px; cursor: pointer; text-align: left; }
        .bd-chip:hover { border-color: var(--vd-ink); }
        .bd-chip.is-on { border-color: var(--vd-copper-2); background: var(--vd-copper-soft); }
        .bd-chip:focus-visible, .bd-go:focus-visible, .bd-approve-yes:focus-visible { outline: 2px solid var(--vd-copper); outline-offset: 2px; }
        .bd-form { display: flex; gap: 8px; }
        .bd-text { flex: 1; min-width: 0; min-height: 48px; padding: 10px 14px; border-radius: 8px; border: 1px solid var(--vd-rule); background: #FFFFFF; color: var(--vd-ink); font-size: 16px; }
        .bd-text:focus { outline: 2px solid var(--vd-ink); outline-offset: 1px; }
        .bd-go { min-height: 48px; padding: 0 20px; border-radius: 8px; background: var(--vd-copper); color: #FAF7F2; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; white-space: nowrap; }

        .bd-stage { scroll-margin-top: 88px; display: grid; grid-template-columns: minmax(0, 360px) minmax(0, 1fr); gap: 28px; align-items: start; }
        .bd-slip { position: sticky; top: 96px; background: var(--vd-paper); border: 1px solid var(--vd-rule); border-radius: 10px; padding: 18px; box-shadow: 0 1px 0 rgba(26,26,26,0.04); animation: bdIn 520ms cubic-bezier(0.16,1,0.3,1); }
        @keyframes bdIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .bd-slip-top { display: flex; justify-content: space-between; gap: 10px; font-family: var(--vd-mono), ui-monospace, monospace; font-size: 12px; color: var(--vd-dim); border-bottom: 1px solid var(--vd-rule); padding-bottom: 10px; margin-bottom: 12px; }
        .bd-slip-status { font-weight: 500; padding: 2px 8px; border-radius: 4px; }
        .tone-open .bd-slip-status { background: var(--vd-copper-soft); color: var(--vd-copper); }
        .tone-wait .bd-slip-status { background: var(--vd-wait-soft); color: var(--vd-wait); }
        .tone-ok .bd-slip-status { background: var(--vd-ok-soft); color: var(--vd-ok); }
        .bd-slip-text { font-family: var(--vd-serif), Georgia, serif; font-size: 20px; line-height: 1.3; color: var(--vd-ink); margin: 0 0 14px; font-weight: 600; }
        .bd-slip-fields { margin: 0; display: grid; gap: 6px; font-size: 13.5px; }
        .bd-slip-fields div { display: grid; grid-template-columns: 84px 1fr; gap: 8px; }
        .bd-slip-fields dt { color: var(--vd-dim); }
        .bd-slip-fields dd { margin: 0; color: var(--vd-ink); min-width: 0; overflow-wrap: anywhere; }
        .bd-stages { list-style: none; margin: 16px 0 0; padding: 0; display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; }
        .bd-stages li { font-size: 11px; text-align: center; padding: 6px 2px; border-radius: 4px; background: #F3EFE8; color: var(--vd-dim); }
        .bd-stages li.is-now { background: var(--vd-copper-soft); color: var(--vd-copper); font-weight: 600; }
        .bd-stages li.is-done { background: var(--vd-ok-soft); color: var(--vd-ok); font-weight: 600; }
        .bd-slip-note { margin: 12px 0 0; font-size: 12px; color: var(--vd-dim); }

        .bd-steps { list-style: none; margin: 0; padding: 0; display: grid; }
        .bd-step { display: grid; grid-template-columns: 20px 1fr; gap: 14px; padding-bottom: 20px; position: relative; animation: bdIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .bd-step::before { content: ""; position: absolute; left: 6px; top: 16px; bottom: 0; width: 2px; background: var(--vd-rule); }
        .bd-step:last-child::before { display: none; }
        .bd-dot { width: 14px; height: 14px; border-radius: 50%; background: var(--vd-paper); border: 3px solid var(--vd-copper-2); margin-top: 3px; position: relative; z-index: 1; }
        .bd-step.is-wait .bd-dot { border-color: var(--vd-wait); }
        .bd-step.is-done .bd-dot { border-color: var(--vd-ok); background: var(--vd-ok); }
        .bd-step.is-flag .bd-dot { border-color: var(--vd-ink); background: var(--vd-ink); }
        .bd-step-head { display: flex; justify-content: space-between; gap: 12px; margin: 0 0 4px; }
        .bd-step-title { font-size: 16px; font-weight: 600; }
        .bd-time { font-family: var(--vd-mono), ui-monospace, monospace; font-size: 13px; color: var(--vd-dim); }
        .bd-step-body { font-size: 15px; line-height: 1.55; color: var(--vd-muted); margin: 0; }
        .bd-approve { scroll-margin-bottom: 96px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 12px; border-radius: 10px; background: var(--vd-wait-soft); border: 1px solid rgba(164,72,31,0.3); }
        .bd-approve-yes { min-height: 44px; padding: 0 18px; border-radius: 6px; background: var(--vd-wait); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; animation: bdPulse 1.6s ease-in-out infinite; }
        @keyframes bdPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(164,72,31,0.35); } 50% { box-shadow: 0 0 0 8px rgba(164,72,31,0); } }
        .bd-approve-note { font-size: 13px; color: var(--vd-wait); }

        @media (max-width: 999px) {
          .pb-main { grid-template-columns: 1fr; }
        }
        @media (max-width: 899px) {
          .vd-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .pb-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .pb-cols { grid-template-columns: repeat(5, minmax(150px, 1fr)); overflow-x: auto; padding-bottom: 6px; }
          .vd-nums { grid-template-columns: 1fr; }
          .bd-stage { grid-template-columns: 1fr; }
          .bd-slip { position: relative; top: 0; }
        }
        @media (max-width: 639px) {
          .vd { padding-top: 72px; }
          .bd-form { flex-direction: column; }
          .bd-go { width: 100%; }
          .vd-actions .vd-btn { width: 100%; }
          .bd-slip-fields { grid-template-columns: 1fr 1fr; gap: 8px 12px; font-size: 12.5px; }
          .bd-slip-fields div { grid-template-columns: 1fr; gap: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pb-card, .pb-card.is-pulse, .pb-ev, .pb-live.is-on { animation: none; }
          .bd-slip, .bd-step, .bd-approve-yes { animation: none; }
        }
      `}</style>
    </main>
  );
}
