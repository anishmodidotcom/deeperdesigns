"use client";

import { useEffect, useRef, useState } from "react";

// Hero for the Crowe UAE demo: a tax desk already running when the page
// opens. Sample clients sit on the 1 January or 1 July e-invoicing go-live,
// their data arrives, checks run, requests go out, and anything that needs
// judgement waits for a partner. Every client, figure and finding here is
// sample data.

type Status = "On track" | "Waiting on client" | "Needs a partner";

type Client = {
  id: number;
  name: string;
  revenue: number; // AED million, sample
  ready: number; // readiness for go-live, percent
  asp: boolean; // accredited service provider appointed
  status: Status;
};

type Event = { id: number; at: number; agent: string; text: string; tone: "ok" | "wait" | "flag" };

const START_MIN = 9 * 60 + 12;
const TICK_MS = 2000;

function clock(min: number) {
  return `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

const OPENING: Client[] = [
  { id: 1, name: "Trading group, Jebel Ali", revenue: 180, ready: 62, asp: false, status: "Needs a partner" },
  { id: 2, name: "Hospitality group, Dubai", revenue: 64, ready: 78, asp: true, status: "Waiting on client" },
  { id: 3, name: "Manufacturer, Sharjah", revenue: 95, ready: 88, asp: true, status: "On track" },
  { id: 4, name: "Clinic network, Abu Dhabi", revenue: 140, ready: 71, asp: true, status: "Waiting on client" },
  { id: 5, name: "Logistics firm, Dubai South", revenue: 58, ready: 54, asp: false, status: "Needs a partner" },
  { id: 6, name: "Retail chain, Dubai", revenue: 210, ready: 91, asp: true, status: "On track" },
  { id: 7, name: "Consultancy, DIFC", revenue: 22, ready: 38, asp: false, status: "On track" },
  { id: 8, name: "Contracting company, Ajman", revenue: 37, ready: 33, asp: false, status: "On track" },
];

// What happens on each beat, in order, looping. Pure data, so the board is
// the same for everyone who opens it.
const SCRIPT: { id: number; agent: string; text: string; tone: Event["tone"]; ready?: number; asp?: boolean; status?: Status }[] = [
  { id: 2, agent: "Intake", text: "Hospitality group uploaded 1,240 sales invoices. Checked against the e-invoicing fields.", tone: "ok", ready: 6 },
  { id: 2, agent: "Request Writer", text: "96 invoices missing a buyer TRN. One request sent to the client's finance team, list attached.", tone: "wait", status: "Waiting on client" },
  { id: 3, agent: "Readiness Check", text: "Manufacturer's invoice data passes the go-live checks. Moved to ready.", tone: "ok", ready: 5 },
  { id: 5, agent: "Readiness Check", text: "Logistics firm still has no accredited service provider, with go-live on 1 January. Raised to the partner.", tone: "flag", status: "Needs a partner" },
  { id: 4, agent: "Supplier Check", text: "Clinic network: 4 suppliers above the verification threshold not yet verified. Input tax on them held.", tone: "flag", ready: 3 },
  { id: 1, agent: "Review Desk", text: "Partner signed off the trading group's plan. Service provider shortlist sent to the client.", tone: "ok", asp: true, ready: 8, status: "Waiting on client" },
  { id: 6, agent: "Return Prep", text: "Retail chain: Q4 return workings ready, due 28 January. Review pack queued.", tone: "ok", ready: 3 },
  { id: 4, agent: "Intake", text: "Clinic network sent the supplier certificates. Verification re-run, input tax released.", tone: "ok", ready: 9, status: "On track" },
  { id: 7, agent: "Readiness Check", text: "Consultancy is on the 1 July go-live. Service provider due by 31 March; reminder set.", tone: "ok", ready: 4 },
  { id: 2, agent: "Intake", text: "Hospitality group answered the request. 96 invoices fixed at source.", tone: "ok", ready: 9, status: "On track" },
  { id: 5, agent: "Review Desk", text: "Partner called the logistics firm's CFO. Service provider appointed today.", tone: "ok", asp: true, ready: 10, status: "Waiting on client" },
  { id: 8, agent: "Request Writer", text: "Contracting company: one request for last quarter's purchase invoices, with a date.", tone: "wait", status: "Waiting on client" },
];

type Board = { now: number; beat: number; clients: Client[]; events: Event[]; pulse: number | null };

function opening(): Board {
  return {
    now: START_MIN,
    beat: 0,
    clients: OPENING.map((c) => ({ ...c })),
    events: [
      { id: 2, at: START_MIN - 7, agent: "Review Desk", text: "Trading group: no accredited service provider yet, go-live 1 January. Waiting for a partner's call.", tone: "wait" },
      { id: 1, at: START_MIN - 22, agent: "Return Prep", text: "Manufacturer's Q4 workings started from the October rules. Employee-benefit claims set aside for review.", tone: "ok" },
    ],
    pulse: null,
  };
}

function step(b: Board): Board {
  const beat = b.beat + 1;
  const now = b.now + 4;
  // After a full loop, start again from the opening board, keeping the clock.
  const base = (beat - 1) % SCRIPT.length === 0 && beat > 1 ? OPENING.map((c) => ({ ...c })) : b.clients.map((c) => ({ ...c }));
  const s = SCRIPT[(beat - 1) % SCRIPT.length];
  const c = base.find((x) => x.id === s.id);
  if (c) {
    if (s.ready) c.ready = Math.min(100, c.ready + s.ready);
    if (s.asp !== undefined) c.asp = s.asp;
    if (s.status) c.status = s.status;
  }
  const events = [{ id: (b.events[0]?.id ?? 0) + 1, at: now, agent: s.agent, text: s.text, tone: s.tone }, ...b.events].slice(0, 4);
  return { now, beat, clients: base, events, pulse: s.id };
}

export default function ClientDesk() {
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

  const { now, clients, events, pulse } = board;
  const jan = clients.filter((c) => c.revenue >= 50);
  const ready = jan.filter((c) => c.ready >= 90 && c.asp).length;
  const waiting = clients.filter((c) => c.status === "Waiting on client").length;
  const partner = clients.filter((c) => c.status === "Needs a partner").length;

  return (
    <section className="cd" ref={root} aria-label="Sample tax desk">
      <div className="cd-top">
        <div className="cd-title">
          <span className={`cd-live${live ? " is-on" : ""}`} aria-hidden="true" />
          <strong>Tax desk</strong>
          <span className="cd-sub">sample clients</span>
        </div>
        <span className="cd-clock">{clock(now)}</span>
      </div>

      <dl className="cd-kpis">
        <div>
          <dt>On the 1 January go-live</dt>
          <dd>{jan.length}</dd>
        </div>
        <div>
          <dt>Ready for it</dt>
          <dd>{ready}</dd>
        </div>
        <div>
          <dt>Waiting on the client</dt>
          <dd>{waiting}</dd>
        </div>
        <div className={partner ? "is-flag" : ""}>
          <dt>Needs a partner</dt>
          <dd>{partner}</dd>
        </div>
      </dl>

      <div className="cd-main">
        <div className="cd-table">
          <div className="cd-row cd-head">
            <span>Client</span>
            <span>Go-live</span>
            <span>Provider</span>
            <span>Readiness</span>
            <span>Status</span>
          </div>
          {clients.map((c) => (
            <div key={c.id} className={`cd-row${pulse === c.id ? " is-pulse" : ""}`}>
              <span className="cd-name">
                {c.name}
                <small>AED {c.revenue}m</small>
              </span>
              <span className="cd-mono">
                {c.revenue >= 50 ? "1 Jan" : "1 Jul"}
              </span>
              <span className={c.asp ? "cd-yes" : "cd-no"}>
                {c.asp ? "Appointed" : "Not yet"}
              </span>
              <span className="cd-bar">
                <span className="cd-bar-track">
                  <span className="cd-bar-fill" style={{ width: `${c.ready}%` }} />
                </span>
                <span className="cd-mono">{c.ready}%</span>
              </span>
              <span>
                <span className={`cd-pill s-${c.status === "On track" ? "ok" : c.status === "Needs a partner" ? "flag" : "wait"}`}>{c.status}</span>
              </span>
            </div>
          ))}
        </div>

        <ol className="cd-feed" aria-live="polite">
          {events.map((e) => (
            <li key={e.id} className={`cd-ev tone-${e.tone}`}>
              <div className="cd-ev-top">
                <span className="cd-ev-agent">{e.agent}</span>
                <span>{clock(e.at)}</span>
              </div>
              <p>{e.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="cd-note">Sample data. Clients, figures and findings are made up for the demo.</p>
    </section>
  );
}
