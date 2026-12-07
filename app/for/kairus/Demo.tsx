import LeadDemo from "@/components/system/LeadDemo";
import { Archivo, IBM_Plex_Mono, Inter } from "next/font/google";
import ImportDesk from "./ImportDesk";

// Lead demo for Shail Anant Pathak, Kairus Energies. He described the problem
// himself: imported energy equipment, customer promises made against a
// delivery date, and updates that depend on chasing suppliers, shipping lines
// and clearing agents by hand. So this page makes one idea clickable: when a
// shipment is delayed, which customer deadlines slip, and what goes out.
//
// Nothing here comes from our research notes on the company: no product,
// supplier, customer, volume or date is real. Consignments, customers, dates
// and durations are invented and labelled sample. No call is offered on the
// page, because his request for a call in June is with Anish.
//
// A one-page concept prepared for one lead and sent to him directly:
// noindex, not linked from anywhere, not in the sitemap. Sample data only.
// This static route sits beside the /for/[slug] industry pages and takes
// precedence over it.
const display = Archivo({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--kr-display" });
const sans = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--kr-sans" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--kr-mono" });


const BOOKING = "https://calendly.com/modianish";

export default function KairusDemo({ variant = "private" }: { variant?: "private" | "public" }) {
  const pub = variant === "public";
  const who = pub ? "a leading energy equipment importer in India" : "Kairus Energies";
  const whatsapp = `https://wa.me/919968716498?text=${encodeURIComponent(
    pub
      ? "Hi Anish, I saw the import tracking demo on your site. Let's set up a working session."
      : "Hi Anish, I went through the Kairus Energies import demo. Let's set up a working session.",
  )}`;
  return (
    <main id="main" className={`kr ${display.variable} ${sans.variable} ${mono.variable}`} data-theme="light">
      <LeadDemo
        tone={{
          paper: "#FFFFFF",
          ink: "#0E1B2E",
          text: "#475569",
          dim: "#5B677A",
          rule: "#D5DBE5",
          accent: "#1D5FD1",
          accentInk: "#FFFFFF",
          soft: "#E3ECFB",
          display: "var(--kr-display), system-ui, sans-serif",
          body: "var(--kr-sans), system-ui, sans-serif",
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
              <span className="ld-mark">Kairus Energies</span>
              <span>by Deeper Designs</span>
            </>
          )
        }
        h1={
          <>
            When a shipment is late, <em>your customers should hear it from you before they ask.</em>
          </>
        }
        lead="A system that follows each import, checks it against every customer date you promised, and drafts the update, so you only have to say yes."
        tryHref="#desk"
        tryLabel="Or add a delay yourself"
        whatsappHref={whatsapp}
        bookingHref={BOOKING}
        problem="Equipment comes in from suppliers abroad and is promised to customers by a date. Where each shipment is, and which promises it puts at risk, lives in emails, chats and tracking pages."
        cost="When a delay is found late, the customer hears it late, and decisions that cost money are made in a rush."
        board={
          <div id="desk" style={{ scrollMarginTop: 96 }}>
            <ImportDesk />
          </div>
        }
        how={{
          title: "How it works, step by step.",
          intro: "From a supplier's dispatch to the customer's site, with you deciding anything that costs money.",
          steps: [
            { title: "Orders and promised dates are logged", body: "Each customer order, and the date you promised them." },
            { title: "Every shipment is followed", body: "Sailing and arrival dates from the shipping line, customs status from your clearing agent, and supplier updates, kept current." },
            { title: "Dates are checked", body: "Each shipment is checked against every customer date. The ones that run tight or slip are flagged." },
            { title: "Updates are drafted", body: "A message for the customer, and a chase for the supplier or clearing agent, written for you to read." },
            { title: "Costly choices wait for your yes", body: "Splitting an order or air-freighting a part costs money, so it stops for you." },
            { title: "Customers hear it from you first", body: "Nothing reaches a customer or a supplier until you have seen it." },
          ],
        }}
        connects={{
          title: "It works with the emails and chats you already use.",
          intro: "Suppliers, the shipping line and your clearing agent keep sending what they send. The system reads it.",
          from: [
            { label: "Customer orders", sub: "promised dates" },
            { label: "Supplier updates", sub: "email and chat" },
            { label: "Shipping line", sub: "tracking" },
            { label: "Clearing agent", sub: "customs status" },
          ],
          does: ["Follows each shipment", "Checks it against each customer date", "Drafts the updates", "Holds costly choices for your yes"],
          to: [
            { label: "You", sub: "decide what costs money" },
            { label: "Sales", sub: "keeps promises honest" },
            { label: "Import operations", sub: "moves the shipment" },
            { label: "Customers", sub: "hear it from you first" },
          ],
        }}
        numbers={{
          title: "Three numbers this system changes.",
          intro: "Each one is counted shipment by shipment, on your own imports.",
          items: [
            { name: "Deadlines kept", what: "The share of customer promises that land on or before the date you gave.", before: "7 in 10", after: "9 in 10" },
            { name: "Days from delay to customer update", what: "How long a customer waits to hear that a date has moved.", before: "5 days", after: "Same day" },
            { name: "Hours chasing a status", what: "Time your team spends each week opening tracking pages and asking where something is.", before: "12 hours", after: "3 hours" },
          ],
          note: "These are example figures. We measure all three on your own shipments first, before changing anything, so the starting line is yours.",
        }}
        have={{
          title: "How you can have it, and why us.",
          body: "We would start with two or three shipments you have on the way, line them up against the dates you promised, and show you what the system would have sent.",
        }}
        closing={{
          title: "A working session.",
          body: "With you and whoever handles imports. Bring two or three shipments you have on the way, and we will show you what would have gone out.",
        }}
      />
      <style>{`
        .kr {
          --kr-bg: #F3F5F8; --kr-paper: #FFFFFF; --kr-ink: #0E1B2E; --kr-muted: #475569; --kr-dim: #5B677A;
          --kr-rule: #D5DBE5; --kr-blue: #1D5FD1; --kr-deep: #0E1B2E; --kr-amber: #E08A1E; --kr-amber-soft: #FDEBD0;
          --kr-ok: #2F7A55; --kr-ok-soft: #E1F1E8; --kr-flag: #8A4B00; --kr-red: #B3261E; --kr-red-soft: #FBE3E0;
          background: var(--kr-bg); color: var(--kr-ink); padding-top: 96px; min-height: 100vh;
          font-family: var(--kr-sans), system-ui, sans-serif;
        }
        .kr-wrap { max-width: 1160px; }
        .kr-hero { padding: 20px 0 24px; }
        .kr-anchor { scroll-margin-top: 88px; }
        .kr-for { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 500; color: var(--kr-dim); margin: 0 0 20px; }
        .kr-mark { font-family: var(--kr-display), sans-serif; font-weight: 800; color: var(--kr-deep); font-size: 16px; letter-spacing: -0.01em; padding: 4px 10px; border-radius: 6px; background: var(--kr-paper); border: 1px solid var(--kr-rule); }
        .kr-hero-grid { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .kr-h1 { font-family: var(--kr-display), sans-serif; font-size: clamp(34px, 4.6vw, 58px); font-weight: 800; line-height: 1.02; letter-spacing: -0.03em; margin: 0; color: var(--kr-deep); }
        .kr-h1 em, .kr-h2 em { font-style: normal; color: var(--kr-blue); }
        .kr-lead { font-size: clamp(16px, 1.3vw, 18px); line-height: 1.6; color: var(--kr-muted); margin: 0 0 22px; max-width: 520px; }
        .kr-hero-row { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 20px; }
        .kr-sample { font-size: 13px; color: var(--kr-dim); margin: 0; padding: 6px 10px; border: 1px dashed var(--kr-rule); border-radius: 8px; background: rgba(255,255,255,0.6); }
        .kr-sample-end { display: inline-block; margin-top: 32px; }

        .kr-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 22px; border-radius: 999px; font-size: 15px; font-weight: 600; text-decoration: none; transition: transform 160ms ease, background 160ms ease; }
        .kr-btn:active { transform: scale(0.98); }
        .kr-btn:focus-visible { outline: 2px solid var(--kr-blue); outline-offset: 3px; }
        .kr-btn-main { background: var(--kr-blue); color: #FFFFFF; }
        .kr-btn-main:hover { background: #164BA6; }
        .kr-btn-wa { background: #25D366; color: #0B2416; }
        .kr-btn-line { border: 1px solid var(--kr-deep); color: var(--kr-deep); }

        .kr-section { padding: clamp(56px, 9vw, 112px) 0 0; }
        .kr-h2 { font-family: var(--kr-display), sans-serif; font-size: clamp(28px, 3.6vw, 44px); font-weight: 800; line-height: 1.06; letter-spacing: -0.025em; margin: 0 0 16px; max-width: 900px; color: var(--kr-deep); }
        .kr-body { font-size: 16.5px; line-height: 1.6; color: var(--kr-muted); margin: 0 0 32px; max-width: 700px; }
        .kr-nums { list-style: none; margin: 8px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0,1fr)); gap: 16px; }
        .kr-nums li { background: var(--kr-paper); border: 1px solid var(--kr-rule); border-radius: 12px; padding: 22px; border-top: 4px solid var(--kr-amber); }
        .kr-nums h3 { font-family: var(--kr-display), sans-serif; font-size: 20px; font-weight: 700; margin: 0 0 8px; color: var(--kr-deep); letter-spacing: -0.01em; }
        .kr-nums p { font-size: 15px; line-height: 1.55; color: var(--kr-muted); margin: 0; }
        .kr-nums-note { margin-top: 24px; }
        .kr-close { padding-bottom: 96px; }
        .kr-actions { display: flex; flex-wrap: wrap; gap: 12px; }

        /* Import desk, the hero */
        .kd { background: var(--kr-deep); color: #E8EEF8; border-radius: 16px; padding: 18px; box-shadow: 0 24px 60px -28px rgba(14,27,46,0.6); }
        .kd-top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px 12px; margin: 0 4px 12px; }
        .kd-title { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; font-size: 14px; }
        .kd-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--kr-amber); }
        .kd-sub, .kd-clock { color: #9FB1CC; font-size: 12px; }
        .kd-kpis { margin: 0 0 14px; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1px; background: rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden; }
        .kd-kpis > div { background: #16294A; padding: 10px 14px; }
        .kd-kpis dt { font-size: 11px; color: #9FB1CC; margin-bottom: 4px; line-height: 1.3; }
        .kd-kpis dd { margin: 0; font-size: 24px; font-weight: 600; letter-spacing: -0.01em; font-variant-numeric: tabular-nums; color: #F4F8FF; }
        .kd-kpis .is-risk dd { color: #FFB4AB; }
        .kd-kpis .is-wait dd { color: #FFC878; }

        .kd-label { font-size: 12px; font-weight: 600; color: #9FB1CC; margin: 0 0 8px; padding: 0; letter-spacing: 0.02em; }
        .kd-presets { border: 0; margin: 0 0 14px; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
        .kd-presets .kd-label { margin: 0 6px 0 0; float: none; width: auto; }
        .kd-chip { min-height: 44px; padding: 0 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.22); background: transparent; color: #E8EEF8; font-size: 13px; font-weight: 500; cursor: pointer; text-align: left; }
        .kd-chip:hover { border-color: var(--kr-amber); }
        .kd-chip.is-on { background: var(--kr-amber); border-color: var(--kr-amber); color: #1A1202; font-weight: 600; }
        .kd-chip:focus-visible, .kd-con:focus-visible, .kd-yes:focus-visible, .kd-slide input:focus-visible { outline: 2px solid var(--kr-amber); outline-offset: 2px; }

        .kd-main { display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.4fr); gap: 20px; align-items: start; }
        .kd-cons { list-style: none; margin: 0 0 16px; padding: 0; display: grid; gap: 8px; }
        .kd-con { width: 100%; display: grid; gap: 2px; text-align: left; padding: 12px 14px; min-height: 44px; border-radius: 10px; border: 1px solid rgba(255,255,255,0.1); background: #16294A; color: #E8EEF8; cursor: pointer; }
        .kd-con.is-on { border-color: var(--kr-amber); background: #1D3560; }
        .kd-con-name { font-size: 14px; font-weight: 600; color: #F4F8FF; }
        .kd-con-meta { font-size: 12px; color: #9FB1CC; }
        .kd-pill { justify-self: start; margin-top: 4px; padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; }
        .kd-pill.tone-ok { background: var(--kr-ok-soft); color: #1F5C41; }
        .kd-pill.tone-risk { background: var(--kr-amber-soft); color: var(--kr-flag); }
        .kd-stages { border: 0; margin: 0 0 16px; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; min-width: 0; }
        .kd-stages .kd-label { width: 100%; padding: 0; }
        .kd-slide { display: grid; gap: 6px; font-size: 12px; color: #9FB1CC; }
        .kd-slide b { color: #F4F8FF; font-family: var(--kr-mono), ui-monospace, monospace; font-weight: 500; font-size: 13px; margin-left: 4px; }
        .kd-slide input[type="range"] { width: 100%; min-height: 28px; accent-color: var(--kr-amber); cursor: pointer; }

        .kd-line { list-style: none; margin: 0 0 14px; padding: 0; display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 6px; }
        .kd-st { background: #16294A; border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; padding: 8px 10px; display: grid; gap: 2px; align-content: start; }
        .kd-st.is-moved { border-color: rgba(224,138,30,0.5); }
        .kd-st.is-held { background: #3B2A0F; border-color: var(--kr-amber); }
        .kd-st-name { font-size: 11px; color: #9FB1CC; line-height: 1.3; }
        .kd-st-date { font-family: var(--kr-mono), ui-monospace, monospace; font-size: 14px; color: #F4F8FF; }
        .kd-st-was { font-size: 11px; color: #FFC878; }

        .kd-cust { list-style: none; margin: 0 0 14px; padding: 0; display: grid; gap: 8px; }
        .kd-cu { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 14px; border-radius: 10px; background: #16294A; border-left: 4px solid var(--kr-ok); }
        .kd-cu.tone-tight { border-left-color: var(--kr-amber); }
        .kd-cu.tone-slip { border-left-color: #E5534B; }
        .kd-cu > div { display: grid; gap: 2px; min-width: 0; }
        .kd-cu-name { font-size: 14px; font-weight: 600; color: #F4F8FF; }
        .kd-cu-meta { font-size: 12px; color: #9FB1CC; }
        .kd-cu-chip { flex: none; padding: 5px 10px; border-radius: 6px; font-size: 12px; font-weight: 700; background: var(--kr-ok-soft); color: #1F5C41; text-align: center; }
        .kd-cu.tone-tight .kd-cu-chip { background: var(--kr-amber-soft); color: var(--kr-flag); }
        .kd-cu.tone-slip .kd-cu-chip { background: var(--kr-red-soft); color: var(--kr-red); }

        .kd-msgs { list-style: none; margin: 0 0 12px; padding: 0; display: grid; gap: 8px; }
        .kd-msg { background: #F3F5F8; color: var(--kr-ink); border-radius: 10px; padding: 10px 14px; }
        .kd-msg-to { display: block; font-size: 11px; font-weight: 700; color: var(--kr-blue); margin-bottom: 4px; }
        .kd-msg p { margin: 0; font-size: 13.5px; line-height: 1.5; color: var(--kr-muted); }
        .kd-ask { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 20px; padding: 14px; border-radius: 10px; background: var(--kr-amber-soft); border: 1px solid rgba(138,75,0,0.3); color: var(--kr-ink); margin-bottom: 12px; }
        .kd-ask.is-done { background: var(--kr-ok-soft); border-color: rgba(47,122,85,0.4); }
        .kd-ask > div { flex: 1 1 260px; min-width: 0; }
        .kd-ask-h { margin: 0 0 4px; font-size: 15px; font-weight: 600; }
        .kd-ask-p { margin: 0; font-size: 13px; line-height: 1.5; color: var(--kr-flag); }
        .kd-ask.is-done .kd-ask-p { color: #1F5C41; }
        .kd-yes { min-height: 44px; padding: 0 20px; border-radius: 999px; background: var(--kr-deep); color: #FFFFFF; font-weight: 600; font-size: 15px; border: 0; cursor: pointer; }
        .kd-opts { background: #16294A; border-radius: 10px; padding: 14px; }
        .kd-opts ul { margin: 0; padding-left: 18px; display: grid; gap: 6px; font-size: 13.5px; line-height: 1.5; color: #D5DFEE; }
        .kd-opts b { color: #F4F8FF; }
        .kd-opts-note { margin: 10px 0 0; font-size: 12px; color: #FFC878; }
        .kd-calm { margin: 0; padding: 14px; border-radius: 10px; background: var(--kr-ok-soft); color: #1F5C41; font-size: 14px; font-weight: 600; }
        .kd-note { margin: 12px 4px 0; font-size: 11px; color: #8497B5; }

        @media (max-width: 1099px) {
          .kd-main { grid-template-columns: 1fr; }
          .kd-line { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        }
        @media (max-width: 899px) {
          .kr-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .kr-nums { grid-template-columns: 1fr; }
          .kd-kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 639px) {
          .kr { padding-top: 72px; }
          .kd-cu { flex-direction: column; align-items: flex-start; }
          .kd-line { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .kd-yes { width: 100%; }
          .kr-actions .kr-btn { width: 100%; }
        }
      `}</style>
    </main>
  );
}
