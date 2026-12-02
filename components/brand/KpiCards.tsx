// v47: the hero's three floating glass KPI cards (Anish, 2 Dec 2026).
// One big amount read like our own revenue, so the hero now shows the
// three numbers an owner watches, each with a small trend and an up or
// down chip, all marked Sample data. Same glass, shine and float as the
// card it replaces; lime is up, tangerine is down, sky is the accent.
// Shared by the India home and /uae, so both read the same.

import type { CSSProperties } from "react";

type Kpi = {
  label: string;
  value: string;
  unit?: string;
  change: string;
  dir: "up" | "down";
  viz: { kind: "line"; points: number[]; color: string } | { kind: "bars"; points: number[] };
  approval?: string;
};

export const OWNER_KPIS: Kpi[] = [
  {
    label: "Quote to order time",
    value: "2.1",
    unit: "days",
    change: "38%",
    dir: "down",
    viz: { kind: "line", points: [3.4, 3.3, 3.1, 2.9, 2.6, 2.4, 2.1], color: "var(--tangerine)" },
    approval: "Discount 12% on Q-1182",
  },
  {
    label: "Cash collected on time",
    value: "91%",
    change: "12 pts",
    dir: "up",
    viz: { kind: "bars", points: [76, 79, 81, 82, 84, 86, 88, 91] },
  },
  {
    label: "Leads answered within 1 hour",
    value: "96%",
    change: "Up",
    dir: "up",
    viz: { kind: "line", points: [81, 84, 88, 90, 93, 96], color: "var(--sky)" },
  },
];

function Arrow({ dir }: { dir: "up" | "down" }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" style={{ display: "block" }}>
      <path d={dir === "up" ? "M5 1 9 8H1Z" : "M5 9 1 2h8Z"} fill="currentColor" />
    </svg>
  );
}

function Spark({ points, color }: { points: number[]; color: string }) {
  const w = 160;
  const h = 44;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const xy = points.map((p, i) => {
    const x = (i / (points.length - 1)) * (w - 8) + 4;
    const y = h - 6 - ((p - min) / (max - min || 1)) * (h - 12);
    return [x, y] as const;
  });
  const d = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const [lx, ly] = xy[xy.length - 1];
  return (
    <svg className="dd-kpi-viz" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={`${d} L${lx} ${h} L4 ${h} Z`} fill={color} opacity="0.12" />
      <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      <circle cx={lx} cy={ly} r="3.5" fill={color} />
    </svg>
  );
}

function Bars({ points }: { points: number[] }) {
  const max = Math.max(...points);
  const min = Math.min(...points) - 8;
  return (
    <div className="dd-kpi-viz dd-kpi-bars" aria-hidden="true">
      {points.map((p, i) => (
        <span
          key={i}
          style={{
            height: `${Math.round(((p - min) / (max - min)) * 100)}%`,
            background: i === points.length - 1 ? "var(--lime)" : `#ffffff${["26", "2b", "30", "36", "3b", "40", "45"][i] ?? "45"}`,
          }}
        />
      ))}
    </div>
  );
}

function Card({ k, className, style }: { k: Kpi; className: string; style: CSSProperties }) {
  return (
    <div className={`dd-glass dd-shine dd-kpi ${className}`} style={style}>
      <div className="dd-kpi-head">
        <span className="dd-label-sm">{k.label}</span>
        <span className="dd-label-sm dd-sample">Sample data</span>
      </div>
      <div className="dd-kpi-row">
        <div className="dd-kpi-value">
          {k.value}
          {k.unit ? <span className="dd-kpi-unit">{k.unit}</span> : null}
        </div>
        <span className={`dd-kpi-chip is-${k.dir}`}>
          <Arrow dir={k.dir} />
          {k.change === "Up" ? (
            "Up"
          ) : (
            <>
              <span className="sr-only">{k.dir === "up" ? "Up " : "Down "}</span>
              {k.change}
            </>
          )}
        </span>
      </div>
      {k.viz.kind === "line" ? <Spark points={k.viz.points} color={k.viz.color} /> : <Bars points={k.viz.points} />}
      {k.approval ? (
        <div className="dd-glass dd-kpi-approve">
          <span>{k.approval}</span>
          <span className="dd-kpi-approve-chip">Approve</span>
        </div>
      ) : null}
    </div>
  );
}

/** Three staggered floating glass cards, one owner KPI each. */
export default function KpiCards() {
  const [a, b, c] = OWNER_KPIS;
  return (
    <div className="dd-kpis">
      <Card k={a} className="dd-float dd-kpi-a" style={{ ["--r" as string]: "-2.5deg" }} />
      <Card k={b} className="dd-float-2 dd-kpi-b" style={{ ["--r" as string]: "2deg" }} />
      <Card k={c} className="dd-float-3 dd-kpi-c" style={{ ["--r" as string]: "-1.5deg" }} />
    </div>
  );
}
