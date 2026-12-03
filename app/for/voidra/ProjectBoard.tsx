"use client";

import { useEffect, useRef, useState } from "react";

// The hero for the Voidra demo: a project board that is already running
// when the page opens. Sample projects move through Voidra's own five
// stages (Brief, Source, Sample, Brand, Deliver), new briefs arrive, and
// the agents' actions land in a feed. Every client, product, quantity and
// time here is sample data.

const STAGES = ["Brief", "Source", "Sample", "Brand", "Deliver"] as const;

type Project = {
  id: number;
  client: string;
  item: string;
  qty: number;
  stage: number;
  // A sample with the client, waiting for their yes.
  wait?: boolean;
};

type Event = { id: number; at: number; agent: string; text: string; tone: "ok" | "wait" | "flag" };

const NEW_BRIEFS: Omit<Project, "id" | "stage">[] = [
  { client: "Mehr Events", item: "Welcome kit totes", qty: 250 },
  { client: "Brightlane", item: "Onboarding kits", qty: 80 },
  { client: "Saffron Hall", item: "Branded napkins", qty: 600 },
  { client: "North Desk", item: "Notebooks and pens", qty: 300 },
  { client: "Coastline Run", item: "Race day tees", qty: 900 },
];

const START_MIN = 10 * 60 + 14;
const TICK_MS = 1900;

function clock(min: number) {
  return `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

type Board = {
  now: number;
  beat: number;
  projects: Project[];
  events: Event[];
  briefs: number;
  delivered: number;
  next: number;
  cursor: number;
  pulse: number | null;
};

function opening(): Board {
  const projects: Project[] = [
    { id: 1042, client: "Halden Coffee", item: "Embroidered polos", qty: 200, stage: 0 },
    { id: 1039, client: "Studio Neel", item: "Creator merch drop", qty: 350, stage: 1 },
    { id: 1036, client: "Pine & Paper", item: "Cotton pouches", qty: 400, stage: 2 },
    { id: 1035, client: "Aarav & Tara", item: "Wedding guest stoles", qty: 150, stage: 2, wait: true },
    { id: 1031, client: "Kova Fitness", item: "Team hoodies", qty: 120, stage: 3 },
    { id: 1028, client: "The Linden Stay", item: "Towel and robe sets", qty: 100, stage: 4 },
  ];
  const events: Event[] = [
    { id: 3, at: START_MIN - 6, agent: "Brief Reader", text: "New brief: 200 embroidered polos for Halden Coffee. Read and scoped; one question back on the deadline.", tone: "ok" },
    { id: 2, at: START_MIN - 19, agent: "Approval Desk", text: "Sample photos of the stoles sent to Aarav & Tara. Waiting for their yes.", tone: "wait" },
    { id: 1, at: START_MIN - 41, agent: "Order Tracker", text: "Hoodie embroidery for Kova Fitness is a day behind at the vendor. Flagged before the ship date.", tone: "flag" },
  ];
  return { now: START_MIN, beat: 0, projects, events, briefs: 14, delivered: 9, next: 1043, cursor: 0, pulse: null };
}

function moveText(p: Project): { agent: string; text: string } {
  const item = p.item.toLowerCase();
  switch (p.stage) {
    case 0:
      return { agent: "Quote Builder", text: `Proposal with three options sent to ${p.client} the same day. Follow-up set for 48 hours.` };
    case 1:
      return { agent: "Vendor Match", text: `Three vendors priced for ${p.client}'s ${item}. Best fit booked for samples.` };
    case 2:
      return { agent: "Order Tracker", text: `${p.client} approved the sample. Branding run booked with the vendor.` };
    case 3:
      return { agent: "QC Check", text: `QC passed on ${p.client}'s ${item}. Packing for dispatch.` };
    default:
      return { agent: "Order Tracker", text: `Delivered to ${p.client}. Closed with photos and a reorder reminder in 60 days.` };
  }
}

// One beat of the board. Pure, so the same beat always gives the same board.
function step(b: Board): Board {
  const beat = b.beat + 1;
  const now = b.now + 3;
  let projects = b.projects.map((p) => ({ ...p }));
  const events = [...b.events];
  let { briefs, delivered, next, cursor } = b;
  let pulse: number | null = null;
  const push = (agent: string, text: string, tone: Event["tone"] = "ok") => {
    events.unshift({ id: (events[0]?.id ?? 0) + 1, at: now, agent, text, tone });
  };

  if (beat % 4 === 1 && projects.length < 8) {
    // A new brief arrives.
    const s = NEW_BRIEFS[cursor % NEW_BRIEFS.length];
    cursor += 1;
    projects.push({ id: next, ...s, stage: 0 });
    pulse = next;
    next += 1;
    briefs += 1;
    push("Brief Reader", `New brief: ${s.qty} ${s.item.toLowerCase()} for ${s.client}. Read and scoped.`);
  } else if (beat % 7 === 3) {
    // A quiet proposal gets its nudge.
    const quiet = projects.find((p) => p.stage === 1) ?? projects[0];
    if (quiet) {
      pulse = quiet.id;
      push("Follow-up", `No reply from ${quiet.client} in 48 hours. Nudge sent with photos of a similar past order.`, "flag");
    }
  } else {
    // One project moves on. A sample waiting for the client holds until
    // their yes comes through.
    const waiting = projects.find((p) => p.wait);
    if (waiting && beat % 6 === 0) {
      waiting.wait = false;
      waiting.stage += 1;
      pulse = waiting.id;
      push("Order Tracker", `${waiting.client} said yes to the sample. Branding run booked.`);
    } else {
      const movable = projects.filter((p) => !p.wait).sort((a, c) => c.stage - a.stage || a.id - c.id);
      if (movable.length) {
        const p = movable[beat % movable.length];
        const m = moveText(p);
        pulse = p.id;
        if (p.stage >= 4) {
          projects = projects.filter((x) => x.id !== p.id);
          delivered += 1;
        } else {
          p.stage += 1;
        }
        push(m.agent, m.text);
      }
    }
  }

  return { now, beat, projects, events: events.slice(0, 5), briefs, delivered, next, cursor, pulse };
}

export default function ProjectBoard() {
  const [board, setBoard] = useState<Board>(opening);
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
    const id = window.setInterval(() => setBoard(step), TICK_MS);
    return () => window.clearInterval(id);
  }, [live]);

  const { now, projects, events, briefs, delivered, pulse } = board;
  const waiting = projects.filter((p) => p.wait).length;
  const median = 212 + ((now - START_MIN) % 7) * 3;

  return (
    <section className="pb" ref={root} aria-label="Sample project board">
      <div className="pb-top">
        <div className="pb-title">
          <span className={`pb-live${live ? " is-on" : ""}`} aria-hidden="true" />
          <strong>Project board</strong>
          <span className="pb-sub">sample projects</span>
        </div>
        <span className="pb-clock">{clock(now)}</span>
      </div>

      <dl className="pb-kpis">
        <div>
          <dt>Briefs this week</dt>
          <dd>{briefs}</dd>
        </div>
        <div>
          <dt>Live projects</dt>
          <dd>{projects.length}</dd>
        </div>
        <div className={waiting ? "is-wait" : ""}>
          <dt>Waiting for a client yes</dt>
          <dd>{waiting}</dd>
        </div>
        <div>
          <dt>Brief to proposal</dt>
          <dd>
            {Math.floor(median / 60)}h {String(median % 60).padStart(2, "0")}m
          </dd>
        </div>
      </dl>

      <div className="pb-main">
        <div className="pb-cols">
          {STAGES.map((s, i) => {
            const here = projects.filter((p) => p.stage === i);
            return (
              <div key={s} className="pb-col">
                <p className="pb-col-h">
                  <span>{s}</span>
                  <span className="pb-col-n">{here.length}</span>
                </p>
                <ul className="pb-cards">
                  {here.slice(0, 3).map((p) => (
                    <li
                      key={p.id}
                      className={`pb-card${p.wait ? " is-wait" : ""}${pulse === p.id ? " is-pulse" : ""}`}
                    >
                      <span className="pb-card-id">VD-{p.id}</span>
                      <span className="pb-card-client">{p.client}</span>
                      <span className="pb-card-item">
                        {p.qty} · {p.item}
                      </span>
                      {p.wait ? <span className="pb-card-flag">Sample with client</span> : null}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <ol className="pb-feed" aria-live="polite">
          {events.map((e) => (
            <li key={e.id} className={`pb-ev tone-${e.tone}`}>
              <div className="pb-ev-top">
                <span className="pb-ev-agent">{e.agent}</span>
                <span className="pb-ev-at">{clock(e.at)}</span>
              </div>
              <p>{e.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="pb-note">
        Sample data. Clients, products, quantities and times are made up for the demo. Delivered this month:{" "}
        {delivered}.
      </p>
    </section>
  );
}
