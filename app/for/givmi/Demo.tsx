import LeadDemo from "@/components/system/LeadDemo";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import TradeDesk from "./TradeDesk";
import TradeQualify from "./TradeQualify";

// Lead demo for Rakesh K Gambhir of ARG Nutrifuture, the company behind
// GIVMI (instant noodles and packaged coconut water). He replied to our
// first note with "I'd like to learn more". The brand sells through
// distributors, modern trade and online platforms, and his own posts speak
// to trade buyers, so this page makes one idea clickable: a trade desk
// that reads each distributor or buyer enquiry, matches it to a tier, and
// sends the right pack before sales picks it up.
//
// Public facts used: the brand name, the two product lines, the channels
// named in their own posts, and their "Love It or Refund It" challenge.
// The firm is a partnership, so approvals here go to "a partner", never to
// one named person. Tiers, minimums, order sizes and cities are invented
// and labelled sample. No retailer or platform is named. The page does not
// copy their colours or logo: navy, blue and amber, with the name in plain
// type.
//
// A one-page concept prepared for one lead and sent to him directly:
// noindex, not linked from anywhere, not in the sitemap. Sample data only.
// This static route sits beside the /for/[slug] industry pages and takes
// precedence over it.
const display = Archivo({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--gv-display" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--gv-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--gv-mono" });


const BOOKING = "https://calendly.com/modianish";

export default function GivmiDemo({ variant = "private" }: { variant?: "private" | "public" }) {
  const pub = variant === "public";
  const who = pub ? "a leading packaged food brand in India" : "GIVMI";
  const whatsapp = `https://wa.me/919968716498?text=${encodeURIComponent(
    pub
      ? "Hi Anish, I saw the trade enquiry demo on your site. Let's set up a working session."
      : "Hi Anish, I went through the GIVMI trade demo. Let's set up a working session.",
  )}`;
  return (
    <main id="main" className={`gv ${display.variable} ${sans.variable} ${mono.variable}`} data-theme="light">
      <LeadDemo
        tone={{
          paper: "#FFFFFF",
          ink: "#161C2B",
          text: "#4E566A",
          dim: "#6C748A",
          rule: "#E2DCCD",
          accent: "#2148A8",
          accentInk: "#FFFFFF",
          soft: "#E4EAF7",
          display: "var(--gv-display), system-ui, sans-serif",
          body: "var(--gv-sans), system-ui, sans-serif",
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
              <span className="ld-mark">GIVMI</span>
              <span>by Deeper Designs</span>
            </>
          )
        }
        h1={
          pub ? (
            <>
              A distributor who asks about your brand today <em>should hold your trade pack today.</em>
            </>
          ) : (
            <>
              A distributor who asks about GIVMI today <em>should hold your trade pack today.</em>
            </>
          )
        }
        lead="A system that reads each enquiry from a distributor, a superstockist or a chain buyer, matches it to the right tier, sends the pack and price list for that tier, and hands your sales team a short list worth their day."
        tryHref="#try"
        tryLabel="Or try an enquiry"
        whatsappHref={whatsapp}
        bookingHref={BOOKING}
        problem={`Trade enquiries reach ${pub ? "the brand" : "GIVMI"} through LinkedIn, Instagram, WhatsApp and the website. A superstockist with real reach looks the same as a single shop until someone replies and asks.`}
        cost="While sales works through the list, a distributor who could open a city waits for a price list, and a new modern trade hire spends the day sorting enquiries instead of selling."
        board={<TradeDesk />}
        how={{
          title: "How it works, step by step.",
          intro: "From a trade enquiry to the right pack in the right hands, with your partners approving key accounts.",
          steps: [
            { title: "An enquiry arrives", body: "From LinkedIn, Instagram, WhatsApp or the website." },
            { title: "It is read", body: "City, reach, first order size and experience are picked out of the message." },
            { title: "It is matched to a tier", body: "Distributor, superstockist or key account, with a score for how serious it looks." },
            { title: "The right pack goes out", body: "The trade pack and price list for that tier, the same day. A single shop gets a clear, polite note." },
            { title: "Key accounts wait for a yes", body: "A key account stops for a partner's approval before any terms are shared." },
            { title: "Sales gets a short list", body: "Your sales team speaks only to partners who can take a city." },
          ],
        }}
        connects={{
          title: "It works with where enquiries already come from.",
          intro: "Your channels and price lists stay as they are. The system reads what arrives.",
          from: [
            { label: "LinkedIn and Instagram", sub: "messages and comments" },
            { label: "Website and WhatsApp", sub: "direct enquiries" },
            { label: "Your tiers and price lists", sub: "what each partner type gets" },
            { label: "Distributor orders", sub: "cases by city" },
          ],
          does: ["Reads each enquiry", "Matches it to a tier and scores it", "Sends the pack and price list for that tier", "Holds key accounts for a partner's yes"],
          to: [
            { label: "Distributor or buyer", sub: "gets a straight answer" },
            { label: "Sales team", sub: "speaks to serious partners" },
            { label: "Partners", sub: "approve key accounts" },
            { label: "Dispatch", sub: "fewer surprises" },
          ],
        }}
        tryIt={{
          id: "try",
          title: "Enter an enquiry. See who should pick it up.",
          intro: "The tiers and minimums here are examples. Yours replace them. Nothing you type leaves this page.",
          desk: <TradeQualify />,
        }}
        numbers={{
          title: "Three numbers this system changes.",
          intro: "Each one is measured on your own enquiries.",
          items: [
            { name: "Calls to serious partners", what: "The share of your team's calls that go to a partner who can take a tier.", before: "2 in 10", after: "7 in 10" },
            { name: "Time to the trade pack", what: "From the enquiry landing to the distributor holding the pack and the price list.", before: "3 days", after: "1 hour" },
            { name: "Enquiry to first order", what: "Partners who place a first order, from every 10 serious enquiries.", before: "1 in 10", after: "2 in 10" },
          ],
          note: "These are example figures. We measure all three on your own enquiries first, before changing anything, so the starting line is yours.",
        }}
        have={{
          title: "How you can have it, and why us.",
          body: "We would start with last month's trade enquiries and your real tiers and price lists, then add repeat orders.",
        }}
        closing={{
          title: "A working session.",
          body: "With you and your partners. Bring last month's trade enquiries, and we will show you how each would have been handled.",
        }}
      />
      <style>{`
        .gv {
          --gv-bg: #F7F3EA; --gv-paper: #FFFFFF; --gv-ink: #161C2B; --gv-muted: #4E566A; --gv-dim: #636B80;
          --gv-rule: #E2DCCD; --gv-blue: #2148A8; --gv-deep: #14213D; --gv-amber: #E3A72F; --gv-amber-soft: #FBEFD2;
          --gv-ok: #2F7A55; --gv-ok-soft: #E3F1E9; --gv-flag: #8A5A00; --gv-blue-soft: #E6ECFA;
          background: var(--gv-bg); color: var(--gv-ink); padding-top: 96px; min-height: 100vh;
          font-family: var(--gv-sans), system-ui, sans-serif;
        }
        .gv-wrap { max-width: 1160px; }
        .gv-hero { padding: 20px 0 24px; }
        .gv-for { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 500; color: var(--gv-dim); margin: 0 0 20px; }
        .gv-mark { font-family: var(--gv-display), sans-serif; font-weight: 800; color: var(--gv-deep); font-size: 16px; letter-spacing: -0.01em; padding: 4px 10px; border-radius: 6px; background: var(--gv-paper); border: 1px solid var(--gv-rule); }
        .gv-hero-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .gv-h1 { font-family: var(--gv-display), sans-serif; font-size: clamp(34px, 4.6vw, 60px); font-weight: 800; line-height: 1.02; letter-spacing: -0.03em; margin: 0; color: var(--gv-deep); }
        .gv-h1 em, .gv-h2 em { font-style: normal; color: var(--gv-blue); }
        .gv-lead { font-size: clamp(16px, 1.3vw, 18px); line-height: 1.6; color: var(--gv-muted); margin: 0 0 22px; max-width: 520px; }
        .gv-hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; }
        .gv-sample { font-size: 13px; color: var(--gv-dim); margin: 0; padding: 6px 10px; border: 1px dashed var(--gv-rule); border-radius: 8px; background: rgba(255,255,255,0.6); }
        .gv-sample-end { display: inline-block; margin-top: 32px; }

        .gv-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 999px; font-size: 15px; font-weight: 600; text-decoration: none; transition: transform 160ms ease, background 160ms ease; }
        .gv-btn:active { transform: scale(0.98); }
        .gv-btn:focus-visible { outline: 2px solid var(--gv-blue); outline-offset: 3px; }
        .gv-btn-main { background: var(--gv-blue); color: #FFFFFF; }
        .gv-btn-main:hover { background: #1A3A87; }
        .gv-btn-wa { background: #25D366; color: #0B2416; }
        .gv-btn-line { border: 1px solid var(--gv-deep); color: var(--gv-deep); }

        .gv-section { padding: clamp(56px, 9vw, 112px) 0 0; }
        .gv-h2 { font-family: var(--gv-display), sans-serif; font-size: clamp(28px, 3.6vw, 44px); font-weight: 800; line-height: 1.06; letter-spacing: -0.025em; margin: 0 0 16px; max-width: 900px; color: var(--gv-deep); }
        .gv-body { font-size: 16.5px; line-height: 1.6; color: var(--gv-muted); margin: 0 0 32px; max-width: 700px; }
        .gv-nums { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
        .gv-nums li { background: var(--gv-paper); border: 1px solid var(--gv-rule); border-radius: 12px; padding: 22px; border-top: 4px solid var(--gv-amber); }
        .gv-nums h3 { font-family: var(--gv-display), sans-serif; font-size: 20px; font-weight: 700; margin: 0 0 8px; color: var(--gv-deep); letter-spacing: -0.01em; }
        .gv-nums p { font-size: 15px; line-height: 1.55; color: var(--gv-muted); margin: 0; }
        .gv-nums-note { margin-top: 24px; }
        .gv-close { padding-bottom: 96px; }
        .gv-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        /* Trade desk, the hero */
        .fd { background: var(--gv-deep); color: #EEF2F9; border-radius: 16px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(20,33,61,0.6); }
        .fd-top { display: flex; justify-content: space-between; align-items: center; margin: 0 4px 14px; }
        .fd-title { display: flex; align-items: center; gap: 10px; font-size: 14px; }
        .fd-sub { color: #A9B6CF; font-size: 12px; }
        .fd-live { width: 8px; height: 8px; border-radius: 50%; background: #7483A0; }
        .fd-live.is-on { background: var(--gv-amber); animation: fdLive 1.6s ease-out infinite; }
        @keyframes fdLive { 0% { box-shadow: 0 0 0 0 rgba(227,167,47,0.6); } 100% { box-shadow: 0 0 0 10px rgba(227,167,47,0); } }
        .fd-clock { font-family: var(--gv-mono), ui-monospace, monospace; font-size: 15px; color: var(--gv-amber); font-variant-numeric: tabular-nums; }
        .fd-kpis { margin: 0 0 14px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden; }
        .fd-kpis > div { background: #1B2B4D; padding: 12px 14px; }
        .fd-kpis dt { font-size: 11px; color: #A9B6CF; margin-bottom: 4px; }
        .fd-kpis dd { margin: 0; font-size: 26px; font-weight: 600; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
        .fd-kpis .is-wait dd { color: #F3C766; }
        .fd-main { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 14px; }
        .fd-cols { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; align-content: start; }
        .fd-col { background: #1B2B4D; border-radius: 10px; padding: 10px 8px; min-height: 230px; }
        .fd-col-h { display: flex; justify-content: space-between; align-items: center; margin: 0 2px 8px; font-size: 12px; font-weight: 600; color: #E4EAF5; }
        .fd-col-n { font-family: var(--gv-mono), ui-monospace, monospace; font-size: 11px; color: #A9B6CF; min-width: 20px; text-align: center; padding: 1px 6px; border-radius: 999px; background: rgba(255,255,255,0.1); }
        .fd-cards { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
        .fd-card { display: grid; gap: 2px; background: #24365E; border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 8px; animation: fdIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .fd-card.is-wait { border-color: rgba(243,199,102,0.6); background: rgba(243,199,102,0.12); }
        .fd-card.is-pulse { animation: fdPulse 900ms ease-out; }
        @keyframes fdPulse { 0% { box-shadow: 0 0 0 0 rgba(227,167,47,0.7); } 100% { box-shadow: 0 0 0 10px rgba(227,167,47,0); } }
        @keyframes fdIn { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
        .fd-card-top { display: flex; justify-content: space-between; align-items: center; }
        .fd-card-id { font-family: var(--gv-mono), ui-monospace, monospace; font-size: 10px; color: #A9B6CF; }
        .fd-card-score { font-family: var(--gv-mono), ui-monospace, monospace; font-size: 11px; font-weight: 500; color: var(--gv-deep); background: var(--gv-amber); border-radius: 4px; padding: 0 5px; }
        .fd-card-city { font-size: 13px; font-weight: 600; color: #F5F7FC; line-height: 1.25; }
        .fd-card-item { font-size: 11.5px; color: #C7D1E4; line-height: 1.3; }
        .fd-card-flag { justify-self: start; margin-top: 4px; font-size: 10px; font-weight: 600; background: #F3C766; color: var(--gv-deep); border-radius: 3px; padding: 1px 5px; }
        .fd-feed { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .fd-ev { background: #1B2B4D; border: 1px solid rgba(255,255,255,0.06); border-left: 3px solid #8FB8F0; border-radius: 8px; padding: 9px 12px; animation: fdIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .fd-ev.tone-wait { border-left-color: #F3C766; }
        .fd-ev.tone-flag { border-left-color: #A9B6CF; }
        .fd-ev-top { display: flex; justify-content: space-between; gap: 8px; font-family: var(--gv-mono), ui-monospace, monospace; font-size: 11px; color: #A9B6CF; }
        .fd-ev-agent { color: var(--gv-amber); }
        .fd-ev p { margin: 4px 0 0; font-size: 13px; line-height: 1.45; color: #EEF2F9; }
        .fd-note { margin: 12px 4px 0; font-size: 11px; color: #93A1BD; }

        /* Qualify, the try-it */
        .ql { display: grid; gap: 20px; }
        .ql-label { font-size: 14px; color: var(--gv-dim); margin: 0 0 12px; padding: 0; width: 100%; }
        .ql-presets { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; border: 0; min-width: 0; }
        .ql-chip { min-height: 44px; padding: 8px 16px; border-radius: 999px; border: 1px solid var(--gv-rule); background: var(--gv-paper); color: var(--gv-ink); font-size: 14px; cursor: pointer; text-align: left; }
        .ql-chip:hover { border-color: var(--gv-blue); }
        .ql-chip:focus-visible, .ql-go:focus-visible, .ql-approve-yes:focus-visible { outline: 2px solid var(--gv-blue); outline-offset: 2px; }
        .ql-form { display: grid; grid-template-columns: 1.1fr 1.4fr 1fr 1fr 1.5fr auto; gap: 10px; align-items: end; background: var(--gv-paper); border: 1px solid var(--gv-rule); border-radius: 12px; padding: 14px; }
        .ql-form label { display: grid; gap: 4px; min-width: 0; }
        .ql-form label span { font-size: 12px; color: var(--gv-dim); }
        .ql-form input, .ql-form select { min-height: 44px; width: 100%; padding: 8px 10px; border-radius: 8px; border: 1px solid var(--gv-rule); background: #FFFFFF; color: var(--gv-ink); font-size: 16px; font-family: inherit; }
        .ql-form input:focus, .ql-form select:focus { outline: 2px solid var(--gv-deep); outline-offset: 1px; }
        .ql-go { min-height: 44px; padding: 0 20px; border-radius: 999px; background: var(--gv-blue); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; white-space: nowrap; }
        .ql-stage { scroll-margin-top: 88px; display: grid; grid-template-columns: minmax(0, 340px) minmax(0, 1fr); gap: 28px; align-items: start; margin-top: 8px; }
        .ql-slip { position: sticky; top: 96px; background: var(--gv-paper); border: 1px solid var(--gv-rule); border-radius: 12px; padding: 18px; animation: qlIn 520ms cubic-bezier(0.16,1,0.3,1); }
        @keyframes qlIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        .ql-slip-top { display: flex; justify-content: space-between; gap: 10px; font-family: var(--gv-mono), ui-monospace, monospace; font-size: 12px; color: var(--gv-dim); border-bottom: 1px solid var(--gv-rule); padding-bottom: 10px; margin-bottom: 12px; }
        .ql-slip-status { font-weight: 500; padding: 2px 8px; border-radius: 4px; }
        .tone-open .ql-slip-status { background: var(--gv-blue-soft); color: var(--gv-blue); }
        .tone-wait .ql-slip-status { background: var(--gv-amber-soft); color: var(--gv-flag); }
        .tone-ok .ql-slip-status { background: var(--gv-ok-soft); color: var(--gv-ok); }
        .ql-slip-city { font-family: var(--gv-display), sans-serif; font-size: 24px; font-weight: 800; color: var(--gv-deep); margin: 0 0 8px; letter-spacing: -0.02em; }
        .ql-score { display: flex; align-items: baseline; gap: 8px; margin: 0 0 14px; }
        .ql-score-n { font-family: var(--gv-display), sans-serif; font-size: 52px; font-weight: 800; line-height: 1; color: var(--gv-blue); font-variant-numeric: tabular-nums; letter-spacing: -0.03em; }
        .ql-score-of { font-size: 13px; color: var(--gv-dim); }
        .ql-slip-fields { margin: 0; display: grid; gap: 6px; font-size: 13.5px; }
        .ql-slip-fields div { display: grid; grid-template-columns: 92px 1fr; gap: 8px; }
        .ql-slip-fields dt { color: var(--gv-dim); }
        .ql-slip-fields dd { margin: 0; color: var(--gv-ink); }
        .ql-slip-note { margin: 12px 0 0; font-size: 12px; color: var(--gv-dim); }
        .ql-steps { list-style: none; margin: 0; padding: 0; display: grid; }
        .ql-step { display: grid; grid-template-columns: 20px 1fr; gap: 14px; padding-bottom: 20px; position: relative; animation: qlIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .ql-step::before { content: ""; position: absolute; left: 6px; top: 16px; bottom: 0; width: 2px; background: var(--gv-rule); }
        .ql-step:last-child::before { display: none; }
        .ql-dot { width: 14px; height: 14px; border-radius: 50%; background: var(--gv-paper); border: 3px solid var(--gv-blue); margin-top: 3px; position: relative; z-index: 1; }
        .ql-step.is-wait .ql-dot { border-color: var(--gv-amber); }
        .ql-step.is-done .ql-dot { border-color: var(--gv-ok); background: var(--gv-ok); }
        .ql-step.is-flag .ql-dot { border-color: var(--gv-dim); background: var(--gv-dim); }
        .ql-step-head { display: flex; justify-content: space-between; gap: 12px; margin: 0 0 4px; }
        .ql-step-title { font-size: 16px; font-weight: 600; }
        .ql-time { font-family: var(--gv-mono), ui-monospace, monospace; font-size: 13px; color: var(--gv-dim); }
        .ql-step-body { font-size: 15px; line-height: 1.55; color: var(--gv-muted); margin: 0; }
        .ql-approve { scroll-margin-bottom: 96px; margin-top: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; padding: 12px; border-radius: 10px; background: var(--gv-amber-soft); border: 1px solid rgba(138,90,0,0.3); }
        .ql-approve-yes { min-height: 44px; padding: 0 18px; border-radius: 999px; background: var(--gv-deep); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; animation: qlPulse 1.6s ease-in-out infinite; }
        @keyframes qlPulse { 0%,100% { box-shadow: 0 0 0 0 rgba(20,33,61,0.35); } 50% { box-shadow: 0 0 0 8px rgba(20,33,61,0); } }
        .ql-approve-note { font-size: 13px; color: var(--gv-flag); }

        @media (max-width: 1099px) {
          .ql-form { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (max-width: 999px) {
          .fd-main { grid-template-columns: 1fr; }
        }
        @media (max-width: 899px) {
          .gv-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .fd-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .fd-cols { grid-template-columns: repeat(5, minmax(150px, 1fr)); overflow-x: auto; padding-bottom: 6px; }
          .gv-nums { grid-template-columns: 1fr; }
          .ql-stage { grid-template-columns: 1fr; }
          .ql-slip { position: relative; top: 0; }
        }
        @media (max-width: 639px) {
          .gv { padding-top: 72px; }
          .ql-form { grid-template-columns: 1fr 1fr; }
          .ql-go { grid-column: 1 / -1; }
          .gv-actions .gv-btn { width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fd-live.is-on, .fd-card, .fd-card.is-pulse, .fd-ev, .ql-slip, .ql-step, .ql-approve-yes { animation: none; }
        }
      `}</style>
    </main>
  );
}
