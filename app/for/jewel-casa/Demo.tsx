import LeadDemo from "@/components/system/LeadDemo";
import { Cormorant_Garamond, DM_Mono, DM_Sans } from "next/font/google";
import MatchReel from "./MatchReel";
import PhotoMatch from "./PhotoMatch";

// v2 (30 Nov, Anish's notes): the page wears Jewel Casa's own brand:
// Cormorant Garamond and DM Sans from their site, their maroon, cream and
// gold, their wordmark small in the prepared-for line. The hero opens on
// photo match running by itself.
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--jc-display" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--jc-body" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--jc-mono" });

// Lead demo for Jewel Casa (OS Brain spec, 30 Nov 2026; corrected the same
// day: Jewel Casa now sells Jewel Saathi, its own software for jewellers).
// The demo is photo-to-design search as a feature of Jewel Saathi. A
// one-page concept sent to one warm lead directly: noindex, not linked
// from anywhere, not in the sitemap. Sample designs only, labelled.


const BOOKING = "https://calendly.com/modianish";

export default function JewelCasaDemo({ variant = "private" }: { variant?: "private" | "public" }) {
  const pub = variant === "public";
  const who = pub ? "a leading jewellery manufacturer in India" : "Jewel Casa";
  const app = pub ? "the retailer app" : "Jewel Saathi";
  const company = pub ? "the manufacturer" : "Jewel Casa";
  const whatsapp = `https://wa.me/919968716498?text=${encodeURIComponent(
    pub
      ? "Hi Anish, I saw the jewellery photo search demo on your site. Let's set up a working session."
      : "Hi Anish, I went through the Jewel Saathi photo search demo. Let's set up a working session.",
  )}`;
  return (
    <main id="main" className={`sk jc ${display.variable} ${body.variable} ${mono.variable}`} data-theme="light">
      <LeadDemo
        tone={{
          paper: "#FFFFFF",
          ink: "#1E1A1B",
          text: "#4A4144",
          dim: "#6B6063",
          rule: "#E8DCD3",
          accent: "#7A1F2B",
          accentInk: "#FFFFFF",
          soft: "#F6E7E4",
          display: "var(--jc-display), Georgia, serif",
          body: "var(--jc-body), system-ui, sans-serif",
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
              <img src="/for/jewel-casa/logo.png" alt="Jewel Casa" width={183} height={36} />
              <span>by Deeper Designs</span>
            </>
          )
        }
        h1={
          <>
            A customer shows a photo. <span className="ld-accent">{pub ? "The retailer app" : "Jewel Saathi"} finds the design.</span>
          </>
        }
        lead={`A photo search for ${app}. A jeweller picks or uploads the photo a customer brings in, from Instagram, a wedding album or a printout. The closest designs in the catalogue come back in seconds, with weight, purity and making time. One tap later it is an order with you.`}
        tryHref="#try"
        tryLabel="Or try a photo"
        whatsappHref={whatsapp}
        bookingHref={BOOKING}
        problem="A customer walks into a retailer's showroom with a photo. Finding the closest design across manufacturers' catalogues means scrolling, messaging and waiting."
        cost="A retailer who cannot show a close match while the customer is in the shop may lose the sale, and that is an order that never reaches the manufacturer."
        board={<MatchReel app={app} />}
        how={{
          title: "How it works, step by step.",
          intro: "From a photo on a phone to an order, in the time the customer is still in the shop.",
          steps: [
            { title: "The customer shows a photo", body: "From Instagram, a wedding album or a printout." },
            { title: "The retailer adds it", body: `They pick or upload it in ${app}, or forward it from WhatsApp.` },
            { title: "Close designs come back", body: "The closest designs in the catalogue, with weight, purity and making time." },
            { title: "The customer sees the match", body: "The retailer can send one to the customer on WhatsApp, from their own number." },
            { title: "One tap to order", body: `The order is placed in ${app} and confirmed by ${company}. The retailer sees the date.` },
            { title: "Custom changes wait for your team", body: "If a customer wants a change to a design, it stops for your team to approve." },
          ],
        }}
        connects={{
          title: "It works with what is already there.",
          intro: `The retailer's phone, WhatsApp, ${app}, the catalogue and order management all stay as they are.`,
          from: [
            { label: "Retailer's phone", sub: "photos customers bring" },
            { label: "WhatsApp", sub: "customer chats" },
            { label: pub ? "The retailer app" : "Jewel Saathi app", sub: "the retailer's store" },
            { label: "Design catalogue", sub: "every design" },
            { label: "Order management", sub: "orders and dispatch" },
          ],
          does: ["Matches the photo to the closest designs", "Replies to the customer on WhatsApp", "Places the order", "Holds custom changes for your team"],
          to: [
            { label: "Customer", sub: "sees the match" },
            { label: "Retailer", sub: "orders in a tap" },
            { label: "Manufacturer", sub: "makes it" },
            { label: pub ? "Your team" : "Jewel Casa team", sub: "approves custom work" },
          ],
        }}
        tryIt={{
          id: "try",
          title: "Pick a customer's photo. Watch the match come back.",
          intro: "Pick a photo, then send the closest design to the customer or order it, the way a retailer would.",
          desk: <PhotoMatch app={app} company={company} />,
        }}
        numbers={{
          title: "Two numbers this system changes.",
          intro: "Each one is counted on every search and every order.",
          items: [
            { name: "Time to find a design", what: "From the photo a customer brings to a shortlist the retailer can show and price.", before: "1 hour", after: "10 seconds" },
            { name: "Retailer reorders", what: "How many times a month a retailer orders from you.", before: "1 order", after: "2 orders" },
          ],
          note: "These are example figures. We measure both on real searches and orders first, before changing anything, so the starting line is yours.",
        }}
        have={{
          title: "How you can have it, and why us.",
          body: `We would start with photo search on your best-selling designs inside ${app}, then add WhatsApp replies and model shots on the same catalogue.`,
        }}
        closing={{
          title: "A working session.",
          body: `With you and your product team. Tell us where photo search would sit inside ${app}, and we will show you how it would work.`,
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

        .jc { --sk-bg: #FBF7F3; --sk-paper: #FFFFFF; --sk-ink: #1E1A1B; --sk-muted: #4A4144; --sk-dim: #6E6466; --sk-rule: #E8DCD3; --sk-heat: #7A1F2B; --sk-heat-soft: #F6E9EA; font-family: var(--jc-body), system-ui, sans-serif; }
        .jc .sk-h1, .jc .sk-h2, .jc h3 { font-family: var(--jc-display), Georgia, serif; }
        .sk-for { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; font-size: 13px; font-weight: 500; }
        .sk-for img { height: 36px; width: auto; display: block; }
        .sk-hero-grid { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .jc .sk-hero { padding: 20px 0 24px; }
        .jc .sk-h1 { font-size: clamp(40px, 5.4vw, 72px); font-weight: 600; line-height: 1.0; letter-spacing: -0.015em; margin: 0; color: #1E1A1B; }
        .jc .sk-h2 { font-weight: 600; letter-spacing: -0.01em; font-size: clamp(30px, 4vw, 48px); }
        .sk-accent { color: #7A1F2B; }
        .jc .sk-lead { font-size: 17px; max-width: 520px; margin-bottom: 22px; }
        .jc .sk-nums li { border-top-color: #9C7B3C; }

        /* Match reel, the hero */
        .mr { display: grid; grid-template-columns: minmax(260px, 340px) minmax(0, 1fr); gap: 22px; background: #4A121B; color: #F7F1EC; border-radius: 18px; padding: 22px; box-shadow: 0 24px 60px -28px rgba(74,18,27,0.6); }
        .mr-phone { background: #F4EFE7; color: #1E1A1B; border-radius: 22px; padding: 10px; display: flex; flex-direction: column; min-height: 420px; }
        .mr-phone-top { display: flex; gap: 10px; align-items: center; padding: 6px 8px 10px; border-bottom: 1px solid #E3D9CC; }
        .mr-phone-top strong { display: block; font-size: 13px; }
        .mr-phone-top small { font-size: 11px; color: #6E6466; }
        .mr-dot { width: 28px; height: 28px; border-radius: 50%; background: #7A1F2B; }
        .mr-chat { flex: 1; display: flex; flex-direction: column; gap: 8px; padding: 12px 4px 4px; }
        .mr-msg { max-width: 88%; border-radius: 12px; padding: 8px 10px 6px; font-size: 13px; line-height: 1.45; animation: mrIn 400ms cubic-bezier(0.16,1,0.3,1) both; }
        .mr-msg p { margin: 0 0 4px; }
        .mr-msg.is-in { align-self: flex-start; background: #FFFFFF; border-bottom-left-radius: 4px; }
        .mr-msg.is-out { align-self: flex-end; background: #DCF3E3; border-bottom-right-radius: 4px; }
        .mr-photo { display: block; width: 150px; aspect-ratio: 1; background: #2A2019; color: #D4AF5A; border-radius: 6px; margin: 2px 0 8px; overflow: hidden; }
        .mr-photo svg { width: 100%; height: 100%; display: block; }
        .mr-time { display: block; text-align: right; font-size: 10.5px; color: #6E6466; }
        .mr-typing { display: flex; gap: 4px; padding: 12px 14px; }
        .mr-typing i { width: 6px; height: 6px; border-radius: 50%; background: #6E6466; animation: mrDot 1s ease-in-out infinite; }
        .mr-typing i:nth-child(2) { animation-delay: 150ms; }
        .mr-typing i:nth-child(3) { animation-delay: 300ms; }
        @keyframes mrDot { 50% { transform: translateY(-3px); opacity: 0.4; } }
        @keyframes mrIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .mr-results { min-width: 0; display: flex; flex-direction: column; }
        .mr-head { display: flex; justify-content: space-between; align-items: baseline; margin: 2px 2px 12px; font-size: 13px; color: #E3CFC2; }
        .mr-clock { font-family: var(--jc-mono), ui-monospace, monospace; font-size: 22px; color: #E8C77A; }
        .mr-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; flex: 1; }
        .mr-grid li { background: #5A1A24; border: 1px solid rgba(232,199,122,0.25); border-radius: 14px; padding: 10px 10px 12px; display: flex; flex-direction: column; gap: 3px; transition: opacity 400ms; }
        .mr-grid li.is-wait { opacity: 0.35; }
        .mr-grid li.is-in { animation: mrIn 480ms cubic-bezier(0.16,1,0.3,1) both; }
        .mr-art { display: block; aspect-ratio: 1.15; background: #3A0E15; color: #E8C77A; border-radius: 9px; margin-bottom: 6px; }
        .mr-art svg { width: 100%; height: 100%; display: block; }
        .mr-code { font-family: var(--jc-mono), ui-monospace, monospace; font-size: 11px; color: #D9B9A8; }
        .mr-name { font-family: var(--jc-display), Georgia, serif; font-size: 19px; font-weight: 600; line-height: 1.15; }
        .mr-meta { font-size: 12px; color: #E3CFC2; }
        .mr-match { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; margin-top: 6px; font-family: var(--jc-mono), ui-monospace, monospace; font-size: 12px; color: #E8C77A; }
        .mr-bar { height: 4px; border-radius: 2px; background: rgba(247,241,236,0.12); overflow: hidden; }
        .mr-bar span { display: block; height: 100%; background: #E8C77A; transition: width 800ms cubic-bezier(0.16,1,0.3,1); }
        .mr-note { margin: 12px 2px 0; font-size: 11px; color: #C9A99A; }
        .jc .sk-btn-main { background: #7A1F2B; color: #FFFFFF; }
        .jc .sk-btn-main:hover { background: #8E2634; }
        .jc .sk-btn-line { border-color: #1E1A1B; color: #1E1A1B; }
        .jc-systems { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .jc-systems li { border-top-color: #9C7B3C; }

        @media (max-width: 899px) {
          .sk-nums, .jc-systems { grid-template-columns: 1fr; }
          .sk-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .mr { grid-template-columns: 1fr; padding: 14px; }
          .mr-phone { min-height: 0; }
          .mr-grid { grid-template-columns: repeat(3, minmax(120px, 1fr)); overflow-x: auto; }
        }
        @media (max-width: 639px) {
          .sk { padding-top: 72px; }
          .sk-actions .sk-btn { width: 100%; }

        }
      `}</style>
    </main>
  );
}
