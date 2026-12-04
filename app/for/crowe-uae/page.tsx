import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Source_Serif_4 } from "next/font/google";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import ChecksRun from "./ChecksRun";
import ClientDesk from "./ClientDesk";

// Lead demo for Binit Shah, Senior Partner, Taxation and Technology at
// Crowe UAE (a referral from Dr. Khalid Maniar; email goes Mon 7 Dec 2026).
// The page stays inside his practice: tax delivery against the e-invoicing
// go-live and the October VAT changes. It does not introduce AI to a firm
// that already sells it, and it does not touch other partners' areas.
//
// First lead page with the short top section Anish asked for on 4 Dec:
// their problem, what it costs, what the demo shows, the next step.
// Navy and amber from crowe.com, in plain type, with no Crowe logo.
//
// A one-page concept prepared for one lead and sent to him directly:
// noindex, not linked from anywhere, not in the sitemap. Sample data only,
// labelled as such. This static route sits beside the /for/[slug] industry
// pages and takes precedence over it.
const serif = Source_Serif_4({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--cw-serif" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--cw-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--cw-mono" });

export const metadata: Metadata = {
  title: "Prepared for Crowe UAE by Deeper Designs",
  description: "A concept demo with sample data: a tax desk that keeps each client ready for the e-invoicing go-live and the Q4 VAT return.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent(
  "Hi Anish, I went through the tax desk demo. Let's set up a working session.",
)}`;
const BOOKING = "https://calendly.com/modianish";

const TOP = [
  {
    head: "The problem",
    body: "Three rule changes land on the same tax team in nine months: the October VAT changes, e-invoicing for clients above AED 50 million from 1 January, and for the rest from 1 July.",
  },
  {
    head: "What it costs",
    body: "The same team absorbs all three. Senior hours go to chasing client data and re-checking it in the weeks the Q4 returns are due, and judgement time gets spent on admin.",
  },
  {
    head: "What this demo shows",
    body: "A tax desk that runs each client through the January checks, writes one clear request to the client and prepares the review pack, then holds the judgement calls for a partner.",
  },
  {
    head: "The next step",
    body: "A proper working session with you and your tax team, on one client list and the 1 January deadline.",
  },
];

const TOOLS: MapNode[] = [
  { id: "data", label: "Client finance data", sub: "ledgers and invoice files" },
  { id: "mail", label: "Client email", sub: "documents and replies" },
  { id: "records", label: "Firm records", sub: "past returns and files" },
];
const AGENTS: MapNode[] = [
  { id: "intake", label: "Intake" },
  { id: "ready", label: "Readiness Check" },
  { id: "supplier", label: "Supplier Check" },
  { id: "request", label: "Request Writer" },
  { id: "ret", label: "Return Prep" },
  { id: "review", label: "Review Desk" },
];
const PEOPLE: MapNode[] = [
  { id: "client", label: "Client finance team", sub: "gets one clear request" },
  { id: "tax", label: "Tax team", sub: "works the exceptions" },
  { id: "partner", label: "Partner", sub: "signs off judgement calls" },
  { id: "tech", label: "Technology team", sub: "sees readiness by client" },
];
const ROUTES: MapRoute[] = [
  { from: "data", via: ["intake", "ready"], to: "tax", status: "done", action: "A trading client's sales invoices checked against the e-invoicing fields. Gaps listed invoice by invoice." },
  { from: "mail", via: ["request"], to: "client", status: "done", action: "One request sent to a client's finance team: 96 invoices missing a buyer TRN, with the list attached." },
  { from: "data", via: ["supplier"], to: "tax", status: "flagged", action: "Four suppliers above the verification threshold could not be verified. Input tax on their invoices is held." },
  { from: "records", via: ["ret", "review"], to: "partner", status: "waiting", action: "Q4 return workings ready. Employee-benefit input tax needs a partner's view before filing." },
  { from: "records", via: ["ready"], to: "tech", status: "done", action: "Readiness by client updated for the 1 January go-live." },
  { from: "mail", via: ["review"], to: "client", status: "done", action: "Signed-off review pack sent to the client with dated next steps." },
];

const MAP_VARS = {
  "--sm-accent": "#002D62",
  "--sm-gold": "#B57F00",
  "--sm-ok": "#2F7A55",
  "--sm-red": "#B3261E",
  "--sm-node": "#FFFFFF",
  "--sm-node-stroke": "#D9DEE7",
  "--sm-node-lit": "#011E41",
  "--sm-agent": "#FFFFFF",
  "--sm-agent-stroke": "rgba(0,45,98,0.35)",
  "--sm-agent-lit": "#E8EEF6",
  "--sm-wait-fill": "#FFF1CC",
  "--sm-text": "#0B1626",
  "--sm-sub": "#4A5568",
  "--sm-line": "rgba(1,30,65,0.16)",
  "--sm-frame": "rgba(0,45,98,0.03)",
  "--sm-frame-stroke": "rgba(0,45,98,0.28)",
  "--sm-frame-label": "#002D62",
  "--sm-icon": "#1F2A3A",
  "--sm-tower": "#FFFFFF",
  "--sm-tower-border": "#D9DEE7",
  "--sm-tower-text": "#0B1626",
  "--sm-tower-muted": "#4A5568",
  "--sm-tower-agent": "#002D62",
  "--sm-tower-rule": "rgba(1,30,65,0.07)",
};

const NUMBERS = [
  { name: "Clients ready for go-live", body: "Each client's readiness for 1 January and 1 July, from their own invoice data, not from a status call." },
  { name: "Partner hours per return", body: "How much partner time goes into each return, and how much of it is judgement rather than checking." },
  { name: "Requests answered first time", body: "How many client requests come back complete on the first ask, so the team stops chasing." },
];

export default function CroweDemo() {
  return (
    <main id="main" className={`cw ${serif.variable} ${sans.variable} ${mono.variable}`} data-theme="light">
      <section className="cw-hero">
        <div className="container cw-wrap">
          <p className="cw-for">
            <span>Prepared for</span>
            <span className="cw-mark">Crowe UAE</span>
            <span>Taxation and Technology, by Deeper Designs</span>
          </p>
          <h1 className="cw-h1">
            Three rule changes in nine months. <em>One desk that keeps each client ready.</em>
          </h1>
          <ul className="cw-top" aria-label="In short">
            {TOP.map((t) => (
              <li key={t.head}>
                <h2>{t.head}</h2>
                <p>{t.body}</p>
              </li>
            ))}
          </ul>
          <div className="cw-hero-row">
            <a className="cw-btn cw-btn-main" href="#try">
              Run a client through the checks
            </a>
            <p className="cw-sample">Concept demo with sample data.</p>
          </div>
          <ClientDesk />
        </div>
      </section>

      <section className="cw-section">
        <div className="container cw-wrap">
          <h2 className="cw-h2">
            One system, many agents, <em>inside the tax practice.</em>
          </h2>
          <p className="cw-body">
            Client data arrives where it already does. Each agent is a feature of the same system: one takes in the
            data, one checks readiness, one verifies suppliers, one writes the client request, one prepares the return,
            and the review desk holds the judgement calls for a partner.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["Where the data starts", "Your people"]}
            towerName="Tax desk"
            title="Client finance data, client email and firm records move through Intake, the Readiness Check, the Supplier Check, the Request Writer and Return Prep to the client's finance team, the tax team and the technology team. Judgement calls wait at the Review Desk for a partner."
            towerNote="Sample data. Clients and events are made up for the demo."
          />
        </div>
      </section>

      <section className="cw-section" id="try">
        <div className="container cw-wrap">
          <h2 className="cw-h2">
            Pick a client. <em>Run the January checks.</em>
          </h2>
          <p className="cw-body">Clients, counts and findings are sample data. Nothing leaves this page.</p>
          <ChecksRun />
        </div>
      </section>

      <section className="cw-section">
        <div className="container cw-wrap">
          <h2 className="cw-h2">The three numbers this system moves.</h2>
          <ul className="cw-nums">
            {NUMBERS.map((x) => (
              <li key={x.name}>
                <h3>{x.name}</h3>
                <p>{x.body}</p>
              </li>
            ))}
          </ul>
          <p className="cw-body cw-nums-note">
            We measure all three from your own files first, before changing anything, so the starting line is yours.
          </p>
        </div>
      </section>

      <section className="cw-section cw-close">
        <div className="container cw-wrap">
          <h2 className="cw-h2">A proper working session.</h2>
          <p className="cw-body">
            With you and your tax team, on one client list and the 1 January deadline. We bring the system; you bring
            the judgement it has to respect.
          </p>
          <div className="cw-actions">
            <a className="cw-btn cw-btn-wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
            <a className="cw-btn cw-btn-line" href={BOOKING} target="_blank" rel="noopener noreferrer">
              Book a working session
            </a>
          </div>
          <p className="cw-sample cw-sample-end">
            Concept demo with sample data. Clients, figures and findings are made up; no Crowe or client data is used.
            Go-live dates are from the UAE Ministry of Finance's Electronic Invoicing Guidelines; check current guidance.
            Deeper Designs is not an accredited e-invoicing service provider.
          </p>
        </div>
      </section>

      <style>{`
        .cw {
          --cw-bg: #F6F7FA; --cw-paper: #FFFFFF; --cw-ink: #0B1626; --cw-muted: #3F4B5C; --cw-dim: #6B7686;
          --cw-rule: #D9DEE7; --cw-navy: #002D62; --cw-navy-2: #011E41; --cw-amber: #F5A800; --cw-amber-soft: #FFF1CC;
          --cw-ok: #2F7A55; --cw-ok-soft: #E3F1E9; --cw-flag: #B3261E; --cw-flag-soft: #FBE7E5; --cw-wait: #8A5A00;
          background: var(--cw-bg); color: var(--cw-ink); padding-top: 96px; min-height: 100vh;
          font-family: var(--cw-sans), system-ui, sans-serif;
        }
        .cw-wrap { max-width: 1160px; }
        .cw-hero { padding: 20px 0 24px; }
        .cw-for { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 500; color: var(--cw-dim); margin: 0 0 20px; }
        .cw-mark { font-weight: 700; color: var(--cw-navy); font-size: 15px; padding: 4px 10px; border-left: 3px solid var(--cw-amber); background: var(--cw-paper); }
        .cw-h1 { font-family: var(--cw-serif), Georgia, serif; font-size: clamp(34px, 4.6vw, 60px); font-weight: 600; line-height: 1.05; letter-spacing: -0.015em; margin: 0 0 28px; max-width: 980px; color: var(--cw-navy-2); }
        .cw-h1 em, .cw-h2 em { font-style: italic; color: var(--cw-navy); font-weight: 600; box-shadow: inset 0 -0.18em 0 rgba(245,168,0,0.45); }
        .cw-top { list-style: none; margin: 0 0 24px; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
        .cw-top li { background: var(--cw-paper); border: 1px solid var(--cw-rule); border-top: 3px solid var(--cw-navy); border-radius: 10px; padding: 16px; }
        .cw-top li:last-child { border-top-color: var(--cw-amber); }
        .cw-top h2 { font-size: 12px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: var(--cw-navy); margin: 0 0 8px; }
        .cw-top p { font-size: 14.5px; line-height: 1.5; color: var(--cw-muted); margin: 0; }
        .cw-hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; margin-bottom: 28px; }
        .cw-sample { font-size: 13px; color: var(--cw-dim); margin: 0; padding: 6px 10px; border: 1px dashed var(--cw-rule); border-radius: 8px; background: rgba(255,255,255,0.6); }
        .cw-sample-end { display: inline-block; margin-top: 32px; max-width: 760px; }

        .cw-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 999px; font-size: 15px; font-weight: 600; text-decoration: none; transition: transform 160ms ease, background 160ms ease; }
        .cw-btn:active { transform: scale(0.98); }
        .cw-btn:focus-visible { outline: 2px solid var(--cw-navy); outline-offset: 3px; }
        .cw-btn-main { background: var(--cw-amber); color: var(--cw-navy-2); }
        .cw-btn-main:hover { background: #E09A00; }
        .cw-btn-wa { background: #25D366; color: #0B2416; }
        .cw-btn-line { border: 1px solid var(--cw-navy); color: var(--cw-navy); }

        .cw-section { padding: clamp(56px, 9vw, 112px) 0 0; }
        .cw-h2 { font-family: var(--cw-serif), Georgia, serif; font-size: clamp(28px, 3.6vw, 44px); font-weight: 600; line-height: 1.08; letter-spacing: -0.01em; margin: 0 0 16px; max-width: 900px; color: var(--cw-navy-2); }
        .cw-body { font-size: 16.5px; line-height: 1.6; color: var(--cw-muted); margin: 0 0 32px; max-width: 700px; }
        .cw-nums { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
        .cw-nums li { background: var(--cw-paper); border: 1px solid var(--cw-rule); border-radius: 12px; padding: 22px; border-top: 4px solid var(--cw-amber); }
        .cw-nums h3 { font-family: var(--cw-serif), Georgia, serif; font-size: 22px; font-weight: 600; margin: 0 0 8px; color: var(--cw-navy-2); }
        .cw-nums p { font-size: 15px; line-height: 1.55; color: var(--cw-muted); margin: 0; }
        .cw-nums-note { margin-top: 24px; }
        .cw-close { padding-bottom: 96px; }
        .cw-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        /* Tax desk, the hero */
        .cd { background: var(--cw-navy-2); color: #EEF2F8; border-radius: 16px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(1,30,65,0.55); }
        .cd-top { display: flex; justify-content: space-between; align-items: center; margin: 0 4px 14px; }
        .cd-title { display: flex; align-items: center; gap: 10px; font-size: 14px; }
        .cd-sub { color: #9DABC0; font-size: 12px; }
        .cd-live { width: 8px; height: 8px; border-radius: 50%; background: #6B7A90; }
        .cd-live.is-on { background: var(--cw-amber); animation: cdLive 1.6s ease-out infinite; }
        @keyframes cdLive { 0% { box-shadow: 0 0 0 0 rgba(245,168,0,0.6); } 100% { box-shadow: 0 0 0 10px rgba(245,168,0,0); } }
        .cd-clock { font-family: var(--cw-mono), ui-monospace, monospace; font-size: 15px; color: var(--cw-amber); font-variant-numeric: tabular-nums; }
        .cd-kpis { margin: 0 0 14px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden; }
        .cd-kpis > div { background: #0A2A52; padding: 12px 14px; }
        .cd-kpis dt { font-size: 11px; color: #9DABC0; margin-bottom: 4px; }
        .cd-kpis dd { margin: 0; font-size: 26px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
        .cd-kpis .is-flag dd { color: #FFB4A8; }
        .cd-main { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 14px; }
        .cd-table { background: #0A2A52; border-radius: 10px; padding: 6px 10px; }
        .cd-row { display: grid; grid-template-columns: minmax(0, 1.7fr) 56px 82px minmax(0, 1fr) 128px; gap: 10px; align-items: center; padding: 9px 4px; border-bottom: 1px solid rgba(255,255,255,0.06); font-size: 13px; border-radius: 6px; }
        .cd-row:last-child { border-bottom: 0; }
        .cd-head { font-size: 11px; color: #9DABC0; padding-top: 6px; padding-bottom: 6px; }
        .cd-row.is-pulse { animation: cdPulse 900ms ease-out; }
        @keyframes cdPulse { 0% { background: rgba(245,168,0,0.18); } 100% { background: transparent; } }
        .cd-name { display: grid; gap: 1px; font-weight: 600; color: #F4F7FB; min-width: 0; }
        .cd-name small { font-weight: 400; font-size: 11px; color: #9DABC0; }
        .cd-mono { font-family: var(--cw-mono), ui-monospace, monospace; font-size: 12px; color: #C9D3E1; }
        .cd-yes { color: #8FD3AE; font-size: 12px; }
        .cd-no { color: #FFB4A8; font-size: 12px; }
        .cd-bar { display: flex; align-items: center; gap: 8px; }
        .cd-bar-track { flex: 1; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.1); overflow: hidden; }
        .cd-bar-fill { display: block; height: 100%; background: var(--cw-amber); border-radius: 3px; transition: width 600ms cubic-bezier(0.16,1,0.3,1); }
        .cd-pill { display: inline-block; font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 999px; white-space: nowrap; }
        .cd-pill.s-ok { background: rgba(143,211,174,0.15); color: #8FD3AE; }
        .cd-pill.s-wait { background: rgba(245,168,0,0.16); color: #FFD27A; }
        .cd-pill.s-flag { background: rgba(255,180,168,0.16); color: #FFB4A8; }
        .cd-feed { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .cd-ev { background: #0A2A52; border: 1px solid rgba(255,255,255,0.06); border-left: 3px solid #8FD3AE; border-radius: 8px; padding: 9px 12px; animation: cdIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .cd-ev.tone-wait { border-left-color: var(--cw-amber); }
        .cd-ev.tone-flag { border-left-color: #FFB4A8; }
        @keyframes cdIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .cd-ev-top { display: flex; justify-content: space-between; gap: 8px; font-family: var(--cw-mono), ui-monospace, monospace; font-size: 11px; color: #9DABC0; }
        .cd-ev-agent { color: var(--cw-amber); }
        .cd-ev p { margin: 4px 0 0; font-size: 13px; line-height: 1.45; color: #EEF2F8; }
        .cd-note { margin: 12px 4px 0; font-size: 11px; color: #8D9BB0; }

        /* Checks run */
        .cr { display: grid; gap: 28px; }
        .cr-label { font-size: 14px; color: var(--cw-dim); margin: 0 0 12px; padding: 0; width: 100%; }
        .cr-presets { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; min-width: 0; }
        .cr-chip { min-height: 44px; padding: 8px 16px; border-radius: 999px; border: 1px solid var(--cw-rule); background: var(--cw-paper); color: var(--cw-ink); font-size: 14px; cursor: pointer; text-align: left; }
        .cr-chip:hover { border-color: var(--cw-navy); }
        .cr-chip.is-on { border-color: var(--cw-navy); background: #E8EEF6; }
        .cr-chip:focus-visible, .cr-approve-yes:focus-visible { outline: 2px solid var(--cw-navy); outline-offset: 2px; }
        .cr-stage { scroll-margin-top: 88px; display: grid; grid-template-columns: minmax(0, 360px) minmax(0, 1fr); gap: 28px; align-items: start; }
        .cr-slip { position: sticky; top: 96px; background: var(--cw-paper); border: 1px solid var(--cw-rule); border-radius: 10px; padding: 18px; animation: crIn 520ms cubic-bezier(0.16,1,0.3,1); }
        @keyframes crIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .cr-slip-top { display: flex; justify-content: space-between; gap: 10px; font-family: var(--cw-mono), ui-monospace, monospace; font-size: 12px; color: var(--cw-dim); border-bottom: 1px solid var(--cw-rule); padding-bottom: 10px; margin-bottom: 12px; }
        .cr-slip-status { font-weight: 500; padding: 2px 8px; border-radius: 4px; }
        .tone-open .cr-slip-status { background: #E8EEF6; color: var(--cw-navy); }
        .tone-wait .cr-slip-status { background: var(--cw-amber-soft); color: var(--cw-wait); }
        .tone-ok .cr-slip-status { background: var(--cw-ok-soft); color: var(--cw-ok); }
        .cr-slip-text { font-family: var(--cw-serif), Georgia, serif; font-size: 22px; font-weight: 600; color: var(--cw-navy-2); margin: 0 0 12px; }
        .cr-slip-fields { margin: 0; display: grid; gap: 6px; font-size: 13.5px; }
        .cr-slip-fields div { display: grid; grid-template-columns: 104px 1fr; gap: 8px; }
        .cr-slip-fields dt { color: var(--cw-dim); }
        .cr-slip-fields dd { margin: 0; color: var(--cw-ink); }
        .cr-slip-note { margin: 12px 0 0; font-size: 12px; color: var(--cw-dim); }
        .cr-steps { list-style: none; margin: 0; padding: 0; display: grid; }
        .cr-step { display: grid; grid-template-columns: 20px 1fr; gap: 14px; padding-bottom: 20px; position: relative; animation: crIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .cr-step::before { content: ""; position: absolute; left: 6px; top: 16px; bottom: 0; width: 2px; background: var(--cw-rule); }
        .cr-step:last-child::before { display: none; }
        .cr-dot { width: 14px; height: 14px; border-radius: 50%; background: var(--cw-paper); border: 3px solid var(--cw-navy); margin-top: 3px; position: relative; z-index: 1; }
        .cr-step.is-wait .cr-dot { border-color: var(--cw-amber); }
        .cr-step.is-done .cr-dot { border-color: var(--cw-ok); background: var(--cw-ok); }
        .cr-step.is-flag .cr-dot { border-color: var(--cw-flag); background: var(--cw-flag); }
        .cr-step-head { display: flex; justify-content: space-between; gap: 12px; margin: 0 0 4px; }
        .cr-step-title { font-size: 16px; font-weight: 600; }
        .cr-time { font-family: var(--cw-mono), ui-monospace, monospace; font-size: 13px; color: var(--cw-dim); }
        .cr-step-body { font-size: 15px; line-height: 1.55; color: var(--cw-muted); margin: 0; }
        .cr-approve { scroll-margin-bottom: 96px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 12px; border-radius: 10px; background: var(--cw-amber-soft); border: 1px solid rgba(138,90,0,0.3); }
        .cr-approve-yes { min-height: 44px; padding: 0 18px; border-radius: 999px; background: var(--cw-navy); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; animation: crPulse 1.6s ease-in-out infinite; }
        @keyframes crPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(0,45,98,0.35); } 50% { box-shadow: 0 0 0 8px rgba(0,45,98,0); } }
        .cr-approve-note { font-size: 13px; color: var(--cw-wait); }

        @media (max-width: 999px) {
          .cw-top { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cd-main { grid-template-columns: 1fr; }
        }
        @media (max-width: 899px) {
          .cd-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cd-table { overflow-x: auto; }
          .cd-row { min-width: 560px; }
          .cw-nums { grid-template-columns: 1fr; }
          .cr-stage { grid-template-columns: 1fr; }
          .cr-slip { position: relative; top: 0; }
        }
        @media (max-width: 639px) {
          .cw { padding-top: 72px; }
          .cw-top { grid-template-columns: 1fr; }
          .cw-actions .cw-btn, .cw-btn-main { width: 100%; }
          .cr-slip-fields { grid-template-columns: 1fr 1fr; gap: 8px 12px; font-size: 12.5px; }
          .cr-slip-fields div { grid-template-columns: 1fr; gap: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cd-live.is-on, .cd-row.is-pulse, .cd-ev, .cr-slip, .cr-step, .cr-approve-yes { animation: none; }
          .cd-bar-fill { transition: none; }
        }
      `}</style>
    </main>
  );
}
