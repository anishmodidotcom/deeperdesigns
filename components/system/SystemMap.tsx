"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

// v40: the system map. "One system, many agents" as a moving picture.
//
// Work leaves the tools a business already runs, passes through named
// agents inside one system (sometimes handed from one agent to the
// next), and lands with the person who needs it. Anything above the
// owner's limit stops and waits. Every action is written to the control
// tower log under the map, which is the "every agent, every action, every
// approval, on one screen" line made literal.
//
// One clock drives everything: a route launches every GAP ms, its packet
// is a SMIL animateMotion started with beginElement(), and the node
// highlights and the log line are timed from the same geometry. The clock
// only runs while the map is on screen and the tab is visible, and never
// under prefers-reduced-motion, where the still map and a filled log are
// the whole story. Two layouts are drawn, wide and narrow, and CSS shows
// one; the narrow one stacks tools, system and people top to bottom so a
// phone never scrolls sideways.

export type MapNode = { id: string; label: string; sub?: string };

export type MapRoute = {
  from: string;
  // One agent, or two when the first hands the work to the second.
  via: [string] | [string, string];
  to: string;
  // What the control tower log says happened.
  action: string;
  status: "done" | "waiting" | "flagged";
};

type Props = {
  tools: MapNode[];
  agents: MapNode[];
  people: MapNode[];
  routes: MapRoute[];
  title: string;
  systemLabel?: string;
  towerNote?: string;
  // v40: lead demos restyle the map. Any --sm-* variable can be set here
  // (accent, gold, ok, node, text and so on), and the two column captions
  // and the tower name can be renamed for the business.
  vars?: Record<string, string>;
  captions?: [string, string];
  towerName?: string;
};

type Pt = [number, number];
type Rect = { x: number; y: number; w: number; h: number };
type Seg = { p0: Pt; p1?: Pt; p2?: Pt; p3: Pt; hidden?: boolean };
type Layout = {
  W: number;
  H: number;
  dir: "h" | "v";
  speed: number;
  frame: Rect;
  rects: Map<string, Rect>;
  kinds: Map<string, "tool" | "agent" | "person">;
  captions: { x: number; y: number; text: string; anchor: "start" | "middle" | "end" }[];
  frameLabel: Pt;
};

const GAP = 1500;
const STATUS_TEXT = { done: "Done", waiting: "Waiting for you", flagged: "Flagged" } as const;

function wideLayout(tools: MapNode[], agents: MapNode[], people: MapNode[], caps: [string, string]): Layout {
  const top = 34;
  const tH = 52, tG = 14, tW = 196;
  const aH = 40, aG = 10, aW = 300;
  const pH = 64, pG = 18, pW = 196;
  const fPadT = 46, fPadB = 22, fX = 300, fW = 400;
  const toolsH = tools.length * tH + (tools.length - 1) * tG;
  const frameH = fPadT + agents.length * aH + (agents.length - 1) * aG + fPadB;
  const peopleH = people.length * pH + (people.length - 1) * pG;
  const inner = Math.max(toolsH, frameH, peopleH);
  const H = top + inner + 8;
  const rects = new Map<string, Rect>();
  const kinds = new Map<string, "tool" | "agent" | "person">();
  const tTop = top + (inner - toolsH) / 2;
  tools.forEach((n, i) => {
    rects.set(n.id, { x: 0, y: tTop + i * (tH + tG), w: tW, h: tH });
    kinds.set(n.id, "tool");
  });
  const fTop = top + (inner - frameH) / 2;
  const frame = { x: fX, y: fTop, w: fW, h: frameH };
  agents.forEach((n, i) => {
    rects.set(n.id, { x: fX + (fW - aW) / 2, y: fTop + fPadT + i * (aH + aG), w: aW, h: aH });
    kinds.set(n.id, "agent");
  });
  const pTop = top + (inner - peopleH) / 2;
  people.forEach((n, i) => {
    rects.set(n.id, { x: 1000 - pW, y: pTop + i * (pH + pG), w: pW, h: pH });
    kinds.set(n.id, "person");
  });
  return {
    W: 1000,
    H,
    dir: "h",
    speed: 330,
    frame,
    rects,
    kinds,
    captions: [
      { x: 0, y: 14, text: caps[0], anchor: "start" },
      { x: 1000, y: 14, text: caps[1], anchor: "end" },
    ],
    frameLabel: [fX + (fW - aW) / 2, fTop + 28],
  };
}

function narrowLayout(tools: MapNode[], agents: MapNode[], people: MapNode[], caps: [string, string]): Layout {
  const W = 360;
  const rects = new Map<string, Rect>();
  const kinds = new Map<string, "tool" | "agent" | "person">();
  const tTop = 24, tH = 44, tG = 10, tW = 172;
  tools.forEach((n, i) => {
    const c = i % 2, r = Math.floor(i / 2);
    rects.set(n.id, { x: c ? W - tW : 0, y: tTop + r * (tH + tG), w: tW, h: tH });
    kinds.set(n.id, "tool");
  });
  const tRows = Math.ceil(tools.length / 2);
  const toolsBottom = tTop + tRows * tH + (tRows - 1) * tG;
  const fTop = toolsBottom + 46;
  const fPadT = 40, fPadB = 14, aH = 36, aG = 10, aW = 164;
  const aRows = Math.ceil(agents.length / 2);
  const frameH = fPadT + aRows * aH + (aRows - 1) * aG + fPadB;
  agents.forEach((n, i) => {
    const c = i % 2, r = Math.floor(i / 2);
    rects.set(n.id, { x: c ? W - 12 - aW : 12, y: fTop + fPadT + r * (aH + aG), w: aW, h: aH });
    kinds.set(n.id, "agent");
  });
  const pTop = fTop + frameH + 46;
  // Up to three people sit in one row; four or more wrap into two columns.
  const pCols = people.length <= 3 ? people.length : 2;
  const pW = pCols === 2 ? 172 : 112;
  const pH = pCols === 2 ? 50 : 56;
  const pRows = Math.ceil(people.length / pCols);
  const pGap = pCols > 1 ? (W - pCols * pW) / (pCols - 1) : 0;
  people.forEach((n, i) => {
    const c = i % pCols, r = Math.floor(i / pCols);
    rects.set(n.id, { x: c * (pW + pGap), y: pTop + r * (pH + 10), w: pW, h: pH });
    kinds.set(n.id, "person");
  });
  return {
    W,
    H: pTop + pRows * pH + (pRows - 1) * 10 + 4,
    dir: "v",
    speed: 230,
    frame: { x: 0, y: fTop, w: W, h: frameH },
    rects,
    kinds,
    captions: [
      { x: 0, y: 12, text: caps[0], anchor: "start" },
      { x: 0, y: pTop - 12, text: caps[1], anchor: "start" },
    ],
    frameLabel: [14, fTop + 25],
  };
}

const outPt = (r: Rect, dir: "h" | "v"): Pt => (dir === "h" ? [r.x + r.w, r.y + r.h / 2] : [r.x + r.w / 2, r.y + r.h]);
const inPt = (r: Rect, dir: "h" | "v"): Pt => (dir === "h" ? [r.x, r.y + r.h / 2] : [r.x + r.w / 2, r.y]);
const mid = (r: Rect): Pt => [r.x + r.w / 2, r.y + r.h / 2];

function curve(a: Pt, b: Pt, dir: "h" | "v"): Seg {
  if (dir === "h") {
    const dx = (b[0] - a[0]) / 2;
    return { p0: a, p1: [a[0] + dx, a[1]], p2: [b[0] - dx, b[1]], p3: b };
  }
  const dy = Math.max(18, (b[1] - a[1]) / 2);
  return { p0: a, p1: [a[0], a[1] + dy], p2: [b[0], b[1] - dy], p3: b };
}

// Rounded so the server and the browser print the same path text, which
// keeps hydration quiet.
const r1 = (n: number) => Math.round(n * 10) / 10;

function segD(s: Seg, first: boolean): string {
  const m = first ? `M ${r1(s.p0[0])} ${r1(s.p0[1])} ` : "";
  if (s.p1 && s.p2)
    return `${m}C ${r1(s.p1[0])} ${r1(s.p1[1])}, ${r1(s.p2[0])} ${r1(s.p2[1])}, ${r1(s.p3[0])} ${r1(s.p3[1])}`;
  return `${m}L ${r1(s.p3[0])} ${r1(s.p3[1])}`;
}

function segLen(s: Seg): number {
  if (!s.p1 || !s.p2) return Math.hypot(s.p3[0] - s.p0[0], s.p3[1] - s.p0[1]);
  let len = 0;
  let prev = s.p0;
  for (let i = 1; i <= 24; i += 1) {
    const t = i / 24;
    const u = 1 - t;
    const x = u ** 3 * s.p0[0] + 3 * u * u * t * s.p1[0] + 3 * u * t * t * s.p2[0] + t ** 3 * s.p3[0];
    const y = u ** 3 * s.p0[1] + 3 * u * u * t * s.p1[1] + 3 * u * t * t * s.p2[1] + t ** 3 * s.p3[1];
    len += Math.hypot(x - prev[0], y - prev[1]);
    prev = [x, y];
  }
  return len;
}

type Plan = { d: string; segs: Seg[]; dur: number; marks: { id: string; t: number }[] };

function planRoute(route: MapRoute, L: Layout): Plan | null {
  const tool = L.rects.get(route.from);
  const person = L.rects.get(route.to);
  const a = L.rects.get(route.via[0]);
  const b = route.via[1] ? L.rects.get(route.via[1]) : undefined;
  if (!tool || !person || !a || (route.via[1] && !b)) return null;
  const dir = L.dir;
  const segs: Seg[] = [];
  const marks: { id: string; seg: number }[] = [{ id: route.from, seg: 0 }];
  segs.push(curve(outPt(tool, dir), inPt(a, dir), dir));
  marks.push({ id: route.via[0], seg: segs.length });
  // Through the first agent, under the chip.
  segs.push({ p0: inPt(a, dir), p3: outPt(a, dir), hidden: true });
  let last = a;
  if (b && route.via[1]) {
    if (dir === "h") {
      const p0 = outPt(a, dir);
      const p3 = outPt(b, dir);
      segs.push({ p0, p1: [p0[0] + 46, p0[1]], p2: [p3[0] + 46, p3[1]], p3 });
      marks.push({ id: route.via[1], seg: segs.length });
      segs.push({ p0: p3, p3: mid(b), hidden: true });
      segs.push({ p0: mid(b), p3, hidden: true });
    } else {
      segs.push(curve(outPt(a, dir), inPt(b, dir), dir));
      marks.push({ id: route.via[1], seg: segs.length });
      segs.push({ p0: inPt(b, dir), p3: outPt(b, dir), hidden: true });
    }
    last = b;
  }
  segs.push(curve(outPt(last, dir), inPt(person, dir), dir));
  marks.push({ id: route.to, seg: segs.length });
  const lens = segs.map(segLen);
  const total = lens.reduce((s, x) => s + x, 0);
  const cum = (n: number) => lens.slice(0, n).reduce((s, x) => s + x, 0) / total;
  const dur = Math.round(Math.min(3.6, Math.max(1.9, total / L.speed)) * 100) / 100;
  return {
    d: segs.map((s, i) => segD(s, i === 0)).join(" "),
    segs,
    dur,
    marks: marks.map((m) => ({ id: m.id, t: cum(m.seg) })),
  };
}

type LogEntry = { key: number; route: number; fresh: boolean };

const DEFAULT_CAPS: [string, string] = ["What you already run", "Your people"];

export default function SystemMap({
  tools,
  agents,
  people,
  routes,
  title,
  systemLabel = "One system, many agents",
  towerNote,
  vars,
  captions = DEFAULT_CAPS,
  towerName = "Agent Control Tower",
}: Props) {
  const [capA, capB] = captions;
  const wide = useMemo(() => wideLayout(tools, agents, people, [capA, capB]), [tools, agents, people, capA, capB]);
  const narrow = useMemo(() => narrowLayout(tools, agents, people, [capA, capB]), [tools, agents, people, capA, capB]);
  const plans = useMemo(
    () => ({ h: routes.map((r) => planRoute(r, wide)), v: routes.map((r) => planRoute(r, narrow)) }),
    [routes, wide, narrow],
  );

  const rootRef = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState<Record<string, number>>({});
  const [waiting, setWaiting] = useState<Record<string, number>>({});
  // The log opens already holding the first lines, so a still page, a
  // reduced-motion visitor and the first paint all show a working tower.
  const seed = Math.min(4, routes.length);
  const [log, setLog] = useState<LogEntry[]>(() =>
    Array.from({ length: seed }, (_, i) => ({ key: -1 - i, route: seed - 1 - i, fresh: false })),
  );
  const keyRef = useRef(0);

  const bump = useCallback((setter: typeof setLit, id: string, ms: number, timers: Set<number>) => {
    setter((s) => ({ ...s, [id]: (s[id] ?? 0) + 1 }));
    const t = window.setTimeout(() => {
      timers.delete(t);
      setter((s) => ({ ...s, [id]: Math.max(0, (s[id] ?? 1) - 1) }));
    }, ms);
    timers.add(t);
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || routes.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrowMq = window.matchMedia("(max-width: 639px)");
    const timers = new Set<number>();
    let interval: number | undefined;
    let step = seed % routes.length;
    let onScreen = false;

    const launch = () => {
      const i = step % routes.length;
      step += 1;
      const plan = (narrowMq.matches ? plans.v : plans.h)[i];
      if (!plan) return;
      const route = routes[i];
      root.querySelectorAll<SVGAnimationElement>(`[data-r="${i}"]`).forEach((el) => {
        try {
          el.beginElement();
        } catch {
          // An SVG that is display:none can refuse; the visible one runs.
        }
      });
      for (const m of plan.marks) {
        const at = m.t * plan.dur * 1000;
        const isPerson = m.id === route.to;
        const t = window.setTimeout(() => {
          timers.delete(t);
          bump(setLit, m.id, isPerson ? 1400 : 900, timers);
          if (isPerson && route.status === "waiting") bump(setWaiting, m.id, 2600, timers);
          if (isPerson) {
            keyRef.current += 1;
            const key = keyRef.current;
            setLog((l) => [{ key, route: i, fresh: true }, ...l].slice(0, 4));
          }
        }, at);
        timers.add(t);
      }
    };

    const start = () => {
      if (interval !== undefined || reduce.matches) return;
      launch();
      interval = window.setInterval(launch, GAP);
    };
    const stop = () => {
      if (interval !== undefined) window.clearInterval(interval);
      interval = undefined;
    };
    const sync = () => (onScreen && document.visibilityState === "visible" && !reduce.matches ? start() : stop());

    const io = new IntersectionObserver(
      (entries) => {
        onScreen = entries.some((e) => e.isIntersecting);
        sync();
      },
      { threshold: 0.15 },
    );
    io.observe(root);
    document.addEventListener("visibilitychange", sync);
    reduce.addEventListener("change", sync);
    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      reduce.removeEventListener("change", sync);
      for (const t of timers) window.clearTimeout(t);
    };
  }, [routes, plans, seed, bump]);

  const nodeLabel = new Map<string, MapNode>();
  for (const n of [...tools, ...agents, ...people]) nodeLabel.set(n.id, n);

  const renderSvg = (L: Layout, which: "h" | "v") => {
    const P = plans[which];
    // Faint base lines: every visible segment of every route, once.
    const seen = new Set<string>();
    const base: string[] = [];
    P.forEach((p) => {
      p?.segs.forEach((s) => {
        if (s.hidden) return;
        const d = segD(s, true);
        if (!seen.has(d)) {
          seen.add(d);
          base.push(d);
        }
      });
    });
    return (
      <svg
        className={`sm-svg sm-${which}`}
        viewBox={`0 0 ${L.W} ${L.H}`}
        width="100%"
        role="img"
        aria-label={title}
        style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          <filter id={`sm-glow-${which}`} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="3.5" />
          </filter>
        </defs>

        {L.captions.map((c) => (
          <text key={c.text} x={c.x} y={c.y} textAnchor={c.anchor} className="sm-cap">
            {c.text.toUpperCase()}
          </text>
        ))}

        <rect
          className="sm-frame"
          x={L.frame.x}
          y={L.frame.y}
          width={L.frame.w}
          height={L.frame.h}
          rx={which === "h" ? 20 : 16}
        />
        <text x={L.frameLabel[0]} y={L.frameLabel[1]} className="sm-frame-label">
          {systemLabel.toUpperCase()}
        </text>

        {base.map((d) => (
          <path key={d} d={d} className="sm-line" />
        ))}

        <g className="sm-packets">
          {P.map((p, i) =>
            p ? (
              <g key={`pk-${routes[i].from}-${routes[i].via.join("-")}-${routes[i].to}`} opacity="0">
                <animate
                  data-r={i}
                  attributeName="opacity"
                  values="0;1;1;0"
                  keyTimes="0;0.05;0.93;1"
                  dur={`${p.dur}s`}
                  begin="indefinite"
                />
                <g className={routes[i].status === "waiting" ? "sm-pk sm-pk-wait" : "sm-pk"}>
                  <circle r="8" opacity="0.4" filter={`url(#sm-glow-${which})`} />
                  <circle r="3.6" />
                  <animateMotion data-r={i} dur={`${p.dur}s`} begin="indefinite" path={p.d} />
                </g>
              </g>
            ) : null,
          )}
        </g>

        {[...L.rects.entries()].map(([id, r]) => {
          const kind = L.kinds.get(id);
          const n = nodeLabel.get(id);
          if (!n || !kind) return null;
          const on = (lit[id] ?? 0) > 0;
          const wait = (waiting[id] ?? 0) > 0;
          const cls = `sm-node sm-${kind}${on ? " is-lit" : ""}${wait ? " is-wait" : ""}`;
          const small = which === "v";
          if (kind === "agent") {
            return (
              <g key={id} className={cls} transform={`translate(${r.x} ${r.y})`}>
                <rect width={r.w} height={r.h} rx={r.h / 2} />
                <circle className="sm-dot" cx={small ? 15 : 20} cy={r.h / 2} r={small ? 3.2 : 4} />
                <text x={small ? 26 : 34} y={r.h / 2 + (small ? 4 : 4.6)} className={small ? "sm-t sm-t-s" : "sm-t"}>
                  {n.label}
                </text>
              </g>
            );
          }
          const withSub = Boolean(n.sub);
          // On a phone the person icon gives its room to the label.
          const icon = kind === "person" && !small;
          const textX = icon ? 44 : small ? 11 : 16;
          return (
            <g key={id} className={cls} transform={`translate(${r.x} ${r.y})`}>
              <rect width={r.w} height={r.h} rx={small ? 10 : 12} />
              {icon ? (
                <g className="sm-icon" transform={`translate(16 ${r.h / 2 - 9})`}>
                  <circle cx="7" cy="5" r="3.4" />
                  <path d="M0.5 17c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5" />
                </g>
              ) : null}
              <text
                x={textX}
                y={withSub ? r.h / 2 - (small ? 2 : 3) : r.h / 2 + 4.5}
                className={small ? "sm-t sm-t-s" : "sm-t"}
              >
                {n.label}
              </text>
              {withSub ? (
                <text x={textX} y={r.h / 2 + (small ? 12 : 14)} className={small ? "sm-sub sm-sub-s" : "sm-sub"}>
                  {n.sub}
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
    );
  };

  return (
    <div className="sm" ref={rootRef} style={vars as React.CSSProperties | undefined}>
      {renderSvg(wide, "h")}
      {renderSvg(narrow, "v")}

      <div className="sm-tower" aria-hidden="true">
        <div className="sm-tower-head">
          <span className="sm-tower-name">{towerName}</span>
          <span className="sm-tower-sub">Every agent, every action, every approval, on one screen.</span>
        </div>
        <ol className="sm-log">
          {log.map((e) => {
            const r = routes[e.route];
            const agent = nodeLabel.get(r.via[r.via.length - 1])?.label ?? "";
            return (
              <li key={e.key} className={e.fresh ? "is-new" : undefined}>
                <span className="sm-log-agent">{agent}</span>
                <span className="sm-log-act">{r.action}</span>
                <span className={`sm-st sm-st-${r.status}`}>{STATUS_TEXT[r.status]}</span>
              </li>
            );
          })}
        </ol>
      </div>
      {towerNote ? <p className="sm-note">{towerNote}</p> : null}

      {/* The same story as text, for screen readers. */}
      <ul className="sr-only">
        {routes.map((r) => (
          <li key={`${r.from}-${r.via.join("-")}-${r.to}`}>
            From {nodeLabel.get(r.from)?.label}, {r.via.map((v) => nodeLabel.get(v)?.label).join(" then ")} to{" "}
            {nodeLabel.get(r.to)?.label}: {r.action} {STATUS_TEXT[r.status]}.
          </li>
        ))}
      </ul>

      <style>{`
        .sm {
          --sm-accent: #00BFFF; --sm-gold: #C9921F; --sm-ok: #25D366; --sm-red: #FF8A8E;
          --sm-node: #121214; --sm-node-stroke: rgba(255,255,255,0.13); --sm-node-lit: rgba(255,255,255,0.55);
          --sm-agent: #15141C; --sm-agent-stroke: rgba(0, 191, 255,0.34); --sm-agent-lit: #1E1A36;
          --sm-wait-fill: #1A160D; --sm-text: #ECEAE4; --sm-sub: #8A8A94; --sm-line: rgba(255,255,255,0.10);
          --sm-frame: rgba(0, 191, 255,0.035); --sm-frame-stroke: rgba(0, 191, 255,0.32); --sm-frame-label: #A99FFF;
          --sm-icon: rgba(255,255,255,0.7); --sm-tower: #0E0E11; --sm-tower-border: rgba(255,255,255,0.08);
          --sm-tower-text: #F1F1F8; --sm-tower-muted: #BCBCCA; --sm-tower-agent: #C9C2FF; --sm-tower-rule: rgba(255,255,255,0.04);
          position: relative;
        }
        .sm-v { display: none !important; }
        @media (max-width: 639px) {
          .sm-h { display: none !important; }
          .sm-v { display: block !important; }
        }
        .sm-cap { font: 500 10px var(--font-geist-mono), ui-monospace, monospace; letter-spacing: 0.14em; fill: var(--sm-sub); }
        .sm-frame { fill: var(--sm-frame); stroke: var(--sm-frame-stroke); stroke-width: 1; }
        .sm-frame-label { font: 500 10px var(--font-geist-mono), ui-monospace, monospace; letter-spacing: 0.14em; fill: var(--sm-frame-label); }
        .sm-line { fill: none; stroke: var(--sm-line); stroke-width: 1; }
        .sm-pk { fill: var(--sm-accent); }
        .sm-pk-wait { fill: var(--sm-gold); }

        .sm-node rect { transition: stroke 220ms ease, fill 220ms ease, stroke-width 220ms ease; }
        .sm-tool rect { fill: var(--sm-node); stroke: var(--sm-node-stroke); stroke-width: 1; }
        .sm-tool.is-lit rect { stroke: var(--sm-node-lit); }
        .sm-agent rect { fill: var(--sm-agent); stroke: var(--sm-agent-stroke); stroke-width: 1; }
        .sm-agent .sm-dot { fill: var(--sm-accent); opacity: 0.55; transition: opacity 220ms ease; }
        .sm-agent.is-lit rect { fill: var(--sm-agent-lit); stroke: var(--sm-accent); stroke-width: 1.5; }
        .sm-agent.is-lit .sm-dot { opacity: 1; }
        .sm-person rect { fill: var(--sm-node); stroke: var(--sm-node-stroke); stroke-width: 1; }
        .sm-person.is-lit rect { stroke: var(--sm-accent); stroke-width: 1.5; }
        .sm-person.is-wait rect { stroke: var(--sm-gold); stroke-width: 1.5; fill: var(--sm-wait-fill); }
        .sm-icon { fill: none; stroke: var(--sm-icon); stroke-width: 1.4; }
        .sm-t { font: 500 14px var(--font-geist-sans), system-ui, sans-serif; fill: var(--sm-text); }
        .sm-t-s { font-size: 12px; }
        .sm-sub { font: 400 10px var(--font-geist-mono), ui-monospace, monospace; letter-spacing: 0.06em; fill: var(--sm-sub); }
        .sm-sub-s { font-size: 9px; letter-spacing: 0.02em; }

        .sm-tower { margin-top: 28px; border: 1px solid var(--sm-tower-border); border-radius: 16px; background: var(--sm-tower); overflow: hidden; }
        .sm-tower-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 16px; padding: 16px 20px; border-bottom: 1px solid var(--sm-tower-border); }
        .sm-tower-name { font-size: 14px; font-weight: 600; color: var(--sm-tower-text); }
        .sm-tower-sub { font-size: 13px; color: var(--sm-tower-muted); }
        .sm-log { list-style: none; margin: 0; padding: 6px 0; display: grid; grid-template-rows: repeat(4, 44px); }
        .sm-log li { display: grid; grid-template-columns: 190px 1fr auto; align-items: center; gap: 16px; padding: 0 20px; font-size: 14px; min-width: 0; }
        .sm-log li + li { border-top: 1px solid var(--sm-tower-rule); }
        .sm-log-agent { color: var(--sm-tower-agent); font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .sm-log-act { color: var(--sm-tower-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
        .sm-st { font-size: 12px; font-weight: 500; white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; }
        .sm-st::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
        .sm-st-done { color: var(--sm-ok); }
        .sm-st-waiting { color: var(--sm-gold); }
        .sm-st-flagged { color: var(--sm-red); }
        .sm-log li.is-new { animation: smIn 420ms cubic-bezier(0.16,1,0.3,1); }
        @keyframes smIn { from { opacity: 0; transform: translateY(-8px); background: color-mix(in srgb, var(--sm-accent) 12%, transparent); } to { opacity: 1; transform: none; background: transparent; } }
        .sm-note { font-size: 12.5px; color: var(--sm-sub); margin: 12px 0 0; }

        @media (max-width: 639px) {
          .sm-log { grid-template-rows: repeat(4, 80px); }
          .sm-log li { grid-template-columns: 1fr auto; grid-template-rows: auto auto; gap: 2px 12px; padding: 0 16px; font-size: 13px; }
          .sm-log-agent { grid-column: 1; }
          .sm-st { grid-column: 2; grid-row: 1; }
          .sm-log-act { grid-column: 1 / -1; grid-row: 2; font-size: 12.5px; line-height: 1.45; white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
          .sm-tower-head { padding: 14px 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sm-packets { display: none; }
          .sm-log li.is-new { animation: none; }
          .sm-node rect { transition: none; }
        }
      `}</style>
    </div>
  );
}
