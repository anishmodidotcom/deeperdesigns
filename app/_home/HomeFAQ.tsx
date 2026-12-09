"use client";

import { useState } from "react";

// v22 A5 (amended): straight answers, the objection FAQ. Replaces the old
// 12-question list so the homepage does not run two competing FAQ sections.
// Copy is final per the v22 spec and its amendment. The CTA pair under the
// FAQ is the HomeCTA section that renders directly below this one.
const QA = [
  {
    q: "What do I actually get?",
    a: "A working tool, built for your business, live and in use. Not a report, not a strategy deck, not a subscription you have to figure out yourself. You own it outright.",
  },
  {
    q: "Is this complicated to use?",
    a: "If you can use WhatsApp, you can use what we build. We build for owners and their staff, not for engineers.",
  },
  // v40 (Block A, W7): three ownership answers the site did not give.
  {
    q: "I already pay for software and my accounts run on it. Do I throw it out?",
    a: "Only what should go. We replace what should be replaced and connect what works. In the free AI strategy audit we tell you which is which.",
  },
  {
    q: "Is AI-built software safe and reliable?",
    a: "Nothing we ship runs on raw AI output. Every system has checks, and anything sensitive waits for a human yes before it acts. We trust these systems enough to run our own companies on them.",
  },
  {
    q: "What if the AI company you use shuts down or gets expensive?",
    a: "Any provider can be switched. A provider change is a configuration change. Nothing is rebuilt.",
  },
  {
    q: "What if you disappear?",
    a: "You own the code and the data, documented and handed over whenever you ask. Exit paths are built in from day one.",
  },
  {
    q: "Is AI not just hype right now?",
    a: "Whether AI stocks are a bubble is not your problem. The only question that matters is whether one specific tool will save you time or money this quarter. And if AI is not the answer for your business, we will tell you that in the audit.",
  },
  {
    q: "Why should I trust you over a bigger vendor?",
    a: "Because you talk directly to the people who build, not an account manager. And because our proof is public: Outpost, Oviya Studio, and Deeper Content are our own products, live, with real users. We eat what we cook.",
  },
  {
    q: "What does it cost?",
    a: "It depends on what the system has to do. You get one fixed price in writing before we start. You can begin with a paid pilot, and the fee comes off the build. The prices are on the services page.",
  },
  {
    q: "What if it does not work?",
    a: "If we cannot deliver what we promised, you get a refund. To keep the risk small you can start with a paid pilot: the first part of your system, one agent on one task, on your own accounts, working in 3 working days, with one number we measure together.",
  },
  {
    q: "Do you look after it once it is built?",
    a: "Yes, if you want that. Support, maintenance, updates, fixes and team training are available on a monthly plan. If you would rather run it yourselves, we train your team and hand it over. Either way it is built on your accounts and it is yours.",
  },
  {
    q: "What happens in the free AI strategy audit?",
    a: "A working session, led by the founder. You tell us how your business runs and where you want it to go. We tell you what is worth building first, what it would take, and the number it should move. A written one-page plan follows within 48 hours, and it is yours to keep. No pitch, no pressure.",
  },
];

export default function HomeFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section style={{ padding: "var(--section-py) 0" }}>
      <div className="container">
        {/* v30.2: the column used to be centred by narrowing the
            container itself, which pushed the heading in from the
            house measure. The container stays full width and the
            column is set on the block inside it, so the left edge
            sits at 128 at 1440 like every other section. */}
        <div style={{ maxWidth: "880px" }}>
        <h2 className="sd-rise" style={{ fontSize: "var(--fs-h1)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "64px" }}>
          Straight answers{" "}
          <span
            style={{
              fontFamily: "var(--font-instrument-serif), 'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
            }}
          >
            to the questions everyone actually has.
          </span>
        </h2>
        <div style={{ borderTop: "1px solid var(--border)" }}>
          {QA.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderBottom: "1px solid var(--border)" }}>
                <button
type="button"                   onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  style={{ width: "100%", padding: "24px 0", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", textAlign: "left" }}
                >
                  <span style={{ display: "flex", gap: "16px", alignItems: "baseline" }}>
                    <span className="mono" style={{ color: "var(--fg-dim)" }}>{String(i + 1).padStart(2, "0")}</span>
                    <span style={{ fontSize: "19px", fontWeight: 500 }}>{item.q}</span>
                  </span>
                  <span style={{ fontSize: "20px", color: "var(--fg-muted)", transition: "transform 200ms", transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}>+</span>
                </button>
                {isOpen && (
                  <p id={`faq-answer-${i}`} style={{ paddingLeft: "44px", paddingBottom: "24px", fontSize: "16px", color: "var(--fg-muted)", lineHeight: 1.6, maxWidth: "700px" }}>{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}
