"use client";

import { useEffect, useRef, useState } from "react";

// The hero for the Gopal's 56 demo: the whole network on one screen,
// already running. Ten sample outlets across India, California and
// Ontario selling through the evening, one outlet's wastage flagged, and
// master franchise enquiries arriving and being scored on the right.
// Every outlet, figure and enquiry here is sample data.

type Outlet = { id: string; name: string; cc: "IN" | "US" | "CA"; cur: string; base: number; rate: number; waste: number };

const OUTLETS: Outlet[] = [
  { id: "d1", name: "Delhi, outlet 1", cc: "IN", cur: "₹", base: 41200, rate: 640, waste: 3.1 },
  { id: "d2", name: "Delhi, outlet 2", cc: "IN", cur: "₹", base: 36800, rate: 590, waste: 2.8 },
  { id: "g1", name: "Gurugram", cc: "IN", cur: "₹", base: 33900, rate: 560, waste: 3.4 },
  { id: "n1", name: "Noida", cc: "IN", cur: "₹", base: 29100, rate: 410, waste: 9.6 },
  { id: "c1", name: "Chandigarh", cc: "IN", cur: "₹", base: 27400, rate: 470, waste: 3.0 },
  { id: "j1", name: "Jaipur", cc: "IN", cur: "₹", base: 31600, rate: 520, waste: 2.6 },
  { id: "m1", name: "Mumbai", cc: "IN", cur: "₹", base: 38900, rate: 610, waste: 3.3 },
  { id: "u1", name: "California, outlet 1", cc: "US", cur: "$", base: 512, rate: 7.4, waste: 2.9 },
  { id: "u2", name: "California, outlet 2", cc: "US", cur: "$", base: 438, rate: 6.3, waste: 3.2 },
  { id: "o1", name: "Ontario", cc: "CA", cur: "C$", base: 596, rate: 8.6, waste: 2.7 },
];

const FLAG = "n1";

type Enq = { id: number; region: string; capital: string; exp: string; score: number; outcome: string; tone: "go" | "warm" | "no" };

const ENQUIRIES: Omit<Enq, "id">[] = [
  { region: "Rajasthan", capital: "₹1.8 crore", exp: "Runs two F&B outlets", score: 86, outcome: "Qualified. Founder call booked, Thu 11:00", tone: "go" },
  { region: "Ontario", capital: "C$ 220,000", exp: "Retail, any category", score: 64, outcome: "Warm. Franchise deck and unit economics sent", tone: "warm" },
  { region: "Delhi NCR", capital: "₹60 lakh", exp: "New to business", score: 31, outcome: "Region taken. Offered a unit franchise instead", tone: "no" },
  { region: "Gujarat", capital: "₹2.2 crore", exp: "Runs several F&B outlets", score: 91, outcome: "Qualified. Site visit pencilled for Saturday", tone: "go" },
  { region: "California", capital: "$ 260,000", exp: "Runs an F&B outlet", score: 78, outcome: "Qualified. Call booked with the US lead", tone: "go" },
  { region: "Punjab", capital: "₹1.1 crore", exp: "Retail, any category", score: 58, outcome: "Warm. Follow-up in 3 days, automatic", tone: "warm" },
];

const TICK_MS = 1500;

type Net = { beat: number; sales: Record<string, number>; enq: Enq[]; next: number; cursor: number };

function rand(seed: number) {
  let t = (seed + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function opening(): Net {
  return {
    beat: 0,
    sales: Object.fromEntries(OUTLETS.map((o) => [o.id, o.base])),
    enq: [
      { id: 2, ...ENQUIRIES[1] },
      { id: 1, ...ENQUIRIES[0] },
    ],
    next: 3,
    cursor: 2,
  };
}

function step(n: Net): Net {
  const beat = n.beat + 1;
  const sales = { ...n.sales };
  OUTLETS.forEach((o, i) => {
    sales[o.id] += Math.round(o.rate * (0.4 + rand(beat * 31 + i) * 1.2));
  });
  let { enq, next, cursor } = n;
  if (beat % 4 === 2) {
    enq = [{ id: next, ...ENQUIRIES[cursor % ENQUIRIES.length] }, ...enq].slice(0, 4);
    next += 1;
    cursor += 1;
  }
  return { beat, sales, enq, next, cursor };
}

const money = (cur: string, n: number) => (cur === "₹" ? `₹${Math.round(n).toLocaleString("en-IN")}` : `${cur}${Math.round(n).toLocaleString("en-US")}`);

// For the network total, a sample rate into rupees.
const TO_INR: Record<string, number> = { "₹": 1, $: 86.5, C$: 61.8 };

export default function NetworkBoard() {
  const [net, setNet] = useState<Net>(opening);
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
    const id = window.setInterval(() => setNet(step), TICK_MS);
    return () => window.clearInterval(id);
  }, [live]);

  const total = OUTLETS.reduce((a, o) => a + net.sales[o.id] * TO_INR[o.cur], 0);
  const cups = Math.round(total / 118);
  const avgWaste = OUTLETS.reduce((a, o) => a + o.waste, 0) / OUTLETS.length;
  const best = Math.max(...OUTLETS.map((o) => net.sales[o.id] * TO_INR[o.cur]));
  const clock = 19 * 60 + 5 + net.beat;

  return (
    <section className="nb" ref={root} aria-label="Sample network board">
      <div className="nb-top">
        <div className="nb-title">
          <span className={`nb-live${live ? " is-on" : ""}`} aria-hidden="true" />
          <strong>Network today</strong>
          <span className="nb-sub">10 sample outlets · India, California, Ontario</span>
        </div>
        <span className="nb-clock">
          {String(Math.floor(clock / 60) % 24).padStart(2, "0")}:{String(clock % 60).padStart(2, "0")} IST
        </span>
      </div>

      <dl className="nb-kpis">
        <div>
          <dt>Sales today, all outlets</dt>
          <dd>₹{(total / 100000).toFixed(2)} lakh</dd>
        </div>
        <div>
          <dt>Cups and cones</dt>
          <dd>{cups.toLocaleString("en-IN")}</dd>
        </div>
        <div className="is-flag">
          <dt>Wastage, network</dt>
          <dd>{avgWaste.toFixed(1)}%</dd>
        </div>
        <div>
          <dt>Franchise enquiries, this week</dt>
          <dd>{17 + Math.floor(net.beat / 4)}</dd>
        </div>
      </dl>

      <div className="nb-main">
        <table className="nb-table">
          <thead>
            <tr>
              <th>Outlet</th>
              <th className="num">Sales today</th>
              <th className="nb-hide">Against the best</th>
              <th className="num">Wastage</th>
            </tr>
          </thead>
          <tbody>
            {OUTLETS.map((o) => {
              const s = net.sales[o.id];
              const share = (s * TO_INR[o.cur]) / best;
              const flag = o.id === FLAG;
              return (
                <tr key={o.id} className={flag ? "is-flag" : ""}>
                  <td>
                    <span className="nb-cc">{o.cc}</span>
                    {o.name}
                  </td>
                  <td className="num nb-money">{money(o.cur, s)}</td>
                  <td className="nb-hide">
                    <span className="nb-bar">
                      <span style={{ width: `${Math.round(share * 100)}%` }} />
                    </span>
                  </td>
                  <td className="num">
                    {o.waste.toFixed(1)}%{flag && <em> flagged</em>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        <div className="nb-side">
          <div className="nb-alert">
            <p className="nb-alert-h">Needs attention: Noida</p>
            <p>
              Wastage 9.6% against 3.1% across the network, and 13 days of stock on two slow flavours. Sent to the area
              lead with a transfer to Delhi, outlet 1.
            </p>
          </div>
          <p className="nb-feed-h">Master franchise desk</p>
          <ol className="nb-feed" aria-live="polite">
            {net.enq.map((e) => (
              <li key={e.id} className={`is-${e.tone}`}>
                <div className="nb-feed-top">
                  <strong>{e.region}</strong>
                  <span className="nb-score">{e.score}</span>
                </div>
                <p className="nb-feed-meta">
                  {e.capital} · {e.exp}
                </p>
                <span className="nb-scorebar">
                  <span style={{ width: `${e.score}%` }} />
                </span>
                <p className="nb-feed-out">{e.outcome}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <p className="nb-note">Sample data. Outlets, sales, wastage and enquiries are made up for the demo.</p>
    </section>
  );
}
