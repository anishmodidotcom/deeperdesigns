"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Currency } from "../money";
import { prefersReduced, Tween } from "../motion";
import { FUNNEL, L, LEADS, MODULES, type Msg, STAGES, TOPICS } from "./data";

// v41: Academy OS. One student's term, from the parent's first WhatsApp
// message to the certificate. The phone shows what the parent sees; the
// window shows what the institute's staff see; the agent named on each
// stage did the work in between. Plays on its own once in view.

const ROOM = "#D97706";
const SUB_MS = 720;

const subsFor = (i: number) => STAGES[i].chat.length * 2 + 3;

export default function Academy({ currency = "INR" }: { currency?: Currency }) {
  const cur = currency;
  const root = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.25 });
  const [stage, setStage] = useState(0);
  const [sub, setSub] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!inView || started) return;
    setStarted(true);
    if (prefersReduced()) {
      setSub(subsFor(0));
      return;
    }
    setPlaying(true);
  }, [inView, started]);

  useEffect(() => {
    if (!inView || !playing) return;
    const id = window.setTimeout(() => {
      if (sub < subsFor(stage)) setSub(sub + 1);
      else if (stage < STAGES.length - 1) {
        setStage(stage + 1);
        setSub(0);
      } else setPlaying(false);
    }, SUB_MS);
    return () => window.clearTimeout(id);
  }, [inView, playing, sub, stage]);

  // Keep the newest message in view inside the phone, without moving the page.
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on every beat
  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: prefersReduced() ? "auto" : "smooth" });
  }, [sub, stage]);

  const s = STAGES[stage];
  const shown = Math.min(s.chat.length, Math.floor(sub / 2));
  const typing = sub % 2 === 1 && Math.floor(sub / 2) < s.chat.length && s.chat[Math.floor(sub / 2)].from === "academy";
  const stageDone = sub >= subsFor(stage);

  function go(i: number, play = false) {
    setStage(i);
    setSub(prefersReduced() || !play ? subsFor(i) : 0);
    setPlaying(play);
  }

  const history: { m: Msg; key: string; stage: number }[] = [];
  STAGES.forEach((st, i) => {
    if (i > stage) return;
    const n = i < stage ? st.chat.length : shown;
    st.chat.slice(0, n).forEach((m, j) => history.push({ m, key: `${i}-${j}`, stage: i }));
  });

  const funnel = FUNNEL.map((f, idx) => {
    const at = STAGES.findIndex((x) => x.funnel === idx);
    const reached = at >= 0 && (stage > at || (stage === at && shown >= 1));
    return { ...f, value: f.value + (reached ? 1 : 0), reached };
  });

  return (
    <div className="ac" ref={root} style={{ ["--room" as string]: ROOM }}>
      {/* Stepper */}
      <div className="ac-steps-wrap">
        <ol className="ac-steps">
          {STAGES.map((st, i) => (
            <li key={st.key} className={i < stage ? "is-done" : i === stage ? "is-on" : ""}>
              <button type="button" onClick={() => go(i, true)} aria-current={i === stage ? "step" : undefined}>
                <span className="ac-step-n">{i + 1}</span>
                <span className="ac-step-name">{st.name}</span>
                <span className="ac-step-agent">{st.agent}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="ac-body">
        {/* The parent's phone */}
        <section className="ac-phone" aria-label="What the parent sees">
          <div className="ac-phone-top">
            <span className="ac-avatar" aria-hidden="true">
              A
            </span>
            <span>
              <strong>The academy</strong>
              <small>Business account · replies in a minute</small>
            </span>
          </div>
          <div className="ac-chat" ref={chatRef} aria-live="polite">
            {history.map(({ m, key }) => (
              <div key={key} className={`ac-msg is-${m.from}`}>
                {m.from === "note" ? (
                  <p>{L(m.text, cur)}</p>
                ) : (
                  <>
                    <p>{L(m.text, cur)}</p>
                    <span>{m.at}</span>
                  </>
                )}
              </div>
            ))}
            {typing && (
              <div className="ac-msg is-academy ac-typing" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>
        </section>

        {/* The institute's screen */}
        <section className="ac-os" aria-label="What the institute's staff see">
          <div className="ac-os-nav">
            <span className="ac-os-brand">Academy OS</span>
            {["Leads", "Calendar", "Students", "Fees", "Learning", "Tests", "Certificates"].map((t, i) => (
              <button key={t} type="button" className={i === stage ? "is-on" : ""} onClick={() => go(i)}>
                {t}
              </button>
            ))}
          </div>
          <div className="ac-os-main">
            <p className="ac-did">
              <span className="ac-did-agent">{s.agent}</span>
              {s.did}
            </p>
            <OsView k={s.key} shown={shown} done={stageDone} cur={cur} />
          </div>
        </section>
      </div>

      {/* Centre funnel */}
      <div className="ac-funnel">
        <div>
        <p className="ac-kicker">This term, all four centres</p>
        <ol>
          {funnel.map((f) => (
            <li key={f.label} className={f.reached ? "is-hit" : ""}>
              <span className="ac-f-n">
                <Tween value={f.value} format={(n) => Math.round(n).toLocaleString("en-IN")} ms={500} />
              </span>
              <span className="ac-f-l">{f.label}</span>
            </li>
          ))}
        </ol>
        </div>
        <div className="ac-ctl">
        <button type="button" onClick={() => go(Math.max(0, stage - 1))} disabled={stage === 0} aria-label="Previous stage">
          <Chevron dir="l" />
        </button>
        <button
          type="button"
          className="ac-play"
          onClick={() => {
            if (!playing && stage === STAGES.length - 1 && stageDone) go(0, true);
            else setPlaying(!playing);
          }}
        >
          {playing ? "Pause" : stage === STAGES.length - 1 && stageDone ? "Play again" : "Play"}
        </button>
        <button
          type="button"
          onClick={() => go(Math.min(STAGES.length - 1, stage + 1))}
          disabled={stage === STAGES.length - 1}
          aria-label="Next stage"
        >
          <Chevron dir="r" />
        </button>
      </div>
      </div>

      <style>{CSS}</style>
    </div>
  );
}

function OsView({ k, shown, done, cur }: { k: string; shown: number; done: boolean; cur: Currency }) {
  if (k === "enquiry") {
    const status = shown >= 3 ? "Wants a session" : shown >= 2 ? "Replied 18:41" : "New";
    return (
      <table className="ac-table">
        <thead>
          <tr>
            <th>Lead</th>
            <th>Interested in</th>
            <th>Source</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {shown >= 1 && (
            <tr className="is-new">
              <td>Parent, Class 6</td>
              <td>Olympiad maths L2</td>
              <td>WhatsApp</td>
              <td>
                <span className="ac-pill is-room">{status}</span>
              </td>
            </tr>
          )}
          {LEADS.map((l) => (
            <tr key={l.who + l.what}>
              <td>{l.who}</td>
              <td>{l.what}</td>
              <td>{l.src}</td>
              <td>
                <span className="ac-pill">{l.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (k === "counsel") {
    const slots = ["09:30", "10:30", "11:30", "12:30"];
    return (
      <div className="ac-cal">
        <div className="ac-cal-grid">
          <span />
          {["Thu 3", "Fri 4", "Sat 5"].map((d) => (
            <span key={d} className="ac-cal-day">
              {d} Dec
            </span>
          ))}
          {slots.map((t) => (
            <Slotrow key={t} t={t} shown={shown} />
          ))}
        </div>
        <ul className="ac-checks">
          <li className={shown >= 1 ? "is-on" : ""}>Booking confirmed by WhatsApp, with a change link</li>
          <li className={shown >= 2 ? "is-on" : ""}>Reminder sent the evening before</li>
          <li className={shown >= 3 ? "is-on" : ""}>Counsellor&rsquo;s notes saved to the lead: 34 of 40, Level 2</li>
        </ul>
      </div>
    );
  }
  if (k === "enrol") {
    return (
      <div className="ac-profile">
        <div className={`ac-card${shown >= 3 ? " is-live" : ""}`}>
          <p className="ac-card-k">{shown >= 3 ? "Student record" : "Waiting for the form"}</p>
          <h4>Ishaan M., Class 6</h4>
          <dl>
            <div>
              <dt>Admission</dt>
              <dd>{shown >= 3 ? "ADM-26-0412" : "Pending"}</dd>
            </div>
            <div>
              <dt>Programme</dt>
              <dd>Olympiad maths, Level 2</dd>
            </div>
            <div>
              <dt>Batch</dt>
              <dd>{shown >= 3 ? "L2-SAT-A, Saturdays 10:00" : "Held for 48 hours"}</dd>
            </div>
            <div>
              <dt>Centre</dt>
              <dd>{L("{centre}", cur)}</dd>
            </div>
            <div>
              <dt>Guardian</dt>
              <dd>Mother, on WhatsApp</dd>
            </div>
          </dl>
        </div>
        <div className="ac-seats">
          <p className="ac-card-k">Batch L2-SAT-A</p>
          <div className="ac-seat-grid">
            {Array.from({ length: 18 }, (_, i) => (
              <i key={`seat-${i + 1}`} className={i < 14 ? "is-taken" : i === 14 && shown >= 3 ? "is-new" : ""} />
            ))}
          </div>
          <p className="ac-seat-note">{shown >= 3 ? "15 of 18 taken" : "14 of 18 taken"}</p>
        </div>
      </div>
    );
  }
  if (k === "fees") {
    const paid = shown >= 2;
    return (
      <table className="ac-table">
        <thead>
          <tr>
            <th>Instalment</th>
            <th>Due</th>
            <th className="num">Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className={paid ? "is-new" : ""}>
            <td>1 of 3</td>
            <td>5 Dec</td>
            <td className="num">{L("{m:6000}", cur)}</td>
            <td>
              <span className={`ac-pill${paid ? " is-good" : " is-room"}`}>
                {paid ? L("Paid by {pay}, 13:11 · R-26-1187", cur) : shown >= 1 ? "Link sent" : "Due"}
              </span>
            </td>
          </tr>
          <tr>
            <td>2 of 3</td>
            <td>7 Jan</td>
            <td className="num">{L("{m:6000}", cur)}</td>
            <td>
              <span className="ac-pill">{shown >= 3 ? "Reminder set for 4 Jan" : "Scheduled"}</span>
            </td>
          </tr>
          <tr>
            <td>3 of 3</td>
            <td>7 Feb</td>
            <td className="num">{L("{m:6000}", cur)}</td>
            <td>
              <span className="ac-pill">{shown >= 3 ? "Reminder set for 4 Feb" : "Scheduled"}</span>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={2}>Term fee</td>
            <td className="num">{L("{m:18000}", cur)}</td>
            <td>{paid ? L("{m:6000} received", cur) : "Nothing received"}</td>
          </tr>
        </tfoot>
      </table>
    );
  }
  if (k === "learn") {
    return (
      <div className="ac-learn">
        <div>
          <p className="ac-card-k">Attendance</p>
          <div className="ac-att">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={`att-${i + 1}`} className={i < 6 ? "is-in" : ""} style={{ animationDelay: `${i * 70}ms` }} />
            ))}
          </div>
          <p className="ac-seat-note">6 of 6 so far, 6 classes to go</p>
        </div>
        <div>
          <p className="ac-card-k">Online lessons</p>
          {MODULES.map((m) => (
            <div key={m.name} className="ac-bar-row">
              <span>{m.name}</span>
              <span className="ac-bar">
                <span style={{ width: `${(m.done / m.of) * 100}%` }} />
              </span>
              <span className="ac-bar-n">
                {m.done}/{m.of}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (k === "test") {
    return (
      <div className="ac-test">
        <div className="ac-score">
          <span className="ac-score-n">
            <Tween value={shown >= 1 ? 31 : 0} format={(n) => String(Math.round(n))} />
            <small>/40</small>
          </span>
          <span className="ac-seat-note">Mid-term, marked in 4 minutes</span>
        </div>
        <div className="ac-topics">
          {TOPICS.map((t) => (
            <div key={t.name} className={`ac-bar-row${t.got / t.of < 0.7 ? " is-weak" : ""}`}>
              <span>{t.name}</span>
              <span className="ac-bar">
                <span style={{ width: shown >= 1 ? `${(t.got / t.of) * 100}%` : "0%" }} />
              </span>
              <span className="ac-bar-n">
                {t.got}/{t.of}
              </span>
            </div>
          ))}
          <p className="ac-remedy">Geometry under 70%: two practice sets added, doubt session Thursday 17:00.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="ac-certwrap">
      <div className={`ac-cert${shown >= 1 ? " is-live" : ""}`}>
        <p className="ac-cert-k">Certificate of completion</p>
        <p className="ac-cert-name">Ishaan M.</p>
        <p className="ac-cert-line">has completed Olympiad maths, Level 2, with 84%</p>
        <div className="ac-cert-foot">
          <span>Issued 15 Mar 2027 · {L("{centre}", cur)}</span>
          <span className="ac-cert-code">Verify: 7Q4K-2M9P</span>
        </div>
        {done && <span className="ac-stamp">Verified</span>}
      </div>
      <ul className="ac-checks">
        <li className={shown >= 1 ? "is-on" : ""}>Certificate issued and sent to the parent</li>
        <li className={shown >= 1 ? "is-on" : ""}>Public verify page live for the code</li>
        <li className={shown >= 2 ? "is-on" : ""}>Re-enrolled for Level 3, Saturday seat kept</li>
      </ul>
    </div>
  );
}

function Slotrow({ t, shown }: { t: string; shown: number }) {
  const cells = [
    t === "09:30" ? "Counselling, Class 4" : t === "11:30" ? "Counselling, Class 8" : "",
    t === "10:30" ? "Demo class, coding" : "",
    t === "10:30" && shown >= 1 ? "NEW" : t === "12:30" ? "Counselling, Class 9" : "",
  ];
  return (
    <>
      <span className="ac-cal-t">{t}</span>
      {cells.map((c, i) => (
        <span key={`${t}-${i}`} className={`ac-cal-cell${c === "NEW" ? " is-new" : c ? " is-busy" : ""}`}>
          {c === "NEW" ? "Counselling, Class 6 · Ms Rao" : c}
        </span>
      ))}
    </>
  );
}

function Chevron({ dir }: { dir: "l" | "r" }) {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path
        d={dir === "l" ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const CSS = `
.ac { border: 1px solid var(--border); border-radius: 16px; background: var(--bg-elev); overflow: hidden; }
.ac-kicker, .ac-card-k { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--fg-dim); margin: 0 0 10px; }

.ac-steps-wrap { display: flex; align-items: stretch; border-bottom: 1px solid var(--border); }
.ac-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); flex: 1; }
.ac-steps li { border-right: 1px solid var(--border); position: relative; }
.ac-steps li::after { content: ""; position: absolute; left: 0; bottom: 0; height: 2px; width: 0; background: var(--room); transition: width 600ms cubic-bezier(.16,1,.3,1); }
.ac-steps li.is-done::after, .ac-steps li.is-on::after { width: 100%; }
.ac-steps li.is-on::after { animation: acGrow 1.2s ease-out; }
@keyframes acGrow { from { width: 0; } }
.ac-steps button { width: 100%; text-align: left; padding: 14px 14px 12px; background: transparent; border: 0; color: inherit; display: grid; grid-template-columns: auto 1fr; gap: 2px 8px; }
.ac-step-n { grid-row: 1 / 3; width: 20px; height: 20px; border-radius: 50%; border: 1px solid var(--border-strong); font-size: 11px; display: grid; place-items: center; color: var(--fg-dim); font-variant-numeric: tabular-nums; }
.ac-step-name { font-size: 13px; font-weight: 500; color: var(--fg-muted); }
.ac-step-agent { font-size: 11px; color: var(--fg-dim); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ac-steps li.is-done .ac-step-n { background: var(--room); border-color: var(--room); color: #0B0A10; }
.ac-steps li.is-on .ac-step-n { border-color: var(--room); color: var(--fg); }
.ac-steps li.is-on .ac-step-name, .ac-steps li.is-done .ac-step-name { color: var(--fg); }
.ac-ctl { display: flex; align-items: center; gap: 6px; }
.ac-ctl button { height: 32px; min-width: 32px; border-radius: 8px; border: 1px solid var(--border-strong); background: transparent; color: var(--fg-muted); display: grid; place-items: center; padding: 0 10px; font-size: 13px; }
.ac-ctl button:disabled { opacity: 0.35; }
.ac-ctl .ac-play { background: var(--room); border-color: var(--room); color: #0B0A10; font-weight: 500; min-width: 92px; }

.ac-body { display: grid; grid-template-columns: 340px minmax(0, 1fr); gap: 0; }
.ac-phone { margin: 20px; border: 1px solid var(--border-strong); border-radius: 26px; background: var(--bg); overflow: hidden; display: flex; flex-direction: column; height: 520px; }
.ac-phone-top { display: flex; gap: 10px; align-items: center; padding: 14px 16px; border-bottom: 1px solid var(--border); }
.ac-phone-top strong { display: block; font-size: 14px; font-weight: 500; }
.ac-phone-top small { font-size: 11px; color: var(--fg-dim); }
.ac-avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--room); color: #0B0A10; display: grid; place-items: center; font-weight: 600; font-size: 14px; }
.ac-chat { flex: 1; overflow-y: auto; padding: 14px 12px; display: flex; flex-direction: column; gap: 8px; scrollbar-width: thin; }
.ac-msg { max-width: 86%; padding: 9px 11px 6px; border-radius: 12px; font-size: 13px; line-height: 1.45; animation: acIn 380ms cubic-bezier(.16,1,.3,1) both; }
.ac-msg p { margin: 0 0 4px; }
.ac-msg span { display: block; text-align: right; font-size: 10px; color: var(--fg-dim); }
.ac-msg.is-parent { align-self: flex-end; background: color-mix(in srgb, var(--room) 22%, var(--bg)); border-bottom-right-radius: 4px; }
.ac-msg.is-academy { align-self: flex-start; background: var(--bg-elev); border: 1px solid var(--border); border-bottom-left-radius: 4px; }
.ac-msg.is-note { align-self: center; max-width: 94%; background: transparent; border: 1px dashed var(--border-strong); color: var(--fg-muted); font-size: 12px; text-align: center; }
.ac-typing { display: flex; gap: 4px; padding: 12px 14px; }
.ac-typing i { width: 6px; height: 6px; border-radius: 50%; background: var(--fg-dim); animation: acDot 1s ease-in-out infinite; }
.ac-typing i:nth-child(2) { animation-delay: 150ms; }
.ac-typing i:nth-child(3) { animation-delay: 300ms; }
@keyframes acDot { 50% { transform: translateY(-3px); opacity: 0.4; } }
@keyframes acIn { from { opacity: 0; transform: translateY(6px) scale(0.98); } to { opacity: 1; transform: none; } }

.ac-os { margin: 20px 20px 20px 0; border: 1px solid var(--border-strong); border-radius: 12px; background: var(--bg); overflow: hidden; display: grid; grid-template-columns: 150px minmax(0, 1fr); min-height: 520px; }
.ac-os-nav { border-right: 1px solid var(--border); padding: 14px 8px; display: flex; flex-direction: column; gap: 2px; }
.ac-os-brand { font-size: 12px; font-weight: 600; padding: 4px 10px 12px; color: var(--fg); letter-spacing: -0.01em; }
.ac-os-nav button { text-align: left; font-size: 13px; padding: 7px 10px; border-radius: 7px; border: 0; background: transparent; color: var(--fg-muted); }
.ac-os-nav button.is-on { background: color-mix(in srgb, var(--room) 16%, transparent); color: var(--fg); }
.ac-os-main { padding: 18px 20px; min-width: 0; }
.ac-did { display: flex; gap: 10px; align-items: baseline; flex-wrap: wrap; font-size: 13px; color: var(--fg-muted); margin: 0 0 16px; padding-bottom: 12px; border-bottom: 1px solid var(--border); }
.ac-did-agent { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; color: var(--room); }

.ac-table { width: 100%; border-collapse: collapse; font-size: 13px; font-variant-numeric: tabular-nums; }
.ac-table th { text-align: left; font-weight: 400; font-size: 11px; color: var(--fg-dim); padding: 0 10px 8px 0; border-bottom: 1px solid var(--border-strong); }
.ac-table td { padding: 10px 10px 10px 0; border-bottom: 1px solid var(--border); color: var(--fg-muted); }
.ac-table .num { text-align: right; }
.ac-table tr.is-new td { color: var(--fg); animation: acRow 1.6s ease-out; }
@keyframes acRow { 0% { background: color-mix(in srgb, var(--room) 22%, transparent); } 100% { background: transparent; } }
.ac-table tfoot td { border-bottom: 0; color: var(--fg); font-weight: 500; }
.ac-pill { display: inline-block; font-size: 11px; padding: 3px 8px; border-radius: 999px; border: 1px solid var(--border-strong); color: var(--fg-muted); white-space: nowrap; }
.ac-pill.is-room { border-color: var(--room); color: #F5C07A; }
.ac-pill.is-good { border-color: rgba(42,157,143,0.6); color: #7DD3C7; }

.ac-cal-grid { display: grid; grid-template-columns: 52px repeat(3, minmax(0, 1fr)); gap: 6px; margin-bottom: 16px; }
.ac-cal-day { font-size: 11px; color: var(--fg-dim); padding-bottom: 4px; }
.ac-cal-t { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; color: var(--fg-dim); padding-top: 10px; }
.ac-cal-cell { min-height: 42px; border-radius: 7px; border: 1px dashed var(--border); font-size: 11.5px; padding: 6px 8px; color: var(--fg-muted); line-height: 1.35; }
.ac-cal-cell.is-busy { border-style: solid; background: rgba(255,255,255,0.03); }
.ac-cal-cell.is-new { border: 1px solid var(--room); background: color-mix(in srgb, var(--room) 16%, transparent); color: var(--fg); animation: acIn 500ms cubic-bezier(.16,1,.3,1) both; }
.ac-checks { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.ac-checks li { font-size: 13px; color: var(--fg-dim); padding-left: 24px; position: relative; transition: color 300ms; }
.ac-checks li::before { content: ""; position: absolute; left: 0; top: 2px; width: 14px; height: 14px; border-radius: 4px; border: 1px solid var(--border-strong); transition: background 300ms, border-color 300ms; }
.ac-checks li.is-on { color: var(--fg); }
.ac-checks li.is-on::before { background: var(--room); border-color: var(--room); }

.ac-profile { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 16px; }
.ac-card { border: 1px solid var(--border); border-radius: 10px; padding: 16px; transition: border-color 400ms; }
.ac-card.is-live { border-color: var(--room); }
.ac-card h4 { font-size: 18px; font-weight: 500; margin: 0 0 12px; }
.ac-card dl { margin: 0; }
.ac-card dl > div { display: grid; grid-template-columns: 90px 1fr; gap: 10px; padding: 6px 0; border-top: 1px solid var(--border); font-size: 13px; }
.ac-card dt { color: var(--fg-dim); }
.ac-card dd { margin: 0; color: var(--fg); }
.ac-seats { border: 1px solid var(--border); border-radius: 10px; padding: 16px; }
.ac-seat-grid { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
.ac-seat-grid i { aspect-ratio: 1; border-radius: 5px; border: 1px solid var(--border-strong); }
.ac-seat-grid i.is-taken { background: rgba(255,255,255,0.12); border-color: transparent; }
.ac-seat-grid i.is-new { background: var(--room); border-color: var(--room); animation: acIn 500ms cubic-bezier(.16,1,.3,1) both; }
.ac-seat-note { font-size: 12px; color: var(--fg-dim); margin: 10px 0 0; }

.ac-learn { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.3fr); gap: 28px; }
.ac-att { display: grid; grid-template-columns: repeat(6, 1fr); gap: 6px; }
.ac-att i { aspect-ratio: 1; border-radius: 5px; border: 1px solid var(--border-strong); }
.ac-att i.is-in { background: var(--room); border-color: var(--room); animation: acIn 400ms cubic-bezier(.16,1,.3,1) both; }
.ac-bar-row { display: grid; grid-template-columns: minmax(0, 1fr) 110px 34px; gap: 10px; align-items: center; font-size: 13px; color: var(--fg-muted); padding: 6px 0; }
.ac-bar { height: 6px; border-radius: 3px; background: var(--border); overflow: hidden; }
.ac-bar span { display: block; height: 100%; background: var(--room); border-radius: 3px; animation: acBar 900ms cubic-bezier(.16,1,.3,1) both; transition: width 900ms cubic-bezier(.16,1,.3,1); }
@keyframes acBar { from { width: 0; } }
.ac-bar-n { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; color: var(--fg-dim); text-align: right; }
.ac-bar-row.is-weak .ac-bar span { background: #E5A13B; }
.ac-bar-row.is-weak { color: #F2C27A; }

.ac-test { display: grid; grid-template-columns: 160px minmax(0, 1fr); gap: 28px; align-items: start; }
.ac-score-n { font-size: 56px; font-weight: 500; letter-spacing: -0.03em; line-height: 1; display: block; }
.ac-score-n small { font-size: 20px; color: var(--fg-dim); letter-spacing: 0; }
.ac-remedy { font-size: 13px; color: var(--fg); margin: 12px 0 0; padding-left: 10px; border-left: 2px solid #E5A13B; line-height: 1.5; }

.ac-certwrap { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); gap: 20px; align-items: start; }
.ac-cert { position: relative; border: 1px solid var(--border-strong); border-radius: 8px; padding: 26px 24px 18px; background: #F6F3EC; color: #1A1A1A; opacity: 0.25; transform: scale(0.98); transition: opacity 600ms, transform 600ms cubic-bezier(.16,1,.3,1); }
.ac-cert.is-live { opacity: 1; transform: none; }
.ac-cert::before { content: ""; position: absolute; inset: 6px; border: 1px solid rgba(0,0,0,0.18); border-radius: 4px; pointer-events: none; }
.ac-cert-k { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: #6B5A3A; margin: 0 0 14px; }
.ac-cert-name { font-family: var(--font-instrument-serif), Georgia, serif; font-style: italic; font-size: 34px; line-height: 1.05; margin: 0 0 6px; }
.ac-cert-line { font-size: 13px; margin: 0 0 22px; color: #3A3A48; }
.ac-cert-foot { display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; font-size: 10.5px; color: #555; border-top: 1px solid rgba(0,0,0,0.15); padding-top: 10px; }
.ac-cert-code { font-family: var(--font-geist-mono), ui-monospace, monospace; color: #1A1A1A; }
.ac-stamp { position: absolute; top: 18px; right: 18px; font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; letter-spacing: 0.12em; text-transform: uppercase; color: #9A5A00; border: 1.5px solid #9A5A00; border-radius: 6px; padding: 4px 8px; transform: rotate(-6deg); animation: acStamp 500ms cubic-bezier(.16,1,.3,1) both; }
@keyframes acStamp { from { opacity: 0; transform: rotate(-6deg) scale(1.6); } to { opacity: 1; transform: rotate(-6deg) scale(1); } }

.ac-funnel { border-top: 1px solid var(--border); padding: 16px 22px 18px; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 24px; align-items: end; }
.ac-funnel ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(5, 1fr); gap: 0; }
.ac-funnel li { padding: 4px 14px 4px 0; border-left: 1px solid var(--border); padding-left: 14px; display: flex; flex-direction: column; gap: 2px; }
.ac-funnel li:first-child { border-left: 0; padding-left: 0; }
.ac-f-n { font-size: 24px; font-weight: 500; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; transition: color 400ms; }
.ac-funnel li.is-hit .ac-f-n { color: #F5C07A; }
.ac-f-l { font-size: 12px; color: var(--fg-dim); }

@media (max-width: 1100px) {
  .ac-steps-wrap { flex-direction: column; }
  .ac-steps { overflow-x: auto; grid-template-columns: repeat(7, minmax(120px, 1fr)); }
  .ac-body { grid-template-columns: 1fr; }
  .ac-phone { height: 420px; margin: 16px 16px 0; }
  .ac-os { margin: 16px; }
}
@media (max-width: 720px) {
  .ac-os { grid-template-columns: 1fr; min-height: 0; }
  .ac-os-nav { flex-direction: row; overflow-x: auto; border-right: 0; border-bottom: 1px solid var(--border); padding: 8px; }
  .ac-os-brand { display: none; }
  .ac-os-nav button { white-space: nowrap; }
  .ac-os-main { padding: 14px; overflow-x: auto; }
  .ac-profile, .ac-learn, .ac-test, .ac-certwrap { grid-template-columns: 1fr; }
  .ac-funnel { grid-template-columns: 1fr; }
  .ac-funnel ol { grid-template-columns: repeat(3, 1fr); row-gap: 12px; }
  .ac-funnel li:nth-child(4) { border-left: 0; padding-left: 0; }
  .ac-step-agent { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .ac-msg, .ac-typing i, .ac-cal-cell.is-new, .ac-seat-grid i.is-new, .ac-att i.is-in, .ac-bar span, .ac-stamp, .ac-table tr.is-new td, .ac-steps li.is-on::after { animation: none; }
}
`;
