import type { CSSProperties } from "react";

// The short top section on every lead demo page (Anish, 4 Dec 2026): the
// lead's problem, what it costs them, what the demo shows, and the next
// step, in that order, before the live board. A skeptical owner should be
// able to read these four cards and know why the page exists.
//
// Copy rules that ship with it: no invented numbers, no "every" claims,
// nothing we cannot back, and the next step is always a proper working
// session, never a call and never a length in minutes.
//
// Each page passes its own brand colours; the layout is shared.

export type LeadBriefTone = {
  // Top rule on the first three cards.
  accent: string;
  // Top rule on the next-step card.
  next: string;
  paper: string;
  rule: string;
  ink: string;
  text: string;
};

type Props = {
  problem: string;
  cost: string;
  shows: string;
  next: string;
  tone: LeadBriefTone;
};

export default function LeadBrief({ problem, cost, shows, next, tone }: Props) {
  const style = {
    "--lb-accent": tone.accent,
    "--lb-next": tone.next,
    "--lb-paper": tone.paper,
    "--lb-rule": tone.rule,
    "--lb-ink": tone.ink,
    "--lb-text": tone.text,
  } as CSSProperties;
  const items = [
    { head: "The problem", body: problem },
    { head: "What it costs", body: cost },
    { head: "What this demo shows", body: shows },
    { head: "The next step", body: next },
  ];
  return (
    <>
      <ul className="lb" aria-label="In short" style={style}>
        {items.map((it) => (
          <li key={it.head}>
            <h2 className="lb-h">{it.head}</h2>
            <p>{it.body}</p>
          </li>
        ))}
      </ul>
      <style>{`
        .lb { list-style: none; margin: 0 0 28px; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
        .lb li { background: var(--lb-paper); border: 1px solid var(--lb-rule); border-top: 3px solid var(--lb-accent); border-radius: 10px; padding: 14px 16px; }
        .lb li:last-child { border-top-color: var(--lb-next); }
        .lb .lb-h { font-family: inherit; font-size: 12px; font-weight: 700; line-height: 1.2; letter-spacing: 0.06em; text-transform: uppercase; color: var(--lb-ink); margin: 0 0 8px; }
        .lb p { font-size: 14.5px; line-height: 1.5; color: var(--lb-text); margin: 0; max-width: none; }
        @media (max-width: 999px) { .lb { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 639px) { .lb { grid-template-columns: 1fr; gap: 8px; margin-bottom: 20px; } .lb li { padding: 12px 14px; } }
      `}</style>
    </>
  );
}
