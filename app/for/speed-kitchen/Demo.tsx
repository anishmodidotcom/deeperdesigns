import LeadDemo from "@/components/system/LeadDemo";
import { IBM_Plex_Mono, Montserrat } from "next/font/google";
import OpsBoard from "./OpsBoard";
import Tracker from "./Tracker";

// v2 (30 Nov, Anish's notes): the page now wears Speed Kitchen's own
// brand: Montserrat, their orange and the teal from their mark, their logo
// small in the prepared-for line. The hero opens on a live ops board.
const display = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--sk-font" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--sk-mono" });

// Lead demo for Speed Kitchen (OS Brain spec, 30 Nov 2026, approved by
// Anish). A one-page concept prepared for one warm lead and sent to them
// directly: noindex, not linked from anywhere, not in the sitemap. Sample
// data only, labelled as such. This static route sits beside the
// /for/[slug] industry pages and takes precedence over it.


const BOOKING = "https://calendly.com/modianish";

export default function SpeedKitchenDemo({ variant = "private" }: { variant?: "private" | "public" }) {
  const pub = variant === "public";
  const who = pub ? "a leading cloud kitchen operator in India" : "Speed Kitchen";
  const whatsapp = `https://wa.me/919968716498?text=${encodeURIComponent(
    pub
      ? "Hi Anish, I saw the cloud kitchen demo on your site. Let's set up a working session."
      : "Hi Anish, I went through the Speed Kitchen demo. Let's set up a working session.",
  )}`;
  return (
    <main id="main" className={`sk ${display.variable} ${mono.variable}`} data-theme="light">
      <LeadDemo
        tone={{
          paper: "#FFFFFF",
          ink: "#1C1C1C",
          text: "#4A4A4A",
          dim: "#6A6A76",
          rule: "#E4E1DA",
          accent: "#B86E05",
          accentInk: "#FFFFFF",
          soft: "#FDF1DE",
          display: "var(--sk-font), system-ui, sans-serif",
          body: "var(--sk-font), system-ui, sans-serif",
        }}
        forLine={
          pub ? (
            <>
              <span>Concept demo by Deeper Designs, based on a real problem at</span>
              <strong>{who}</strong>
            </>
          ) : (
            <>
              <span>Prepared for</span>
              <img src="/for/speed-kitchen/logo.png" alt="Speed Kitchen" width={143} height={46} />
              <span>by Deeper Designs</span>
            </>
          )
        }
        h1={
          <>
            The first message is easy. <span className="ld-accent">The fix on the ground is not.</span>
          </>
        }
        lead="A system that takes each complaint from a brand partner, a chef or a customer, confirms it, sends it to the right person at the right kitchen and keeps going until it is closed. Everyone can see where it stands without asking."
        tryHref="#try"
        tryLabel="Or raise a test complaint"
        whatsappHref={whatsapp}
        bookingHref={BOOKING}
        problem="Complaints from brand partners, chefs and customers arrive on WhatsApp, by phone and by email. Each one needs the right person at the right kitchen, and someone has to chase it until it is closed."
        cost="A kitchen waiting on a fix is not cooking at full pace, and a brand that has to keep asking has a reason to look at other space. The same fault coming back costs twice."
        board={<OpsBoard />}
        how={{
          title: "How it works, step by step.",
          intro: "From the first message to a closed fix, with your head of operations deciding only what costs real money.",
          steps: [
            { title: "A complaint arrives", body: "On WhatsApp, by phone or by email, from a brand partner, a chef or a customer." },
            { title: "It is confirmed", body: "The system confirms which kitchen and which fault, and asks one question back if something is missing." },
            { title: "The right person gets the job", body: "A clear job goes to the right technician at that kitchen, with the details they need." },
            { title: "Big repairs wait for a yes", body: "A repair above your limit stops for your head of operations before anything is ordered." },
            { title: "It is closed with proof", body: "The technician closes it with a photo. Every step is timed, so the slow step shows itself." },
            { title: "Repeat faults are flagged", body: "The same fault twice at the same kitchen goes to the ops lead at the second complaint, before there is a third." },
          ],
        }}
        connects={{
          title: "It works with what your kitchens already use.",
          intro: "Your WhatsApp groups and phone lines stay as they are. The system listens to them.",
          from: [
            { label: "WhatsApp", sub: "chefs and brand partners" },
            { label: "Phone calls", sub: "logged, not lost" },
            { label: "Email", sub: "written complaints" },
            { label: "Your kitchen list", sub: "who looks after which kitchen" },
          ],
          does: ["Confirms each complaint", "Sends it to the right technician", "Holds big repairs for your yes", "Chases until it is closed"],
          to: [
            { label: "Ground team", sub: "the right technician" },
            { label: "Ops lead", sub: "informed, not chasing" },
            { label: "Brand partner", sub: "sees the status" },
            { label: "Head of operations", sub: "approves big repairs" },
          ],
        }}
        tryIt={{
          id: "try",
          title: "Raise a complaint. Watch it close.",
          intro: "Pick a complaint or type your own, then follow it to closed. Nothing you type leaves this page.",
          desk: <Tracker />,
        }}
        numbers={{
          title: "Three numbers this system changes.",
          intro: "Each one is measured on your own complaints, so you can see what moved.",
          items: [
            { name: "Time to resolve", what: "From the first message to closed, for every issue at every kitchen.", before: "2 days", after: "6 hours" },
            { name: "Calls and chasing", what: "Calls, follow-ups and handovers a person has to make, for every 100 issues.", before: "340", after: "90" },
            { name: "Repeat issues", what: "The same fault coming back at the same kitchen.", before: "1 in 5", after: "1 in 20" },
          ],
          note: "These are example figures. We measure all three on your own messages for the first two weeks, before changing anything, so the starting line is yours.",
        }}
        have={{
          title: "How you can have it, and why us.",
          body: "We would start with one cluster of kitchens and one kind of complaint, connected to the WhatsApp groups and phone lines you already use.",
        }}
        closing={{
          title: "A working session.",
          body: "With you and your operations head. Bring one cluster of kitchens and one kind of complaint, and we will show you how it would run.",
        }}
      />
      <style>{`
        .sk {
          --sk-bg: #FBFAF7; --sk-paper: #FFFFFF; --sk-ink: #1C1C1C; --sk-muted: #4A4A4A; --sk-dim: #7F7F8C;
          --sk-rule: #E4E1DA; --sk-heat: #E8901A; --sk-heat-text: #B86E05; --sk-heat-soft: #FDF1DE; --sk-ok: #328C81; --sk-ok-soft: #E3F1EF;
          --sk-wait: #C2410C; --sk-wait-soft: #FBE7DC;
          background: var(--sk-bg); color: var(--sk-ink); padding-top: 96px; min-height: 100vh;
          font-family: var(--sk-font), system-ui, sans-serif;
        }
        .sk .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; }
        .sk-wrap { max-width: 1120px; }
        .sk-hero { padding: 20px 0 24px; }
        .sk-for { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 500; color: var(--sk-dim); margin: 0 0 20px; }
        .sk-for img { height: 46px; width: auto; display: block; }
        .sk-hero-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .sk-h1 { font-size: clamp(34px, 4.4vw, 58px); font-weight: 800; line-height: 1.02; letter-spacing: -0.035em; margin: 0; }
        .sk-accent { color: var(--sk-heat); }
        .sk-h2 .sk-accent { color: var(--sk-heat-text); }
        .sk-lead { font-size: clamp(16px, 1.3vw, 18px); line-height: 1.6; color: var(--sk-muted); margin: 0 0 22px; max-width: 520px; }
        .sk-hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; }
        .sk-sample { font-size: 13px; color: var(--sk-dim); margin: 0; padding: 6px 10px; border: 1px dashed var(--sk-rule); border-radius: 8px; background: rgba(255,255,255,0.4); }
        .sk-sample-end { display: inline-block; margin-top: 32px; }

        .sk-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 999px; font-size: 15px; font-weight: 500; text-decoration: none; transition: transform 160ms ease, background 160ms ease; }
        .sk-btn:active { transform: scale(0.98); }
        .sk-btn:focus-visible { outline: 2px solid var(--sk-heat); outline-offset: 3px; }
        .sk-btn { font-weight: 600; }
        .sk-btn-main { background: var(--sk-heat); color: #1C1C1C; }
        .sk-btn-main:hover { background: #F2A027; }
        .sk-btn-wa { background: #25D366; color: #0B2416; }
        .sk-btn-line { border: 1px solid var(--sk-ink); color: var(--sk-ink); }

        .sk-section { padding: clamp(56px, 9vw, 112px) 0 0; }
        .sk-h2 { font-size: clamp(26px, 3.6vw, 42px); font-weight: 800; line-height: 1.08; letter-spacing: -0.03em; margin: 0 0 16px; max-width: 880px; }
        .sk-body { font-size: 16.5px; line-height: 1.6; color: var(--sk-muted); margin: 0 0 32px; max-width: 680px; }

        .sk-nums { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
        .sk-nums li { background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 14px; padding: 22px; border-top: 4px solid var(--sk-ok); }
        .sk-nums h3 { font-size: 18px; font-weight: 700; margin: 0 0 8px; letter-spacing: -0.01em; }
        .sk-nums p { font-size: 15px; line-height: 1.55; color: var(--sk-muted); margin: 0; }
        .sk-nums-note { margin-top: 24px; }
        .sk-close { padding-bottom: 96px; }
        .sk-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        /* Ops board, the hero */
        .ob { background: #17191B; color: #F4F2EE; border-radius: 18px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(28,28,28,0.45); }
        .ob .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; }
        .ob-top { display: flex; justify-content: space-between; align-items: center; margin: 0 4px 14px; }
        .ob-title { display: flex; align-items: center; gap: 10px; font-size: 14px; }
        .ob-title strong { font-weight: 700; letter-spacing: -0.01em; }
        .ob-sub { color: #9A9690; font-size: 12px; }
        .ob-live { width: 8px; height: 8px; border-radius: 50%; background: #7F7F8C; }
        .ob-live.is-on { background: #3FB6A6; animation: obLive 1.6s ease-out infinite; }
        @keyframes obLive { 0% { box-shadow: 0 0 0 0 rgba(63,182,166,0.6); } 100% { box-shadow: 0 0 0 10px rgba(63,182,166,0); } }
        .ob-clock { font-family: var(--sk-mono), ui-monospace, monospace; font-size: 15px; color: #F2A027; font-variant-numeric: tabular-nums; }
        .ob-kpis { margin: 0 0 14px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 12px; overflow: hidden; }
        .ob-kpis > div { background: #1F2224; padding: 12px 14px; }
        .ob-kpis dt { font-size: 11px; color: #9A9690; margin-bottom: 4px; }
        .ob-kpis dd { margin: 0; font-size: 26px; font-weight: 700; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
        .ob-kpis .is-wait dd { color: #FF8A5B; }
        .ob-main { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 14px; }
        .ob-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px; align-content: start; }
        .ob-k { position: relative; aspect-ratio: 1.1; border-radius: 8px; background: #23272A; border: 1px solid rgba(255,255,255,0.06); padding: 6px; display: flex; flex-direction: column; justify-content: space-between; transition: background 300ms, border-color 300ms; }
        .ob-k-n { font-family: var(--sk-mono), ui-monospace, monospace; font-size: 10px; color: #9A9690; }
        .ob-k::after { content: ""; position: absolute; right: 6px; top: 7px; width: 6px; height: 6px; border-radius: 50%; background: #3FB6A6; }
        .ob-k.is-open { background: rgba(242,160,39,0.16); border-color: rgba(242,160,39,0.5); }
        .ob-k.is-open::after { background: #F2A027; }
        .ob-k.is-wait { background: rgba(255,106,61,0.18); border-color: rgba(255,106,61,0.6); }
        .ob-k.is-wait::after { background: #FF6A3D; }
        .ob-k.is-pulse { animation: obPulse 900ms ease-out; }
        @keyframes obPulse { 0% { box-shadow: 0 0 0 0 rgba(242,160,39,0.7); } 100% { box-shadow: 0 0 0 10px rgba(242,160,39,0); } }
        .ob-k-flag { align-self: flex-start; font-size: 9px; font-weight: 700; background: #F4F2EE; color: #1C1C1C; border-radius: 3px; padding: 0 4px; }
        .ob-left { display: flex; flex-direction: column; gap: 14px; }
        .ob-teams { background: #1F2224; border-radius: 10px; padding: 12px 14px; }
        .ob-teams-h { margin: 0 0 8px; font-size: 11px; color: #9A9690; }
        .ob-team { display: grid; grid-template-columns: 96px 1fr 22px; gap: 10px; align-items: center; font-size: 12px; color: #D6D2CB; padding: 3px 0; }
        .ob-bar { height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); overflow: hidden; }
        .ob-bar span { display: block; height: 100%; background: #3FB6A6; border-radius: 3px; }
        .ob-team-n { font-family: var(--sk-mono), ui-monospace, monospace; text-align: right; color: #F4F2EE; }
        .ob-feed { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; min-height: 100%; }
        .ob-feed li { background: #1F2224; border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; padding: 10px 12px; animation: obIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .ob-feed li.is-wait { border-color: rgba(255,106,61,0.6); }
        @keyframes obIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .ob-feed-top { display: flex; gap: 8px; align-items: center; font-family: var(--sk-mono), ui-monospace, monospace; font-size: 11px; color: #9A9690; }
        .ob-k-tag { color: #F2A027; }
        .ob-age { margin-left: auto; color: #F4F2EE; font-variant-numeric: tabular-nums; }
        .ob-issue { margin: 4px 0 2px; font-size: 14px; font-weight: 600; }
        .ob-who { margin: 0 0 8px; font-size: 12px; color: #B7B2AA; }
        .ob-steps { display: grid; grid-template-columns: repeat(5, 1fr) auto; gap: 3px; align-items: center; }
        .ob-steps span { height: 4px; border-radius: 2px; background: rgba(255,255,255,0.1); transition: background 400ms; }
        .ob-steps span.is-done { background: #3FB6A6; }
        .ob-steps span.is-now { background: #F2A027; }
        .ob-steps em { font-style: normal; font-size: 11px; color: #F4F2EE; margin-left: 8px; white-space: nowrap; }
        .ob-note { margin: 12px 4px 0; font-size: 11px; color: #8A8680; }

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
        .trk-slip { position: sticky; top: 96px; background: var(--sk-paper); border: 1px solid var(--sk-rule); border-radius: 6px 6px 0 0; padding: 18px 18px 26px; font-family: var(--sk-mono), ui-monospace, monospace; box-shadow: 0 1px 0 rgba(20,23,26,0.04); animation: skPrint 520ms cubic-bezier(0.16,1,0.3,1); }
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
        .trk-time { font-family: var(--sk-mono), ui-monospace, monospace; font-size: 13px; color: var(--sk-dim); }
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
        .trk-k-n { font-family: var(--sk-mono), ui-monospace, monospace; font-size: 13px; color: var(--sk-ink); }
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
          .sk-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .ob-main { grid-template-columns: 1fr; }
          .ob-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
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
          .ob-feed li, .ob-k.is-pulse, .ob-live.is-on { animation: none; }
          .trk-slip, .trk-step { animation: none; }
          .trk-approve-yes { animation: none; }
        }
      `}</style>
    </main>
  );
}
