"use client";

import { useEffect, useRef, useState } from "react";

// Hero for the Easy Way demo: a reorder desk already running when the
// page opens. Sample shoppers leave carts, order, come due for a reorder
// and become regulars, while the agents' actions land in a feed. Every
// city, pack, day and time here is sample data. The score field is only
// used to tell a cart with a number from a visit without one.

const STAGES = ["Cart", "First order", "Reorder due", "Reordered", "Regular"] as const;

type Card = {
  id: number;
  city: string;
  format: string;
  budget: string;
  stage: number;
  score: number;
  // A win-back offer waiting for the founder's yes.
  wait?: boolean;
};

type Event = { id: number; at: number; agent: string; text: string; tone: "ok" | "wait" | "flag" };

const ARRIVALS: { city: string; format: string; budget: string; score: number; source: string }[] = [
  { city: "Kolhapur", format: "1-pack", budget: "creator video", score: 70, source: "a creator's video" },
  { city: "Indore", format: "3-pack", budget: "Instagram", score: 10, source: "Instagram" },
  { city: "Surat", format: "3-pack", budget: "search", score: 70, source: "search" },
  { city: "Navi Mumbai", format: "1-pack", budget: "creator video", score: 70, source: "a creator's video" },
  { city: "Bhopal", format: "1-pack", budget: "Instagram", score: 10, source: "Instagram" },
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
    { id: 318, city: "Thane", format: "1-pack", budget: "creator video", stage: 0, score: 70 },
    { id: 315, city: "Pune", format: "3-pack", budget: "search", stage: 1, score: 70 },
    { id: 312, city: "Nashik", format: "1-pack", budget: "quiet 60 days", stage: 2, score: 70, wait: true },
    { id: 309, city: "Nagpur", format: "1-pack", budget: "creator video", stage: 2, score: 70 },
    { id: 304, city: "Mumbai", format: "3-pack", budget: "Instagram", stage: 3, score: 70 },
    { id: 298, city: "Aurangabad", format: "5-pack", budget: "friend's link", stage: 4, score: 70 },
  ];
  const events: Event[] = [
    { id: 3, at: START_MIN - 5, agent: "Cart Nudge", text: "Cart left at payment in Thane, 1-pack. Reminder goes within the hour from your official number.", tone: "ok" },
    { id: 2, at: START_MIN - 17, agent: "Approval Desk", text: "A Nashik customer has been quiet for 60 days. A win-back with a sample offer is waiting for your yes.", tone: "wait" },
    { id: 1, at: START_MIN - 38, agent: "Visit Reader", text: "A visitor from Indore looked at the 3-pack and left. No number, so no message.", tone: "flag" },
  ];
  return { now: START_MIN, beat: 0, cards, events, week: 23, serious: 9, next: 319, cursor: 0, pulse: null };
}

function moveText(c: Card): { agent: string; text: string } {
  switch (c.stage) {
    case 0:
      return { agent: "Cart Nudge", text: `${c.city}: reminder sent within the hour. She finished the ${c.format} order.` };
    case 1:
      return { agent: "Reorder Clock", text: `${c.city}: her ${c.format} should be running low. Reorder prompt sent with a one-tap link.` };
    case 2:
      return { agent: "Pack Upgrade", text: `${c.city}: reordered in one tap, after seeing what the bigger pack saves per pack.` };
    case 3:
      return { agent: "Reorder Clock", text: `${c.city}: third order. Invited to a standing order, with a link to send a pack to a friend.` };
    default:
      return { agent: "Reorder Clock", text: `${c.city}: on a standing order now. Moved off the desk.` };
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
      push("Cart Nudge", `Cart left at payment in ${a.city}, ${a.format}, arrived from ${a.source}. Reminder goes within the hour.`);
    } else {
      push("Visit Reader", `A visitor from ${a.city} looked at the ${a.format} and left, arrived from ${a.source}. No number, so no message.`, "flag");
    }
    next += 1;
  } else if (beat % 7 === 3) {
    const quiet = cards.find((c) => c.stage === 0);
    if (quiet) {
      pulse = quiet.id;
      push("Cart Nudge", `No order from ${quiet.city} two days after the first message. One more sent, then she is left alone.`, "flag");
    }
  } else {
    const waiting = cards.find((c) => c.wait);
    if (waiting && beat % 6 === 0) {
      waiting.wait = false;
      waiting.stage += 1;
      pulse = waiting.id;
      push("Approval Desk", `You said yes to the ${waiting.city} win-back offer. Message sent from your official number.`);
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

export default function NudgeDesk() {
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
  const sent = 41 + board.beat;

  return (
    <section className="fd" ref={root} aria-label="Sample reorder desk">
      <div className="fd-top">
        <div className="fd-title">
          <span className={`fd-live${live ? " is-on" : ""}`} aria-hidden="true" />
          <strong>Reorder desk</strong>
          <span className="fd-sub">sample shoppers</span>
        </div>
        <span className="fd-clock">{clock(now)}</span>
      </div>

      <dl className="fd-kpis">
        <div>
          <dt>Carts and visits this week</dt>
          <dd>{week}</dd>
        </div>
        <div>
          <dt>Carts with a number</dt>
          <dd>{serious}</dd>
        </div>
        <div className={waiting ? "is-wait" : ""}>
          <dt>Waiting for your yes</dt>
          <dd>{waiting}</dd>
        </div>
        <div>
          <dt>Messages sent this week</dt>
          <dd>{sent}</dd>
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
                        <span className="fd-card-id">#{c.id}</span>
                        <span className="fd-card-score">{c.format}</span>
                      </span>
                      <span className="fd-card-city">{c.city}</span>
                      <span className="fd-card-item">{c.budget}</span>
                      {c.wait ? <span className="fd-card-flag">Your yes</span> : null}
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
      <p className="fd-note">Sample data. Cities, packs, days and times are made up for the demo.</p>
    </section>
  );
}
