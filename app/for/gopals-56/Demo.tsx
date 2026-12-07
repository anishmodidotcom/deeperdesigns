import LeadDemo from "@/components/system/LeadDemo";
import { Oswald, Raleway } from "next/font/google";
import { Enquiry, OutletMap } from "./Franchise";
import NetworkBoard from "./NetworkBoard";

// v2 (30 Nov, Anish's notes): the page wears Gopal's 56's own brand:
// Oswald and Raleway from their site, their magenta, lime and saffron, and
// their logo small in the prepared-for line. The hero opens on the whole
// network running.
const display = Oswald({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--gp-display" });
const body = Raleway({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--gp-body" });

// Lead demo for Gopal's 56 (OS Brain spec, 30 Nov 2026, approved by
// Anish). A one-page concept prepared for one warm lead and sent to them
// directly: noindex, not linked from anywhere, not in the sitemap. Sample
// data only, labelled as such. Public facts used: an Ayurvedic frozen
// dessert brand from Delhi, with outlets in California and Ontario, now
// offering master franchises by state.


const BOOKING = "https://calendly.com/modianish";

export default function Gopals56Demo({ variant = "private" }: { variant?: "private" | "public" }) {
  const pub = variant === "public";
  const who = pub ? "a leading food franchise brand in India" : "Gopal's 56";
  const whatsapp = `https://wa.me/919968716498?text=${encodeURIComponent(
    pub
      ? "Hi Anish, I saw the franchise network demo on your site. Let's set up a working session."
      : "Hi Anish, I went through the Gopal's 56 demo. Let's set up a working session.",
  )}`;
  return (
    <main id="main" className={`sk gp ${display.variable} ${body.variable}`} data-theme="light">
      <LeadDemo
        tone={{
          paper: "#FFFFFF",
          ink: "#2B0F24",
          text: "#5C4453",
          dim: "#7A6272",
          rule: "#EED9B0",
          accent: "#B92287",
          accentInk: "#FFFFFF",
          soft: "#FBE6F3",
          display: "var(--gp-display), Impact, sans-serif",
          body: "var(--gp-body), system-ui, sans-serif",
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
              <img src="/for/gopals-56/logo.png" alt="Gopal's 56" width={150} height={46} />
              <span>by Deeper Designs</span>
            </>
          )
        }
        h1={
          <>
            More states, more countries, more enquiries. <span className="ld-accent">One view of all of it.</span>
          </>
        }
        lead="A franchise pipeline that scores each enquiry the day it arrives, one view of every outlet in India and abroad, and onboarding that does not need the founder in the room."
        tryHref="#try"
        tryLabel="Or score a franchise enquiry"
        whatsappHref={whatsapp}
        bookingHref={BOOKING}
        problem="Franchise enquiries arrive from forms, expos, ads and WhatsApp, across India and abroad. A serious master franchise partner and a casual one look the same until someone speaks to them."
        cost="Time goes to enquiries that will not sign while a serious partner waits. And an outlet that is slipping shows up in the numbers late."
        board={<NetworkBoard />}
        how={{
          title: "How it works, step by step.",
          intro: "From a franchise enquiry to a running outlet, with you approving each master franchise shortlist.",
          steps: [
            { title: "An enquiry arrives", body: "From a form, an expo, an ad or WhatsApp." },
            { title: "It is scored the same day", body: "On capital, region and experience, so a serious partner is spotted straight away." },
            { title: "The right people hear about it", body: "A serious enquiry goes to your franchise team with the full brief. The rest get a clear, polite note." },
            { title: "The shortlist waits for your yes", body: "Each master franchise shortlist stops for the founder before anyone is promised anything." },
            { title: "Every outlet is on one view", body: "Daily sales, product thrown away and days of stock left, for every outlet against the network." },
            { title: "Slipping outlets are flagged early", body: "The outlet throwing product away is flagged while the fix is still a smaller order. New outlets get answers on recipes and standards on demand." },
          ],
        }}
        connects={{
          title: "It works with what you already run.",
          intro: "Your forms, WhatsApp numbers, billing and stock records stay as they are. The system reads from them.",
          from: [
            { label: "Franchise enquiries", sub: "website, expos, ads" },
            { label: "WhatsApp and email", sub: "every conversation" },
            { label: "Outlet billing", sub: "daily sales" },
            { label: "Stock records", sub: "per outlet" },
            { label: "Recipes and standards", sub: "your brand guide" },
          ],
          does: ["Scores each enquiry the day it arrives", "Shows every outlet on one view", "Flags the outlet that is slipping", "Answers new outlets on recipes and standards"],
          to: [
            { label: "Founder", sub: "approves the shortlist" },
            { label: "Franchise team", sub: "calls the right leads" },
            { label: "Outlet managers", sub: "get answers on demand" },
            { label: "Head of operations", sub: "one view of every outlet" },
          ],
        }}
        tryIt={{
          id: "try",
          title: "Enter an enquiry. Watch it qualify itself.",
          intro: "Capital, region and experience become a score, a route and a follow-up plan. Nothing you type leaves this page.",
          desk: (
            <>
              <Enquiry />
              <h3 className="ld-sub" style={{ margin: "56px 0 8px" }}>
                Every outlet, one map.
              </h3>
              <p className="ld-body">Outlets are placed by region, not to scale. Tap any outlet; one is flagged.</p>
              <OutletMap />
            </>
          ),
        }}
        numbers={{
          title: "Three numbers this system changes.",
          intro: "Each one is measured on your own enquiries and outlet numbers.",
          items: [
            { name: "Enquiries scored on day one", what: "Enquiries scored the day they arrive, so nobody good waits a week.", before: "3 in 10", after: "10 in 10" },
            { name: "Product thrown away", what: "Each outlet's wastage, as a share of what it stocks.", before: "9%", after: "5%" },
            { name: "Time to onboard an outlet", what: "From signing to the first good day of sales.", before: "6 weeks", after: "3 weeks" },
          ],
          note: "These are example figures. We measure all three on your own data for the first two weeks, before changing anything, so the starting line is yours.",
        }}
        have={{
          title: "How you can have it, and why us.",
          body: "We would start with the franchise pipeline, connected to the forms and WhatsApp numbers enquiries already arrive on, then add the outlet view.",
        }}
        closing={{
          title: "A working session.",
          body: "With you and your franchise team. Bring last month's enquiries, and we will show you how each would have been scored.",
        }}
      />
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

        .gp { --sk-bg: #FFF8E6; --sk-paper: #FFFFFF; --sk-ink: #2B0F24; --sk-muted: #5C4453; --sk-dim: #6E5664; --sk-rule: #EED9B0; --sk-heat: #B92287; --sk-heat-soft: #FBE6F2; --gp-saffron: #C26A00; --gp-saffron-soft: #FFEFC7; font-family: var(--gp-body), system-ui, sans-serif; font-variant-numeric: lining-nums; }
        .gp .sk-h1, .gp .sk-h2, .gp h3 { font-family: var(--gp-display), system-ui, sans-serif; text-transform: none; }
        .gp .sk-btn-main { background: #B92287; color: #FFFFFF; }
        .gp .sk-btn-main:hover { background: #9E1C73; }
        .sk-for { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 13px; font-weight: 600; }
        .sk-for img { height: 46px; width: auto; display: block; }
        .sk-hero-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .gp .sk-hero { padding: 20px 0 24px; }
        .gp .sk-h1 { font-size: clamp(36px, 4.8vw, 64px); font-weight: 600; line-height: 1.04; letter-spacing: -0.01em; margin: 0; color: #2B0F24; }
        .gp .sk-h2 { font-weight: 600; letter-spacing: -0.005em; color: #2B0F24; }
        .sk-accent { color: #B92287; }
        .gp .sk-lead { font-size: 17px; max-width: 520px; margin-bottom: 22px; }
        .gp .sk-nums li { border-top-color: #A7CF44; }

        /* Network board, the hero */
        .nb { background: #2B0F24; color: #FFF5E8; border-radius: 18px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(43,15,36,0.6); }
        .nb-top { display: flex; justify-content: space-between; align-items: center; margin: 0 4px 14px; gap: 12px; }
        .nb-title { display: flex; align-items: center; gap: 10px; font-size: 14px; flex-wrap: wrap; }
        .nb-title strong { font-family: var(--gp-display), system-ui, sans-serif; font-weight: 600; font-size: 17px; letter-spacing: 0.01em; }
        .nb-sub { color: #C9AFC0; font-size: 12px; }
        .nb-clock { font-family: var(--gp-display), system-ui, sans-serif; font-size: 16px; color: #FFCB28; font-variant-numeric: tabular-nums; }
        .nb-live { width: 8px; height: 8px; border-radius: 50%; background: #6E5664; }
        .nb-live.is-on { background: #A7CF44; animation: nbLive 1.6s ease-out infinite; }
        @keyframes nbLive { 0% { box-shadow: 0 0 0 0 rgba(167,207,68,0.6); } 100% { box-shadow: 0 0 0 10px rgba(167,207,68,0); } }
        .nb-kpis { margin: 0 0 14px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 12px; overflow: hidden; }
        .nb-kpis > div { background: #36142D; padding: 12px 14px; }
        .nb-kpis dt { font-size: 11.5px; color: #C9AFC0; margin-bottom: 4px; }
        .nb-kpis dd { margin: 0; font-family: var(--gp-display), system-ui, sans-serif; font-size: 28px; font-weight: 500; font-variant-numeric: tabular-nums; }
        .nb-kpis .is-flag dd { color: #FFCB28; }
        .nb-main { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: 14px; }
        .nb-table { width: 100%; border-collapse: collapse; background: #36142D; border-radius: 12px; overflow: hidden; font-size: 13px; font-variant-numeric: tabular-nums lining-nums; }
        .nb-table th { text-align: left; font-weight: 500; font-size: 11px; color: #C9AFC0; padding: 10px 12px 8px; }
        .nb-table td { padding: 8px 12px; border-top: 1px solid rgba(255,255,255,0.06); }
        .nb-table .num { text-align: right; white-space: nowrap; }
        .nb-table tr.is-flag td { background: rgba(255,203,40,0.1); color: #FFE7A3; }
        .nb-table em { font-style: normal; font-size: 11px; margin-left: 6px; color: #FFCB28; }
        .nb-cc { display: inline-block; min-width: 24px; font-size: 10px; font-weight: 700; color: #A7CF44; margin-right: 8px; }
        .nb-money { font-weight: 600; }
        .nb-bar { display: block; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.08); overflow: hidden; min-width: 80px; }
        .nb-bar span { display: block; height: 100%; background: #A7CF44; border-radius: 3px; transition: width 800ms cubic-bezier(0.16,1,0.3,1); }
        .nb-side { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
        .nb-alert { background: rgba(255,203,40,0.12); border: 1px solid rgba(255,203,40,0.5); border-radius: 12px; padding: 12px 14px; }
        .nb-alert-h { margin: 0 0 4px; font-weight: 700; color: #FFCB28; font-size: 13px; }
        .nb-alert p:not(.nb-alert-h) { margin: 0; font-size: 12.5px; line-height: 1.5; color: #F3DDE9; }
        .nb-feed-h { margin: 4px 2px 0; font-size: 11.5px; color: #C9AFC0; }
        .nb-feed { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
        .nb-feed li { background: #36142D; border-radius: 10px; padding: 10px 12px; border-left: 3px solid #6E5664; animation: nbIn 420ms cubic-bezier(0.16,1,0.3,1); }
        .nb-feed li.is-go { border-left-color: #A7CF44; }
        .nb-feed li.is-warm { border-left-color: #FFCB28; }
        .nb-feed li.is-no { border-left-color: #C9AFC0; }
        @keyframes nbIn { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
        .nb-feed-top { display: flex; justify-content: space-between; align-items: baseline; }
        .nb-feed-top strong { font-size: 14px; }
        .nb-score { font-family: var(--gp-display), system-ui, sans-serif; font-size: 18px; color: #FFCB28; }
        .nb-feed-meta { margin: 2px 0 6px; font-size: 12px; color: #C9AFC0; }
        .nb-scorebar { display: block; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.08); overflow: hidden; }
        .nb-scorebar span { display: block; height: 100%; background: #B92287; }
        .nb-feed-out { margin: 6px 0 0; font-size: 12.5px; color: #FFF5E8; }
        .nb-note { margin: 12px 4px 0; font-size: 11px; color: #A88E9E; }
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
        .fq-num { font-family: var(--gp-body), ui-monospace, monospace; font-size: 56px; font-weight: 600; line-height: 1; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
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
        .om-stats dd { margin: 2px 0 0; font-family: var(--gp-body), ui-monospace, monospace; font-size: 18px; font-weight: 600; }
        .is-flag .om-stats div:nth-child(2) dd, .is-flag .om-stats div:nth-child(3) dd { color: #9A5408; }
        .om-line { font-size: 15px; line-height: 1.55; color: var(--sk-muted); margin: 0; }

        @media (max-width: 899px) {
          .sk-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .nb-main { grid-template-columns: 1fr; }
          .nb-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .nb-hide { display: none; }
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
          .nb-feed li, .nb-live.is-on { animation: none; }
          .om-pulse { animation: none; }
          .fq-card { transition: none; }
        }
      `}</style>
    </main>
  );
}
