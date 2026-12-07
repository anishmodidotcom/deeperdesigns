import type { CSSProperties, ReactNode } from "react";

// The shared page for every lead demo and every public live demo (Anish,
// 7 Dec 2026: the demo copy pass). One order, in plain words, for a smart
// founder who knows little about AI or tech:
//
//   1. the slow, hassle-filled problem and what it costs
//   2. the live example (the board, on sample data)
//   3. how it works, step by step
//   4. what it connects to (WhatsApp, email, sheets, portals)
//   5. a hands-on try
//   6. the numbers that change, each with an example before and after
//   7. how they can have it, and why us
//   8. one call to action: message Anish on WhatsApp. Booking is a small link.
//
// Copy rules that ship with it: the words "Sample data" appear once, in the
// small label under the first call to action; no invented claims; no jargon
// that is not explained; the next step is a working session, never a call and
// never a length in minutes, and never a promised live date.
//
// Each page keeps its own wrapper, fonts and desk styling. This component
// only draws the story around them, from the colours and fonts it is given.

export type LeadDemoTone = {
  paper: string;
  ink: string;
  // Body text colour.
  text: string;
  // Quiet text: labels and small print.
  dim: string;
  rule: string;
  accent: string;
  // Text on a solid accent fill.
  accentInk: string;
  // A soft tint of the accent, for chips and number badges.
  soft: string;
  // Full font-family values, for example "var(--vd-serif), Georgia, serif".
  display: string;
  body: string;
};

export type DemoStep = { title: string; body: string };

// One end of the "what it connects to" picture: a place the work starts, or
// a person who gets the result.
export type DemoNode = { label: string; sub: string };

// A number the system moves. Before and after are example figures, shown
// together under one heading that says so.
export type DemoMetric = { name: string; what: string; before: string; after: string };

export type LeadDemoProps = {
  tone: LeadDemoTone;
  // The small line above the headline: who this page was prepared for, or
  // on a public page, the kind of business it was built from.
  forLine: ReactNode;
  h1: ReactNode;
  lead: string;
  tryHref: string;
  tryLabel: string;
  whatsappHref: string;
  bookingHref: string;
  problem: string;
  cost: string;
  // The live board at the top, drawn on sample data.
  board: ReactNode;
  how: { title: string; intro: string; steps: DemoStep[] };
  // Three plain columns: where the work starts, what the system does with it,
  // and who gets the result. No diagram, no log.
  connects: { title: string; intro: string; from: DemoNode[]; does: string[]; to: DemoNode[] };
  // Left out when the live board at the top is also the hands-on piece.
  tryIt?: { id: string; title: string; intro: string; desk: ReactNode };
  // Replaces the default one-line sample label, when part of a page is real.
  sampleLabel?: string;
  numbers: { title: string; intro: string; items: DemoMetric[]; note: string };
  have: { title: string; body: string };
  closing: { title: string; body: string };
};

const SAMPLE_LABEL = "Sample data: every name and number on this page is made up.";

const HAVE_LINES = [
  { head: "A working session, free.", body: "You and us, on your own orders, chats and sheets." },
  { head: "A one-page plan in 48 hours.", body: "In writing: what we would build, in what order." },
  { head: "The price is agreed first.", body: "Before anything is built, never after." },
  { head: "It runs on your accounts.", body: "You own it, and we teach your team to run it." },
];

const WHY_LINES = [
  { head: "We build the whole flow.", body: "Not one more app to check. One path from the first message to the number you look at, so nothing is typed twice." },
  { head: "Built around your day.", body: "We start from how your team already works, in WhatsApp, email and sheets, and not from a template." },
  { head: "You stay in charge.", body: "Anything that costs money or goes to a customer waits for your yes." },
];

export default function LeadDemo(p: LeadDemoProps) {
  const t = p.tone;
  const style = {
    "--ld-paper": t.paper,
    "--ld-ink": t.ink,
    "--ld-text": t.text,
    "--ld-dim": t.dim,
    "--ld-rule": t.rule,
    "--ld-accent": t.accent,
    "--ld-accent-ink": t.accentInk,
    "--ld-soft": t.soft,
    "--ld-display": t.display,
    "--ld-body": t.body,
  } as CSSProperties;

  return (
    <div className="ld" style={style}>
      <section className="ld-hero">
        <div className="container ld-wrap">
          <p className="ld-for">{p.forLine}</p>
          <div className="ld-hero-grid">
            <h1 className="ld-h1">{p.h1}</h1>
            <div>
              <p className="ld-lead">{p.lead}</p>
              <div className="ld-cta-row">
                <a className="ld-btn" href={p.whatsappHref} target="_blank" rel="noopener noreferrer">
                  Message Anish on WhatsApp
                </a>
                <a className="ld-link" href={p.tryHref}>
                  {p.tryLabel}
                </a>
              </div>
              <p className="ld-sample">{p.sampleLabel ?? SAMPLE_LABEL}</p>
            </div>
          </div>

          <ul className="ld-brief" aria-label="In short">
            <li>
              <h2 className="ld-brief-h">The slow part</h2>
              <p>{p.problem}</p>
            </li>
            <li>
              <h2 className="ld-brief-h">What it costs you</h2>
              <p>{p.cost}</p>
            </li>
          </ul>

          {p.board}
        </div>
      </section>

      <section className="ld-section">
        <div className="container ld-wrap">
          <h2 className="ld-h2">{p.how.title}</h2>
          <p className="ld-body">{p.how.intro}</p>
          <ol className="ld-steps">
            {p.how.steps.map((s, i) => (
              <li key={s.title}>
                <span className="ld-step-n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ld-section">
        <div className="container ld-wrap">
          <h2 className="ld-h2">{p.connects.title}</h2>
          <p className="ld-body">{p.connects.intro}</p>
          <div className="ld-flow">
            <div>
              <h3 className="ld-flow-h">Where it starts</h3>
              <ul>
                {p.connects.from.map((n) => (
                  <li key={n.label}>
                    <strong>{n.label}</strong>
                    <span>{n.sub}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ld-flow-mid">
              <h3 className="ld-flow-h">What the system does</h3>
              <ul>
                {p.connects.does.map((d) => (
                  <li key={d}>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="ld-flow-h">Who gets the result</h3>
              <ul>
                {p.connects.to.map((n) => (
                  <li key={n.label}>
                    <strong>{n.label}</strong>
                    <span>{n.sub}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {p.tryIt ? (
      <section className="ld-section" id={p.tryIt.id}>
        <div className="container ld-wrap">
          <h2 className="ld-h2">{p.tryIt.title}</h2>
          <p className="ld-body">{p.tryIt.intro}</p>
          {p.tryIt.desk}
        </div>
      </section>
      ) : null}

      <section className="ld-section">
        <div className="container ld-wrap">
          <h2 className="ld-h2">{p.numbers.title}</h2>
          <p className="ld-body">{p.numbers.intro}</p>
          <ul className={`ld-metrics ld-metrics-${p.numbers.items.length}`}>
            {p.numbers.items.map((m) => (
              <li key={m.name}>
                <h3>{m.name}</h3>
                <p className="ld-metric-what">{m.what}</p>
                <dl className="ld-ba">
                  <div>
                    <dt>Before (example)</dt>
                    <dd>{m.before}</dd>
                  </div>
                  <div className="ld-ba-after">
                    <dt>After (example)</dt>
                    <dd>{m.after}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <p className="ld-body ld-note">{p.numbers.note}</p>
        </div>
      </section>

      <section className="ld-section">
        <div className="container ld-wrap">
          <h2 className="ld-h2">{p.have.title}</h2>
          <p className="ld-body">{p.have.body}</p>
          <div className="ld-two">
            <div>
              <h3 className="ld-sub">How you can have it</h3>
              <ul className="ld-list">
                {HAVE_LINES.map((l) => (
                  <li key={l.head}>
                    <strong>{l.head}</strong> {l.body}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="ld-sub">Why us</h3>
              <ul className="ld-list">
                {WHY_LINES.map((l) => (
                  <li key={l.head}>
                    <strong>{l.head}</strong> {l.body}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ld-section ld-close">
        <div className="container ld-wrap">
          <h2 className="ld-h2">{p.closing.title}</h2>
          <p className="ld-body">{p.closing.body}</p>
          <div className="ld-cta-row">
            <a className="ld-btn" href={p.whatsappHref} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
            <a className="ld-link" href={p.bookingHref} target="_blank" rel="noopener noreferrer">
              or book a working session
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .ld { color: var(--ld-ink); font-family: var(--ld-body); }
        .ld-wrap { max-width: 1160px; }
        .ld-hero { padding: 20px 0 24px; }
        .ld-for { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 500; color: var(--ld-dim); margin: 0 0 20px; }
        .ld-for img { display: block; height: 30px; width: auto; max-width: 190px; }
        .ld-mark { font-weight: 600; letter-spacing: 0.2em; color: var(--ld-ink); font-size: 15px; text-transform: uppercase; }
        .ld-hero-grid { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 56px; align-items: end; margin-bottom: 32px; }
        .ld-h1 { font-family: var(--ld-display); font-size: clamp(34px, 4.6vw, 62px); font-weight: 600; line-height: 1.05; letter-spacing: -0.015em; margin: 0; }
        .ld-h1 em, .ld-h2 em, .ld-accent { font-style: italic; color: var(--ld-accent); font-weight: inherit; }
        .ld-lead { font-size: clamp(16px, 1.3vw, 18px); line-height: 1.6; color: var(--ld-text); margin: 0 0 22px; max-width: 520px; }
        .ld-cta-row { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 20px; }
        .ld-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; padding: 12px 24px; border-radius: 6px; font-size: 15px; font-weight: 600; text-decoration: none; background: #25D366; color: #0B2416; transition: transform 160ms ease, filter 160ms ease; }
        .ld-btn:hover { filter: brightness(0.95); }
        .ld-btn:active { transform: scale(0.98); }
        .ld-btn:focus-visible, .ld-link:focus-visible { outline: 2px solid var(--ld-ink); outline-offset: 3px; }
        .ld-link { font-size: 14.5px; color: var(--ld-text); text-decoration: underline; text-underline-offset: 3px; }
        .ld-sample { display: inline-block; font-size: 12.5px; color: var(--ld-dim); margin: 16px 0 0; padding: 5px 10px; border: 1px dashed var(--ld-rule); border-radius: 8px; }

        .ld-brief { list-style: none; margin: 0 0 28px; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
        .ld-brief li { background: var(--ld-paper); border: 1px solid var(--ld-rule); border-top: 3px solid var(--ld-accent); border-radius: 10px; padding: 16px 18px; }
        .ld-brief-h { font-family: inherit; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ld-ink); margin: 0 0 8px; }
        .ld-brief p { font-size: 15.5px; line-height: 1.55; color: var(--ld-text); margin: 0; }

        .ld-section { padding: clamp(52px, 8vw, 100px) 0 0; }
        .ld-h2 { font-family: var(--ld-display); font-size: clamp(28px, 3.6vw, 46px); font-weight: 600; line-height: 1.08; letter-spacing: -0.01em; margin: 0 0 14px; max-width: 900px; }
        .ld-body { font-size: 16.5px; line-height: 1.6; color: var(--ld-text); margin: 0 0 28px; max-width: 680px; }
        .ld-note { margin: 24px 0 0; }

        .ld-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; counter-reset: none; }
        .ld-steps li { display: grid; grid-template-columns: 36px minmax(0, 1fr); gap: 14px; align-items: start; background: var(--ld-paper); border: 1px solid var(--ld-rule); border-radius: 12px; padding: 16px 18px; }
        .ld-step-n { display: inline-flex; align-items: center; justify-content: center; width: 32px; height: 32px; border-radius: 50%; background: var(--ld-soft); color: var(--ld-accent); font-weight: 700; font-size: 15px; font-variant-numeric: tabular-nums; }
        .ld-steps h3 { font-family: var(--ld-display); font-size: 21px; font-weight: 600; line-height: 1.2; margin: 3px 0 6px; }
        .ld-steps p { font-size: 15px; line-height: 1.55; color: var(--ld-text); margin: 0; }

        .ld-flow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 14px; position: relative; }
        .ld-flow > div { background: var(--ld-paper); border: 1px solid var(--ld-rule); border-radius: 12px; padding: 16px 18px; }
        .ld-flow > .ld-flow-mid { background: var(--ld-soft); border-color: transparent; }
        .ld-flow-h { font-family: inherit; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ld-dim); margin: 0 0 12px; }
        .ld-flow ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        .ld-flow li { display: grid; gap: 1px; font-size: 15px; line-height: 1.45; color: var(--ld-text); }
        .ld-flow li strong { color: var(--ld-ink); font-weight: 600; }
        .ld-flow li span { color: var(--ld-text); }
        .ld-flow li strong + span { font-size: 13.5px; color: var(--ld-dim); }
        .ld-flow-mid li { padding-left: 14px; position: relative; }
        .ld-flow-mid li::before { content: ""; position: absolute; left: 0; top: 0.6em; width: 6px; height: 6px; border-radius: 50%; background: var(--ld-accent); }

        .ld-metrics { list-style: none; margin: 8px 0 0; padding: 0; display: grid; gap: 16px; }
        .ld-metrics-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
        .ld-metrics-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .ld-metrics li { display: flex; flex-direction: column; background: var(--ld-paper); border: 1px solid var(--ld-rule); border-top: 4px solid var(--ld-accent); border-radius: 12px; padding: 20px 22px; }
        .ld-metrics h3 { font-family: var(--ld-display); font-size: 23px; font-weight: 600; line-height: 1.15; margin: 0 0 8px; }
        .ld-metric-what { font-size: 15px; line-height: 1.55; color: var(--ld-text); margin: 0 0 16px; }
        .ld-ba { margin: auto 0 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .ld-ba > div { border-radius: 8px; padding: 10px 12px; background: rgba(127,127,127,0.08); }
        .ld-ba .ld-ba-after { background: var(--ld-soft); }
        .ld-ba dt { font-size: 11.5px; color: var(--ld-dim); margin: 0 0 4px; }
        .ld-ba dd { margin: 0; font-family: var(--ld-display); font-size: 24px; font-weight: 600; line-height: 1.1; font-variant-numeric: lining-nums tabular-nums; }
        .ld-ba .ld-ba-after dd { color: var(--ld-accent); }

        .ld-two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 28px; }
        .ld-sub { font-family: var(--ld-display); font-size: 24px; font-weight: 600; margin: 0 0 12px; }
        .ld-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        .ld-list li { font-size: 15.5px; line-height: 1.55; color: var(--ld-text); padding-left: 16px; border-left: 3px solid var(--ld-soft); }
        .ld-list strong { color: var(--ld-ink); font-weight: 600; }
        .ld-close { padding-bottom: 96px; }

        @media (max-width: 899px) {
          .ld-hero-grid { grid-template-columns: 1fr; gap: 20px; }
          .ld-brief, .ld-steps, .ld-two, .ld-flow, .ld-metrics-3, .ld-metrics-2 { grid-template-columns: 1fr; }
        }
        @media (max-width: 639px) {
          .ld-cta-row .ld-btn { width: 100%; }
          .ld-brief li, .ld-steps li, .ld-metrics li { padding: 14px 16px; }
        }
      `}</style>
    </div>
  );
}
