"use client";

import { useMemo, useState } from "react";

// Hero for the Just What Works demo: one set of orders, two answers. For five
// sample products, the cost to win a customer and the repeat rate become a
// payback day, a six-month value per customer and a call (scale, hold or fix
// first). Below, one investor snapshot is worked out from the same orders.
// Moving ad spend is a decision, so it waits for the founder's yes.
//
// Every product, price, margin, cost and rate here is invented for the demo.
// The maths is plain on purpose: an expected customer buys once, then repeats
// at the sample repeat rate every reorder interval, up to a cap.

type Sku = {
  id: string;
  name: string;
  price: number;
  margin: number;
  customers: number;
  interval: number;
  maxRepeats: number;
  cost: number;
  repeat: number;
};

const BASE: Sku[] = [
  { id: "p1", name: "Daily essentials", price: 1199, margin: 0.62, customers: 420, interval: 30, maxRepeats: 4, cost: 790, repeat: 41 },
  { id: "p2", name: "Joint support", price: 1499, margin: 0.58, customers: 260, interval: 35, maxRepeats: 3, cost: 1300, repeat: 33 },
  { id: "p3", name: "Sleep and calm", price: 999, margin: 0.64, customers: 310, interval: 30, maxRepeats: 3, cost: 760, repeat: 14 },
  { id: "p4", name: "Gut health", price: 1299, margin: 0.6, customers: 180, interval: 30, maxRepeats: 4, cost: 980, repeat: 46 },
  { id: "p5", name: "Immunity", price: 899, margin: 0.66, customers: 240, interval: 30, maxRepeats: 2, cost: 760, repeat: 10 },
];

const HORIZON = 180;
const SCALE_BY = 45;
const SHIFT = 0.3;

function inr(n: number) {
  const s = String(Math.round(Math.abs(n)));
  const body = s.length > 3 ? `${s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${s.slice(-3)}` : s;
  return `${n < 0 ? "-" : ""}₹${body}`;
}

type Live = Sku & { n: number };

// Expected money kept, per new customer, by day d: the first order's margin
// minus what it cost to win them, plus the repeat orders that have fallen due.
function cum(s: Live, d: number) {
  const unit = s.price * s.margin;
  const due = Math.min(Math.floor(d / s.interval), s.maxRepeats);
  return unit - s.cost + (s.repeat / 100) * due * unit;
}

function payback(f: (d: number) => number) {
  for (let d = 0; d <= HORIZON; d += 1) if (f(d) >= 0) return d;
  return null;
}

function call(day: number | null) {
  if (day === null) return { label: "Fix first", tone: "fix" as const };
  if (day <= SCALE_BY) return { label: "Scale", tone: "scale" as const };
  return { label: "Hold", tone: "hold" as const };
}

function dayText(day: number | null) {
  if (day === null) return "Not within 6 months";
  if (day === 0) return "On the first order";
  return `Day ${day}`;
}

export default function NumbersDesk() {
  const [inputs, setInputs] = useState<Record<string, { cost: number; repeat: number }>>(() =>
    Object.fromEntries(BASE.map((s) => [s.id, { cost: s.cost, repeat: s.repeat }])),
  );
  const [approved, setApproved] = useState(false);

  const rows = useMemo(() => {
    const live: Live[] = BASE.map((s) => ({ ...s, cost: inputs[s.id].cost, repeat: inputs[s.id].repeat, n: s.customers }));
    const value = (s: Live) => cum(s, HORIZON);
    const weak = live.reduce((a, b) => (value(b) < value(a) ? b : a));
    const strong = live.reduce((a, b) => (value(b) > value(a) ? b : a));
    const moved = weak.id === strong.id ? 0 : SHIFT * weak.n * weak.cost;
    const after = live.map((s) => {
      if (!approved || moved === 0) return s;
      if (s.id === weak.id) return { ...s, n: s.n * (1 - SHIFT) };
      if (s.id === strong.id) return { ...s, n: s.n + moved / s.cost };
      return s;
    });
    const total = after.reduce((t, s) => t + s.n, 0);
    const spend = after.reduce((t, s) => t + s.n * s.cost, 0);
    const blendedCost = spend / total;
    const blendedRepeat = after.reduce((t, s) => t + s.n * s.repeat, 0) / total;
    const profit = after.reduce((t, s) => t + s.n * value(s), 0);
    const day = payback((d) => after.reduce((t, s) => t + s.n * cum(s, d), 0));
    return {
      live,
      after,
      weak,
      strong,
      moved,
      snapshot: { total, spend, blendedCost, blendedRepeat, perCustomer: profit / total, profit, day },
    };
  }, [inputs, approved]);

  const { live, after, weak, strong, moved, snapshot } = rows;
  const canShift = moved > 0;

  const set = (id: string, key: "cost" | "repeat", v: number) =>
    setInputs((prev) => ({ ...prev, [id]: { ...prev[id], [key]: v } }));
  const reset = () => {
    setInputs(Object.fromEntries(BASE.map((s) => [s.id, { cost: s.cost, repeat: s.repeat }])));
    setApproved(false);
  };

  return (
    <section className="nd" aria-label="Sample numbers desk">
      <div className="nd-top">
        <div className="nd-title">
          <span className="nd-dot" aria-hidden="true" />
          <strong>Numbers desk</strong>
          <span className="nd-sub">five products, one set of orders</span>
        </div>
        <button type="button" className="nd-reset" onClick={reset}>
          Reset
        </button>
      </div>

      <p className="nd-hint">
        Move the two sliders on any product. The call on each product and the investor view below change with them.
      </p>

      <ul className="nd-rows">
        {live.map((s) => {
          const day = payback((d) => cum(s, d));
          const c = call(day);
          const v = cum(s, HORIZON);
          const customers = Math.round(after.find((a) => a.id === s.id)?.n ?? s.n);
          return (
            <li key={s.id} className="nd-row">
              <div className="nd-name">
                <span className="nd-pname">{s.name}</span>
                <span className="nd-pmeta">
                  {inr(s.price)} pack, {customers} new customers a month
                </span>
              </div>
              <label className="nd-slide">
                <span>
                  Cost to win a customer <b>{inr(s.cost)}</b>
                </span>
                <input
                  type="range"
                  min={400}
                  max={1600}
                  step={10}
                  value={s.cost}
                  onChange={(e) => set(s.id, "cost", Number(e.target.value))}
                  aria-label={`${s.name}: cost to win a customer`}
                />
              </label>
              <label className="nd-slide">
                <span>
                  Repeat rate <b>{s.repeat}%</b>
                </span>
                <input
                  type="range"
                  min={0}
                  max={60}
                  step={1}
                  value={s.repeat}
                  onChange={(e) => set(s.id, "repeat", Number(e.target.value))}
                  aria-label={`${s.name}: repeat rate`}
                />
              </label>
              <dl className="nd-out">
                <div>
                  <dt>Pays back</dt>
                  <dd>{dayText(day)}</dd>
                </div>
                <div>
                  <dt>Profit per customer after 6 months</dt>
                  <dd className={v < 0 ? "is-neg" : ""}>{v < 0 ? `Loses ${inr(-v)}` : inr(v)}</dd>
                </div>
              </dl>
              <span className={`nd-call tone-${c.tone}`}>{c.label}</span>
            </li>
          );
        })}
      </ul>

      <div className={`nd-decide${approved ? " is-done" : ""}`}>
        <div>
          <p className="nd-decide-h">
            {canShift ? (
              <>
                Move {SHIFT * 100}% of the ad spend from <b>{weak.name}</b> to <b>{strong.name}</b>
              </>
            ) : (
              <>Nothing to move with these numbers</>
            )}
          </p>
          <p className="nd-decide-p">
            {canShift
              ? approved
                ? "Approved. The investor view below now shows the new mix. In real life the cost to win a customer rises as a product scales, so the system watches it and stops the move if it does."
                : "The system worked this out from the orders. A spend move waits for your yes before anything changes."
              : "Both products are level, so the system has no move to suggest."}
          </p>
        </div>
        {canShift ? (
          <button type="button" className="nd-yes" onClick={() => setApproved((a) => !a)} aria-pressed={approved}>
            {approved ? "Undo the move" : "Approve the move"}
          </button>
        ) : null}
      </div>

      <div className="nd-snap">
        <p className="nd-snap-h">Investor view, from the same orders{approved && canShift ? " (after the move)" : ""}</p>
        <dl className="nd-stats">
          <div>
            <dt>New customers a month</dt>
            <dd>{Math.round(snapshot.total)}</dd>
          </div>
          <div>
            <dt>Monthly ad spend</dt>
            <dd>{inr(snapshot.spend)}</dd>
          </div>
          <div>
            <dt>Cost to win a customer</dt>
            <dd>{inr(snapshot.blendedCost)}</dd>
          </div>
          <div>
            <dt>Repeat rate</dt>
            <dd>{Math.round(snapshot.blendedRepeat)}%</dd>
          </div>
          <div>
            <dt>Profit per customer after 6 months</dt>
            <dd className={snapshot.perCustomer < 0 ? "is-neg" : ""}>{snapshot.perCustomer < 0 ? `Loses ${inr(-snapshot.perCustomer)}` : inr(snapshot.perCustomer)}</dd>
          </div>
          <div>
            <dt>Pays back</dt>
            <dd>{dayText(snapshot.day)}</dd>
          </div>
        </dl>
        <p className="nd-hint">
          Blended across all five products, weighted by customers. Profit is after the cost of winning each customer, so it adds up from the products above.
        </p>
      </div>
    </section>
  );
}
