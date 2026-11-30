"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Lead demo, Speed Kitchen: the "try it". A complaint is raised, read,
// confirmed, routed to the right person for that kitchen and that kind of
// fault, shared with the ops lead and the brand partner, stopped at the
// approval point when the fix is above the repair limit, then closed and
// timestamped. A repeat at the same kitchen is flagged before the third.
// Then the same ticket shows up on a board of every kitchen.
//
// Everything here is sample data: kitchen numbers, history, times and
// people are made up for the demo, and nothing is sent anywhere.

type Category = {
  id: string;
  name: string;
  who: string;
  words: RegExp;
  urgency: "Critical" | "High" | "Normal";
  why: string;
  approval?: string;
  fix: string;
  minutes: number;
};

const CATEGORIES: Category[] = [
  {
    id: "gas",
    name: "Gas and burners",
    who: "gas-certified technician",
    words: /gas|burner|stove|flame|lpg|smell/i,
    urgency: "Critical",
    why: "safety first, burners off until checked",
    fix: "Regulator replaced and the line pressure-tested.",
    minutes: 58,
  },
  {
    id: "cold",
    name: "Refrigeration",
    who: "refrigeration technician",
    words: /chiller|fridge|freezer|cold room|cooling|refrigerat/i,
    urgency: "High",
    why: "food at risk",
    approval: "The compressor needs replacing. That is above the repair limit, so it waits for the head of operations.",
    fix: "Compressor replaced; the chiller holds temperature.",
    minutes: 112,
  },
  {
    id: "air",
    name: "Ventilation",
    who: "exhaust and ventilation technician",
    words: /exhaust|hood|chimney|vent|smoke|fan/i,
    urgency: "High",
    why: "the line cannot run hot without it",
    fix: "Hood motor serviced and the duct cleaned.",
    minutes: 84,
  },
  {
    id: "water",
    name: "Plumbing",
    who: "plumber",
    words: /leak|water|drain|pipe|tap|plumb|sink/i,
    urgency: "Normal",
    why: "contained, no service stopped",
    fix: "Drain cleared and the joint resealed.",
    minutes: 95,
  },
  {
    id: "power",
    name: "Electrical",
    who: "electrician",
    words: /power|electric|light|socket|trip|mcb|wiring/i,
    urgency: "High",
    why: "equipment down",
    fix: "Faulty breaker replaced; the circuit is back on.",
    minutes: 66,
  },
  {
    id: "order",
    name: "Customer complaint",
    who: "kitchen manager on shift",
    words: /order|customer|late|delivery|cold food|missing|wrong|refund|review/i,
    urgency: "Normal",
    why: "a customer is waiting for an answer",
    fix: "Replacement sent and the customer answered.",
    minutes: 34,
  },
];

const FALLBACK: Category = {
  id: "other",
  name: "General maintenance",
  who: "facilities lead for that kitchen",
  words: /./,
  urgency: "Normal",
  why: "logged for the next visit",
  fix: "Checked and fixed on the next round.",
  minutes: 140,
};

const PRESETS = [
  { text: "Chiller not cooling, Kitchen 12", channel: "WhatsApp", from: "the Kitchen 12 chef" },
  { text: "Gas smell near the burners, Kitchen 7", channel: "a call", from: "the Kitchen 7 manager" },
  { text: "Exhaust hood very noisy, Kitchen 9", channel: "the partner app", from: "a brand partner at Kitchen 9" },
  { text: "Customer says the order arrived cold, Kitchen 4", channel: "WhatsApp", from: "a brand partner at Kitchen 4" },
];

const KITCHENS = 24;

// Sample history for the board: how many issues each kitchen raised in
// the last 30 days, and which kind came up twice.
const HISTORY: Record<number, { open: number; repeat?: string }> = {
  3: { open: 1 },
  7: { open: 0 },
  9: { open: 1, repeat: "air" },
  12: { open: 0, repeat: "cold" },
  15: { open: 2 },
  17: { open: 1, repeat: "water" },
  20: { open: 1 },
  22: { open: 0 },
};

type Parsed = { text: string; kitchen: number; cat: Category; channel: string; from: string };

function parse(text: string, preset?: (typeof PRESETS)[number]): Parsed {
  const m = text.match(/(?:kitchen|site|k)\s*#?\s*(\d{1,3})/i);
  let kitchen = m ? Number(m[1]) : 12;
  if (kitchen < 1 || kitchen > KITCHENS) kitchen = ((kitchen - 1) % KITCHENS) + 1;
  const cat = CATEGORIES.find((c) => c.words.test(text)) ?? FALLBACK;
  return {
    text: text.trim(),
    kitchen,
    cat,
    channel: preset?.channel ?? "WhatsApp",
    from: preset?.from ?? `the Kitchen ${kitchen} team`,
  };
}

const START = 14 * 60 + 2;
const clock = (min: number) => {
  const t = START + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
const span = (min: number) => (min >= 60 ? `${Math.floor(min / 60)}h ${String(min % 60).padStart(2, "0")}m` : `${min} min`);

type Step = { key: string; title: string; body: string; at: number; kind?: "wait" | "done" | "flag" };

function stepsFor(p: Parsed): Step[] {
  const k = `Kitchen ${p.kitchen}`;
  const steps: Step[] = [
    { key: "raised", title: "Raised", body: `Through ${p.channel}, from ${p.from}: “${p.text}”`, at: 0 },
    {
      key: "confirmed",
      title: "Confirmed",
      body: `${p.cat.name} at ${k}. Urgency: ${p.cat.urgency.toLowerCase()}, ${p.cat.why}. One question back to the sender to get a photo.`,
      at: 2,
    },
    {
      key: "routed",
      title: "Routed",
      body: `To the ${p.cat.who} covering ${k}, with the photos and the kitchen's equipment history attached.`,
      at: 4,
    },
    {
      key: "informed",
      title: "Everyone informed",
      body: `The ops lead sees it on the board. The brand partner sees “technician on the way” without having to ask.`,
      at: 5,
    },
  ];
  if (p.cat.approval) {
    steps.push({ key: "approval", title: "Waiting for approval", body: p.cat.approval, at: Math.round(p.cat.minutes * 0.45), kind: "wait" });
  }
  steps.push({ key: "fixed", title: "Fixed on the ground", body: `${p.cat.fix} Closed with a photo from the technician.`, at: p.cat.minutes - 4 });
  steps.push({
    key: "closed",
    title: "Closed and timestamped",
    body: "",
    at: p.cat.minutes,
    kind: "done",
  });
  const h = HISTORY[p.kitchen];
  if (h?.repeat === p.cat.id) {
    steps.push({
      key: "repeat",
      title: "Repeat flagged",
      body: `Second ${p.cat.name.toLowerCase()} issue at ${k} in 30 days. Flagged to the ops lead now, before the third complaint.`,
      at: p.cat.minutes,
      kind: "flag",
    });
  }
  return steps;
}

// The closed line says how many people had to touch the ticket.
function closedBody(p: Parsed) {
  return p.cat.approval
    ? `${span(p.cat.minutes)} from the first message to closed. People touched it twice: the technician on site and one tap to approve.`
    : `${span(p.cat.minutes)} from the first message to closed. One person touched it: the technician on site.`;
}

type Phase = "idle" | "running" | "waiting" | "done";

export default function Tracker() {
  const [input, setInput] = useState(PRESETS[0].text);
  const [ticket, setTicket] = useState<Parsed | null>(null);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [picked, setPicked] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const reduce = useRef(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const approveRef = useRef<HTMLDivElement>(null);
  const [raisedAt, setRaisedAt] = useState(0);

  // Keep the moving part on screen: the ticket when it is raised, the
  // approve button when it appears. Phones need this most.
  useEffect(() => {
    if (!raisedAt) return;
    stageRef.current?.scrollIntoView({ block: "start", behavior: reduce.current ? "auto" : "smooth" });
  }, [raisedAt]);
  useEffect(() => {
    if (phase !== "waiting") return;
    approveRef.current?.scrollIntoView({ block: "nearest", behavior: reduce.current ? "auto" : "smooth" });
  }, [phase]);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => window.clearTimeout(timer.current);
  }, []);

  const steps = useMemo(() => (ticket ? stepsFor(ticket) : []), [ticket]);

  // Advance one step at a time; stop at the approval point.
  useEffect(() => {
    if (phase !== "running" || !ticket) return;
    if (shown >= steps.length) {
      setPhase("done");
      return;
    }
    const next = steps[shown];
    timer.current = window.setTimeout(
      () => {
        setShown((s) => s + 1);
        if (next.kind === "wait") setPhase("waiting");
      },
      reduce.current ? 0 : shown === 0 ? 150 : 1100,
    );
    return () => window.clearTimeout(timer.current);
  }, [phase, shown, steps, ticket]);

  const raise = (text: string, presetIndex?: number) => {
    const t = text.trim();
    if (!t) return;
    window.clearTimeout(timer.current);
    setTicket(parse(t, presetIndex !== undefined ? PRESETS[presetIndex] : undefined));
    setShown(0);
    setPicked(null);
    setPhase("running");
    setRaisedAt(Date.now());
  };

  // The approval point: the run stops on the "wait" step until this.
  const approve = () => setPhase("running");

  const current = steps[Math.max(0, shown - 1)];
  const status =
    phase === "idle"
      ? null
      : phase === "waiting"
        ? { label: "Waiting for approval", tone: "wait" }
        : phase === "done"
          ? { label: "Closed", tone: "ok" }
          : { label: current?.title ?? "Raised", tone: "open" };

  const presetIndex = PRESETS.findIndex((p) => p.text === input);

  return (
    <div className="trk">
      <div className="trk-input">
        <fieldset className="trk-presets">
          <legend className="trk-label">Pick a complaint, or type your own. Name a kitchen number and the kind of fault.</legend>
          {PRESETS.map((p, i) => (
            <button
              key={p.text}
              type="button"
              className={input === p.text ? "trk-chip is-on" : "trk-chip"}
              aria-pressed={input === p.text}
              onClick={() => {
                setInput(p.text);
                raise(p.text, i);
              }}
            >
              {p.text}
            </button>
          ))}
        </fieldset>
        <form
          className="trk-form"
          onSubmit={(e) => {
            e.preventDefault();
            raise(input, presetIndex >= 0 ? presetIndex : undefined);
          }}
        >
          <label htmlFor="trk-text" className="sr-only">
            Complaint
          </label>
          <input
            id="trk-text"
            className="trk-text"
            value={input}
            maxLength={120}
            onChange={(e) => setInput(e.target.value)}
            placeholder="For example: Freezer leaking water, Kitchen 15"
            autoComplete="off"
          />
          <button type="submit" className="trk-go">
            Raise it
          </button>
        </form>
      </div>

      {ticket ? (
        <div className="trk-stage" ref={stageRef}>
          <div className={`trk-slip tone-${status?.tone ?? "open"}`} aria-live="polite">
            <div className="trk-slip-top">
              <span>Ticket SK-{String(1400 + ticket.kitchen * 7).padStart(4, "0")}</span>
              <span className="trk-slip-status">{status?.label}</span>
            </div>
            <p className="trk-slip-text">{ticket.text}</p>
            <dl className="trk-slip-fields">
              <div>
                <dt>Kitchen</dt>
                <dd>{ticket.kitchen}</dd>
              </div>
              <div>
                <dt>Kind</dt>
                <dd>{ticket.cat.name}</dd>
              </div>
              <div>
                <dt>Urgency</dt>
                <dd>{ticket.cat.urgency}</dd>
              </div>
              <div>
                <dt>With</dt>
                <dd>{shown >= 3 ? ticket.cat.who : "being routed"}</dd>
              </div>
            </dl>
            <div className="trk-slip-tear" aria-hidden="true" />
          </div>

          <ol className="trk-steps">
            {steps.slice(0, shown).map((s) => (
              <li key={s.key} className={`trk-step${s.kind ? ` is-${s.kind}` : ""}`}>
                <span className="trk-dot" aria-hidden="true" />
                <div>
                  <p className="trk-step-head">
                    <span className="trk-step-title">{s.title}</span>
                    <span className="trk-time">{clock(s.at)}</span>
                  </p>
                  <p className="trk-step-body">{s.key === "closed" ? closedBody(ticket) : s.body}</p>
                  {s.kind === "wait" && phase === "waiting" ? (
                    <div className="trk-approve" ref={approveRef}>
                      <button type="button" className="trk-approve-yes" onClick={approve}>
                        Approve the repair
                      </button>
                      <span className="trk-approve-note">This is the owner's approval point. In the real system it is one tap on WhatsApp.</span>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      <div className="trk-board" ref={boardRef}>
        <div className="trk-board-head">
          <h3>Every kitchen, one board</h3>
          <p>
            {ticket
              ? `Your ticket is on Kitchen ${ticket.kitchen}. Tap any kitchen to see what is open.`
              : "Raise a complaint above and watch its kitchen change. Tap any kitchen to see what is open."}
          </p>
        </div>
        <div className="trk-grid">
          {Array.from({ length: KITCHENS }, (_, i) => i + 1).map((n) => {
            const h = HISTORY[n];
            const mine = ticket?.kitchen === n;
            let tone = h?.open ? "open" : "clear";
            if (mine) tone = phase === "done" ? "clear" : phase === "waiting" ? "wait" : "open";
            const flagged = h?.repeat && (!mine || ticket?.cat.id !== h.repeat || phase === "done");
            return (
              <button
                key={n}
                type="button"
                className={`trk-k tone-${tone}${mine ? " is-mine" : ""}${picked === n ? " is-picked" : ""}`}
                onClick={() => setPicked(picked === n ? null : n)}
                aria-pressed={picked === n}
                aria-label={`Kitchen ${n}`}
              >
                <span className="trk-k-n">{String(n).padStart(2, "0")}</span>
                {flagged ? <span className="trk-k-flag">Repeat</span> : null}
              </button>
            );
          })}
        </div>
        <p className="trk-board-detail" aria-live="polite">
          {picked
            ? boardLine(picked, ticket, phase)
            : "Orange: open. Amber: waiting for approval. Green: clear. Repeat: the same fault twice in 30 days."}
        </p>
      </div>
    </div>
  );
}

function boardLine(n: number, ticket: Parsed | null, phase: Phase): string {
  const h = HISTORY[n];
  const parts: string[] = [];
  if (ticket?.kitchen === n) {
    parts.push(
      phase === "done"
        ? `Kitchen ${n}: your ${ticket.cat.name.toLowerCase()} ticket is closed.`
        : phase === "waiting"
          ? `Kitchen ${n}: your ${ticket.cat.name.toLowerCase()} ticket is waiting for approval.`
          : `Kitchen ${n}: your ${ticket.cat.name.toLowerCase()} ticket is in progress.`,
    );
  } else {
    parts.push(`Kitchen ${n}: ${h?.open ? `${h.open} open ${h.open === 1 ? "issue" : "issues"}` : "nothing open"}.`);
  }
  if (h?.repeat) {
    const name = (CATEGORIES.find((c) => c.id === h.repeat) ?? FALLBACK).name.toLowerCase();
    parts.push(`Repeat: ${name}, twice in 30 days.`);
  }
  return parts.join(" ");
}
