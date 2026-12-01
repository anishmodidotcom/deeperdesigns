"use client";

import { Fragment, useEffect, useState } from "react";
import { renderSerif } from "@/components/industry/text";
import { HERO_HOOKS } from "@/lib/hero-hooks";

// v40: the hero rotates through all six lines (Anish, 30 Nov 2026).
//
// The server renders the visitor's own line first, so the first paint and
// the PageView report stay what they were. After that the lines take
// turns. Every line is also laid into the same grid cell, invisible, so
// the headline keeps the height of the tallest line and nothing below it
// jumps. A visitor who arrived on ?h=N from an ad keeps line N: that is
// the ad's message match. Reduced motion keeps the first line too.

const HOLD_MS = 4800;

// v45: with accent, the {serif} phrase renders lime with the tangerine
// hand-drawn underline (dd/studio hero), instead of the serif italic.
function renderAccent(text: string) {
  const parts = text.split(/\{serif\}|\{\/serif\}/);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="dd-underline rh-accent">
        {part}
        <svg viewBox="0 0 420 60" aria-hidden="true" preserveAspectRatio="none">
          <path d="M6 38 C 90 10, 200 52, 300 24 S 400 30, 414 18" />
        </svg>
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export default function RotatingHook({ start, hold, accent = false }: { start: number; hold: boolean; accent?: boolean }) {
  const render = accent ? renderAccent : renderSerif;
  const [i, setI] = useState(Math.max(0, Math.min(HERO_HOOKS.length - 1, start - 1)));
  const [turn, setTurn] = useState(0);

  useEffect(() => {
    if (hold || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const tick = () => {
      if (document.visibilityState === "visible") {
        setI((n) => (n + 1) % HERO_HOOKS.length);
        setTurn((t) => t + 1);
      }
      timer = window.setTimeout(tick, HOLD_MS);
    };
    timer = window.setTimeout(tick, HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [hold]);

  return (
    <span className="rh">
      {HERO_HOOKS.map((line) => (
        <span key={line} className="rh-sizer" aria-hidden="true">
          {render(line)}
        </span>
      ))}
      <span key={turn} className={turn ? "rh-line rh-in" : "rh-line"}>
        {render(HERO_HOOKS[i])}
      </span>
      <style>{`
        .rh { display: grid; }
        .rh > span { grid-area: 1 / 1; align-self: center; }
        .rh-sizer { visibility: hidden; }
        .rh-in { animation: rhIn 700ms cubic-bezier(0.16, 1, 0.3, 1) both; }
        @keyframes rhIn {
          from { opacity: 0; filter: blur(8px); transform: translateY(10px); }
          to { opacity: 1; filter: blur(0); transform: none; }
        }
        .rh-accent { color: var(--lime); }
        .rh-accent svg { left: 0; bottom: -0.16em; width: 100%; height: 0.32em; }
        .rh-accent path { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: rhDraw 1.1s 0.5s var(--ease-wordmark) forwards; vector-effect: non-scaling-stroke; stroke-width: 6; }
        .rh-sizer .rh-accent path { animation: none; }
        @keyframes rhDraw { to { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .rh-in { animation: none; } .rh-accent path { animation: none; stroke-dashoffset: 0; } }
      `}</style>
    </span>
  );
}
