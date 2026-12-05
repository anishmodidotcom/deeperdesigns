"use client";

import { useEffect, useRef, useState } from "react";

// Hero for the Pool Cafe demo: a franchise desk already running when the
// page opens. Sample enquiries arrive from the places a franchise brand
// is listed, get read and scored, and move from New to Signed, while the
// agents' actions land in a feed. Every city, budget, score and time here
// is sample data.

const STAGES = ["New", "Qualified", "Site check", "Proposal", "Signed"] as const;

type Card = {
  id: number;
  city: string;
  format: string;
  budget: string;
  stage: number;
  score: number;
  // A large project waiting for the founder's yes.
  wait?: boolean;
};

type Event = { id: number; at: number; agent: string; text: string; tone: "ok" | "wait" | "flag" };

const ARRIVALS: { city: string; format: string; budget: string; score: number; source: string }[] = [
  { city: "Ranchi", format: "Cafe", budget: "₹20 lakh", score: 72, source: "a franchise portal" },
  { city: "Asansol", format: "Cafe", budget: "₹7 lakh", score: 31, source: "the website form" },
  { city: "Raipur", format: "Club", budget: "₹65 lakh", score: 84, source: "WhatsApp" },
  { city: "Durgapur", format: "Cafe", budget: "₹18 lakh", score: 66, source: "a franchise portal" },
  { city: "Agartala", format: "Cafe", budget: "₹5 lakh", score: 24, source: "a marketplace listing" },
];

const START_MIN = 11 * 60 + 6;
const TICK_MS = 1900;

function clock(min: number) {
  return `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

type Board = {
  now: number;
  beat: number;
  cards: Card[];
  events: Event[];
  week: number;
  serious: number;
  next: number;
  cursor: number;
  pulse: number | null;
};

function opening(): Board {
  const cards: Card[] = [
    { id: 318, city: "Siliguri", format: "Club", budget: "₹60 lakh", stage: 0, score: 84 },
    { id: 315, city: "Bhubaneswar", format: "Cafe", budget: "₹18 lakh", stage: 1, score: 62 },
    { id: 312, city: "Guwahati", format: "Hotel", budget: "₹3 crore", stage: 1, score: 91, wait: true },
    { id: 309, city: "Patna", format: "Cafe", budget: "₹22 lakh", stage: 2, score: 74 },
    { id: 304, city: "Jamshedpur", format: "Club", budget: "₹55 lakh", stage: 3, score: 81 },
    { id: 298, city: "Cuttack", format: "Cafe", budget: "₹19 lakh", stage: 4, score: 77 },
  ];
  const events: Event[] = [
    { id: 3, at: START_MIN - 5, agent: "Enquiry Reader", text: "New enquiry from Siliguri through a franchise portal: ₹60 lakh, 1,800 sq ft, runs two restaurants. Scored 84.", tone: "ok" },
    { id: 2, at: START_MIN - 17, agent: "Approval Desk", text: "Hotel project enquiry from Guwahati, ₹3 crore. Waiting for the founder's yes before anyone replies.", tone: "wait" },
    { id: 1, at: START_MIN - 38, agent: "Enquiry Reader", text: "Enquiry from Agartala: ₹5 lakh, no space yet. Under the sample minimum. Sent a clear note and kept for later.", tone: "flag" },
  ];
  return { now: START_MIN, beat: 0, cards, events, week: 23, serious: 9, next: 319, cursor: 0, pulse: null };
}

function moveText(c: Card): { agent: string; text: string } {
  switch (c.stage) {
    case 0:
      return { agent: "Format Match", text: `${c.city}: budget and space fit the ${c.format.toLowerCase()} format. Passed to business development with the full brief.` };
    case 1:
      return { agent: "Site Check", text: `${c.city}: site visit booked with the investor. Photos and floor plan requested ahead of it.` };
    case 2:
      return { agent: "Proposal Pack", text: `${c.city}: site cleared. Proposal pack sent with the ${c.format.toLowerCase()} layout and investment outline.` };
    case 3:
      return { agent: "Follow-up", text: `${c.city} signed. Handover to the setup team, with the conversation history attached.` };
    default:
      return { agent: "Follow-up", text: `${c.city}: setup started. Moved off the franchise desk.` };
  }
}

// One beat of the desk. Pure, so the same beat always gives the same desk.
function step(b: Board): Board {
  const beat = b.beat + 1;
  const now = b.now + 4;
  let cards = b.cards.map((c) => ({ ...c }));
  const events = [...b.events];
  let { week, serious, next, cursor } = b;
  let pulse: number | null = null;
  const push = (agent: string, text: string, tone: Event["tone"] = "ok") => {
    events.unshift({ id: (events[0]?.id ?? 0) + 1, at: now, agent, text, tone });
  };

  if (beat % 4 === 1 && cards.length < 8) {
    const a = ARRIVALS[cursor % ARRIVALS.length];
    cursor += 1;
    week += 1;
    if (a.score >= 60) {
      cards.push({ id: next, city: a.city, format: a.format, budget: a.budget, stage: 0, score: a.score });
      pulse = next;
      serious += 1;
      push("Enquiry Reader", `New enquiry from ${a.city} through ${a.source}: ${a.budget}, ${a.format.toLowerCase()} format. Scored ${a.score}.`);
    } else {
      push("Enquiry Reader", `Enquiry from ${a.city} through ${a.source}: ${a.budget}. Under the sample minimum. Clear note sent, kept for later.`, "flag");
    }
    next += 1;
  } else if (beat % 7 === 3) {
    const quiet = cards.find((c) => c.stage === 3) ?? cards.find((c) => c.stage === 1 && !c.wait);
    if (quiet) {
      pulse = quiet.id;
      push("Follow-up", `No reply from the ${quiet.city} investor in three days. Nudge sent with photos from a running outlet.`, "flag");
    }
  } else {
    const waiting = cards.find((c) => c.wait);
    if (waiting && beat % 6 === 0) {
      waiting.wait = false;
      waiting.stage += 1;
      pulse = waiting.id;
      push("Approval Desk", `Founder said yes to the ${waiting.city} hotel project. First meeting set with the investor.`);
    } else {
      const movable = cards.filter((c) => !c.wait).sort((a, c) => c.stage - a.stage || a.id - c.id);
      if (movable.length) {
        const c = movable[beat % movable.length];
        const m = moveText(c);
        pulse = c.id;
        if (c.stage >= 4) cards = cards.filter((x) => x.id !== c.id);
        else c.stage += 1;
        push(m.agent, m.text);
      }
    }
  }

  return { now, beat, cards, events: events.slice(0, 5), week, serious, next, cursor, pulse };
}

export default function FranchiseDesk() {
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

  const { now, cards, events, week, serious, pulse } = board;
  const waiting = cards.filter((c) => c.wait).length;
  const proposals = 4 + Math.floor(board.beat / 9);

  return (
    <section className="fd" ref={root} aria-label="Sample franchise desk">
      <div className="fd-top">
        <div className="fd-title">
          <span className={`fd-live${live ? " is-on" : ""}`} aria-hidden="true" />
          <strong>Franchise desk</strong>
          <span className="fd-sub">sample enquiries</span>
        </div>
        <span className="fd-clock">{clock(now)}</span>
      </div>

      <dl className="fd-kpis">
        <div>
          <dt>Enquiries this week</dt>
          <dd>{week}</dd>
        </div>
        <div>
          <dt>Serious (scored 60 or more)</dt>
          <dd>{serious}</dd>
        </div>
        <div className={waiting ? "is-wait" : ""}>
          <dt>Waiting for the founder</dt>
          <dd>{waiting}</dd>
        </div>
        <div>
          <dt>Proposals out this week</dt>
          <dd>{proposals}</dd>
        </div>
      </dl>

      <div className="fd-main">
        <div className="fd-cols">
          {STAGES.map((s, i) => {
            const here = cards.filter((c) => c.stage === i);
            return (
              <div key={s} className="fd-col">
                <p className="fd-col-h">
                  <span>{s}</span>
                  <span className="fd-col-n">{here.length}</span>
                </p>
                <ul className="fd-cards">
                  {here.slice(0, 3).map((c) => (
                    <li key={c.id} className={`fd-card${c.wait ? " is-wait" : ""}${pulse === c.id ? " is-pulse" : ""}`}>
                      <span className="fd-card-top">
                        <span className="fd-card-id">FR-{c.id}</span>
                        <span className="fd-card-score">{c.score}</span>
                      </span>
                      <span className="fd-card-city">{c.city}</span>
                      <span className="fd-card-item">
                        {c.format} · {c.budget}
                      </span>
                      {c.wait ? <span className="fd-card-flag">Founder's yes</span> : null}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <ol className="fd-feed" aria-live="polite">
          {events.map((e) => (
            <li key={e.id} className={`fd-ev tone-${e.tone}`}>
              <div className="fd-ev-top">
                <span className="fd-ev-agent">{e.agent}</span>
                <span>{clock(e.at)}</span>
              </div>
              <p>{e.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="fd-note">Sample data. Cities, budgets, scores and times are made up for the demo.</p>
    </section>
  );
}
