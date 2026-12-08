import { Suspense } from "react";
import LeadForm from "../start-your-study/LeadForm";
import { StructuredData } from "@/components/StructuredData";
import { renderSerif } from "@/components/industry/text";
import { Blob, Ghost } from "@/components/brand/Surfaces";
import Scenarios from "@/components/Scenarios";
import { HomeWhatsAppLink } from "@/components/home/HomeLinks";
import HomeNumbers from "../_home/HomeNumbers";
import { WHATSAPP_HREF_AE, WHATSAPP_NUMBER_AE } from "@/lib/contact";
import { AUDIT_CTA, AUDIT_NAME_FREE, PILOT_PRICE_AE, RETURN_LINE } from "@/lib/offer";
import { INDIA, SRC_PEMO, SRC_VI, UAE } from "@/lib/research";

// v30: the free audit. This replaces /teardown, which now permanently
// redirects here: the teardown and the audit were the same offer
// described two ways, so they are one page with one name.
//
// The form is the shared LeadForm via variant="audit", which tags
// source=audit and fires AuditFormStart, then AuditRequest and a standard
// Lead on a confirmed request (lib/meta-events.ts).
//
// v58 (8 Dec 2026): the body is shared by /audit and /uae/audit (the UAE
// ads). The UAE version: Dubai in the eyebrow, prices in AED, WhatsApp
// (+971, rendered on the server) first and then the same form. Copy is
// otherwise unchanged; the voice pass is held for voice profile v2.
//
// v52 (Anish, 4 Dec 2026): rebuilt as a sales page, for India and the UAE.
// The offer has one name in both markets, the AI strategy audit, and it is
// a working session, never a number of minutes. The six steps, in
// order: the outcome, the problem, the cost of waiting, why our way,
// proof, a clear next step. The form sits beside the headline, because
// this is where the ads send people. Form and WhatsApp only; no call CTA.
// Third-party figures are from lib/research.ts (Opened rows only).

export const AUDIT_DESCRIPTION =
  "A working session, led by the founder, then a written one-page plan within 48 hours: the first system worth building, and the number it should move. Free.";
const DESCRIPTION = AUDIT_DESCRIPTION;

function auditLd(ae: boolean) {
  return {
  "@context": "https://schema.org",
  "@type": "Service",
  name: AUDIT_NAME_FREE,
  serviceType: "AI strategy audit",
  description: DESCRIPTION,
  provider: {
    "@type": "Organization",
    name: "Deeper Designs",
    url: "https://www.deeperdesigns.in",
  },
  areaServed: ae ? ["United Arab Emirates"] : ["India", "United Arab Emirates"],
  offers: { "@type": "Offer", price: 0, priceCurrency: ae ? "AED" : "INR" },
  };
}

// v53 (Anish, 5 Dec 2026): no fixed set of promises. The reassurances
// sit in one plain paragraph under the button.
const REASSURE =
  "It is free, and the written plan is yours to keep whether you hire us or not. The founder leads the session: no salesperson, no deck. If there is nothing worth building yet, we will say so.";

// The offer, as decided: a working session, then a written
// one-page plan within 48 hours.
const STEPS = [
  {
    n: "01",
    title: "A WORKING SESSION",
    lead: "A working session, no deck",
    body: "How your business runs, where you want it to go, and where the work piles up. Led by the founder.",
  },
  {
    n: "02",
    title: "A WRITTEN PLAN",
    lead: "One page, within 48 hours",
    body: "What we would build first, what it would take, and the number it should move. It is yours to keep, whether you hire us or not.",
  },
  {
    n: "03",
    title: "YOUR DECISION",
    lead: "No pressure either way",
    body: "If it makes sense, start with a paid pilot on one task, or go straight to a build. If nothing is worth building yet, we say so.",
  },
];

const GOOD_FIT = [
  "Owner-led B2B businesses in India, roughly ten to thirty people.",
  "Manufacturers, traders, distributors, importers, exporters, and businesses like them.",
  "Running on Excel, WhatsApp and phone calls.",
  "Ready to hand the AI question to someone who will carry it.",
];

// v40 (Block A, W11): the fit list written for the UAE.
const GOOD_FIT_AE = [
  "Owner-led businesses in Dubai and across the UAE.",
  "Real estate, professional services, trading, clinics, logistics, retail and F&B.",
  "Running on WhatsApp, a CRM, accounts software and spreadsheets.",
  "Teams or suppliers split between Dubai and India.",
  "Ready to hand the AI question to someone who will carry it.",
];

const NOT_FIT = [
  "You want a report and not a system. We build what we recommend.",
  "You want everything automated because it can be. We build what pays.",
];

// The questions a skeptical stranger asks before filling in a form.
function answers(ae: boolean) {
  return [
  { q: "Is it really free?", a: "Yes. The session and the written plan are free, and the plan is yours to keep whether you hire us or not." },
  { q: "Who runs it?", a: "The founder leads it. You are not handed to a salesperson, and nobody reads you a deck." },
  { q: "What do I need to prepare?", a: "Nothing. Know what you want to improve, and be ready to describe how the work gets done today." },
  { q: "What if AI is not the answer for my business?", a: "Then we say so. Sometimes the honest answer is: do not build anything yet." },
  { q: "What happens after I send the form?", a: "We confirm your email with a code, then come back within a working day to set up the session. The written plan follows within 48 hours of the session." },
  { q: "What comes after the audit?", a: `That is your decision. If you want to go on, the next step is a paid pilot: the first part of your system, one agent on one task, on your own accounts, working in 3 working days${ae ? `, for ${PILOT_PRICE_AE}` : ""}. The fee comes off the price of the build.` },
  ];
}

export default function AuditView({ ae }: { ae: boolean }) {
  const src = ae ? SRC_PEMO : SRC_VI;
  const waiting = ae
    ? [
        { stat: UAE.spendGrowth, text: "growth in UAE business spending on AI over 13 months." },
        {
          stat: UAE.firstTimers,
          text: "as many businesses adopted AI for the first time in October to December 2025 as in any quarter of 2024.",
        },
      ]
    : [
        // v52.2 (review): intent against action, not the index.
        { stat: INDIA.seeAiAsGrowth, text: "of the small and medium businesses surveyed see AI as a core growth tool." },
        { stat: INDIA.aiInOperations, text: "already have it working inside their operations." },
      ];
  return (
    <main id="main" className="aud" style={{ position: "relative", overflow: "hidden" }}>
      <StructuredData data={auditLd(ae)} />
      <Blob tone="warm" style={{ width: 520, height: 520, right: -160, top: -140 }} />
      <Ghost text="answers first" size="clamp(120px, 19vw, 280px)" style={{ top: 140 }} />

      {/* 1. The outcome, with the form beside it. */}
      <section className="aud-hero">
        <div className="container aud-hero-grid">
          <div className="aud-hero-copy">
            <p className="mono aud-eyebrow">{ae ? "The free AI strategy audit · Dubai" : "The free AI strategy audit"}</p>
            <h1 className="aud-h1">
              {renderSerif(
                "Leave with a written plan for the first system worth building. {serif}And the number it should move.{/serif}",
              )}
            </h1>
            <p className="aud-lead">
              {ae ? "For owner-led businesses in Dubai and across the UAE. " : null}A working session, led by the founder. You tell us where you want the business to go and where
              the work piles up. Within 48 hours you get a written one-page plan: what to build first, what it would
              take, and the number it should move.
            </p>
            {/* On a phone the form is below the copy, so the next step is
                one tap away from the first screen. */}
            <a href="#book" className="btn-whatsapp aud-jump">
              {AUDIT_CTA}
            </a>
            <p className="aud-reassure">{REASSURE}</p>
          </div>
          <div className="aud-form dd-tile dd-glass" id="book">
            <h2 className="aud-form-h">{AUDIT_CTA}</h2>
            {ae ? (
              <>
                {/* UAE order: WhatsApp first, then the same form. */}
                <p className="aud-form-wa-first">
                  <HomeWhatsAppLink
                    source="audit-page"
                    href={WHATSAPP_HREF_AE}
                    className="btn-whatsapp aud-wa-btn"
                    label={`WhatsApp us on ${WHATSAPP_NUMBER_AE}`}
                  />
                </p>
                <p className="mono aud-or">or send the form</p>
              </>
            ) : null}
            {/* The note field prefills from ?q=, which LeadForm reads on the client. */}
            <Suspense fallback={null}>
              <LeadForm variant="audit" />
            </Suspense>
            {ae ? null : (
              <p className="aud-form-wa">
                <HomeWhatsAppLink source="audit-page" />
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 2. The problem. */}
      <section className="aud-section">
        <div className="container aud-narrow">
          <p className="mono aud-label">The problem</p>
          <h2 className="aud-h2">
            {renderSerif("You keep being told to adopt AI. {serif}Few people tell you where it pays.{/serif}")}
          </h2>
          <p className="aud-body">
            {ae
              ? `${UAE.payingShare} of more than 6,000 UAE businesses were paying for AI tools between January and March 2026, and nearly two thirds of the adopters still rely on a single tool. `
              : `A 2026 Vi Business study found that ${INDIA.seeAiAsGrowth.toLowerCase()} of the small and medium businesses it surveyed see AI as a core growth tool, and ${INDIA.aiInOperations} have it working inside operations. `}
            Many owners sit in between: sure it matters, unsure where to start, and too busy running the business to
            find out. So the follow-ups still depend on memory, the quotes still wait for you, and the payments still
            get chased when someone has the time.
          </p>
          <a className="aud-source" href={src.href} target="_blank" rel="noopener noreferrer">
            Source: {src.label}
          </a>
        </div>
      </section>

      {/* 3. The cost of waiting. */}
      <section className="aud-section">
        <div className="container aud-narrow">
          <p className="mono aud-label">The cost of waiting</p>
          <h2 className="aud-h2">{renderSerif("The businesses that started {serif}are already learning.{/serif}")}</h2>
          <div className="aud-stats">
            {waiting.map((w) => (
              <div key={w.stat} className="dd-tile aud-stat">
                <p className="aud-stat-n">{w.stat}</p>
                <p className="aud-stat-t">{w.text}</p>
                <a className="aud-source" href={src.href} target="_blank" rel="noopener noreferrer">
                  Source: {src.label}
                </a>
              </div>
            ))}
          </div>
          <p className="aud-body" style={{ marginTop: 28 }}>
            A system that answers, quotes and chases gets better every month it runs. The cost of waiting is not the
            price of the build. It is the months of learning a competitor has and you do not.
          </p>
        </div>
      </section>

      {/* 4. Why our way. */}
      <section className="aud-section">
        <div className="container aud-narrow">
          <p className="mono aud-label">Why our way</p>
          <h2 className="aud-h2">{renderSerif("Strategy first. {serif}Then one thing worth building.{/serif}")}</h2>
          <p className="aud-body">
            A lot of audits end in a list of tools. This one ends in a decision: the first system worth building, what it
            would take, and the number it should move. Sometimes the honest answer is: do not build anything yet.
          </p>
          <div className="aud-steps">
            {STEPS.map((step, i) => (
              <div key={step.n} className="dd-tile dd-glass dd-shine dd-pop">
                <p className="mono aud-step-n" style={{ color: ["var(--lime)", "var(--tangerine)", "var(--sky)"][i % 3] }}>
                  {step.n} {step.title}
                </p>
                <p className="aud-step-lead">{step.lead}</p>
                <p className="aud-step-body">{step.body}</p>
              </div>
            ))}
          </div>
          <p className="aud-body" style={{ marginTop: 28 }}>
            {ae
              ? `The session and the plan are free. The first thing you pay for is the paid pilot, ${PILOT_PRICE_AE}, credited against the build, or a build at a price agreed in writing before we start.`
              : "The session and the plan are free. The first thing you pay for is the paid pilot or a build, at a price agreed in writing before we start."}
          </p>
          <p className="aud-anti">{RETURN_LINE}</p>
        </div>
      </section>

      {/* 5. Proof: real work and countable figures. */}
      <Scenarios variant="about" />
      <HomeNumbers />

      {/* 6. A clear next step: who it fits, the questions, the form. */}
      <section className="aud-section">
        <div className="container aud-narrow">
          <p className="mono aud-label">Who it fits</p>
          <div className="aud-fit">
            <FitColumn title="A good fit" accent="var(--lime)" items={ae ? GOOD_FIT_AE : GOOD_FIT} />
            <FitColumn title="Not the right fit" accent="var(--fg-muted)" items={NOT_FIT} />
          </div>
        </div>
      </section>

      <section className="aud-section">
        <div className="container aud-narrow">
          <p className="mono aud-label">Before you book</p>
          <dl className="aud-answers">
            {answers(ae).map((x) => (
              <div key={x.q}>
                <dt>{x.q}</dt>
                <dd>{x.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="aud-section aud-close">
        <div className="container aud-narrow">
          <h2 className="aud-h2">{renderSerif("One working session. {serif}One plan in writing.{/serif}")}</h2>
          <div className="aud-close-row">
            {ae ? (
              <>
                <HomeWhatsAppLink
                  source="audit-page"
                  href={WHATSAPP_HREF_AE}
                  className="btn-whatsapp"
                  label={`WhatsApp us on ${WHATSAPP_NUMBER_AE}`}
                />
                <a href="#book" className="uae-text-link">
                  Or send the form
                </a>
              </>
            ) : (
              <>
                <a href="#book" className="btn-whatsapp">
                  {AUDIT_CTA}
                </a>
                <HomeWhatsAppLink source="audit-page" />
              </>
            )}
          </div>
        </div>
      </section>

      <style>{`
        .aud { padding-top: 120px; }
        .aud-hero { position: relative; padding: 32px 0 72px; }
        .aud-hero-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr); gap: 48px; align-items: start; }
        .aud-eyebrow, .aud-label { font-size: 12px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted-75); margin: 0 0 20px; }
        .aud-label { color: var(--fg-dim); margin-bottom: 24px; }
        .aud-h1 { font-weight: 700; font-size: clamp(36px, 4.4vw, 64px); line-height: 1; letter-spacing: -0.04em; margin: 0 0 24px; text-wrap: balance; }
        .aud-lead { font-size: 19px; line-height: 1.55; color: var(--muted-80); margin: 0 0 24px; max-width: 600px; }
        .aud-reassure { font-size: 15.5px; line-height: 1.6; color: var(--fg-muted); margin: 0; max-width: 560px; }
        .aud-promises { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        .aud-promises li { position: relative; padding-left: 26px; font-size: 16px; line-height: 1.5; color: var(--fg); }
        .aud-promises li::before { content: ""; position: absolute; left: 2px; top: 0.42em; width: 13px; height: 7px; border-left: 2px solid var(--lime); border-bottom: 2px solid var(--lime); transform: rotate(-45deg); }
        .aud-form { padding: clamp(22px, 2.4vw, 32px); scroll-margin-top: 110px; }
        .aud-form .lead-field { padding: 11px 14px !important; }
        .aud-form label { margin-bottom: 6px !important; }
        .aud-form textarea.lead-field { min-height: 72px; }
        .aud-jump { display: none; margin: 0 0 24px; }
        .aud-form-h { font-size: clamp(20px, 1.8vw, 24px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.2; margin: 0 0 20px; }
        .aud-form-wa { margin: 18px 0 0; font-size: 14px; }
        .aud-section { padding: 72px 0 0; }
        .aud-narrow { }
        .aud-h2 { font-size: clamp(28px, 3.4vw, 46px); font-weight: 700; letter-spacing: -0.035em; line-height: 1.05; margin: 0 0 20px; max-width: 860px; text-wrap: balance; }
        .aud-body { font-size: 18px; line-height: 1.65; color: var(--fg-muted); max-width: 760px; margin: 0 0 14px; }
        .aud-source { font-size: 12px; color: var(--fg-dim); text-decoration: underline; text-underline-offset: 3px; }
        .aud-stats { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 28px; max-width: 860px; }
        .aud-stat { display: flex; flex-direction: column; gap: 10px; }
        .aud-stat-n { font-size: clamp(34px, 3.8vw, 54px); font-weight: 700; letter-spacing: -0.05em; line-height: 1; margin: 0; color: var(--lime); }
        .aud-stat:nth-child(2) .aud-stat-n { color: var(--tangerine); }
        .aud-stat-t { font-size: 15px; line-height: 1.55; color: var(--fg-muted); margin: 0; flex: 1; }
        .aud-steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr)); gap: 24px; margin-top: 32px; }
        .aud-step-n { font-size: 12px; letter-spacing: 0.1em; margin: 0 0 18px; }
        .aud-step-lead { font-size: 24px; line-height: 1.15; font-weight: 600; letter-spacing: -0.02em; margin: 0 0 12px; }
        .aud-step-body { font-size: 16px; line-height: 1.6; color: var(--fg-muted); margin: 0; text-wrap: pretty; }
        .aud-anti { font-weight: 700; letter-spacing: -0.035em; font-size: clamp(24px, 3vw, 38px); line-height: 1.1; margin: 56px 0 0; max-width: 860px; text-wrap: balance; }
        .aud-fit { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr)); gap: 20px; }
        .aud-answers { margin: 0; display: grid; gap: 0; max-width: 860px; }
        .aud-answers > div { padding: 20px 0; border-top: 1px solid var(--border); }
        .aud-answers dt { font-size: 18px; font-weight: 600; letter-spacing: -0.01em; margin: 0 0 6px; }
        .aud-answers dd { font-size: 16px; line-height: 1.6; color: var(--fg-muted); margin: 0; max-width: 700px; }
        .aud-form-wa-first { margin: 0 0 14px; }
        .aud-wa-btn { width: 100%; justify-content: center; }
        .aud-or { font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--fg-dim); text-align: center; margin: 0 0 14px; }
        .aud-close { padding-bottom: 96px; }
        .aud-close-row { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; margin-top: 8px; }
        .aud .uae-text-link { color: var(--accent); }
        @media (max-width: 959px) {
          .aud-hero-grid { grid-template-columns: 1fr; gap: 32px; }
          .aud { padding-top: 104px; }
          .aud-hero { padding: 0 0 48px; }
          .aud-section { padding-top: 56px; }
          .aud-jump { display: inline-flex; }
          .aud-lead { font-size: 17px; }
        }
        @media (max-width: 559px) { .aud-stats { grid-template-columns: 1fr; } }
      `}</style>
    </main>
  );
}

function FitColumn({ title, accent, items }: { title: string; accent: string; items: string[] }) {
  return (
    <div className="dd-tile dd-pop" style={{ padding: "clamp(24px,2.4vw,36px)" }}>
      <p
        className="mono"
        style={{ fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: accent, margin: "0 0 24px" }}
      >
        {title}
      </p>
      <div style={{ display: "grid", gap: "16px" }}>
        {items.map((item) => (
          <p key={item} style={{ margin: 0, fontSize: "17px", lineHeight: 1.55, color: "var(--fg)", textWrap: "pretty" }}>
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
