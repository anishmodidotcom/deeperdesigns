"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { type Currency, fill, full } from "../money";
import { prefersReduced, Tween } from "../motion";
import {
  ACTIONS_START,
  AGENTS,
  type Agent,
  BLOCKED_START,
  COST_PER_ACTION,
  EARLIER,
  type Event,
  type Kind,
  SCRIPT,
  SPEND_START,
  START_MINUTES,
  SYSTEMS,
  type SystemId,
} from "./data";

// v41: the agent control tower. One screen for every agent in the
// company: what it may reach, what it did today, what is waiting for a
// person, and what a rule stopped. The day plays on while the section is
// in view; pause one agent, revoke another, or stop them all.

// v45: the room colour is the dd/studio lime; red stays only for stop,
// revoke and blocked states.
const ROOM = "#B1EF4A";
const DANGER = "#E5484D";
const STEP_MS = 1500;
const LOG_MAX = 9;

type Run = "on" | "paused" | "revoked";
type LogEntry = { id: number; t: number; agent: string; sys?: SystemId; kind: Kind | "you"; text: string };
type Ask = { id: number; t: number; ev: Event };

function hhmm(min: number) {
  const h = Math.floor(min / 60) % 24;
  return `${String(h).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

const agentName = (id: string) => AGENTS.find((a) => a.id === id)?.name ?? id;

// The screen as it stands at 11:02, before the visitor arrives.
function opening() {
  const log: LogEntry[] = [];
  let id = 1;
  for (const ev of EARLIER) log.unshift({ id: id++, t: ev.at, agent: ev.agent, sys: ev.sys, kind: ev.kind, text: ev.text });
  return { log, id };
}

export default function ControlTower({ currency = "INR" }: { currency?: Currency }) {
  const cur = currency;
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.2 });
  const seed = useRef(opening());
  const nextId = useRef(seed.current.id);
  const [clock, setClock] = useState(START_MINUTES);
  const [cursor, setCursor] = useState(0);
  const [log, setLog] = useState<LogEntry[]>(seed.current.log);
  const [asks, setAsks] = useState<Ask[]>([]);
  const [run, setRun] = useState<Record<string, Run>>(() => Object.fromEntries(AGENTS.map((a) => [a.id, "on"])));
  const [counts, setCounts] = useState<Record<string, number>>(() => Object.fromEntries(AGENTS.map((a) => [a.id, a.today])));
  const [actions, setActions] = useState(ACTIONS_START);
  const [blocked, setBlocked] = useState(BLOCKED_START);
  const [spend, setSpend] = useState(SPEND_START);
  const [pulse, setPulse] = useState<{ agent: string; sys: SystemId; kind: Kind; n: number } | null>(null);

  const F = (s: string) => fill(s, cur);
  const anyOn = AGENTS.some((a) => run[a.id] === "on");

  function push(e: Omit<LogEntry, "id">) {
    const id = nextId.current++;
    setLog((l) => [{ ...e, id }, ...l].slice(0, LOG_MAX));
  }

  function did(agent: string, sys: SystemId, text: string, t: number) {
    push({ t, agent, sys, kind: "did", text });
    setCounts((c) => ({ ...c, [agent]: c[agent] + 1 }));
    setActions((n) => n + 1);
    setSpend((s) => s + COST_PER_ACTION);
    setPulse((p) => ({ agent, sys, kind: "did", n: (p?.n ?? 0) + 1 }));
  }

  // The day moves one event at a time while anyone is on duty.
  // biome-ignore lint/correctness/useExhaustiveDependencies: step reads current state through setters
  useEffect(() => {
    if (!inView || !anyOn || prefersReduced()) return;
    const id = window.setTimeout(step, STEP_MS);
    return () => window.clearTimeout(id);
  }, [inView, anyOn, cursor, asks, run]);

  function step() {
    for (let k = 0; k < SCRIPT.length; k++) {
      const i = (cursor + k) % SCRIPT.length;
      const ev = SCRIPT[i];
      if (run[ev.agent] !== "on") continue;
      if (ev.kind === "ask" && (asks.length >= 3 || asks.some((a) => a.ev === ev))) continue;
      const t = clock + 1 + (i % 3 === 0 ? 1 : 0);
      setClock(t);
      setCursor(i + 1);
      if (ev.kind === "did") did(ev.agent, ev.sys, ev.text, t);
      if (ev.kind === "blocked") {
        push({ t, agent: ev.agent, sys: ev.sys, kind: "blocked", text: ev.text });
        setBlocked((n) => n + 1);
        setPulse((p) => ({ agent: ev.agent, sys: ev.sys, kind: "blocked", n: (p?.n ?? 0) + 1 }));
      }
      if (ev.kind === "ask") {
        const id = nextId.current++;
        setAsks((a) => [...a, { id, t, ev }]);
        push({ t, agent: ev.agent, sys: ev.sys, kind: "ask", text: ev.text });
        setPulse((p) => ({ agent: ev.agent, sys: ev.sys, kind: "ask", n: (p?.n ?? 0) + 1 }));
      }
      return;
    }
  }

  function decide(a: Ask, choice: "yes" | "hold" | "no") {
    setAsks((list) => list.filter((x) => x.id !== a.id));
    const t = clock;
    const what = a.ev.title ?? "the request";
    if (choice === "yes") {
      push({ t, agent: a.ev.agent, kind: "you", text: `Approved ${what}` });
      window.setTimeout(() => did(a.ev.agent, a.ev.sys, a.ev.done ?? "Done", t + 1), 900);
    } else if (choice === "hold") {
      push({ t, agent: a.ev.agent, kind: "you", text: `Held ${what} until tomorrow 09:00` });
    } else {
      push({ t, agent: a.ev.agent, kind: "you", text: `Declined ${what}. ${agentName(a.ev.agent)} will not ask again today` });
    }
  }

  function setAgent(id: string, to: Run) {
    setRun((r) => ({ ...r, [id]: to }));
    const verb = to === "paused" ? "Paused" : to === "revoked" ? "Revoked every access for" : "Resumed";
    push({ t: clock, agent: id, kind: "you", text: `${verb} ${agentName(id)}` });
    if (to === "revoked") setAsks((list) => list.filter((x) => x.ev.agent !== id));
  }

  function stopAll() {
    if (anyOn) {
      setRun((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v === "on" ? "paused" : v])));
      push({ t: clock, agent: "all", kind: "you", text: "Paused every agent. Nothing runs until you resume" });
    } else {
      setRun((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, v === "paused" ? "on" : v])));
      push({ t: clock, agent: "all", kind: "you", text: "Resumed every agent you had paused" });
    }
  }

  const running = AGENTS.filter((a) => run[a.id] === "on").length;

  return (
    <div className="ct" ref={root} style={{ ["--room" as string]: ROOM, ["--danger" as string]: DANGER }}>
      {/* Top strip */}
      <div className="ct-top">
        <dl className="ct-kpis">
          <div>
            <dt>Agents on duty</dt>
            <dd>
              {running}
              <small> of {AGENTS.length}</small>
            </dd>
          </div>
          <div>
            <dt>Actions today</dt>
            <dd>
              <Tween value={actions} format={(n) => Math.round(n).toLocaleString("en-IN")} ms={400} />
            </dd>
          </div>
          <div className={asks.length ? "is-ask" : ""}>
            <dt>Waiting for you</dt>
            <dd>{asks.length}</dd>
          </div>
          <div>
            <dt>Stopped by a rule</dt>
            <dd>{blocked}</dd>
          </div>
          <div>
            <dt>Model spend today</dt>
            <dd>
              <Tween value={spend} format={(n) => full(n, cur)} ms={400} />
            </dd>
          </div>
        </dl>
        <div className="ct-clock">
          <span className="ct-live" data-on={anyOn && inView ? "true" : "false"} aria-hidden="true" />
          <span>{anyOn ? "Live" : "All paused"}</span>
          <span className="ct-time">{hhmm(clock)}</span>
          <button type="button" className={`ct-kill${anyOn ? "" : " is-off"}`} onClick={stopAll}>
            {anyOn ? "Pause every agent" : "Resume all"}
          </button>
        </div>
      </div>

      <div className="ct-main">
        {/* Roster and access */}
        <section className="ct-roster" aria-label="Agents and what they can reach">
          <table>
            <thead>
              <tr>
                <th className="ct-th-agent">Agent and its rule</th>
                {SYSTEMS.map((s) => (
                  <th key={s.id} className="ct-th-sys">
                    <span>{s.label}</span>
                  </th>
                ))}
                <th className="num">Today</th>
                <th className="ct-th-ctl">
                  <span className="sr-only">Controls</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {AGENTS.map((a) => (
                <Row
                  key={a.id}
                  a={a}
                  state={run[a.id]}
                  count={counts[a.id]}
                  pulse={pulse && pulse.agent === a.id ? pulse : null}
                  rule={F(a.rule)}
                  onSet={(to) => setAgent(a.id, to)}
                />
              ))}
            </tbody>
          </table>
          <p className="ct-legend">
            <span>
              <i className="ct-dot is-w" /> reads and changes
            </span>
            <span>
              <i className="ct-dot is-r" /> reads only
            </span>
            <span>
              <i className="ct-dot is-none" /> no access
            </span>
          </p>
        </section>

        <div className="ct-side">
          {/* Approvals */}
          <section className="ct-asks" aria-label="Waiting for you">
            <h3>
              Waiting for a yes <span>{asks.length}</span>
            </h3>
            {asks.length === 0 && <p className="ct-empty">Nothing waiting. Every agent is inside its rules.</p>}
            <AnimatePresence initial={false}>
              {asks.map((a) => (
                <motion.div
                  key={a.id}
                  className="ct-ask"
                  layout
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="ct-ask-who">
                    {agentName(a.ev.agent)} <span>{hhmm(a.t)}</span>
                  </p>
                  <p className="ct-ask-what">{F(a.ev.text)}</p>
                  <div className="ct-ask-btns">
                    <button type="button" className="is-yes" onClick={() => decide(a, "yes")}>
                      Approve
                    </button>
                    <button type="button" onClick={() => decide(a, "hold")}>
                      Hold
                    </button>
                    <button type="button" onClick={() => decide(a, "no")}>
                      Decline
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </section>

          {/* Log */}
          <section className="ct-log" aria-label="Activity log">
            <h3>Activity log</h3>
            <ol aria-live="polite">
              <AnimatePresence initial={false}>
                {log.map((l) => (
                  <motion.li
                    key={l.id}
                    className={`is-${l.kind}`}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="ct-log-t">{hhmm(l.t)}</span>
                    <span className="ct-log-body">
                      <strong>{l.kind === "you" ? "You" : agentName(l.agent)}</strong>
                      <span>{F(l.text)}</span>
                    </span>
                    <span className="ct-log-tag">{TAG[l.kind]}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ol>
          </section>
        </div>
      </div>

      <style>{CSS}</style>
    </div>
  );
}

const TAG: Record<Kind | "you", string> = { did: "Done", ask: "Asked", blocked: "Stopped", you: "You" };

function Row({
  a,
  state,
  count,
  pulse,
  rule,
  onSet,
}: {
  a: Agent;
  state: Run;
  count: number;
  pulse: { sys: SystemId; kind: Kind; n: number } | null;
  rule: string;
  onSet: (to: Run) => void;
}) {
  return (
    <tr className={`ct-row is-${state}`}>
      <td className="ct-agent">
        <span className="ct-agent-name">
          <i className={`ct-state is-${state}`} aria-hidden="true" />
          {a.name}
        </span>
        <span className="ct-agent-rule">{state === "revoked" ? "Access revoked. Nothing it can reach." : rule}</span>
      </td>
      {SYSTEMS.map((s) => {
        const level = state === "revoked" ? undefined : a.access[s.id];
        const hit = pulse && pulse.sys === s.id ? pulse : null;
        return (
          <td key={s.id} className="ct-cell" data-label={s.label}>
            <span className="ct-cell-in">
              <i className={`ct-dot ${level === "w" ? "is-w" : level === "r" ? "is-r" : "is-none"}`} />
              {hit && <i key={hit.n} className={`ct-ping is-${hit.kind}`} aria-hidden="true" />}
            </span>
            <span className="sr-only">
              {s.label}: {level === "w" ? "reads and changes" : level === "r" ? "reads" : "no access"}
            </span>
          </td>
        );
      })}
      <td className="num ct-count">
        <Tween value={count} format={(n) => String(Math.round(n))} ms={300} />
      </td>
      <td className="ct-ctl">
        {state === "on" && (
          <>
            <button type="button" onClick={() => onSet("paused")}>
              Pause
            </button>
            <button type="button" className="is-danger" onClick={() => onSet("revoked")}>
              Revoke
            </button>
          </>
        )}
        {state === "paused" && (
          <>
            <button type="button" onClick={() => onSet("on")}>
              Resume
            </button>
            <button type="button" className="is-danger" onClick={() => onSet("revoked")}>
              Revoke
            </button>
          </>
        )}
        {state === "revoked" && (
          <button type="button" onClick={() => onSet("on")}>
            Restore
          </button>
        )}
      </td>
    </tr>
  );
}

const CSS = `
.ct .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.ct { border: 1px solid var(--border); border-radius: 16px; background: var(--bg-elev); overflow: hidden; }
.ct-top { display: flex; justify-content: space-between; align-items: stretch; border-bottom: 1px solid var(--border); flex-wrap: wrap; }
.ct-kpis { margin: 0; display: grid; grid-template-columns: repeat(5, auto); flex: 1; }
.ct-kpis > div { padding: 16px 22px; border-right: 1px solid var(--border); }
.ct-kpis dt { font-size: 12px; color: var(--fg-muted); margin-bottom: 6px; white-space: nowrap; }
.ct-kpis dd { margin: 0; font-size: 26px; font-weight: 500; letter-spacing: -0.02em; line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap; }
.ct-kpis small { font-size: 13px; color: var(--fg-dim); font-weight: 400; letter-spacing: 0; }
.ct-kpis .is-ask dd { color: #F2C27A; }
.ct-clock { display: flex; align-items: center; gap: 10px; padding: 12px 20px; font-size: 13px; color: var(--fg-muted); }
.ct-time { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 15px; color: var(--fg); margin-right: 6px; font-variant-numeric: tabular-nums; }
.ct-live { width: 8px; height: 8px; border-radius: 50%; background: var(--fg-dim); }
.ct-live[data-on="true"] { background: #77FCBB; animation: ctLive 1.6s ease-out infinite; }
@keyframes ctLive { 0% { box-shadow: 0 0 0 0 rgba(42,157,143,0.6); } 100% { box-shadow: 0 0 0 10px rgba(42,157,143,0); } }
.ct-kill { padding: 9px 14px; border-radius: 999px; font-size: 13px; font-weight: 500; border: 1px solid var(--danger); color: #FFB4B6; background: color-mix(in srgb, var(--danger) 12%, transparent); transition: background 200ms; }
.ct-kill:hover { background: color-mix(in srgb, var(--danger) 22%, transparent); }
.ct-kill.is-off { border-color: #77FCBB; color: #7DD3C7; background: rgba(42,157,143,0.12); }

.ct-main { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(300px, 1fr); }
.ct-roster { padding: 6px 0 14px; border-right: 1px solid var(--border); min-width: 0; overflow-x: auto; }
.ct-roster table { width: 100%; border-collapse: collapse; font-size: 13px; }
.ct-roster th { font-weight: 400; font-size: 11px; color: var(--fg-dim); padding: 12px 6px 10px; border-bottom: 1px solid var(--border-strong); vertical-align: bottom; }
.ct-th-agent { text-align: left; padding-left: 20px !important; }
.ct-th-sys { width: 44px; }
.ct-th-sys span { display: inline-block; writing-mode: vertical-rl; transform: rotate(180deg); white-space: nowrap; line-height: 1; }
.ct-roster .num { text-align: right; padding-right: 10px; }
.ct-row td { border-bottom: 1px solid var(--border); padding: 10px 6px; vertical-align: middle; transition: opacity 300ms; }
.ct-row.is-paused td:not(.ct-ctl) { opacity: 0.5; }
.ct-row.is-revoked td:not(.ct-ctl) { opacity: 0.32; }
.ct-agent { padding-left: 20px !important; min-width: 210px; }
.ct-agent-name { display: flex; align-items: center; gap: 8px; font-weight: 500; color: var(--fg); font-size: 14px; }
.ct-agent-rule { display: block; font-size: 12px; color: var(--fg-dim); margin: 3px 0 0 14px; line-height: 1.4; }
.ct-state { width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0; background: #77FCBB; }
.ct-state.is-paused { background: #E5A13B; }
.ct-state.is-revoked { background: var(--danger); }
.ct-cell { text-align: center; }
.ct-cell-in { position: relative; display: inline-grid; place-items: center; width: 22px; height: 22px; }
.ct-dot { display: block; width: 10px; height: 10px; border-radius: 50%; font-style: normal; }
.ct-dot.is-w { background: var(--fg); }
.ct-dot.is-r { border: 1.5px solid var(--fg-muted); }
.ct-dot.is-none { width: 8px; height: 1.5px; border-radius: 1px; background: var(--border-strong); }
.ct-ping { position: absolute; inset: -2px; border-radius: 50%; border: 2px solid #77FCBB; animation: ctPing 1.1s cubic-bezier(.16,1,.3,1) forwards; pointer-events: none; }
.ct-ping.is-ask { border-color: #E5A13B; }
.ct-ping.is-blocked { border-color: var(--danger); border-radius: 6px; animation-duration: 1.5s; }
@keyframes ctPing { 0% { transform: scale(0.6); opacity: 1; } 100% { transform: scale(1.9); opacity: 0; } }
.ct-count { font-variant-numeric: tabular-nums; color: var(--fg-muted); }
.ct-ctl { white-space: nowrap; text-align: right; padding-right: 16px !important; }
.ct-ctl button { font-size: 12px; padding: 5px 9px; border-radius: 7px; border: 1px solid var(--border-strong); background: transparent; color: var(--fg-muted); margin-left: 6px; transition: color 150ms, border-color 150ms; }
.ct-ctl button:hover { color: var(--fg); border-color: var(--fg-dim); }
.ct-ctl button.is-danger:hover { color: #FFB4B6; border-color: var(--danger); }
.ct-legend { display: flex; gap: 18px; flex-wrap: wrap; margin: 12px 20px 0; font-size: 12px; color: var(--fg-dim); }
.ct-legend span { display: inline-flex; align-items: center; gap: 7px; }

.ct-side { display: flex; flex-direction: column; min-width: 0; }
.ct-side h3 { font-size: 13px; font-weight: 500; margin: 0 0 12px; display: flex; gap: 8px; align-items: center; }
.ct-side h3 span { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; color: #F2C27A; }
.ct-asks { padding: 16px 18px; border-bottom: 1px solid var(--border); min-height: 132px; }
.ct-empty { font-size: 13px; color: var(--fg-dim); margin: 0; }
.ct-ask { border: 1px solid rgba(229,161,59,0.45); background: rgba(229,161,59,0.07); border-radius: 10px; padding: 12px 12px 10px; margin-bottom: 8px; }
.ct-ask-who { display: flex; justify-content: space-between; font-size: 12px; color: #F2C27A; margin: 0 0 4px; }
.ct-ask-who span { font-family: var(--font-geist-mono), ui-monospace, monospace; color: var(--fg-dim); }
.ct-ask-what { font-size: 13px; line-height: 1.45; color: var(--fg); margin: 0 0 10px; }
.ct-ask-btns { display: flex; gap: 6px; }
.ct-ask-btns button { font-size: 12px; padding: 6px 11px; border-radius: 7px; border: 1px solid var(--border-strong); background: transparent; color: var(--fg-muted); }
.ct-ask-btns button.is-yes { background: var(--fg); color: #0B0A10; border-color: var(--fg); font-weight: 500; }
.ct-log { padding: 16px 18px; flex: 1; }
.ct-log ol { list-style: none; margin: 0; padding: 0; }
.ct-log li { display: grid; grid-template-columns: 42px 1fr auto; gap: 10px; padding: 8px 0; border-top: 1px solid var(--border); font-size: 12.5px; line-height: 1.45; overflow: hidden; }
.ct-log-t { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; color: var(--fg-dim); padding-top: 1px; }
.ct-log-body { display: flex; flex-direction: column; color: var(--fg-muted); min-width: 0; }
.ct-log-body strong { font-weight: 500; color: var(--fg); }
.ct-log-tag { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 10px; letter-spacing: 0.06em; text-transform: uppercase; padding: 2px 6px; border-radius: 4px; height: fit-content; color: #7DD3C7; background: rgba(42,157,143,0.12); }
.ct-log li.is-ask .ct-log-tag { color: #F2C27A; background: rgba(229,161,59,0.14); }
.ct-log li.is-blocked .ct-log-tag { color: #FFB4B6; background: color-mix(in srgb, var(--danger) 16%, transparent); }
.ct-log li.is-you .ct-log-tag { color: var(--fg); background: rgba(255,255,255,0.08); }

@media (max-width: 1180px) {
  .ct-kpis { grid-template-columns: repeat(3, auto); }
  .ct-kpis > div { border-bottom: 1px solid var(--border); }
}
@media (max-width: 1023px) {
  .ct-main { grid-template-columns: 1fr; }
  .ct-roster { border-right: 0; border-bottom: 1px solid var(--border); }
  .ct-top { flex-direction: column; }
  .ct-kpis { grid-template-columns: repeat(3, 1fr); }
  .ct-clock { flex-wrap: wrap; }
}
@media (max-width: 720px) {
  .ct-kpis { grid-template-columns: repeat(2, 1fr); }
  .ct-kpis > div { padding: 14px 16px; }
  .ct-kpis dd { font-size: 22px; }
  .ct-roster table, .ct-roster tbody { display: block; }
  .ct-roster thead { display: none; }
  .ct-row { display: grid; grid-template-columns: repeat(7, 1fr); padding: 12px 16px; border-bottom: 1px solid var(--border); gap: 4px 0; }
  .ct-row td { border: 0; padding: 0; }
  .ct-agent { grid-column: 1 / -1; padding: 0 !important; margin-bottom: 6px; min-width: 0; }
  .ct-cell { display: flex; flex-direction: column; align-items: center; gap: 4px; }
  .ct-cell::after { content: attr(data-label); font-size: 9px; color: var(--fg-dim); white-space: nowrap; }
  .ct-count { display: none; }
  .ct-ctl { grid-column: 1 / -1; text-align: left; padding: 8px 0 0 !important; }
  .ct-ctl button:first-child { margin-left: 0; }
  .ct-legend { margin: 12px 16px 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ct-ping, .ct-live[data-on="true"] { animation: none; }
}
`;
