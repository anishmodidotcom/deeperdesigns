import type { Metadata } from "next";
import { renderSerif } from "@/components/industry/text";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import Tracker from "./Tracker";

// Lead demo for Speed Kitchen (OS Brain spec, 30 Nov 2026, approved by
// Anish). A one-page concept prepared for one warm lead and sent to them
// directly: noindex, not linked from anywhere, not in the sitemap. Sample
// data only, labelled as such. This static route sits beside the
// /for/[slug] industry pages and takes precedence over it.

export const metadata: Metadata = {
  title: "Prepared for Speed Kitchen by Deeper Designs",
  description: "A concept demo with sample data: every complaint from the first message to the fix on the ground.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent(
  "Hi Anish, I went through the Speed Kitchen demo. Can we find thirty minutes?",
)}`;
const BOOKING = "https://calendly.com/modianish";

// The flow: where complaints start, the agents inside one system, and the
// people who need each result. The last stop is the approval point.
const TOOLS: MapNode[] = [
  { id: "wa", label: "WhatsApp", sub: "chefs, brand partners" },
  { id: "call", label: "Phone calls", sub: "logged, not lost" },
  { id: "app", label: "Partner app", sub: "raised in the app" },
];
const AGENTS: MapNode[] = [
  { id: "desk", label: "Complaint Desk" },
  { id: "triage", label: "Triage" },
  { id: "dispatch", label: "Dispatcher" },
  { id: "approve", label: "Approval Desk" },
  { id: "status", label: "Status Updates" },
  { id: "repeat", label: "Repeat Watch" },
];
const PEOPLE: MapNode[] = [
  { id: "ground", label: "Ground team", sub: "the right technician" },
  { id: "ops", label: "Ops lead", sub: "informed, not chasing" },
  { id: "partner", label: "Brand partner", sub: "sees status" },
  { id: "head", label: "Head of operations", sub: "approves big repairs" },
];
const ROUTES: MapRoute[] = [
  { from: "wa", via: ["triage", "dispatch"], to: "ground", status: "done", action: "Chiller not cooling at Kitchen 12: confirmed urgent, sent to refrigeration with photos." },
  { from: "call", via: ["desk"], to: "ops", status: "done", action: "Logged a call about a gas smell at Kitchen 7 and alerted the ops lead at once." },
  { from: "app", via: ["dispatch", "approve"], to: "head", status: "waiting", action: "Compressor at Kitchen 12 is above the repair limit. Waiting for your approval." },
  { from: "wa", via: ["status"], to: "partner", status: "done", action: "Told the brand partner at Kitchen 4 the technician is on the way." },
  { from: "app", via: ["repeat"], to: "ops", status: "flagged", action: "Second exhaust complaint at Kitchen 9 this month, flagged before the third." },
  { from: "call", via: ["desk"], to: "partner", status: "done", action: "Logged a customer complaint about a late order and shared it with the brand." },
];

const MAP_VARS = {
  "--sm-accent": "#C23E15",
  "--sm-gold": "#94600A",
  "--sm-ok": "#157A61",
  "--sm-red": "#A3261A",
  "--sm-node": "#FAFAF7",
  "--sm-node-stroke": "#C8CED3",
  "--sm-node-lit": "#14171A",
  "--sm-agent": "#FFFFFF",
  "--sm-agent-stroke": "rgba(194,62,21,0.35)",
  "--sm-agent-lit": "#FCE9E1",
  "--sm-wait-fill": "#FBF1DC",
  "--sm-text": "#14171A",
  "--sm-sub": "#59616A",
  "--sm-line": "rgba(20,23,26,0.16)",
  "--sm-frame": "rgba(194,62,21,0.04)",
  "--sm-frame-stroke": "rgba(194,62,21,0.30)",
  "--sm-frame-label": "#C23E15",
  "--sm-icon": "#3A4046",
  "--sm-tower": "#FAFAF7",
  "--sm-tower-border": "#C8CED3",
  "--sm-tower-text": "#14171A",
  "--sm-tower-muted": "#4A5158",
  "--sm-tower-agent": "#C23E15",
  "--sm-tower-rule": "rgba(20,23,26,0.07)",
};

const NUMBERS = [
  {
    name: "Time to resolve",
    body: "From the first message to closed, for every issue at every kitchen. Each step is timestamped, so the slow step shows itself.",
  },
  {
    name: "Human touches per 100 issues",
    body: "Every call, follow-up and handover a person had to make. The system does the chasing; people do the fixing and the approving.",
  },
  {
    name: "Repeat issues by kitchen",
    body: "The same fault twice at the same kitchen is flagged to the ops lead at the second complaint, before there is a third.",
  },
];

export default function SpeedKitchenDemo() {
  return (
    <main id="main" className="sk" data-theme="light">
      <section className="sk-hero">
        <div className="container sk-wrap">
          <p className="sk-for">Prepared for Speed Kitchen by Deeper Designs</p>
          <h1 className="sk-h1">{renderSerif("The first message is quick. {serif}The fix on the ground is not.{/serif}")}</h1>
          <p className="sk-lead">
            A concept for how every complaint from a brand partner, a chef or a customer could be confirmed, sent to
            the right person at the right kitchen, and closed, with everyone able to see where it stands without asking.
          </p>
          <div className="sk-hero-row">
            <a className="sk-btn sk-btn-main" href="#try">
              Raise a test complaint
            </a>
            <p className="sk-sample">Concept demo with sample data.</p>
          </div>
        </div>
      </section>

      <section className="sk-section">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("One system, many agents, {serif}built around how your kitchens already run.{/serif}")}</h2>
          <p className="sk-body">
            Complaints arrive where they already do. Each agent is a feature of the same system: one reads and
            confirms, one routes, one keeps the partner posted, one watches for repeats, and anything above the repair
            limit stops for a person to approve.
          </p>
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            vars={MAP_VARS}
            captions={["Where complaints start", "Your people"]}
            towerName="Ops board"
            title="Complaints from WhatsApp, phone calls and the partner app move through the Complaint Desk, Triage, the Dispatcher, Status Updates and Repeat Watch to the ground team, the ops lead and the brand partner. A repair above the limit waits at the Approval Desk for the head of operations."
            towerNote="Sample data. Kitchen numbers and events are made up for the demo."
          />
        </div>
      </section>

      <section className="sk-section" id="try">
        <div className="container sk-wrap">
          <h2 className="sk-h2">{renderSerif("Raise a complaint. {serif}Watch it close.{/serif}")}</h2>
          <p className="sk-body">Times run on a sample clock. Nothing you type leaves this page.</p>
          <Tracker />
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
            We would start with one cluster of kitchens and one kind of complaint, connected to the WhatsApp groups and
            the phone lines you already use.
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
            Concept demo with sample data. Kitchen numbers, people, times and history are made up for the demo; no
            Speed Kitchen data is used.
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

        /* Tracker */
        .trk { display: grid; gap: 28px; }
        .trk-label { font-size: 14px; color: var(--sk-dim); margin: 0 0 12px; padding: 0; width: 100%; }
        .trk-presets { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 14px; padding: 0; border: 0; min-width: 0; }
        .trk-chip { min-height: 40px; padding: 8px 14px; border-radius: 999px; border: 1px solid var(--sk-rule); background: var(--sk-paper); color: var(--sk-ink); font-size: 14px; cursor: pointer; text-align: left; }
        .trk-chip:hover { border-color: var(--sk-ink); }
        .trk-chip.is-on { border-color: var(--sk-heat); background: var(--sk-heat-soft); }
        .trk-chip:focus-visible, .trk-k:focus-visible, .trk-go:focus-visible, .trk-approve-yes:focus-visible { outline: 2px solid var(--sk-heat); outline-offset: 2px; }
        .trk-form { display: flex; gap: 8px; }
        .trk-text { flex: 1; min-width: 0; min-height: 48px; padding: 10px 14px; border-radius: 12px; border: 1px solid var(--sk-rule); background: #FFFFFF; color: var(--sk-ink); font-size: 16px; }
        .trk-text:focus { outline: 2px solid var(--sk-ink); outline-offset: 1px; }
        .trk-go { min-height: 48px; padding: 0 20px; border-radius: 12px; background: var(--sk-heat); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; white-space: nowrap; }

        .trk-stage { scroll-margin-top: 88px; display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 28px; align-items: start; }
        .trk-slip { position: sticky; top: 96px; background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 6px 6px 0 0; padding: 18px 18px 26px; font-family: var(--font-geist-mono), ui-monospace, monospace; box-shadow: 0 1px 0 rgba(20,23,26,0.04); animation: skPrint 520ms cubic-bezier(0.16,1,0.3,1); }
        @keyframes skPrint { from { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
        .trk-slip-top { display: flex; justify-content: space-between; gap: 10px; font-size: 12px; color: var(--sk-dim); border-bottom: 1px dashed var(--sk-rule); padding-bottom: 10px; margin-bottom: 12px; }
        .trk-slip-status { font-weight: 600; padding: 2px 8px; border-radius: 4px; }
        .tone-open .trk-slip-status { background: var(--sk-heat-soft); color: var(--sk-heat); }
        .tone-wait .trk-slip-status { background: var(--sk-wait-soft); color: var(--sk-wait); }
        .tone-ok .trk-slip-status { background: var(--sk-ok-soft); color: var(--sk-ok); }
        .trk-slip-text { font-size: 16px; line-height: 1.4; color: var(--sk-ink); margin: 0 0 14px; font-weight: 600; }
        .trk-slip-fields { margin: 0; display: grid; gap: 6px; font-size: 13px; }
        .trk-slip-fields div { display: grid; grid-template-columns: 76px 1fr; gap: 8px; }
        .trk-slip-fields dt { color: var(--sk-dim); }
        .trk-slip-fields dd { margin: 0; color: var(--sk-ink); min-width: 0; overflow-wrap: anywhere; }
        .trk-slip-tear { position: absolute; left: -1px; right: -1px; bottom: -8px; height: 8px; background: linear-gradient(-45deg, transparent 6px, var(--sk-paper) 0) 0 0 / 12px 8px repeat-x, linear-gradient(45deg, transparent 6px, var(--sk-paper) 0) 0 0 / 12px 8px repeat-x; }

        .trk-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
        .trk-step { display: grid; grid-template-columns: 20px 1fr; gap: 14px; padding-bottom: 20px; position: relative; animation: skStep 420ms cubic-bezier(0.16,1,0.3,1); }
        .trk-step::before { content: ""; position: absolute; left: 6px; top: 16px; bottom: 0; width: 2px; background: var(--sk-rule); }
        .trk-step:last-child::before { display: none; }
        @keyframes skStep { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .trk-dot { width: 14px; height: 14px; border-radius: 50%; background: var(--sk-paper); border: 3px solid var(--sk-heat); margin-top: 3px; position: relative; z-index: 1; }
        .trk-step.is-wait .trk-dot { border-color: var(--sk-wait); }
        .trk-step.is-done .trk-dot { border-color: var(--sk-ok); background: var(--sk-ok); }
        .trk-step.is-flag .trk-dot { border-color: var(--sk-ink); background: var(--sk-ink); }
        .trk-step-head { display: flex; justify-content: space-between; gap: 12px; margin: 0 0 4px; }
        .trk-step-title { font-size: 16px; font-weight: 600; }
        .trk-time { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 13px; color: var(--sk-dim); }
        .trk-step-body { font-size: 15px; line-height: 1.55; color: var(--sk-muted); margin: 0; }
        .trk-approve { scroll-margin-bottom: 96px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 12px; border-radius: 12px; background: var(--sk-wait-soft); border: 1px solid rgba(148,96,10,0.3); }
        .trk-approve-yes { min-height: 44px; padding: 0 18px; border-radius: 999px; background: var(--sk-wait); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; animation: skPulse 1.6s ease-in-out infinite; }
        @keyframes skPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(148,96,10,0.35); } 50% { box-shadow: 0 0 0 8px rgba(148,96,10,0); } }
        .trk-approve-note { font-size: 13px; color: var(--sk-wait); }

        .trk-board { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 16px; padding: 20px; }
        .trk-board-head h3 { font-size: 18px; font-weight: 600; margin: 0 0 4px; }
        .trk-board-head p { font-size: 14px; color: var(--sk-muted); margin: 0 0 16px; }
        .trk-grid { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 8px; }
        .trk-k { position: relative; aspect-ratio: 1.15; border-radius: 10px; border: 1px solid var(--sk-rule); background: #FFFFFF; cursor: pointer; display: flex; flex-direction: column; align-items: flex-start; justify-content: space-between; padding: 8px; transition: background 240ms ease, border-color 240ms ease; }
        .trk-k-n { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 13px; color: var(--sk-ink); }
        .trk-k::after { content: ""; position: absolute; right: 8px; top: 9px; width: 8px; height: 8px; border-radius: 50%; }
        .trk-k.tone-clear::after { background: var(--sk-ok); }
        .trk-k.tone-open { background: var(--sk-heat-soft); border-color: rgba(194,62,21,0.35); }
        .trk-k.tone-open::after { background: var(--sk-heat); }
        .trk-k.tone-wait { background: var(--sk-wait-soft); border-color: rgba(148,96,10,0.4); }
        .trk-k.tone-wait::after { background: var(--sk-wait); }
        .trk-k.is-mine { outline: 2px solid var(--sk-ink); outline-offset: 1px; }
        .trk-k.is-picked { border-color: var(--sk-ink); }
        .trk-k-flag { font-size: 10px; font-weight: 600; color: #FFFFFF; background: var(--sk-ink); border-radius: 4px; padding: 1px 5px; }
        .trk-board-detail { font-size: 14px; color: var(--sk-muted); margin: 14px 0 0; min-height: 2.8em; }

        @media (max-width: 899px) {
          .sk-nums { grid-template-columns: 1fr; }
          .trk-stage { grid-template-columns: 1fr; }
          .trk-slip { position: relative; top: 0; }
        }
        @media (max-width: 639px) {
          .sk { padding-top: 72px; }
          .trk-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
          .trk-slip { padding: 14px 14px 22px; }
          .trk-slip-text { font-size: 15px; margin-bottom: 10px; }
          .trk-slip-fields { grid-template-columns: 1fr 1fr; gap: 8px 12px; font-size: 12.5px; }
          .trk-slip-fields div { grid-template-columns: 1fr; gap: 0; }
          .trk-form { flex-direction: column; }
          .trk-go { width: 100%; }
          .sk-actions .sk-btn { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .trk-slip, .trk-step { animation: none; }
          .trk-approve-yes { animation: none; }
        }
      `}</style>
    </main>
  );
}
