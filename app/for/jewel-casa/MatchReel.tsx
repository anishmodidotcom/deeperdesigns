"use client";

import { useEffect, useRef, useState } from "react";
import { CATALOGUE, Drawing, QUERIES, similarity } from "./designs";

// The hero for the Jewel Saathi demo, running on its own: a customer's
// photo arrives on the retailer's WhatsApp, Jewel Saathi reads it and the
// closest designs come back with a clock on it, then the next photo. Five
// sample photos and sixteen sample designs, none from Jewel Casa.

type Phase = "photo" | "reading" | "found";

const TIMES = [2.1, 1.8, 2.4, 1.6, 2.7];

export default function MatchReel() {
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("found");
  const [live, setLive] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: restarts from the current photo only when visibility changes
  useEffect(() => {
    if (!live) return;
    const t: number[] = [];
    const run = (k: number) => {
      setI(k);
      setPhase("photo");
      t.push(window.setTimeout(() => setPhase("reading"), 900));
      t.push(window.setTimeout(() => setPhase("found"), 2300));
      t.push(window.setTimeout(() => run((k + 1) % QUERIES.length), 6400));
    };
    run(i);
    return () => t.forEach((x) => window.clearTimeout(x));
  }, [live]);

  const q = QUERIES[i];
  const top = CATALOGUE.map((d) => ({ d, s: similarity(q, d) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 3);

  return (
    <section className="mr" ref={root} aria-label="Sample photo match">
      <div className="mr-phone">
        <div className="mr-phone-top">
          <span className="mr-dot" aria-hidden="true" />
          <span>
            <strong>Customer chat</strong>
            <small>on the retailer&rsquo;s WhatsApp</small>
          </span>
        </div>
        <div className="mr-chat">
          <div className="mr-msg is-in" key={`p${i}`}>
            <span className="mr-photo" style={{ transform: `rotate(${q.tilt}deg)` }}>
              <Drawing d={q} title={`${q.source}: ${q.name}`} />
            </span>
            <p>Do you have this design? Need it for a wedding next month.</p>
            <span className="mr-time">{q.source}</span>
          </div>
          {phase === "reading" && (
            <div className="mr-msg is-out mr-typing" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          )}
          {phase === "found" && (
            <div className="mr-msg is-out" key={`r${i}`}>
              <p>
                Three close designs from our catalogue, closest first. Tap one for weight, purity and making time.
              </p>
              <span className="mr-time">Jewel Saathi, {TIMES[i]} s after the photo</span>
            </div>
          )}
        </div>
      </div>

      <div className="mr-results">
        <div className="mr-head">
          <span>{phase === "found" ? "Closest designs" : phase === "reading" ? "Reading the photo" : "Photo received"}</span>
          <span className="mr-clock">{phase === "found" ? `${TIMES[i]} s` : phase === "reading" ? "..." : "0.0 s"}</span>
        </div>
        <ol className="mr-grid">
          {top.map((r, k) => (
            <li key={`${i}-${r.d.code}`} className={phase === "found" ? "is-in" : "is-wait"} style={{ animationDelay: `${k * 120}ms` }}>
              <span className="mr-art">
                <Drawing d={r.d} title={r.d.name} />
              </span>
              <span className="mr-code">{r.d.code}</span>
              <span className="mr-name">{r.d.name}</span>
              <span className="mr-meta">
                {r.d.purity} · {r.d.grams}
              </span>
              <span className="mr-match">
                <span className="mr-bar">
                  <span style={{ width: phase === "found" ? `${r.s}%` : "0%" }} />
                </span>
                <span>{phase === "found" ? `${r.s}%` : ""}</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mr-note">Sample photos and designs, drawn for the demo.</p>
      </div>
    </section>
  );
}
