import LeadDemo from "@/components/system/LeadDemo";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import NumbersDesk from "./NumbersDesk";

// Lead demo for Abhishek Singhh, founder of Just What Works (Elara
// Biosciences), a supplements brand. His real connection to us is the
// DPIIT help he asked for in a WhatsApp group, and he is raising. So this
// page makes one idea clickable: one set of orders that answers two
// questions, what to scale and what to show an investor.
//
// Nothing here comes from our research notes on the brand: no return on ad
// spend, repeat or order figure is used, because none of those is verified.
// Products, prices, margins, costs, rates and customer counts are invented
// and labelled sample. Cart recovery is left out on purpose, because he
// already has it. The page does not copy the brand's colours or logo: deep
// teal, cream and amber, with the name in plain type.
//
// A one-page concept prepared for one lead and sent to him directly:
// noindex, not linked from anywhere, not in the sitemap. Sample data only.
// This static route sits beside the /for/[slug] industry pages and takes
// precedence over it.
const display = Archivo({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--jw-display" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--jw-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--jw-mono" });


const BOOKING = "https://calendly.com/modianish";

export default function JustWhatWorksDemo({ variant = "private" }: { variant?: "private" | "public" }) {
  const pub = variant === "public";
  const who = pub ? "a leading health supplements brand in India" : "Just What Works";
  const whatsapp = `https://wa.me/919968716498?text=${encodeURIComponent(
    pub
      ? "Hi Anish, I saw the growth numbers demo on your site. Let's set up a working session."
      : "Hi Anish, I went through the Just What Works numbers demo. Let's set up a working session.",
  )}`;
  return (
    <main id="main" className={`jw ${display.variable} ${sans.variable} ${mono.variable}`} data-theme="light">
      <LeadDemo
        tone={{
          paper: "#FFFFFF",
          ink: "#10231F",
          text: "#44524F",
          dim: "#5E6B68",
          rule: "#DDD8C8",
          accent: "#0E6B5C",
          accentInk: "#FFFFFF",
          soft: "#E2F1EC",
          display: "var(--jw-display), system-ui, sans-serif",
          body: "var(--jw-sans), system-ui, sans-serif",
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
              <span className="ld-mark">Just What Works</span>
              <span>by Deeper Designs</span>
            </>
          )
        }
        h1={
          <>
            One set of orders should tell you what to scale, <em>and what to show investors.</em>
          </>
        }
        lead="A system that joins your orders to your ad spend, shows which product pays back its ads and how fast, and keeps an investor view current without a month-end spreadsheet."
        tryHref="#desk"
        tryLabel="Or move the numbers yourself"
        whatsappHref={whatsapp}
        bookingHref={BOOKING}
        problem="Orders sit in the store, the marketplaces and the ad accounts. Working out which product pays back its ads, and what to show an investor, takes an afternoon of spreadsheets each time."
        cost="When the numbers live in three places, budget follows habit instead of payback, and the investor view is always a month behind."
        board={
          <div id="desk" style={{ scrollMarginTop: 96 }}>
            <NumbersDesk />
          </div>
        }
        how={{
          title: "How it works, step by step.",
          intro: "From the orders you already take to a clear call on where the next rupee of ad spend should go.",
          steps: [
            { title: "Orders come together", body: "Store orders, marketplace orders, and what really arrived after delivery and returns, in one place." },
            { title: "Each order is matched to a product", body: "First orders and repeat orders are counted by product." },
            { title: "Ad spend is joined on", body: "Spend from your ad accounts is matched to the product it was spent on." },
            { title: "Payback is worked out", body: "For each product: how many days it takes to earn back what it cost to win the customer." },
            { title: "You get a call on each product", body: "Scale it, hold it or fix it first. A move of ad spend from one product to another waits for your yes." },
            { title: "The investor view stays current", body: "Customers, repeat rate and payback, refreshed from the same orders as they come in." },
          ],
        }}
        connects={{
          title: "It works with the accounts you already have.",
          intro: "Your store, marketplaces and ad accounts stay as they are. The system reads from them.",
          from: [
            { label: "Store orders", sub: "first and repeat" },
            { label: "Marketplace orders", sub: "by product" },
            { label: "Ad accounts", sub: "spend by product" },
            { label: "Delivery and returns", sub: "what really arrived" },
          ],
          does: ["Matches orders to products", "Works out payback by product", "Times the reorders", "Holds a move of ad spend for your yes"],
          to: [
            { label: "You", sub: "decide where money goes" },
            { label: "Marketing", sub: "scales what pays back" },
            { label: "Investors", sub: "see current numbers" },
            { label: "Operations", sub: "plans stock" },
          ],
        }}
        numbers={{
          title: "Three numbers this system changes.",
          intro: "Here is one product, Immunity, before and after. Each number is worked out from your own orders.",
          items: [
            { name: "Payback day", what: "How many days a product takes to earn back what it cost to win the customer.", before: "Not within 6 months", after: "Day 60" },
            { name: "Repeat rate", what: "The share of customers who come back and order again.", before: "10%", after: "25%" },
            { name: "Profit per customer after 6 months", what: "What a new customer is worth, after the cost of winning them. It is the number an investor asks for first.", before: "Loses ₹48", after: "₹130" },
          ],
          note: "These are example figures from the product on the desk above. We measure all three on your own orders first, before changing anything, so the starting line is yours.",
        }}
        have={{
          title: "How you can have it, and why us.",
          body: "We would start with a month of your real orders and ad spend, work out payback by product, and shape the investor view around the questions your investors ask.",
        }}
        closing={{
          title: "A working session.",
          body: "With you and whoever runs your ads. Bring a month of orders and ad spend, and we will show you where each product stands.",
        }}
      />
      <style>{`
        .jw {
          --jw-bg: #F4F1E8; --jw-paper: #FFFFFF; --jw-ink: #10231F; --jw-muted: #44524F; --jw-dim: #5E6B68;
          --jw-rule: #DDD8C8; --jw-teal: #0E6B5C; --jw-deep: #0F2B26; --jw-amber: #D98A2B; --jw-amber-soft: #FBEBD3;
          --jw-ok: #2F7A55; --jw-ok-soft: #E2F1EC; --jw-flag: #8A5A00; --jw-red: #B3261E; --jw-red-soft: #FBE3E0;
          background: var(--jw-bg); color: var(--jw-ink); padding-top: 96px; min-height: 100vh;
          font-family: var(--jw-sans), system-ui, sans-serif;
        }
        .jw-wrap { max-width: 1160px; }
        .jw-hero { padding: 20px 0 24px; }
        .jw-anchor { scroll-margin-top: 88px; }
        .jw-for { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 500; color: var(--jw-dim); margin: 0 0 20px; }
        .jw-mark { font-family: var(--jw-display), sans-serif; font-weight: 800; color: var(--jw-deep); font-size: 16px; letter-spacing: -0.01em; padding: 4px 10px; border-radius: 6px; background: var(--jw-paper); border: 1px solid var(--jw-rule); }
        .jw-hero-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .jw-h1 { font-family: var(--jw-display), sans-serif; font-size: clamp(34px, 4.6vw, 58px); font-weight: 800; line-height: 1.02; letter-spacing: -0.03em; margin: 0; color: var(--jw-deep); }
        .jw-h1 em, .jw-h2 em { font-style: normal; color: var(--jw-teal); }
        .jw-lead { font-size: clamp(16px, 1.3vw, 18px); line-height: 1.6; color: var(--jw-muted); margin: 0 0 22px; max-width: 520px; }
        .jw-hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; }
        .jw-sample { font-size: 13px; color: var(--jw-dim); margin: 0; padding: 6px 10px; border: 1px dashed var(--jw-rule); border-radius: 8px; background: rgba(255,255,255,0.6); }
        .jw-sample-end { display: inline-block; margin-top: 32px; }

        .jw-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 999px; font-size: 15px; font-weight: 600; text-decoration: none; transition: transform 160ms ease, background 160ms ease; }
        .jw-btn:active { transform: scale(0.98); }
        .jw-btn:focus-visible { outline: 2px solid var(--jw-teal); outline-offset: 3px; }
        .jw-btn-main { background: var(--jw-teal); color: #FFFFFF; }
        .jw-btn-main:hover { background: #0A5548; }
        .jw-btn-wa { background: #25D366; color: #0B2416; }
        .jw-btn-line { border: 1px solid var(--jw-deep); color: var(--jw-deep); }

        .jw-section { padding: clamp(56px, 9vw, 112px) 0 0; }
        .jw-h2 { font-family: var(--jw-display), sans-serif; font-size: clamp(28px, 3.6vw, 44px); font-weight: 800; line-height: 1.06; letter-spacing: -0.025em; margin: 0 0 16px; max-width: 900px; color: var(--jw-deep); }
        .jw-body { font-size: 16.5px; line-height: 1.6; color: var(--jw-muted); margin: 0 0 32px; max-width: 700px; }
        .jw-nums { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
        .jw-nums li { background: var(--jw-paper); border: 1px solid var(--jw-rule); border-radius: 12px; padding: 22px; border-top: 4px solid var(--jw-amber); }
        .jw-nums h3 { font-family: var(--jw-display), sans-serif; font-size: 20px; font-weight: 700; margin: 0 0 8px; color: var(--jw-deep); letter-spacing: -0.01em; }
        .jw-nums p { font-size: 15px; line-height: 1.55; color: var(--jw-muted); margin: 0; }
        .jw-nums-note { margin-top: 24px; }
        .jw-close { padding-bottom: 96px; }
        .jw-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        /* Numbers desk, the hero */
        .nd { background: var(--jw-deep); color: #EAF4F1; border-radius: 16px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(15,43,38,0.6); }
        .nd-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin: 0 4px 8px; }
        .nd-title { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; font-size: 14px; }
        .nd-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--jw-amber); }
        .nd-sub { color: #A8C2BB; font-size: 12px; }
        .nd-reset { min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.28); background: transparent; color: #EAF4F1; font-size: 13px; font-weight: 600; cursor: pointer; }
        .nd-reset:hover { border-color: var(--jw-amber); }
        .nd-hint { margin: 0 4px 14px; font-size: 13px; color: #A8C2BB; }
        .nd-rows { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
        .nd-row { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1.2fr) minmax(0, 1.2fr) minmax(0, 1.5fr) 84px; gap: 14px; align-items: center; background: #17403A; border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; padding: 12px 14px; }
        .nd-name { display: grid; gap: 2px; min-width: 0; }
        .nd-pname { font-size: 15px; font-weight: 600; color: #F4FAF8; }
        .nd-pmeta { font-size: 12px; color: #A8C2BB; line-height: 1.35; }
        .nd-slide { display: grid; gap: 6px; min-width: 0; font-size: 12px; color: #A8C2BB; }
        .nd-slide b { color: #F4FAF8; font-family: var(--jw-mono), ui-monospace, monospace; font-weight: 500; font-size: 13px; margin-left: 4px; }
        .nd-slide input[type="range"] { width: 100%; min-height: 28px; accent-color: var(--jw-amber); cursor: pointer; }
        .nd-slide input[type="range"]:focus-visible, .nd-yes:focus-visible, .nd-reset:focus-visible { outline: 2px solid var(--jw-amber); outline-offset: 2px; }
        .nd-out { margin: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .nd-out dt { font-size: 11px; color: #A8C2BB; margin-bottom: 2px; line-height: 1.3; }
        .nd-out dd { margin: 0; font-family: var(--jw-mono), ui-monospace, monospace; font-size: 14px; color: #F4FAF8; font-variant-numeric: tabular-nums; }
        .nd-out dd.is-neg, .nd-stats dd.is-neg { color: #FFB4AB; }
        .nd-call { justify-self: end; min-width: 76px; text-align: center; padding: 6px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; }
        .nd-call.tone-scale { background: var(--jw-ok-soft); color: #1F5C41; }
        .nd-call.tone-hold { background: var(--jw-amber-soft); color: var(--jw-flag); }
        .nd-call.tone-fix { background: var(--jw-red-soft); color: var(--jw-red); }

        .nd-decide { margin: 14px 0 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 20px; padding: 14px; border-radius: 10px; background: var(--jw-amber-soft); border: 1px solid rgba(138,90,0,0.3); color: var(--jw-ink); }
        .nd-decide.is-done { background: var(--jw-ok-soft); border-color: rgba(47,122,85,0.4); }
        .nd-decide > div { flex: 1 1 320px; min-width: 0; }
        .nd-decide-h { margin: 0 0 4px; font-size: 15px; font-weight: 600; }
        .nd-decide-p { margin: 0; font-size: 13px; line-height: 1.5; color: var(--jw-flag); }
        .nd-decide.is-done .nd-decide-p { color: #1F5C41; }
        .nd-yes { min-height: 44px; padding: 0 20px; border-radius: 999px; background: var(--jw-deep); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; }
        .nd-snap { margin-top: 14px; background: #17403A; border-radius: 10px; padding: 14px; }
        .nd-snap-h { margin: 0 0 10px; font-size: 13px; font-weight: 600; color: #F4FAF8; }
        .nd-stats { margin: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 8px; overflow: hidden; }
        .nd-stats > div { background: #1D4C45; padding: 10px 12px; }
        .nd-stats dt { font-size: 11px; color: #A8C2BB; margin-bottom: 4px; line-height: 1.3; }
        .nd-stats dd { margin: 0; font-size: 19px; font-weight: 600; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; color: #F4FAF8; }
        .nd-note { margin: 12px 4px 0; font-size: 11px; color: #8FB0A8; }

        @media (max-width: 1099px) {
          .nd-row { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) 84px; }
          .nd-name { grid-column: 1 / 3; }
          .nd-call { grid-column: 3; grid-row: 1; }
          .nd-out { grid-column: 1 / -1; }
          .nd-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (max-width: 899px) {
          .jw-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .jw-nums { grid-template-columns: 1fr; }
        }
        @media (max-width: 639px) {
          .jw { padding-top: 72px; }
          .nd-row { grid-template-columns: 1fr 84px; }
          .nd-name { grid-column: 1; }
          .nd-call { grid-column: 2; grid-row: 1; }
          .nd-slide { grid-column: 1 / -1; }
          .nd-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .nd-yes { width: 100%; }
          .jw-actions .jw-btn { width: 100%; }
        }
      `}</style>
    </main>
  );
}
