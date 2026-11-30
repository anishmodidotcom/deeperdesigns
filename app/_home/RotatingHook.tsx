"use client";

import { useEffect, useState } from "react";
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

export default function RotatingHook({ start, hold }: { start: number; hold: boolean }) {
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
          {renderSerif(line)}
        </span>
      ))}
      <span key={turn} className={turn ? "rh-line rh-in" : "rh-line"}>
        {renderSerif(HERO_HOOKS[i])}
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
        @media (prefers-reduced-motion: reduce) { .rh-in { animation: none; } }
      `}</style>
    </span>
  );
}
