"use client";

import { useEffect, useState } from "react";
import { GAP_LINES_AE, GAP_LINES_IN, PITCH_LINES } from "@/lib/rolling-lines";

// v53: the rolling lines on the two homes (lib/rolling-lines.ts).
//
// The server renders the first line, so the page has one stable <h1> and
// a search engine reads a real sentence. After that the lines take turns.
// Every line is also laid into the same grid cell, invisible, so the block
// keeps the height of its tallest line and nothing below it moves.
// Reduced motion keeps the first line.

function useTurn(count: number, holdMs: number, offsetMs = 0) {
  const [i, setI] = useState(0);
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (count < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const tick = () => {
      if (document.visibilityState === "visible") {
        setI((n) => (n + 1) % count);
        setTurn((t) => t + 1);
      }
      timer = window.setTimeout(tick, holdMs);
    };
    timer = window.setTimeout(tick, holdMs + offsetMs);
    return () => window.clearTimeout(timer);
  }, [count, holdMs, offsetMs]);
  return { i, turn };
}

const CSS = `
  .rl { display: grid; }
  .rl > span { grid-area: 1 / 1; align-self: start; }
  .rl-sizer { visibility: hidden; }
  .rl-in { animation: rlIn 700ms cubic-bezier(0.16, 1, 0.3, 1) both; }
  @keyframes rlIn { from { opacity: 0; filter: blur(8px); transform: translateY(10px); } to { opacity: 1; filter: blur(0); transform: none; } }
  @media (prefers-reduced-motion: reduce) { .rl-in { animation: none; } }
`;

/** The hero headline: the five pitch lines, one at a time. Goes inside an <h1>. */
export function PitchLines() {
  const { i, turn } = useTurn(PITCH_LINES.length, 5600);
  return (
    <span className="rl">
      {PITCH_LINES.map((line) => (
        <span key={line} className="rl-sizer" aria-hidden="true">
          {line}
        </span>
      ))}
      <span key={turn} className={turn ? "rl-in" : undefined}>
        {PITCH_LINES[i]}
      </span>
      <style>{CSS}</style>
    </span>
  );
}

/** The band under the hero: the market's gap lines, one at a time, each with its source. */
export function GapBand({ market }: { market: "in" | "ae" }) {
  const lines = market === "ae" ? GAP_LINES_AE : GAP_LINES_IN;
  const { i, turn } = useTurn(lines.length, 6400, 2800);
  const row = (l: (typeof lines)[number]) => (
    <>
      {l.text}
      {l.source ? <span className="gap-src"> ({l.source})</span> : null}
    </>
  );
  return (
    <section className="gap-band" aria-label={market === "ae" ? "The UAE market today" : "The Indian market today"}>
      <div className="container">
        <p className="gap-line rl">
          {lines.map((l) => (
            <span key={l.text} className="rl-sizer" aria-hidden="true">
              {row(l)}
            </span>
          ))}
          <span key={turn} className={turn ? "rl-in" : undefined}>
            {row(lines[i])}
          </span>
        </p>
      </div>
      <style>{`
        ${CSS}
        .gap-band { border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); padding: 26px 0; background: var(--bg-elev); }
        .gap-line { margin: 0; max-width: 980px; font-size: clamp(18px, 1.7vw, 23px); line-height: 1.4; font-weight: 500; letter-spacing: -0.01em; color: var(--fg); }
        .gap-src { color: var(--fg-dim); font-weight: 400; font-size: 0.72em; white-space: nowrap; }
        @media (max-width: 639px) { .gap-band { padding: 20px 0; } .gap-src { white-space: normal; } }
      `}</style>
    </section>
  );
}
