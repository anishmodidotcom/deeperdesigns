import { Suspense } from "react";
import LeadForm from "../start-your-study/LeadForm";
import { StructuredData } from "@/components/StructuredData";
import { renderSerif } from "@/components/industry/text";
import { Blob, Ghost } from "@/components/brand/Surfaces";
import Scenarios from "@/components/Scenarios";
import { HomeWhatsAppLink } from "@/components/home/HomeLinks";
import HomeNumbers from "../_home/HomeNumbers";
import Illustration from "@/components/home/Illustration";
import { ILL_BUILD, ILL_FIND, ILL_SEARCH } from "@/lib/illustrations";
import { WHATSAPP_HREF_AE, WHATSAPP_NUMBER_AE } from "@/lib/contact";
import { AUDIT_CTA, AUDIT_NAME_FREE, PILOT_PRICE_AE, PILOT_PRICE_IN, RETURN_LINE } from "@/lib/offer";
import { INDIA, SRC_PEMO, SRC_VI, UAE } from "@/lib/research";

// v57 (8 Dec 2026): the audit page, shared by /audit (India, or the UAE
// when the visitor's region is ae) and /uae/audit (always the UAE, for the
// UAE ads). Same form, same events: LeadForm variant="audit" fires
// AuditFormStart, then AuditRequest and a standard Lead on a confirmed
// request, with region read from <html data-region> (ae under /uae/*).
//
// Voice pass (voice profile v2, 8 Dec): plain, short lines in the "we"
// voice, written to an owner whose business already works; lead with
// finding what holds it back; strategy before tools; none of his quoted
// lines. In the UAE, WhatsApp comes first and the +971 number
// is rendered on the server.

export const AUDIT_DESCRIPTION =
  "A working session with the founder. We find what is holding your business back, then send a one-page plan within 48 hours. Free.";

const REASSURE = "Free. The plan is yours to keep, whether you hire us or not. If nothing is worth building yet, we say so.";

const STEPS = [
  {
    n: "01",
    title: "WE STUDY",
    lead: "A working session",
    body: "How your business runs, where you want it to go, and where the work piles up.",
  },
  {
    n: "02",
    title: "WE FIND",
    lead: "The real pain points",
    body: "One page, within 48 hours: what to fix first, what it would take, and the number it should move.",
  },
  {
    n: "03",
    title: "YOU DECIDE",
    lead: "No pressure either way",
    body: "Start with a paid pilot on one task, or go straight to a build. Or wait, if that is the honest answer.",
  },
];

// Strategy before tools: the questions we answer before anything is built
// (voice profile v2, section 3, in our own words).
const QUESTIONS = [
  "What should we build, if anything?",
  "Which problem does it solve?",
  "Why now?",
  "How far should it go?",
  "What are the risks?",
  "Where can it grow later?",
  "Who on your team owns it?",
];

const GOOD_FIT = [
  "Owner-led B2B businesses in India, roughly ten to thirty people.",
  "Manufacturers, traders, distributors, importers and exporters.",
  "Running on Excel, WhatsApp and phone calls.",
];

const GOOD_FIT_AE = [
  "Owner-led businesses in Dubai and across the UAE.",
  "Real estate, professional services, trading, clinics, logistics, retail and F&B.",
  "Teams or suppliers split between Dubai and India.",
];

const NOT_FIT = [
  "You only want a report. We build what we recommend.",
  "You want everything automated because it can be. We build what pays.",
];

function answers(ae: boolean) {
  const pilot = ae ? PILOT_PRICE_AE : PILOT_PRICE_IN;
  return [
    { q: "Is it really free?", a: "Yes. The session and the plan are free, and the plan is yours to keep." },
    { q: "Who runs it?", a: "The founder. No salesperson, no deck." },
    { q: "What do I need to prepare?", a: "Nothing. Know what you want to improve and how the work gets done today." },
    { q: "Who owns what you build?", a: "You do. It runs on your own accounts, so it does not depend on any one AI company or platform. As the tools change, we keep it current." },
    { q: "What if AI is not the answer?", a: "Then we say so. Sometimes the honest answer is: build nothing yet." },
    {
      q: "What happens after I send the form?",
      a: "We confirm your email with a code and come back within a working day to set up the session.",
    },
    {
      q: "What comes after the audit?",
      a: `Your call. The next step is a paid pilot, ${pilot}: one task, on your own accounts, working in 3 working days. The fee comes off the build.`,
    },
  ];
}

export default function AuditView({ ae }: { ae: boolean }) {
  const src = ae ? SRC_PEMO : SRC_VI;
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: AUDIT_NAME_FREE,
    serviceType: "AI strategy audit",
    description: AUDIT_DESCRIPTION,
    provider: { "@type": "Organization", name: "Deeper Designs", url: "https://www.deeperdesigns.in" },
    areaServed: ae ? ["United Arab Emirates"] : ["India", "United Arab Emirates"],
    offers: { "@type": "Offer", price: 0, priceCurrency: ae ? "AED" : "INR" },
  };
  const waiting = ae
    ? [
        { stat: UAE.spendGrowth, text: "growth in UAE business spending on AI over 13 months." },
        { stat: UAE.firstTimers, text: "as many first-time AI adopters in late 2025 as in any quarter of 2024." },
      ]
    : [
        { stat: INDIA.seeAiAsGrowth, text: "of small and medium businesses surveyed see AI as a core growth tool." },
        { stat: INDIA.aiInOperations, text: "already have it working inside their operations." },
      ];
  const wa = ae ? (
    <HomeWhatsAppLink source="audit-page" href={WHATSAPP_HREF_AE} className="btn-whatsapp aud-wa-btn" label={`WhatsApp us on ${WHATSAPP_NUMBER_AE}`} />
  ) : null;
  return (
    <main id="main" className="aud" style={{ position: "relative", overflow: "hidden" }}>
      <StructuredData data={ld} />
      <Blob tone="warm" style={{ width: 520, height: 520, right: -160, top: -140 }} />
      <Ghost text="answers first" size="clamp(120px, 19vw, 280px)" style={{ top: 140 }} />

      <section className="aud-hero">
        <div className="container aud-hero-grid">
          <div className="aud-hero-copy">
            <p className="mono aud-eyebrow">{ae ? "The free AI strategy audit · Dubai" : "The free AI strategy audit"}</p>
            <h1 className="aud-h1">
              {renderSerif("Your business works. {serif}Find out what is holding it back.{/serif}")}
            </h1>
            <p className="aud-lead">
              {ae
                ? "A working session with the founder, who works between Dubai and Delhi."
                : "A working session with the founder."}
              <br />
              We study how your business runs and find the real pain points.
              <br />
              Within 48 hours, you get a one-page plan.
            </p>
            <a href="#book" className="btn-whatsapp aud-jump">
              {ae ? "Message us or book" : AUDIT_CTA}
            </a>
            <p className="aud-reassure">{REASSURE}</p>
          </div>
          <div className="aud-form dd-tile dd-glass" id="book">
            <h2 className="aud-form-h">{AUDIT_CTA}</h2>
            {ae ? (
              <>
                {/* UAE order: WhatsApp first, then the same form. */}
                <p className="aud-form-wa-first">{wa}</p>
                <p className="mono aud-or">or send the form</p>
              </>
            ) : null}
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

      <section className="aud-section">
        <div className="container aud-narrow">
          <p className="mono aud-label">The problem</p>
          <h2 className="aud-h2">
            {renderSerif("You keep being told to adopt AI. {serif}Few people tell you where it pays.{/serif}")}
          </h2>
          <p className="aud-body">
            {ae
              ? `${UAE.payingShare} of more than 6,000 UAE businesses were paying for AI tools in early 2026. Nearly two thirds of them still rely on a single tool.`
              : `In a 2026 Vi Business study, ${INDIA.seeAiAsGrowth.toLowerCase()} of the small and medium businesses surveyed saw AI as a core growth tool. ${INDIA.aiInOperations} had it working.`}
          </p>
          <p className="aud-body">Many owners sit in between. Sure it matters, unsure where to start.</p>
          <a className="aud-source" href={src.href} target="_blank" rel="noopener noreferrer">
            Source: {src.label}
          </a>
        </div>
      </section>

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
            A system gets better every month it runs. The ones who started early are already learning what works.
          </p>
        </div>
      </section>

      <section className="aud-section">
        <div className="container aud-narrow">
          <p className="mono aud-label">Why our way</p>
          <h2 className="aud-h2">{renderSerif("Strategy before tools. {serif}The questions come first.{/serif}")}</h2>
          <ol className="aud-q">
            {QUESTIONS.map((q, i) => (
              <li key={q} className="dd-tile">
                <span className="mono aud-q-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="aud-q-t">{q}</span>
              </li>
            ))}
          </ol>
          <p className="aud-body" style={{ marginTop: 24 }}>
            We keep asking until the answer is plain. Often the owner gets there before we do.
          </p>
          <ol className="aud-story" aria-label="How a working session goes">
            <li><Illustration svg={ILL_SEARCH} /><p>Everyone is looking for the same order.</p></li>
            <li><Illustration svg={ILL_FIND} /><p>We ask where it really gets stuck.</p></li>
            <li><Illustration svg={ILL_BUILD} /><p>The work finds the right person.</p></li>
          </ol>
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
              ? `The session and the plan are free. The first thing you pay for is the paid pilot, ${PILOT_PRICE_AE}, credited against the build.`
              : "The session and the plan are free. The first thing you pay for is a pilot or a build, at a price agreed in writing."}
          </p>
          <p className="aud-anti">{RETURN_LINE}</p>
        </div>
      </section>

      <Scenarios variant="about" />
      <HomeNumbers />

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
                {wa}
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
        .aud-story { list-style: none; margin: 40px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; max-width: 980px; }
        .aud-story li { margin: 0; }
        .aud-story p { margin: 8px 0 0; font-size: 15px; line-height: 1.4; color: var(--fg-muted); }
        @media (max-width: 720px) { .aud-story { grid-template-columns: 1fr; max-width: 360px; } }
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
        .aud-q { list-style: none; margin: 28px 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 12px; max-width: 900px; }
        .aud-q li { display: flex; align-items: baseline; gap: 14px; padding: 18px 20px; }
        .aud-q-n { font-size: 12px; color: var(--lime); }
        .aud-q-t { font-size: 18px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.3; }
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
