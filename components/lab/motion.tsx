"use client";

import { useEffect, useRef, useState } from "react";

// v41: two small motion pieces the Lab systems share. A number that eases
// from its last value to its new one, and a line of text that types itself
// in. Both settle at once when the visitor prefers reduced motion.

export function prefersReduced(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function Tween({
  value,
  format = (n) => Math.round(n).toLocaleString("en-IN"),
  ms = 700,
}: {
  value: number;
  format?: (n: number) => string;
  ms?: number;
}) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  const raf = useRef(0);

  useEffect(() => {
    if (prefersReduced()) {
      from.current = value;
      setShown(value);
      return;
    }
    const start = from.current;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      const eased = 1 - (1 - p) ** 3;
      const v = start + (value - start) * eased;
      from.current = v;
      setShown(v);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, ms]);

  return <span style={{ fontVariantNumeric: "tabular-nums" }}>{format(shown)}</span>;
}

export function Typed({ text, ms = 380 }: { text: string; ms?: number }) {
  const [n, setN] = useState(text.length);
  useEffect(() => {
    if (prefersReduced()) {
      setN(text.length);
      return;
    }
    setN(0);
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / ms);
      setN(Math.ceil(text.length * p));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, ms]);
  return (
    <span>
      {text.slice(0, n)}
      <span aria-hidden="true" style={{ opacity: 0 }}>
        {text.slice(n)}
      </span>
    </span>
  );
}
