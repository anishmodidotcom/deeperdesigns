"use client";

import { useEffect, useRef, useState } from "react";

// v40: a figure that counts up once, when it scrolls into view. The
// server renders the real value, so no script, a still page or a figure
// already on screen at load all show the true number. Integers only.
// v67 (12 Dec 2026): the text of the element is always the real value, so
// page text, screen readers and search engines never read 0. While it
// counts, the real digits are drawn transparent and the counting digits
// are painted over them by CSS (::after, from data-n).

export default function CountUp({ value, ms = 900 }: { value: number; ms?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    setShown(0);
    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / ms);
          const eased = 1 - (1 - p) ** 3;
          setShown(p < 1 ? Math.round(value * eased) : null);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, ms]);

  return (
    <span
      ref={ref}
      className={shown === null ? undefined : "countup-run"}
      data-n={shown ?? undefined}
      style={{ fontVariantNumeric: "tabular-nums", position: "relative", display: "inline-block" }}
    >
      <span className="countup-real">{value}</span>
    </span>
  );
}
