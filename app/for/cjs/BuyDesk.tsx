"use client";

import { useEffect, useRef, useState } from "react";

// The hero for the CJS demo: a buy desk that is already running. Crude,
// freight and the rupee tick; six sample product lines reprice at landed
// cost; each one's signal flips between buy now, buy to need and wait as
// it crosses the month's average. Every price here is sample data, not
// CJS's or any principal's.

type Line = { name: string; vertical: string; fob: number; beta: number };

const LINES: Line[] = [
  { name: "Epoxy resin, liquid", vertical: "Coatings and adhesives", fob: 2450, beta: 0.55 },
  { name: "Titanium dioxide, rutile", vertical: "Paints and plastics", fob: 2900, beta: 0.2 },
  { name: "Acrylic emulsion", vertical: "Paints and construction", fob: 1380, beta: 0.45 },
  { name: "Fumed silica", vertical: "Adhesives and sealants", fob: 5600, beta: 0.12 },
  { name: "Silicone defoamer", vertical: "Coatings and textiles", fob: 4100, beta: 0.18 },
  { name: "Fatty alcohols", vertical: "Home and personal care", fob: 1850, beta: 0.35 },
];

const BASE = { crude: 72, freight: 1600, fx: 86.5 };
const DUTY = 0.0825;
const CLEARING = 4.5;
const BAND = 1.5;
const HISTORY = 32;
const TICK_MS = 1400;

type Market = { crude: number; freight: number; fx: number };

function landed(l: Line, m: Market) {
  const fob = l.fob * (1 + l.beta * (m.crude / BASE.crude - 1));
  const cif = fob + m.freight / 20 + fob * 0.005;
  return (cif * (1 + DUTY) * m.fx) / 1000 + CLEARING;
}

function rand(seed: number) {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

// A mean-reverting walk, the same for every visitor.
function walk(m: Market, k: number): Market {
  const r = (i: number) => rand(k * 7 + i) - 0.5;
  return {
    crude: m.crude + r(1) * 2.2 + (BASE.crude - m.crude) * 0.05,
    freight: m.freight + r(2) * 160 + (BASE.freight - m.freight) * 0.05,
    fx: m.fx + r(3) * 0.36 + (BASE.fx - m.fx) * 0.05,
  };
}

type Desk = { k: number; m: Market; hist: Market[] };

function opening(): Desk {
  let m: Market = { crude: 70.6, freight: 1540, fx: 86.2 };
  const hist: Market[] = [];
  for (let k = 0; k < HISTORY; k++) {
    m = walk(m, k);
    hist.push(m);
  }
  return { k: HISTORY, m, hist };
}

function step(d: Desk): Desk {
  const m = walk(d.m, d.k);
  return { k: d.k + 1, m, hist: [...d.hist.slice(1), m] };
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const pct = (n: number) => `${n > 0 ? "+" : ""}${n.toFixed(1)}%`;

type Signal = "buy" | "need" | "wait";
function signalOf(diff: number): Signal {
  return diff <= -BAND ? "buy" : diff >= BAND ? "wait" : "need";
}
const LABEL = { buy: "Buy now", need: "Buy to need", wait: "Wait" } as const;

export default function BuyDesk() {
  const [desk, setDesk] = useState<Desk>(opening);
  const [live, setLive] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setDesk(step), TICK_MS);
    return () => window.clearInterval(id);
  }, [live]);

  const avg: Market = {
    crude: BASE.crude,
    freight: BASE.freight,
    fx: BASE.fx,
  };
  const first = desk.hist[desk.hist.length - 2] ?? desk.m;

  const rows = LINES.map((l) => {
    const now = landed(l, desk.m);
    const base = landed(l, avg);
    const diff = ((now - base) / base) * 100;
    const sig = signalOf(diff);
    const series = desk.hist.map((m) => landed(l, m));
    return { l, now, base, diff, sig, series };
  });

  const lead = rows.find((r) => r.sig === "buy") ?? rows[0];
  const lot = (lead.now - lead.base) * 20000;

  const market = [
    { k: "Brent crude", v: `$${desk.m.crude.toFixed(2)}`, d: ((desk.m.crude - first.crude) / first.crude) * 100, unit: "a barrel" },
    { k: "Freight, Shanghai to Nhava Sheva", v: `$${Math.round(desk.m.freight).toLocaleString("en-US")}`, d: ((desk.m.freight - first.freight) / first.freight) * 100, unit: "a 40 ft box" },
    { k: "Rupee", v: `₹${desk.m.fx.toFixed(2)}`, d: ((desk.m.fx - first.fx) / first.fx) * 100, unit: "to the dollar" },
  ];

  return (
    <section className="bd" ref={root} aria-label="Sample buy desk">
      <div className="bd-top">
        <div className="bd-title">
          <span className={`bd-live${live ? " is-on" : ""}`} aria-hidden="true" />
          <strong>Buy desk</strong>
          <span className="bd-sub">Landed cost against the month&rsquo;s average</span>
        </div>
        <span className="bd-tag">Sample prices</span>
      </div>

      <dl className="bd-market">
        {market.map((x) => (
          <div key={x.k}>
            <dt>{x.k}</dt>
            <dd>
              <span className="bd-v">{x.v}</span>
              <span className={`bd-d${x.d > 0.005 ? " is-up" : x.d < -0.005 ? " is-down" : ""}`}>{pct(x.d)}</span>
            </dd>
            <span className="bd-unit">{x.unit}</span>
          </div>
        ))}
      </dl>

      <div className="bd-table">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th className="num">Landed, a kg</th>
              <th className="num bd-hide">Against average</th>
              <th className="bd-hide">Last 32 ticks</th>
              <th>Signal</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.l.name} className={`is-${r.sig}`}>
                <td className="bd-name">
                  <strong>{r.l.name}</strong>
                  <small>{r.l.vertical}</small>
                </td>
                <td className="num bd-price">{inr(r.now)}</td>
                <td className={`num bd-diff bd-hide${r.diff < 0 ? " is-down" : r.diff > 0 ? " is-up" : ""}`}>
                  {pct(r.diff)}
                </td>
                <td className="bd-spark bd-hide">
                  <Spark series={r.series} base={r.base} />
                </td>
                <td>
                  {/* Keyed on the signal, so a flip replays the pill's entrance. */}
                  <span key={r.sig} className={`bd-sig is-${r.sig}`}>
                    {LABEL[r.sig]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="bd-foot">
        <strong>{lead.l.name}:</strong> a 20 tonne lot at today&rsquo;s landed cost is{" "}
        <span className={lot < 0 ? "is-down" : "is-up"}>
          ₹{Math.abs(Math.round(lot)).toLocaleString("en-IN")} {lot < 0 ? "under" : "over"}
        </span>{" "}
        the month&rsquo;s average.
      </p>
    </section>
  );
}

function Spark({ series, base }: { series: number[]; base: number }) {
  const W = 120;
  const H = 28;
  const lo = Math.min(...series, base) * 0.998;
  const hi = Math.max(...series, base) * 1.002;
  const y = (v: number) => H - ((v - lo) / (hi - lo)) * H;
  const pts = series.map((v, i) => `${((i / (series.length - 1)) * W).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
      <line x1="0" x2={W} y1={y(base)} y2={y(base)} className="bd-avg" />
      <polyline points={pts} className="bd-line" />
    </svg>
  );
}
