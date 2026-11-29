"use client";

import { useId } from "react";

// v38: the opening image of every Lab system. Data leaves the tools a
// business already runs, passes through the agents that do the work, and
// lands with the people who decide. Packets travel the edges on a loop and
// a node lights as each packet arrives. SMIL motion, no JavaScript per
// frame, hidden under prefers-reduced-motion where the still diagram is
// the whole story.

export type FlowNode = {
  id: string;
  label: string;
  sub?: string;
  // 0 = tools, 1 = agents, 2 = people
  col: 0 | 1 | 2;
};

export type FlowEdge = {
  from: string;
  to: string;
  // Seconds before the first packet leaves.
  delay: number;
};

type Props = {
  nodes: FlowNode[];
  edges: FlowEdge[];
  accent: string;
  // Column captions under the stage.
  captions?: [string, string, string];
  compact?: boolean;
  title?: string;
};

const W = 960;
const COL_X = [60, 390, 720];
const NODE_W = 180;
const PERIOD = 2.8;

export default function FlowStage({ nodes, edges, accent, captions, compact, title }: Props) {
  const uid = useId().replace(/:/g, "");
  const nodeH = compact ? 40 : 48;
  const rowGap = compact ? 14 : 18;
  const cols: FlowNode[][] = [[], [], []];
  for (const n of nodes) cols[n.col].push(n);
  const rowsMax = Math.max(...cols.map((c) => c.length));
  const H = rowsMax * nodeH + (rowsMax - 1) * rowGap + 40;

  // Centre each column vertically.
  const pos = new Map<string, { x: number; y: number }>();
  cols.forEach((col, ci) => {
    const total = col.length * nodeH + (col.length - 1) * rowGap;
    const top = (H - total) / 2;
    col.forEach((n, ri) => {
      pos.set(n.id, { x: COL_X[ci], y: top + ri * (nodeH + rowGap) });
    });
  });

  const edgePath = (e: FlowEdge) => {
    const a = pos.get(e.from);
    const b = pos.get(e.to);
    if (!a || !b) return "";
    const x1 = a.x + NODE_W;
    const y1 = a.y + nodeH / 2;
    const x2 = b.x;
    const y2 = b.y + nodeH / 2;
    const dx = (x2 - x1) * 0.5;
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  };

  // A node pulses when a packet arrives: edge delay plus travel time.
  const arrivals = new Map<string, number>();
  for (const e of edges) {
    const t = (e.delay + PERIOD) % PERIOD;
    const prev = arrivals.get(e.to);
    if (prev === undefined || t < prev) arrivals.set(e.to, t);
  }

  return (
    <div className={`flow-stage${compact ? " flow-compact" : ""}`}>
      <div className="flow-scroll">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        width="100%"
        role="img"
        aria-label={title ?? "How data moves through the system"}
        style={{ display: "block", overflow: "visible" }}
      >
        <defs>
          <filter id={`glow-${uid}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>

        {edges.map((e) => (
          <path
            key={`${e.from}-${e.to}`}
            d={edgePath(e)}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
        ))}

        {nodes.map((n) => {
          const p = pos.get(n.id);
          if (!p) return null;
          const arrive = arrivals.get(n.id);
          const isAgent = n.col === 1;
          return (
            <g key={n.id} transform={`translate(${p.x} ${p.y})`}>
              <rect
                className="flow-node"
                width={NODE_W}
                height={nodeH}
                rx={isAgent ? nodeH / 2 : 8}
                fill={isAgent ? "rgba(255,255,255,0.03)" : "#121216"}
                stroke={n.col === 0 ? "rgba(255,255,255,0.14)" : accent}
                strokeOpacity={n.col === 0 ? 1 : isAgent ? 0.55 : 0.35}
                style={
                  arrive !== undefined
                    ? ({
                        ["--arrive" as string]: `${arrive.toFixed(2)}s`,
                        ["--rest" as string]: isAgent ? 0.55 : 0.35,
                      } as React.CSSProperties)
                    : undefined
                }
              />
              {n.col === 2 ? (
                <g transform={`translate(16 ${nodeH / 2 - 8})`} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1.4">
                  <circle cx="7" cy="5" r="3.2" />
                  <path d="M1 16c0-3.3 2.7-6 6-6s6 2.7 6 6" />
                </g>
              ) : null}
              {n.col === 1 ? (
                <circle cx="20" cy={nodeH / 2} r="4" fill={accent} className="flow-agent-dot" />
              ) : null}
              <text
                x={n.col === 0 ? 16 : 36}
                y={n.sub && !compact ? nodeH / 2 - 3 : nodeH / 2 + 4.5}
                fontSize={compact ? 13 : 14}
                fontFamily="var(--font-geist-sans), system-ui, sans-serif"
                fill="#E8E6E1"
              >
                {n.label}
              </text>
              {n.sub && !compact ? (
                <text
                  x={n.col === 0 ? 16 : 36}
                  y={nodeH / 2 + 13}
                  fontSize="10"
                  letterSpacing="0.08em"
                  fontFamily="var(--font-geist-mono), ui-monospace, monospace"
                  fill="#8A8A94"
                >
                  {n.sub.toUpperCase()}
                </text>
              ) : null}
            </g>
          );
        })}

        <g className="flow-packets">
          {edges.map((e) => {
            const d = edgePath(e);
            return (
              <g key={`p-${e.from}-${e.to}`} opacity="0">
                <set attributeName="opacity" to="1" begin={`${e.delay}s`} fill="freeze" />
                <circle r="6" fill={accent} opacity="0.35" filter={`url(#glow-${uid})`}>
                  <animateMotion dur={`${PERIOD}s`} begin={`${e.delay}s`} repeatCount="indefinite" path={d} />
                </circle>
                <circle r="3" fill={accent}>
                  <animateMotion dur={`${PERIOD}s`} begin={`${e.delay}s`} repeatCount="indefinite" path={d} />
                </circle>
              </g>
            );
          })}
        </g>
      </svg>
      </div>

      {captions ? (
        <div className="flow-captions mono" aria-hidden="true">
          {captions.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      ) : null}

      <style>{`
        .flow-stage { width: 100%; }
        .flow-scroll { overflow-x: auto; overflow-y: hidden; scrollbar-width: none; }
        .flow-scroll::-webkit-scrollbar { display: none; }
        .flow-scroll svg { min-width: 100%; }
        @media (max-width: 639px) {
          .flow-scroll svg { min-width: 720px; }
          .flow-scroll { padding-bottom: 8px; }
        }
        .flow-captions {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-top: 10px;
          font-size: 10px;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #8A8A94;
        }
        .flow-captions span:nth-child(2) { text-align: center; }
        .flow-captions span:nth-child(3) { text-align: right; }
        .flow-node[style] {
          animation: flowArrive ${PERIOD}s linear infinite;
          animation-delay: var(--arrive);
        }
        @keyframes flowArrive {
          0%   { stroke-opacity: var(--rest); stroke-width: 1; }
          2%   { stroke-opacity: 1; stroke-width: 2; }
          30%  { stroke-opacity: var(--rest); stroke-width: 1; }
          100% { stroke-opacity: var(--rest); stroke-width: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .flow-packets { display: none; }
          .flow-node[style] { animation: none; }
        }
        @media (max-width: 639px) {
          .flow-captions { font-size: 9px; letter-spacing: 0.1em; }
        }
      `}</style>
    </div>
  );
}
