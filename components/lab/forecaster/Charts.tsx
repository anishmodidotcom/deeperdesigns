"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { type Currency, DAYS, fmtMoney, INR_PER_AED, type SimEvent, type SimResult } from "./sim";

// v38: the forecaster's three small multiples on one shared day axis.
// Sales, stock cover and cash are three measures with three scales, so
// they get three panels, never one axis. One crosshair runs through all
// three; the tooltip reads every panel at the hovered day and lists what
// happened that day. Keyboard moves the crosshair with the arrow keys.

const W = 760;
const ML = 52;
const MR = 14;
const PANEL_H = 128;
const PANEL_GAP = 34;
const PLOT_W = W - ML - MR;
const X_AXIS_H = 26;

export const SERIES = {
  sales: "#B1EF4A",
  stock: "#2A9D8F",
  cash: "#C9921F",
} as const;

const INK = "#E8E6E1";
const MUTED = "#8A8A94";
const GRID = "rgba(255,255,255,0.08)";
const WARN = "#E5484D";

type Props = {
  result: SimResult;
  reorderCoverDays: number;
  currency?: Currency;
};

// A scale with round steps: the step is 1, 2, 2.5 or 5 times a power of
// ten, chosen so the range needs at most `maxTicks` intervals.
function niceScale(lo: number, hi: number, maxTicks = 4): { min: number; max: number; ticks: number[] } {
  const span = Math.max(hi - Math.min(lo, 0), 1);
  const rough = span / maxTicks;
  const p = 10 ** Math.floor(Math.log10(rough));
  const n = rough / p;
  const step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p;
  const min = lo < 0 ? -Math.ceil(-lo / step) * step : 0;
  const max = Math.max(Math.ceil(hi / step) * step, min + step);
  const ticks: number[] = [];
  for (let t = min; t <= max + step / 2; t += step) ticks.push(Math.round(t * 1e6) / 1e6);
  return { min, max, ticks };
}

// Axis ticks. Rupee ticks keep the lakh and crore notation; dirham ticks
// drop the currency code (the panel title and tooltip carry it) so they
// fit the axis gutter.
function compactMoney(n: number, cur: Currency): string {
  if (cur === "INR") return n === 0 ? "₹0" : fmtMoney(n, "INR");
  const v = n / INR_PER_AED;
  if (v === 0) return "0";
  const sign = v < 0 ? "-" : "";
  const a = Math.abs(v);
  if (a >= 1e6) return `${sign}${(a / 1e6).toFixed(a >= 1e7 ? 0 : 1).replace(/\.0$/, "")}M`;
  if (a >= 1e3) return `${sign}${Math.round(a / 1e3)}K`;
  return `${sign}${Math.round(a)}`;
}

// A nice scale chosen in the display currency, returned in rupees so the
// rest of the chart keeps one unit for positioning.
function niceScaleIn(lo: number, hi: number, maxTicks: number, cur: Currency) {
  const div = cur === "AED" ? INR_PER_AED : 1;
  const s = niceScale(lo / div, hi / div, maxTicks);
  return { min: s.min * div, max: s.max * div, ticks: s.ticks.map((t) => t * div) };
}

export default function Charts({ result, reorderCoverDays, currency = "INR" }: Props) {
  const money = (n: number) => fmtMoney(n, currency);
  const tickMoney = (n: number) => compactMoney(n, currency);
  const [hover, setHover] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const days = result.days;
  const xFor = (d: number) => ML + ((d + 0.5) / DAYS) * PLOT_W;
  const bandW = PLOT_W / DAYS;

  // Panel scales.
  const salesScale = useMemo(() => niceScaleIn(0, Math.max(...days.map((x) => x.revenue)), 3, currency), [days, currency]);
  const coverScale = useMemo(
    () => niceScale(0, Math.max(reorderCoverDays, ...days.map((x) => x.coverDays)) * 1.05, 3),
    [days, reorderCoverDays],
  );
  const cashScale = useMemo(
    () => niceScaleIn(Math.min(0, ...days.map((x) => x.cash)), Math.max(...days.map((x) => x.cash)), 4, currency),
    [days, currency],
  );
  const salesMax = salesScale.max;
  const coverMax = coverScale.max;
  const cashMax = cashScale.max;
  const cashMin = cashScale.min;

  const top = (i: number) => i * (PANEL_H + PANEL_GAP) + 18;
  const yIn = (i: number, v: number, lo: number, hi: number) => top(i) + PANEL_H - ((v - lo) / (hi - lo)) * PANEL_H;

  const H = top(2) + PANEL_H + X_AXIS_H + 8;

  // Paths. Ninety points each; cheap enough to rebuild on every render.
  const coverPath = days
    .map((x, i) => `${i === 0 ? "M" : "L"} ${xFor(i).toFixed(1)} ${yIn(1, Math.min(x.coverDays, coverMax), 0, coverMax).toFixed(1)}`)
    .join(" ");
  const cashLine = days
    .map((x, i) => `${i === 0 ? "M" : "L"} ${xFor(i).toFixed(1)} ${yIn(2, x.cash, cashMin, cashMax).toFixed(1)}`)
    .join(" ");
  const zeroY = yIn(2, 0, cashMin, cashMax);
  const cashArea = `${cashLine} L ${xFor(DAYS - 1).toFixed(1)} ${zeroY.toFixed(1)} L ${xFor(0).toFixed(1)} ${zeroY.toFixed(1)} Z`;

  const eventsByDay = useMemo(() => {
    const m = new Map<number, SimEvent[]>();
    for (const e of result.events) {
      const list = m.get(e.day) ?? [];
      list.push(e);
      m.set(e.day, list);
    }
    return m;
  }, [result.events]);

  const dayFromClientX = useCallback((clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const rect = svg.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * W;
    const d = Math.floor(((x - ML) / PLOT_W) * DAYS);
    if (d < 0 || d >= DAYS) return null;
    return d;
  }, []);

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = dayFromClientX(e.clientX);
    setHover(d);
  };

  const onKey = (e: React.KeyboardEvent<SVGSVGElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setHover((h) => Math.min(DAYS - 1, (h ?? -1) + 1));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setHover((h) => Math.max(0, (h ?? DAYS) - 1));
    } else if (e.key === "Escape") {
      setHover(null);
    }
  };

  const hv = hover !== null ? days[hover] : null;
  const hvEvents = hover !== null ? (eventsByDay.get(hover) ?? []) : [];

  // Tooltip placement in SVG units, flipped on the right half.
  const tipX = hover !== null ? (xFor(hover) > W * 0.6 ? xFor(hover) - 250 : xFor(hover) + 14) : 0;

  const stockoutRanges = useMemo(() => {
    const out: [number, number][] = [];
    let start: number | null = null;
    days.forEach((x, i) => {
      if (x.lost > 0 && start === null) start = i;
      if (x.lost === 0 && start !== null) {
        out.push([start, i - 1]);
        start = null;
      }
    });
    if (start !== null) out.push([start, DAYS - 1]);
    return out;
  }, [days]);

  const panelTitle = (i: number, label: string, color: string) => (
    <g transform={`translate(${ML} ${top(i) - 8})`}>
      <rect x="0" y="-9" width="10" height="10" rx="2" fill={color} />
      <text x="16" y="0" fontSize="12" fill={INK} fontFamily="var(--font-geist-sans), system-ui, sans-serif">
        {label}
      </text>
    </g>
  );

  const gridFor = (i: number, lo: number, hi: number, tickValues: number[], fmtTick: (v: number) => string) =>
    tickValues.map((t) => {
      const y = yIn(i, t, lo, hi);
      return (
        <g key={`${i}-${t}`}>
          <line x1={ML} x2={W - MR} y1={y} y2={y} stroke={GRID} strokeWidth="1" />
          <text x={ML - 8} y={y + 3.5} fontSize="10" textAnchor="end" fill={MUTED} fontFamily="var(--font-geist-mono), ui-monospace, monospace">
            {fmtTick(t)}
          </text>
        </g>
      );
    });

  return (
    <div className="fc-charts">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        role="application"
        aria-roledescription="interactive chart"
        aria-label="Ninety-day forecast: sales per day, stock cover in days, and cash in the bank. Use the left and right arrow keys to read a day."
        // biome-ignore lint/a11y/noNoninteractiveTabindex: the chart is operable, arrow keys move the crosshair, and the table below carries every value
        tabIndex={0}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
        onKeyDown={onKey}
        className="fc-svg"
        style={{ display: "block", touchAction: "pan-y" }}
      >
        {/* Stock-out wash, drawn first so marks sit above it. */}
        {stockoutRanges.map(([a, b]) => (
          <rect
            key={`so-${a}`}
            x={xFor(a) - bandW / 2}
            y={top(1)}
            width={(b - a + 1) * bandW}
            height={PANEL_H}
            fill={WARN}
            opacity="0.12"
          />
        ))}

        {/* Panel 1: sales per day, bars. */}
        {panelTitle(0, currency === "AED" ? "Sales per day, AED" : "Sales per day", SERIES.sales)}
        {gridFor(0, 0, salesMax, salesScale.ticks, tickMoney)}
        {days.map((x, i) => {
          const h = (x.revenue / salesMax) * PANEL_H;
          const bw = Math.max(2, bandW - 2);
          const y = top(0) + PANEL_H - h;
          return (
            <rect
              key={`b-${i}`}
              x={xFor(i) - bw / 2}
              y={y}
              width={bw}
              height={h}
              rx={Math.min(2, bw / 2)}
              fill={SERIES.sales}
              opacity={hover === null || hover === i ? 1 : 0.55}
            />
          );
        })}

        {/* Panel 2: stock cover, line, with the reorder hairline. */}
        {panelTitle(1, "Stock cover, in days of sales", SERIES.stock)}
        {gridFor(1, 0, coverMax, coverScale.ticks, (v) => `${Math.round(v)}d`)}
        <line
          x1={ML}
          x2={W - MR}
          y1={yIn(1, reorderCoverDays, 0, coverMax)}
          y2={yIn(1, reorderCoverDays, 0, coverMax)}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="1"
        />
        <text
          x={ML + 6}
          y={yIn(1, reorderCoverDays, 0, coverMax) - 5}
          fontSize="10"
          textAnchor="start"
          fill={MUTED}
          fontFamily="var(--font-geist-mono), ui-monospace, monospace"
        >
          reorder point
        </text>
        <path d={coverPath} fill="none" stroke={SERIES.stock} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {result.events
          .filter((e) => e.kind === "delivery")
          .map((e) => (
            <g key={`dl-${e.day}`} transform={`translate(${xFor(e.day)} ${top(1) + PANEL_H + 9})`}>
              <path d="M -4 4 L 0 -3 L 4 4 Z" fill={SERIES.stock} />
              <title>{e.text}</title>
            </g>
          ))}
        {stockoutRanges.map(([a, b]) => (
          <text
            key={`sol-${a}`}
            x={xFor(a) - bandW / 2 + 4}
            y={top(1) + 12}
            fontSize="10"
            fill={INK}
            fontFamily="var(--font-geist-mono), ui-monospace, monospace"
          >
            {b - a + 1 > 2 ? "stock-out" : ""}
          </text>
        ))}

        {/* Panel 3: cash, area. */}
        {panelTitle(2, currency === "AED" ? "Cash in the bank, AED" : "Cash in the bank", SERIES.cash)}
        {gridFor(2, cashMin, cashMax, cashScale.ticks, tickMoney)}
        {cashMin < 0 ? <line x1={ML} x2={W - MR} y1={zeroY} y2={zeroY} stroke="rgba(255,255,255,0.35)" strokeWidth="1" /> : null}
        <path d={cashArea} fill={SERIES.cash} opacity="0.12" />
        <path d={cashLine} fill="none" stroke={SERIES.cash} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {result.events
          .filter((e) => e.kind === "payroll" || e.kind === "due" || e.kind === "paid")
          .map((e) => (
            <g key={`pm-${e.kind}-${e.day}`} transform={`translate(${xFor(e.day)} ${top(2) + PANEL_H + 9})`}>
              {e.kind === "paid" ? (
                <circle r="3.5" fill={SERIES.cash} />
              ) : (
                <rect x="-1" y="-4" width="2" height="8" fill={MUTED} />
              )}
              <title>{e.text}</title>
            </g>
          ))}
        {/* Lowest cash marker. */}
        <g transform={`translate(${xFor(result.minCashDay)} ${yIn(2, result.minCash, cashMin, cashMax)})`}>
          <circle r="5" fill="#0B0A10" />
          <circle r="3.5" fill={result.minCash < 0 ? WARN : SERIES.cash} />
        </g>

        {/* Big order marker on the sales panel. */}
        {result.events
          .filter((e) => e.kind === "big")
          .map((e) => (
            <g key={`big-${e.day}`} transform={`translate(${xFor(e.day)} ${top(0) + PANEL_H + 9})`}>
              <path d="M 0 -6 L 5 0 L 0 6 L -5 0 Z" fill={SERIES.sales} />
              <title>{e.text}</title>
            </g>
          ))}

        {/* Shared x axis. */}
        {[1, 15, 30, 45, 60, 75, 90].map((d) => (
          <text
            key={`x-${d}`}
            x={xFor(d - 1)}
            y={H - 6}
            fontSize="10"
            textAnchor="middle"
            fill={MUTED}
            fontFamily="var(--font-geist-mono), ui-monospace, monospace"
          >
            {d === 1 ? "day 1" : `${d}`}
          </text>
        ))}

        {/* Crosshair. */}
        {hover !== null && hv ? (
          <g pointerEvents="none">
            <line x1={xFor(hover)} x2={xFor(hover)} y1={top(0)} y2={top(2) + PANEL_H} stroke="rgba(255,255,255,0.45)" strokeWidth="1" />
            <circle cx={xFor(hover)} cy={yIn(1, Math.min(hv.coverDays, coverMax), 0, coverMax)} r="5" fill="#0B0A10" />
            <circle cx={xFor(hover)} cy={yIn(1, Math.min(hv.coverDays, coverMax), 0, coverMax)} r="3.5" fill={SERIES.stock} />
            <circle cx={xFor(hover)} cy={yIn(2, hv.cash, cashMin, cashMax)} r="5" fill="#0B0A10" />
            <circle cx={xFor(hover)} cy={yIn(2, hv.cash, cashMin, cashMax)} r="3.5" fill={SERIES.cash} />
            <foreignObject x={tipX} y={top(0)} width="236" height={PANEL_H * 2 + PANEL_GAP}>
              <div className="fc-tip">
                <div className="fc-tip-day">Day {hover + 1}</div>
                <div className="fc-tip-row"><span style={{ background: SERIES.sales }} />Sales <b>{money(hv.revenue)}</b></div>
                <div className="fc-tip-row"><span style={{ background: SERIES.stock }} />Stock cover <b>{hv.coverDays < 0.5 ? "none" : `${hv.coverDays.toFixed(0)} days`}</b></div>
                <div className="fc-tip-row"><span style={{ background: SERIES.cash }} />Cash <b>{money(hv.cash)}</b></div>
                {hv.lost > 0 ? <div className="fc-tip-note">Missed {money(hv.lost * result.unitPrice)} of demand</div> : null}
                {hvEvents.slice(0, 3).map((e) => (
                  <div key={e.text} className="fc-tip-note">{e.text.replace(/^Day \d+: /, "")}</div>
                ))}
              </div>
            </foreignObject>
          </g>
        ) : null}
      </svg>

      <style>{`
        .fc-charts { position: relative; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
        .fc-charts::-webkit-scrollbar { display: none; }
        .fc-charts svg { min-width: 100%; }
        @media (max-width: 639px) {
          .fc-charts svg { min-width: 640px; }
        }
        .fc-svg:focus { outline: none; }
        .fc-svg:focus-visible { outline: 2px solid #B1EF4A; outline-offset: 4px; border-radius: 6px; }
        .fc-tip {
          font-family: var(--font-geist-sans), system-ui, sans-serif;
          font-size: 11px;
          line-height: 1.35;
          color: #E8E6E1;
          background: rgba(17, 17, 20, 0.96);
          border: 1px solid rgba(255,255,255,0.14);
          border-radius: 8px;
          padding: 8px 10px;
          width: max-content;
          max-width: 232px;
        }
        .fc-tip-day {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #8A8A94;
          margin-bottom: 4px;
        }
        .fc-tip-row { display: flex; align-items: center; gap: 6px; white-space: nowrap; }
        .fc-tip-row span { width: 8px; height: 8px; border-radius: 2px; display: inline-block; flex: none; }
        .fc-tip-row b { margin-left: auto; padding-left: 10px; font-weight: 600; font-variant-numeric: tabular-nums; }
        .fc-tip-note { margin-top: 4px; color: #B8B6B1; }
      `}</style>
    </div>
  );
}
