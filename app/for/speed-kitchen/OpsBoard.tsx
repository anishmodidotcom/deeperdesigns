"use client";

import { useEffect, useRef, useState } from "react";

// The hero for the Speed Kitchen demo: an ops board that is already
// running when the page opens. Twenty-four sample kitchens, complaints
// arriving, each one moving from received to closed with a clock on it.
// Every kitchen, person and time here is sample data.

const STAGES = ["Received", "Confirmed", "Assigned", "On site", "Closed"] as const;

type Ticket = {
  id: number;
  kitchen: number;
  issue: string;
  team: string;
  person: string;
  stage: number;
  opened: number;
  // Above the repair limit: waits for a yes at "Assigned".
  approval?: boolean;
  repeat?: boolean;
};

const SCRIPT: Omit<Ticket, "id" | "stage" | "opened">[] = [
  { kitchen: 12, issue: "Chiller not cooling", team: "Refrigeration", person: "Ravi" },
  { kitchen: 7, issue: "Gas smell near burner 2", team: "Gas safety", person: "Imran" },
  { kitchen: 19, issue: "Exhaust fan noisy", team: "HVAC", person: "Suresh", repeat: true },
  { kitchen: 3, issue: "Order printer offline", team: "IT desk", person: "Neha" },
  { kitchen: 22, issue: "Compressor tripping", team: "Refrigeration", person: "Ravi", approval: true },
  { kitchen: 9, issue: "Drain blocked at wash area", team: "Plumbing", person: "Ajay" },
  { kitchen: 15, issue: "Power cut, DG not starting", team: "Electrical", person: "Vikram" },
  { kitchen: 5, issue: "Rider pickup delayed 25 min", team: "Delivery ops", person: "Pooja" },
  { kitchen: 17, issue: "Pest sighting, store room", team: "Hygiene", person: "Farah" },
  { kitchen: 11, issue: "Tandoor not heating", team: "Gas safety", person: "Imran" },
];

const TEAMS: [string, number][] = [
  ["Refrigeration", 11],
  ["Delivery ops", 9],
  ["Electrical", 7],
  ["HVAC", 6],
  ["Plumbing", 5],
  ["Gas safety", 3],
];

const START_MIN = 11 * 60 + 42;
const TICK_MS = 1700;

function clock(min: number) {
  return `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}
function since(n: number) {
  return n < 60 ? `${n}m` : `${Math.floor(n / 60)}h ${String(n % 60).padStart(2, "0")}m`;
}

// The board as it stands when the page opens.
function opening(): { tickets: Ticket[]; next: number; cursor: number } {
  const t: Ticket[] = [
    { id: 4468, ...SCRIPT[0], stage: 3, opened: START_MIN - 38 },
    { id: 4469, ...SCRIPT[1], stage: 2, opened: START_MIN - 21 },
    { id: 4470, ...SCRIPT[2], stage: 1, opened: START_MIN - 9 },
    { id: 4471, ...SCRIPT[3], stage: 0, opened: START_MIN - 2 },
  ];
  return { tickets: t, next: 4472, cursor: 4 };
}

type Board = { now: number; beat: number; tickets: Ticket[]; resolved: number; pulse: number | null; next: number; cursor: number };

// One beat of the board. Pure, so the same beat always gives the same board.
function step(b: Board): Board {
  const beat = b.beat + 1;
  let tickets = b.tickets.map((t) => ({ ...t }));
  let resolved = b.resolved;
  let pulse = b.pulse;
  let { next, cursor } = b;
  // Closed tickets leave the board.
  const closed = tickets.filter((t) => t.stage >= 4).length;
  if (closed) {
    tickets = tickets.filter((t) => t.stage < 4);
    resolved += closed;
  }
  // Every other beat, one of the two oldest tickets moves on. A repair
  // above the limit holds at Assigned until a yes comes through.
  const movable = tickets
    .filter((t) => !(t.approval && t.stage === 2 && beat % 5 !== 0))
    .sort((a, c) => a.opened - c.opened);
  if (movable.length && beat % 2 === 0) {
    const t = movable[beat % Math.min(2, movable.length)];
    t.stage += 1;
    pulse = t.kitchen;
  }
  // A new complaint every third beat, never more than six open.
  if (beat % 3 === 1 && tickets.length < 6) {
    const s = SCRIPT[cursor % SCRIPT.length];
    cursor += 1;
    if (!tickets.some((t) => t.kitchen === s.kitchen)) {
      tickets.push({ id: next, ...s, stage: 0, opened: b.now + 2 });
      next += 1;
      pulse = s.kitchen;
    }
  }
  return { now: b.now + 2, beat, tickets, resolved, pulse, next, cursor };
}

export default function OpsBoard() {
  const [board, setBoard] = useState<Board>(() => {
    const o = opening();
    return { now: START_MIN, beat: 0, tickets: o.tickets, resolved: 41, pulse: null, next: o.next, cursor: o.cursor };
  });
  const [live, setLive] = useState(false);
  const root = useRef<HTMLDivElement>(null);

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
    const id = window.setInterval(() => setBoard(step), TICK_MS);
    return () => window.clearInterval(id);
  }, [live]);

  const { now, tickets, resolved, pulse } = board;
  const open = tickets.filter((t) => t.stage < 4);
  const waiting = open.filter((t) => t.approval && t.stage === 2);
  const byKitchen = new Map(open.map((t) => [t.kitchen, t]));
  const median = 112 + ((now - START_MIN) % 9);

  return (
    <section className="ob" ref={root} aria-label="Sample ops board">
      <div className="ob-top">
        <div className="ob-title">
          <span className={`ob-live${live ? " is-on" : ""}`} aria-hidden="true" />
          <strong>Ops board</strong>
          <span className="ob-sub">24 sample kitchens</span>
        </div>
        <span className="ob-clock">{clock(now)}</span>
      </div>

      <dl className="ob-kpis">
        <div>
          <dt>Open now</dt>
          <dd>{open.length}</dd>
        </div>
        <div className={waiting.length ? "is-wait" : ""}>
          <dt>Waiting for a yes</dt>
          <dd>{waiting.length}</dd>
        </div>
        <div>
          <dt>Closed today</dt>
          <dd>{resolved}</dd>
        </div>
        <div>
          <dt>Median time to fix</dt>
          <dd>{since(median)}</dd>
        </div>
      </dl>

      <div className="ob-main">
        <div className="ob-left">
        <ul className="ob-grid" aria-label="Kitchens">
          {Array.from({ length: 24 }, (_, i) => {
            const k = i + 1;
            const t = byKitchen.get(k);
            const tone = !t ? "clear" : t.approval && t.stage === 2 ? "wait" : "open";
            return (
              <li key={`k${k}`} className={`ob-k is-${tone}${pulse === k ? " is-pulse" : ""}`}>
                <span className="ob-k-n">K-{String(k).padStart(2, "0")}</span>
                {t?.repeat && <span className="ob-k-flag">2nd</span>}
                <span className="sr-only">{t ? `${t.issue}, ${STAGES[t.stage]}` : "clear"}</span>
              </li>
            );
          })}
        </ul>
        <div className="ob-teams">
          <p className="ob-teams-h">Closed today, by team</p>
          {TEAMS.map(([team, n]) => (
            <div key={team} className="ob-team">
              <span>{team}</span>
              <span className="ob-bar">
                <span style={{ width: `${(n / 12) * 100}%` }} />
              </span>
              <span className="ob-team-n">{n}</span>
            </div>
          ))}
        </div>
        </div>

        <ol className="ob-feed" aria-live="polite">
          {[...open]
            .sort((a, b) => b.opened - a.opened)
            .slice(0, 5)
            .map((t) => (
              <li key={t.id} className={t.approval && t.stage === 2 ? "is-wait" : ""}>
                <div className="ob-feed-top">
                  <span className="ob-id">SK-{t.id}</span>
                  <span className="ob-k-tag">K-{String(t.kitchen).padStart(2, "0")}</span>
                  <span className="ob-age">{since(Math.max(1, now - t.opened))}</span>
                </div>
                <p className="ob-issue">{t.issue}</p>
                <p className="ob-who">
                  {t.stage >= 2 ? `${t.person}, ${t.team.toLowerCase()}` : t.team}
                  {t.approval && t.stage === 2 ? " · above repair limit, waiting for a yes" : ""}
                  {t.repeat ? " · second time this month" : ""}
                </p>
                <div className="ob-steps">
                  {STAGES.map((s, i) => (
                    <span key={s} className={i < t.stage ? "is-done" : i === t.stage ? "is-now" : ""} />
                  ))}
                  <em>{STAGES[t.stage]}</em>
                </div>
              </li>
            ))}
        </ol>
      </div>
      <p className="ob-note">Sample data. Kitchens, people and times are made up for the demo.</p>
    </section>
  );
}
