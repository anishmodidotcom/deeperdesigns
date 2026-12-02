"use client";

import { useId, useMemo, useState } from "react";

// Lead demo, CJS: the "try it". Three sliders (crude, ocean freight and
// the rupee) move the landed cost of an imported product, and the signal
// compares today's landed cost with the month's average: well below it is
// a buy, well above it is a wait, close to it is buy to need.
//
// Sample data only. Product prices, the duty rate, the clearing charge and
// the month's averages are illustrative, not CJS's or any principal's.

type Product = {
  id: string;
  name: string;
  vertical: string;
  fobUsdT: number;
  crudeBeta: number;
  dutyPct: number;
};

const PRODUCTS: Product[] = [
  { id: "epoxy", name: "Epoxy resin", vertical: "Coatings and adhesives", fobUsdT: 2450, crudeBeta: 0.55, dutyPct: 8.25 },
  { id: "tio2", name: "Titanium dioxide", vertical: "Paints and plastics", fobUsdT: 2900, crudeBeta: 0.2, dutyPct: 8.25 },
  { id: "fatty", name: "Fatty alcohols", vertical: "Home and personal care", fobUsdT: 1850, crudeBeta: 0.35, dutyPct: 8.25 },
];

// The month's average market, used as the baseline.
const BASE = { crude: 72, freight: 1600, fx: 86.5 };
const TONNES_PER_BOX = 20;
const CLEARING_PER_KG = 4.5;
const LOT_KG = 20000;
const BAND = 1.5;

function landed(p: Product, crude: number, freight: number, fx: number) {
  const fob = p.fobUsdT * (1 + p.crudeBeta * (crude / BASE.crude - 1));
  const frt = freight / TONNES_PER_BOX;
  const ins = fob * 0.005;
  const cif = fob + frt + ins;
  const perKg = (cif * (1 + p.dutyPct / 100) * fx) / 1000 + CLEARING_PER_KG;
  return { fob, frt, ins, cif, perKg };
}

const inr = (n: number, d = 2) =>
  `₹${n.toLocaleString("en-IN", { minimumFractionDigits: d, maximumFractionDigits: d })}`;
const lakh = (n: number) => {
  const a = Math.abs(n);
  return a >= 100000 ? `₹${(a / 100000).toFixed(2)} lakh` : `₹${Math.round(a).toLocaleString("en-IN")}`;
};

export default function LandedCost() {
  const [pid, setPid] = useState(PRODUCTS[0].id);
  const [crude, setCrude] = useState(BASE.crude);
  const [freight, setFreight] = useState(BASE.freight);
  const [fx, setFx] = useState(BASE.fx);
  const uid = useId();

  const p = PRODUCTS.find((x) => x.id === pid) ?? PRODUCTS[0];
  const now = useMemo(() => landed(p, crude, freight, fx), [p, crude, freight, fx]);
  const avg = useMemo(() => landed(p, BASE.crude, BASE.freight, BASE.fx), [p]);
  const diffPct = ((now.perKg - avg.perKg) / avg.perKg) * 100;
  const signal = diffPct <= -BAND ? "buy" : diffPct >= BAND ? "wait" : "need";
  const lotDiff = (now.perKg - avg.perKg) * LOT_KG;

  // Which input moved the landed cost most, for the one-line reason.
  const drivers = [
    { name: "crude", d: landed(p, crude, BASE.freight, BASE.fx).perKg - avg.perKg },
    { name: "freight", d: landed(p, BASE.crude, freight, BASE.fx).perKg - avg.perKg },
    { name: "the rupee", d: landed(p, BASE.crude, BASE.freight, fx).perKg - avg.perKg },
  ].sort((a, b) => Math.abs(b.d) - Math.abs(a.d));
  const top = drivers[0];

  const reason =
    Math.abs(top.d) < 0.05
      ? "The market is sitting at the month's average. Buy what you need this month and hold the rest."
      : `Mostly ${top.name}: it moves landed cost ${top.d > 0 ? "up" : "down"} by ${inr(Math.abs(top.d))} a kg against the month's average.`;

  const label = signal === "buy" ? "Buy now" : signal === "wait" ? "Wait" : "Buy to need";
  const sub =
    signal === "buy"
      ? `Landed cost is ${Math.abs(diffPct).toFixed(1)}% under the month's average. Lock the next lot.`
      : signal === "wait"
        ? `Landed cost is ${diffPct.toFixed(1)}% over the month's average. Hold non-urgent volume.`
        : `Within ${BAND}% of the month's average. No reason to position either way.`;

  return (
    <div className="lc">
      <fieldset className="lc-products">
        <legend className="lc-label">Pick a product (sample prices)</legend>
        {PRODUCTS.map((x) => (
          <button
            key={x.id}
            type="button"
            className={x.id === pid ? "lc-chip is-on" : "lc-chip"}
            aria-pressed={x.id === pid}
            onClick={() => setPid(x.id)}
          >
            <span className="lc-chip-name">{x.name}</span>
            <span className="lc-chip-sub">{x.vertical}</span>
          </button>
        ))}
      </fieldset>

      <div className="lc-grid">
        <div className="lc-controls">
          <Slider
            id={`${uid}-crude`}
            label="Crude, Brent"
            unit="USD a barrel"
            min={55}
            max={100}
            step={1}
            value={crude}
            onChange={setCrude}
            fmt={(v) => `$${v}`}
            base={BASE.crude}
          />
          <Slider
            id={`${uid}-frt`}
            label="Ocean freight"
            unit="USD a 20-foot container"
            min={800}
            max={3500}
            step={50}
            value={freight}
            onChange={setFreight}
            fmt={(v) => `$${v.toLocaleString("en-US")}`}
            base={BASE.freight}
          />
          <Slider
            id={`${uid}-fx`}
            label="The rupee"
            unit="INR to one USD"
            min={82}
            max={92}
            step={0.1}
            value={fx}
            onChange={setFx}
            fmt={(v) => `₹${v.toFixed(1)}`}
            base={BASE.fx}
          />
          <button
            type="button"
            className="lc-reset"
            onClick={() => {
              setCrude(BASE.crude);
              setFreight(BASE.freight);
              setFx(BASE.fx);
            }}
          >
            Back to the month's average
          </button>
        </div>

        <div className={`lc-out sig-${signal}`} aria-live="polite">
          <p className="lc-out-label">Landed cost today, {p.name.toLowerCase()}</p>
          <p className="lc-out-big">
            {inr(now.perKg)}
            <span> a kg</span>
          </p>
          <p className="lc-out-avg">
            Month's average {inr(avg.perKg)} a kg ·{" "}
            <strong>
              {diffPct > 0 ? "+" : ""}
              {diffPct.toFixed(1)}%
            </strong>
          </p>

          <div className="lc-signal">
            <span className="lc-signal-flag">{label}</span>
            <p>{sub}</p>
          </div>
          <p className="lc-reason">{reason}</p>
          <p className="lc-lot">
            On a {LOT_KG / 1000}-tonne lot that is {lakh(lotDiff)} {lotDiff > 0 ? "more" : "less"} than buying at the
            month's average.
          </p>

          <dl className="lc-break">
            <div>
              <dt>Price at origin</dt>
              <dd>${Math.round(now.fob).toLocaleString("en-US")} a tonne</dd>
            </div>
            <div>
              <dt>Freight and insurance</dt>
              <dd>${Math.round(now.frt + now.ins).toLocaleString("en-US")} a tonne</dd>
            </div>
            <div>
              <dt>Duty (sample rate)</dt>
              <dd>{p.dutyPct}%</dd>
            </div>
            <div>
              <dt>Port and clearing</dt>
              <dd>{inr(CLEARING_PER_KG)} a kg</dd>
            </div>
          </dl>
        </div>
      </div>
      <p className="lc-note">
        Sample prices, duty rate and averages, for the demo only. The real desk reads your principals' price lists,
        live market feeds and what you actually paid.
      </p>
    </div>
  );
}

function Slider({
  id,
  label,
  unit,
  min,
  max,
  step,
  value,
  onChange,
  fmt,
  base,
}: {
  id: string;
  label: string;
  unit: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (v: number) => void;
  fmt: (v: number) => string;
  base: number;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  const basePct = ((base - min) / (max - min)) * 100;
  return (
    <div className="lc-slider">
      <div className="lc-slider-head">
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id}>{fmt(value)}</output>
      </div>
      <div className="lc-track" style={{ ["--p" as string]: `${pct}%`, ["--b" as string]: `${basePct}%` }}>
        <input
          id={id}
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-describedby={`${id}-u`}
        />
        <span className="lc-base" aria-hidden="true" />
      </div>
      <p className="lc-unit" id={`${id}-u`}>
        {unit} · month's average {fmt(base)}
      </p>
    </div>
  );
}
