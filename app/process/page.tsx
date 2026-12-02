import type { Metadata } from "next";
import AnishNote from "@/components/AnishNote";
import { renderSerif } from "@/components/industry/text";
import { Blob, Ghost } from "@/components/brand/Surfaces";
import Link from "next/link";
import { SYSTEM_EXAMPLE_IN, SYSTEM_LINE } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Process · Deeper Designs",
  description: "From conversation to live, in two to four weeks. Five steps, no long brief.",
  alternates: { canonical: "https://www.deeperdesigns.in/process" },
  openGraph: {
    title: "Process · Deeper Designs",
    description: "From conversation to live, in two to four weeks. Five steps, no long brief.",
    url: "https://www.deeperdesigns.in/process",
    siteName: "Deeper Designs",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: "Process · Deeper Designs" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Process · Deeper Designs",
    description: "From conversation to live, in two to four weeks. Five steps, no long brief.",
    images: ["/brand/og-deeperdesigns.png"],
  },
};

// v30 part 5: five steps become six stages, with a timeline label on
// each. Copy is final and verbatim.
const STEPS = [
  { n: "01", title: "UNDERSTAND", lead: "Your business, your goals", when: "DAY 0", body: "A free conversation about what you want to improve and how the business runs." },
  { n: "02", title: "DIAGNOSE", lead: "Where the opportunity is", when: "WEEK 1", body: "A walkthrough of your processes, your team and your data. Findings in writing." },
  { n: "03", title: "DESIGN", lead: "What should change", when: "WEEK 2", body: "The strategy, the systems that carry it, the number we will measure, the scope you choose." },
  { n: "04", title: "BUILD", lead: "A prototype first", when: "WEEKS 2 TO 3", body: "A working version in as little as seven days. You use it before we go further." },
  { n: "05", title: "DEPLOY", lead: "Into the business", when: "MONTHS 1 TO 3", body: "Integrations, training, hardware where needed. Around three months for a larger system." },
  { n: "06", title: "IMPROVE", lead: "Keep moving the number", when: "ONGOING", body: "Measurement, refinement, new experiments. Your business changes. The system changes with it." },
];

// Anish, 2 Dec 2026 (B3): what the process can end in. Custom systems are
// an offer of their own, in his words. No prices here; the typical ranges
// live on /services.
const OFFERS = [
  { name: "A tool", body: "One focused tool that removes a daily headache: a reminder system, a calculator, a small dashboard." },
  { name: "A build", body: "Larger software built around how you work: a quotation engine, a dealer ordering portal, a job-work tracker." },
  { name: "A custom system", body: SYSTEM_LINE, example: SYSTEM_EXAMPLE_IN },
  { name: "An operational redesign", body: "The systems a whole business runs on, rebuilt around how it actually works." },
];

export default function Process() {
  return (
    <main id="main" style={{ paddingTop: "120px", position: "relative", overflow: "hidden" }}>
      {/* v45: dd/studio atmosphere behind the page hero. */}
      <Blob tone="warm" style={{ width: 520, height: 520, right: -160, top: -140 }} />
      <Ghost text="answers first" size="clamp(120px, 20vw, 300px)" style={{ top: 150 }} />
      <section style={{ padding: "80px 0 var(--section-py)" }}>
        <div className="container" style={{ maxWidth: "880px" }}>
          <p className="eyebrow" style={{ marginBottom: "24px" }}>PROCESS</p>
          <h1 style={{ fontSize: "var(--fs-display)", fontWeight: 500, lineHeight: 1.05, letterSpacing: "-0.02em", marginBottom: "32px" }}>
            {renderSerif("Understand, diagnose, design, {serif}build, deploy, improve.{/serif}")}
          </h1>
          <p style={{ fontSize: "21px", color: "var(--fg-muted)", lineHeight: 1.6 }}>
            From your goals to a live system, and then onward.
          </p>
        </div>
      </section>

      <section style={{ padding: "var(--section-py) 0", background: "var(--bg-elev)" }}>
        <div className="container" style={{ maxWidth: "880px" }}>
          <AnishNote
            text="Most of the work is done on the call. By the time we send you a scope, we already know what we're building and why."
            align="right"
            variant="margin"
          />
          <div style={{ clear: "both", display: "flex", flexDirection: "column", gap: "0" }}>
            {STEPS.map((s, i) => (
              <div key={s.n} style={{ display: "grid", gridTemplateColumns: "clamp(90px,12vw,130px) 1fr", gap: "32px", padding: "48px 0", borderBottom: i === STEPS.length - 1 ? "none" : "1px solid var(--border)" }}>
                <div style={{ paddingTop: "6px" }}>
                  <p className="mono" style={{ color: "var(--accent)", fontSize: "14px", margin: 0 }}>{s.n}</p>
                  {/* v30: the timeline label, so the six stages read as a
                      schedule rather than a list. */}
                  <p className="mono" style={{ color: "var(--fg-dim)", fontSize: "11px", letterSpacing: "0.12em", margin: "8px 0 0" }}>{s.when}</p>
                </div>
                <div>
                  <h3 style={{ fontSize: "var(--fs-h2)", fontWeight: 500, marginBottom: "8px", lineHeight: 1.2 }}>{s.title}</h3>
                  <p style={{ fontSize: "17px", color: "var(--fg)", lineHeight: 1.5, marginBottom: "12px" }}>{s.lead}</p>
                  <p style={{ fontSize: "17px", color: "var(--fg-muted)", lineHeight: 1.6 }}>{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: "var(--section-py) 0 0" }}>
        <div className="container" style={{ maxWidth: "880px" }}>
          <p className="dd-label" style={{ marginBottom: "18px" }}>
            What it can end in
          </p>
          <h2 style={{ fontSize: "var(--fs-h2)", fontWeight: 500, lineHeight: 1.1, margin: "0 0 32px" }}>
            A tool, a build, or a custom system.
          </h2>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {OFFERS.map((o) => (
              <div key={o.name} className="proc-offer">
                <h3 style={{ fontSize: "22px", fontWeight: 600, margin: 0 }}>{o.name}</h3>
                <div>
                  <p style={{ fontSize: "17px", color: "var(--fg)", lineHeight: 1.6, margin: 0 }}>{o.body}</p>
                  {o.example ? (
                    <p style={{ fontSize: "16px", color: "var(--fg-muted)", lineHeight: 1.6, margin: "10px 0 0" }}>{o.example}</p>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
          <p style={{ marginTop: "24px", fontSize: "15px" }}>
            <Link href="/services" className="dd-tap-inline" style={{ color: "var(--paper)", textDecoration: "underline", textDecorationColor: "var(--tangerine)", textUnderlineOffset: "5px" }}>
              See typical ranges on the services page
            </Link>
          </p>
        </div>
        <style>{`
          .proc-offer { display: grid; grid-template-columns: minmax(0, 220px) minmax(0, 1fr); gap: 24px; padding: 24px 0; border-top: 1px solid var(--border); }
          @media (max-width: 767px) { .proc-offer { grid-template-columns: minmax(0, 1fr); gap: 8px; } }
        `}</style>
      </section>

      <section style={{ padding: "var(--section-py) 0" }}>
        <div className="container" style={{ textAlign: "center", maxWidth: "880px" }}>
          <h2 style={{ fontSize: "var(--fs-h1)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "32px" }}>
            What could you build next?
          </h2>
          <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="/#gallery" className="btn-outline">Let us explore ideas</a>
            <a href="/start-your-study" className="btn-whatsapp">Talk to us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
