"use client";

import { useMemo, useState } from "react";
import Charts from "./Charts";
import {
  BIG_DAY,
  BIG_UNITS,
  DAYS,
  type Currency,
  DEFAULTS,
  fmt,
  fmtDelta,
  fmtMoney,
  narrate,
  simulate,
  type Action,
  type Controls,
} from "./sim";

// v38: the forecaster's workbench. Four controls on the left, three
// panels on the right, the system's own notes underneath. Everything
// recomputes on every change; nothing leaves the browser.

const PRESETS: { label: string; controls: Controls }[] = [
  { label: "A quiet quarter", controls: DEFAULTS },
  { label: "A big order lands", controls: { ...DEFAULTS, bigOrder: true } },
  { label: "Supplier two weeks late", controls: { ...DEFAULTS, supplierLate: 14 } },
  { label: "Customers paid faster", controls: { ...DEFAULTS, collectionDays: 30 } },
];

const ACTION_GLYPH: Record<Action["kind"], { label: string; color: string }> = {
  plan: { label: "Plan", color: "#2A9D8F" },
  warn: { label: "Risk", color: "#E5484D" },
  cash: { label: "Cash", color: "#C9921F" },
  price: { label: "Price", color: "#7C6CFF" },
  ok: { label: "Clear", color: "#8A8A94" },
};

function same(a: Controls, b: Controls) {
  return a.pricePct === b.pricePct && a.supplierLate === b.supplierLate && a.bigOrder === b.bigOrder && a.collectionDays === b.collectionDays;
}

export default function Forecaster({ currency = "INR" }: { currency?: Currency }) {
  const [c, setC] = useState<Controls>(DEFAULTS);
  const result = useMemo(() => simulate(c, currency), [c, currency]);
  const base = useMemo(() => simulate(DEFAULTS, currency), [currency]);
  const actions = useMemo(() => narrate(c, result, currency), [c, result, currency]);
  const money = (n: number) => fmtMoney(n, currency);
  const delta = (n: number) => fmtDelta(n, currency);
  const changed = !same(c, DEFAULTS);

  const weeks = useMemo(() => {
    const out: { week: number; sales: number; cover: number; cash: number; lost: number }[] = [];
    for (let w = 0; w < Math.ceil(DAYS / 7); w++) {
      const slice = result.days.slice(w * 7, w * 7 + 7);
      out.push({
        week: w + 1,
        sales: slice.reduce((a, x) => a + x.revenue, 0),
        cover: Math.min(...slice.map((x) => x.coverDays)),
        cash: slice[slice.length - 1].cash,
        lost: slice.reduce((a, x) => a + x.lost, 0),
      });
    }
    return out;
  }, [result]);

  const kpis = [
    { label: "Sales, ninety days", value: money(result.revenue), sub: changed ? `${delta(result.revenue - base.revenue)} vs a quiet quarter` : `${fmt(result.unitsSold)} units` },
    {
      label: "Lowest cash",
      value: money(result.minCash),
      sub: `on day ${result.minCashDay + 1}`,
      tone: result.minCash < 0 ? "warn" : undefined,
    },
    { label: "Days out of stock", value: String(result.stockoutDays), sub: result.stockoutDays > 0 ? `${money(result.lostRevenue)} of demand missed` : "none in the window", tone: result.stockoutDays > 0 ? "warn" : undefined },
    { label: "Cash on day 90", value: money(result.endCash), sub: changed ? `${delta(result.endCash - base.endCash)} vs a quiet quarter` : `${money(result.receivablesAtEnd)} still with customers` },
  ];

  return (
    <div className="fc">
      {/* Presets */}
      <div className="fc-presets" role="group" aria-label="Scenarios">
        {PRESETS.map((p) => {
          const active = same(c, p.controls);
          return (
            <button
              key={p.label}
              type="button"
              aria-pressed={active}
              className={`fc-chip${active ? " is-active" : ""}`}
              onClick={() => setC(p.controls)}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* KPI row */}
      <dl className="fc-kpis">
        {kpis.map((k) => (
          <div key={k.label} className={`fc-kpi${k.tone === "warn" ? " is-warn" : ""}`}>
            <dt>{k.label}</dt>
            <dd>
              <span className="fc-kpi-value">{k.value}</span>
              <span className="fc-kpi-sub">{k.sub}</span>
            </dd>
          </div>
        ))}
      </dl>

      <div className="fc-bench">
        {/* Controls */}
        <div className="fc-controls">
          <Control
            label="Change prices"
            value={`${c.pricePct > 0 ? "+" : ""}${c.pricePct}%`}
            min={-10}
            max={15}
            step={1}
            current={c.pricePct}
            onChange={(v) => setC({ ...c, pricePct: v })}
            hint="Demand gives a little when prices rise. The model knows how much."
          />
          <Control
            label="Supplier runs late by"
            value={c.supplierLate === 0 ? "on time" : `${c.supplierLate} day${c.supplierLate === 1 ? "" : "s"}`}
            min={0}
            max={14}
            step={1}
            current={c.supplierLate}
            onChange={(v) => setC({ ...c, supplierLate: v })}
            hint="A surprise. The planner learns from the first late delivery."
          />
          <div className="fc-control">
            <div className="fc-control-head">
              <label htmlFor="fc-big">A big order lands on day {BIG_DAY + 1}</label>
              <span className="fc-control-value">{c.bigOrder ? `${fmt(BIG_UNITS)} units` : "off"}</span>
            </div>
            <button
              id="fc-big"
              type="button"
              role="switch"
              aria-checked={c.bigOrder}
              className={`fc-switch${c.bigOrder ? " is-on" : ""}`}
              onClick={() => setC({ ...c, bigOrder: !c.bigOrder })}
            >
              <span className="fc-switch-knob" />
            </button>
            <p className="fc-hint">One buyer, about three weeks of normal sales, shipped as stock allows.</p>
          </div>
          <Control
            label="Customers pay in"
            value={`${c.collectionDays} days`}
            min={15}
            max={75}
            step={5}
            current={c.collectionDays}
            onChange={(v) => setC({ ...c, collectionDays: v })}
            hint="Older invoices stay on the old terms. New ones follow this."
          />
          <button type="button" className="fc-reset" onClick={() => setC(DEFAULTS)} disabled={!changed}>
            Reset to a quiet quarter
          </button>
        </div>

        {/* Charts */}
        <div className="fc-plot">
          <Charts result={result} reorderCoverDays={result.reorderCoverDays} currency={currency} />
        </div>
      </div>

      {/* The system's notes */}
      <div className="fc-notes">
        <h3>What the system does with it</h3>
        <ol>
          {actions.map((a, i) => {
            const g = ACTION_GLYPH[a.kind];
            const [who, ...rest] = a.text.split(". ");
            return (
              <li key={`${i}-${a.text.slice(0, 24)}`}>
                <span className="fc-note-tag" style={{ borderColor: g.color, color: g.color }}>
                  {g.label}
                </span>
                <p>
                  <strong>{who}.</strong> {rest.join(". ")}
                </p>
              </li>
            );
          })}
        </ol>
      </div>

      <details className="fc-table">
        <summary>The same ninety days as a table</summary>
        <table>
          <thead>
            <tr>
              <th>Week</th>
              <th>Sales</th>
              <th>Lowest stock cover</th>
              <th>Demand missed</th>
              <th>Cash at week end</th>
            </tr>
          </thead>
          <tbody>
            {weeks.map((w) => (
              <tr key={w.week}>
                <td>{w.week}</td>
                <td>{money(w.sales)}</td>
                <td>{w.cover < 0.5 ? "none" : `${w.cover.toFixed(0)} days`}</td>
                <td>{w.lost > 0 ? `${fmt(w.lost)} units` : "none"}</td>
                <td>{money(w.cash)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <style>{`
        .fc { display: flex; flex-direction: column; gap: 24px; }
        .fc-presets { display: flex; flex-wrap: wrap; gap: 8px; }
        .fc-chip {
          padding: 8px 14px;
          border-radius: 999px;
          font-size: 13px;
          border: 1px solid var(--border-strong);
          color: var(--fg-muted);
          background: transparent;
          transition: border-color 200ms, color 200ms, background 200ms;
        }
        .fc-chip:hover { color: var(--fg); border-color: rgba(255,255,255,0.3); }
        .fc-chip.is-active { background: #C9921F; border-color: #C9921F; color: #0B0A10; }

        .fc-kpis {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--border);
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          margin: 0;
        }
        .fc-kpi { background: var(--bg-elev); padding: 18px 20px; }
        .fc-kpi dt { font-size: 12px; color: var(--fg-muted); margin: 0 0 8px; }
        .fc-kpi dd { margin: 0; display: flex; flex-direction: column; gap: 4px; }
        .fc-kpi-value { font-size: 28px; font-weight: 500; letter-spacing: -0.02em; line-height: 1; color: var(--fg); }
        .fc-kpi-sub { font-size: 12px; color: var(--fg-dim); }
        .fc-kpi.is-warn .fc-kpi-value { color: #F2A3A6; }

        .fc-bench {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 28px;
          align-items: start;
          padding: 24px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--bg-elev);
        }
        .fc-controls { display: flex; flex-direction: column; gap: 22px; }
        .fc-control { display: flex; flex-direction: column; gap: 10px; }
        .fc-control-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
        .fc-control-head label { font-size: 14px; color: var(--fg); }
        .fc-control-value {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 12px;
          color: #C9921F;
          white-space: nowrap;
        }
        .fc-hint { font-size: 12px; line-height: 1.45; color: var(--fg-dim); margin: 0; }
        .fc-range {
          width: 100%;
          accent-color: #C9921F;
          height: 24px;
          margin: 0;
          cursor: pointer;
        }
        .fc-switch {
          position: relative;
          width: 44px;
          height: 24px;
          border-radius: 999px;
          border: 1px solid var(--border-strong);
          background: transparent;
          transition: background 200ms, border-color 200ms;
        }
        .fc-switch.is-on { background: #C9921F; border-color: #C9921F; }
        .fc-switch-knob {
          position: absolute;
          top: 3px;
          left: 3px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--fg);
          transition: transform 200ms;
        }
        .fc-switch.is-on .fc-switch-knob { transform: translateX(20px); background: #0B0A10; }
        .fc-reset {
          align-self: flex-start;
          font-size: 13px;
          color: var(--accent);
          background: none;
          border: 0;
          padding: 4px 0;
        }
        .fc-reset:disabled { color: var(--fg-dim); }
        .fc-plot { min-width: 0; }

        .fc-notes h3 { font-size: 20px; font-weight: 500; letter-spacing: -0.01em; margin: 0 0 16px; }
        .fc-notes ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
        .fc-notes li {
          display: grid;
          grid-template-columns: 56px 1fr;
          gap: 14px;
          padding: 12px 0;
          border-top: 1px solid var(--border);
          align-items: start;
        }
        .fc-notes li:last-child { border-bottom: 1px solid var(--border); }
        .fc-notes p { margin: 0; font-size: 15px; line-height: 1.55; color: var(--fg-muted); }
        .fc-notes strong { color: var(--fg); font-weight: 500; }
        .fc-note-tag {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          border: 1px solid;
          border-radius: 4px;
          padding: 3px 6px;
          text-align: center;
          margin-top: 2px;
        }

        .fc-table summary { cursor: pointer; font-size: 14px; color: var(--fg-muted); padding: 8px 0; }
        .fc-table table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; font-variant-numeric: tabular-nums; }
        .fc-table th { text-align: left; font-weight: 500; color: var(--fg-muted); padding: 8px 10px; border-bottom: 1px solid var(--border-strong); }
        .fc-table td { padding: 8px 10px; border-bottom: 1px solid var(--border); color: var(--fg); }

        @media (max-width: 1023px) {
          .fc-kpis { grid-template-columns: repeat(2, 1fr); }
          .fc-bench { grid-template-columns: 1fr; }
        }
        @media (max-width: 639px) {
          .fc-kpi-value { font-size: 22px; }
          .fc-bench { padding: 16px; }
          .fc-notes li { grid-template-columns: 1fr; gap: 6px; }
          .fc-note-tag { justify-self: start; }
          .fc-table { overflow-x: auto; }
        }
      `}</style>
    </div>
  );
}

function Control({
  label,
  value,
  min,
  max,
  step,
  current,
  onChange,
  hint,
}: {
  label: string;
  value: string;
  min: number;
  max: number;
  step: number;
  current: number;
  onChange: (v: number) => void;
  hint: string;
}) {
  const id = `fc-${label.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <div className="fc-control">
      <div className="fc-control-head">
        <label htmlFor={id}>{label}</label>
        <span className="fc-control-value">{value}</span>
      </div>
      <input
        id={id}
        className="fc-range"
        type="range"
        min={min}
        max={max}
        step={step}
        value={current}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <p className="fc-hint">{hint}</p>
    </div>
  );
}
