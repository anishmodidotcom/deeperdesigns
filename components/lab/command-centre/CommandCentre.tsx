"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { type Currency, full, short } from "../money";
import { prefersReduced, Tween } from "../motion";
import {
  advance,
  type Day,
  hhmm,
  inject,
  ISSUE_LABEL,
  type Issue,
  type IssueType,
  planShare,
  runTo,
  type StoreDef,
  type StoreState,
  STEPS,
  stores,
} from "./sim";

// v41: the command centre. Twelve stores trade through one day on one
// screen. When a store bends away from its plan, the system says what
// happened, in numbers, to the one person who can fix it, and marks when
// they saw it and when it was fixed. The owner gets one message, at close.

const ROOM = "#2A9D8F";
const SPEEDS = [
  { label: "Pause", ms: 0 },
  { label: "1×", ms: 520 },
  { label: "4×", ms: 130 },
];
const START_STEP = 30;

const ROLES = ["Area manager, North", "Area manager, South", "Store manager and Ops head", "Inventory desk", "IT support"];

export default function CommandCentre({ currency = "INR" }: { currency?: Currency }) {
  const cur = currency;
  const defs = useMemo(() => stores(cur), [cur]);
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.2 });
  const [day, setDay] = useState<Day>(() => runTo(defs, cur, START_STEP));
  const [speed, setSpeed] = useState(1);
  const [pick, setPick] = useState({ store: 0, type: "behind" as IssueType });

  useEffect(() => {
    if (prefersReduced()) setSpeed(0);
  }, []);

  useEffect(() => {
    const ms = SPEEDS[speed].ms;
    if (!inView || !ms || day.step >= STEPS) return;
    const id = window.setTimeout(() => setDay((d) => advance(d, defs, cur)), ms);
    return () => window.clearTimeout(id);
  }, [inView, speed, day, defs, cur]);

  const step = day.step;
  const closed = step >= STEPS;
  const tot = day.st.reduce(
    (a, s) => ({ actual: a.actual + s.actual, plan: a.plan + s.plan, bills: a.bills + s.bills }),
    { actual: 0, plan: 0, bills: 0 },
  );
  const routed = day.issues.filter((x) => x.detected !== undefined);
  const open = routed.filter((x) => x.fixed === undefined);
  const feed = [...routed].sort((a, b) => (b.detected ?? 0) - (a.detected ?? 0));
  const pct = tot.plan ? (tot.actual / tot.plan) * 100 : 100;
  const perRole = ROLES.map((r) => ({ role: r, n: routed.filter((x) => x.to?.startsWith(r)).length }));
  const avgToPerson = routed.length
    ? Math.round((routed.reduce((a, x) => a + ((x.detected ?? 0) - x.start), 0) / routed.length) * 5)
    : 0;

  function restart() {
    setDay(runTo(defs, cur, START_STEP));
    setSpeed(1);
  }

  return (
    <div className="cc" ref={root} style={{ ["--room" as string]: ROOM }}>
      {/* Header */}
      <div className="cc-top">
        <div className="cc-clock">
          <span className="cc-day">Tuesday</span>
          <span className="cc-time">{hhmm(Math.min(step, STEPS))}</span>
          <span className="cc-dayline" aria-hidden="true">
            <span style={{ width: `${(Math.min(step, STEPS) / STEPS) * 100}%` }} />
          </span>
          <span className="cc-hours">10:00 to 22:00</span>
        </div>
        <dl className="cc-kpis">
          <div>
            <dt>Sales so far</dt>
            <dd>
              <Tween value={tot.actual} format={(n) => short(n, cur)} ms={300} />
              <small className={pct < 95 ? "is-low" : ""}>{Math.round(pct)}% of plan to now</small>
            </dd>
          </div>
          <div>
            <dt>Bills</dt>
            <dd>
              <Tween value={tot.bills} format={(n) => Math.round(n).toLocaleString("en-IN")} ms={300} />
              <small>avg {full(tot.bills ? tot.actual / tot.bills : 0, cur)}</small>
            </dd>
          </div>
          <div className={open.length ? "is-open" : ""}>
            <dt>Open issues</dt>
            <dd>{open.length}</dd>
          </div>
          <div>
            <dt>Routed today</dt>
            <dd>
              {routed.length}
              <small>{routed.length ? `${avgToPerson} min to the right person` : "nothing yet"}</small>
            </dd>
          </div>
        </dl>
        <fieldset className="cc-speed">
          <legend className="sr-only">Speed</legend>
          {SPEEDS.map((s, i) => (
            <button key={s.label} type="button" aria-pressed={speed === i} className={speed === i ? "is-on" : ""} onClick={() => setSpeed(i)}>
              {s.label}
            </button>
          ))}
        </fieldset>
      </div>

      <div className="cc-main">
        {/* Store grid */}
        <div className="cc-grid-wrap">
          <ul className="cc-grid">
            {defs.map((d, i) => (
              <Tile
                key={d.name}
                d={d}
                s={day.st[i]}
                step={step}
                cur={cur}
                issue={day.issues.find((x) => x.store === i && x.detected !== undefined && x.fixed === undefined)}
                fixedRecently={day.issues.some((x) => x.store === i && x.fixed !== undefined && step - x.fixed < 4)}
              />
            ))}
          </ul>

          {closed && (
            <div className="cc-close">
              <p className="cc-kicker">Day closed, 22:00</p>
              <h3>
                {short(tot.actual, cur)} across twelve stores, {Math.round(pct)}% of plan.
              </h3>
              <p>
                {routed.length} issues found and sent to the person who could fix each one, on average {avgToPerson} minutes
                after they began. The owner got one message: this one.
              </p>
              <button type="button" className="btn-whatsapp" onClick={restart}>
                Run the day again
              </button>
            </div>
          )}

          {/* Make one happen */}
          <div className="cc-make">
            <p className="cc-make-title">Make a store drift</p>
            <div className="cc-make-row">
              <label className="sr-only" htmlFor="cc-store">
                Store
              </label>
              <select id="cc-store" value={pick.store} onChange={(e) => setPick({ ...pick, store: Number(e.target.value) })}>
                {defs.map((d, i) => (
                  <option key={d.name} value={i}>
                    {d.name}
                  </option>
                ))}
              </select>
              <label className="sr-only" htmlFor="cc-type">
                What goes wrong
              </label>
              <select id="cc-type" value={pick.type} onChange={(e) => setPick({ ...pick, type: e.target.value as IssueType })}>
                {(Object.keys(ISSUE_LABEL) as IssueType[]).map((t) => (
                  <option key={t} value={t}>
                    {ISSUE_LABEL[t]}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="cc-go"
                disabled={closed}
                onClick={() => {
                  setDay((d) => inject(d, pick.store, pick.type));
                  if (speed === 0) setSpeed(1);
                }}
              >
                Make it happen
              </button>
            </div>
            <p className="cc-make-note">Then watch the tile, and see who the system tells.</p>
          </div>
        </div>

        {/* Routing */}
        <aside className="cc-side">
          <div className="cc-people">
            <p className="cc-kicker">Who heard about what</p>
            <ul>
              {perRole.map((r) => (
                <li key={r.role} className={r.n ? "is-on" : ""}>
                  <span>{r.role}</span>
                  <span className="cc-n">{r.n}</span>
                </li>
              ))}
              <li className="is-owner">
                <span>Owner</span>
                <span className="cc-n">{closed ? "1 summary" : "nothing until close"}</span>
              </li>
            </ul>
          </div>
          <div className="cc-feed" aria-live="polite">
            <p className="cc-kicker">Routed</p>
            {feed.length === 0 && <p className="cc-empty">Every store is inside its plan. Nobody has been disturbed.</p>}
            <AnimatePresence initial={false}>
              {feed.map((x) => (
                <motion.article
                  key={x.id}
                  layout
                  className={`cc-card${x.fixed !== undefined ? " is-fixed" : ""}`}
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Card x={x} />
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </aside>
      </div>

      <style>{CSS}</style>
    </div>
  );
}

function Card({ x }: { x: Issue }) {
  return (
    <>
      <p className="cc-card-top">
        <span className="cc-card-time">{hhmm(x.detected ?? 0)}</span>
        <span className="cc-to">
          To {x.to} · {x.channel}
        </span>
      </p>
      <h4>{x.title}</h4>
      <p className="cc-msg">{x.message}</p>
      <ol className="cc-trail">
        <li className="is-done">Sent {hhmm(x.detected ?? 0)}</li>
        <li className={x.seen !== undefined ? "is-done" : ""}>{x.seen !== undefined ? `Seen ${hhmm(x.seen)}` : "Not seen yet"}</li>
        <li className={x.fixed !== undefined ? "is-done is-fix" : ""}>
          {x.fixed !== undefined ? `Fixed ${hhmm(x.fixed)}` : "Open"}
        </li>
      </ol>
      {x.fixed !== undefined && <p className="cc-fix">{x.fix}</p>}
      {x.by === "you" && <p className="cc-by">You made this one happen.</p>}
    </>
  );
}

function Tile({
  d,
  s,
  step,
  cur,
  issue,
  fixedRecently,
}: {
  d: StoreDef;
  s: StoreState;
  step: number;
  cur: Currency;
  issue?: Issue;
  fixedRecently: boolean;
}) {
  const pct = s.plan ? (s.actual / s.plan) * 100 : 100;
  const avg = s.bills ? s.actual / s.bills : d.bill;
  const W = 140;
  const H = 34;
  // Cumulative actual against the whole day's plan, so the line climbs
  // through the day and the dashed line is where it should finish.
  let acc = 0;
  const pts = s.s.map((v, i) => {
    acc += v;
    return `${((i + 1) / STEPS) * W},${H - (acc / d.plan) * H * 0.92}`;
  });
  const tone = issue ? "is-issue" : pct < 88 ? "is-low" : fixedRecently ? "is-fixed" : "";
  return (
    <li className={`cc-tile ${tone}`}>
      <div className="cc-tile-head">
        <span className="cc-tile-name">{d.name}</span>
        <span className="cc-tile-area">{d.area}</span>
      </div>
      <div className="cc-tile-sales">
        <span className="cc-tile-amt">{short(s.actual, cur)}</span>
        <span className={`cc-tile-pct${pct < 88 ? " is-low" : ""}`}>{Math.round(pct)}%</span>
      </div>
      <svg className="cc-spark" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <PlanLine W={W} H={H} />
        <polyline points={pts.join(" ")} fill="none" strokeWidth="1.6" vectorEffect="non-scaling-stroke" className="cc-spark-actual" />
        {pts.length > 0 && (
          <circle cx={(step / STEPS) * W} cy={Number(pts[pts.length - 1].split(",")[1])} r="2.2" className="cc-spark-dot" />
        )}
      </svg>
      <dl className="cc-tile-stats">
        <div>
          <dt>Bills</dt>
          <dd>{s.bills}</dd>
        </div>
        <div>
          <dt>Avg</dt>
          <dd>{full(avg, cur)}</dd>
        </div>
        <div>
          <dt>Refunds</dt>
          <dd className={issue?.type === "refunds" ? "is-bad" : ""}>{s.refunds}</dd>
        </div>
      </dl>
      <p className="cc-tile-status">
        <i aria-hidden="true" />
        {issue ? ISSUE_LABEL[issue.type] : fixedRecently ? "Fixed" : pct < 88 ? "Below plan" : "On plan"}
      </p>
    </li>
  );
}

// The plan's cumulative curve, the same shape for every store.
function PlanLine({ W, H }: { W: number; H: number }) {
  const pts = useMemo(() => {
    const out: string[] = [`0,${H}`];
    let acc = 0;
    for (let i = 0; i < STEPS; i++) {
      acc += planShare(i);
      if (i % 3 === 2) out.push(`${((i + 1) / STEPS) * W},${H - acc * H * 0.92}`);
    }
    return out.join(" ");
  }, [W, H]);
  return <polyline points={pts} fill="none" strokeWidth="1" strokeDasharray="2 3" vectorEffect="non-scaling-stroke" className="cc-spark-plan" />;
}

const CSS = `
.cc .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.cc { border: 1px solid var(--border); border-radius: 16px; background: var(--bg-elev); overflow: hidden; }
.cc-kicker { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--fg-dim); margin: 0 0 10px; }
.cc-top { display: grid; grid-template-columns: auto 1fr auto; gap: 0; align-items: stretch; border-bottom: 1px solid var(--border); }
.cc-clock { padding: 16px 22px; border-right: 1px solid var(--border); display: grid; grid-template-columns: auto auto; gap: 2px 12px; align-items: baseline; min-width: 210px; }
.cc-day { font-size: 12px; color: var(--fg-muted); }
.cc-time { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 30px; letter-spacing: -0.02em; color: var(--fg); font-variant-numeric: tabular-nums; grid-row: 1 / 3; grid-column: 2; justify-self: end; }
.cc-hours { font-size: 11px; color: var(--fg-dim); }
.cc-dayline { grid-column: 1 / -1; height: 3px; background: var(--border); border-radius: 2px; overflow: hidden; margin-top: 10px; order: 5; }
.cc-dayline span { display: block; height: 100%; background: var(--room); transition: width 300ms linear; }
.cc-kpis { margin: 0; display: grid; grid-template-columns: repeat(4, 1fr); }
.cc-kpis > div { padding: 16px 20px; border-right: 1px solid var(--border); }
.cc-kpis dt { font-size: 12px; color: var(--fg-muted); margin-bottom: 6px; }
.cc-kpis dd { margin: 0; font-size: 24px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.05; display: flex; flex-direction: column; gap: 4px; font-variant-numeric: tabular-nums; }
.cc-kpis small { font-size: 11px; font-weight: 400; letter-spacing: 0; color: var(--fg-dim); }
.cc-kpis small.is-low { color: #F2A3A6; }
.cc-kpis .is-open dd { color: #F2C27A; }
.cc-speed { display: flex; align-items: center; gap: 4px; padding: 0 16px; margin: 0; border: 0; min-width: 0; }
.cc-speed button { font-size: 12px; padding: 6px 10px; border-radius: 7px; border: 1px solid var(--border-strong); background: transparent; color: var(--fg-muted); }
.cc-speed button.is-on { background: var(--room); border-color: var(--room); color: #0B0A10; }

.cc-main { display: grid; grid-template-columns: minmax(0, 1fr) 340px; }
.cc-grid-wrap { position: relative; padding: 16px; border-right: 1px solid var(--border); min-width: 0; }
.cc-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.cc-tile { border: 1px solid var(--border); border-radius: 10px; padding: 12px 12px 10px; background: var(--bg); display: flex; flex-direction: column; gap: 8px; transition: border-color 300ms, background 300ms; position: relative; }
.cc-tile.is-issue { border-color: rgba(229,72,77,0.7); background: rgba(229,72,77,0.06); animation: ccFlash 1.4s ease-out 1; }
.cc-tile.is-low { border-color: rgba(229,161,59,0.5); }
.cc-tile.is-fixed { border-color: rgba(42,157,143,0.7); }
@keyframes ccFlash { 0% { box-shadow: 0 0 0 0 rgba(229,72,77,0.55); } 100% { box-shadow: 0 0 0 14px rgba(229,72,77,0); } }
.cc-tile-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
.cc-tile-name { font-size: 13px; font-weight: 500; color: var(--fg); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.cc-tile-area { font-size: 10px; color: var(--fg-dim); }
.cc-tile-sales { display: flex; justify-content: space-between; align-items: baseline; }
.cc-tile-amt { font-size: 19px; font-weight: 500; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.cc-tile-pct { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; color: #7DD3C7; }
.cc-tile-pct.is-low { color: #F2A3A6; }
.cc-spark { width: 100%; height: 34px; display: block; overflow: visible; }
.cc-spark-plan { stroke: var(--fg-dim); opacity: 0.6; }
.cc-spark-actual { stroke: var(--room); }
.cc-tile.is-issue .cc-spark-actual, .cc-tile.is-low .cc-spark-actual { stroke: #F2A3A6; }
.cc-spark-dot { fill: var(--fg); }
.cc-tile-stats { margin: 0; display: grid; grid-template-columns: 0.8fr 1.2fr 0.9fr; gap: 4px; }
.cc-tile-stats dt { font-size: 10px; color: var(--fg-dim); }
.cc-tile-stats dd { margin: 0; font-size: 12px; color: var(--fg-muted); font-variant-numeric: tabular-nums; }
.cc-tile-stats dd.is-bad { color: #F2A3A6; }
.cc-tile-status { display: flex; align-items: center; gap: 6px; margin: 0; font-size: 11px; color: var(--fg-dim); border-top: 1px solid var(--border); padding-top: 8px; }
.cc-tile-status i { width: 6px; height: 6px; border-radius: 50%; background: #2A9D8F; flex-shrink: 0; }
.cc-tile.is-issue .cc-tile-status { color: #FFB4B6; }
.cc-tile.is-issue .cc-tile-status i { background: #E5484D; animation: ccBlink 1s ease-in-out infinite; }
.cc-tile.is-low .cc-tile-status i { background: #E5A13B; }
@keyframes ccBlink { 50% { opacity: 0.3; } }

.cc-close { position: absolute; inset: 16px 16px auto 16px; background: color-mix(in srgb, var(--bg-elev) 94%, transparent); border: 1px solid var(--room); border-radius: 12px; padding: 28px; backdrop-filter: blur(6px); }
.cc-close h3 { font-size: 26px; font-weight: 500; letter-spacing: -0.02em; margin: 0 0 10px; }
.cc-close p:not(.cc-kicker) { font-size: 15px; line-height: 1.55; color: var(--fg-muted); margin: 0 0 20px; max-width: 560px; }

.cc-make { margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border); }
.cc-make-title { font-size: 14px; font-weight: 500; margin: 0 0 10px; }
.cc-make-row { display: flex; gap: 8px; flex-wrap: wrap; }
.cc-make select { background: var(--bg); color: var(--fg); border: 1px solid var(--border-strong); border-radius: 8px; padding: 8px 10px; font-size: 13px; font-family: inherit; }
.cc-go { padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 500; background: var(--room); color: #0B0A10; border: 0; }
.cc-go:disabled { opacity: 0.4; }
.cc-make-note { font-size: 12px; color: var(--fg-dim); margin: 8px 0 0; }

.cc-side { display: flex; flex-direction: column; min-width: 0; max-height: 860px; }
.cc-people { padding: 16px 18px; border-bottom: 1px solid var(--border); }
.cc-people ul { list-style: none; margin: 0; padding: 0; }
.cc-people li { display: flex; justify-content: space-between; gap: 10px; padding: 6px 0; font-size: 13px; color: var(--fg-dim); border-top: 1px solid var(--border); transition: color 300ms; }
.cc-people li.is-on { color: var(--fg); }
.cc-people li.is-owner { color: var(--fg-muted); }
.cc-n { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 12px; color: var(--room); }
.cc-people li:not(.is-on):not(.is-owner) .cc-n { color: var(--fg-dim); }
.cc-feed { padding: 16px 18px; overflow-y: auto; flex: 1; }
.cc-empty { font-size: 13px; color: var(--fg-dim); margin: 0; line-height: 1.5; }
.cc-card { border: 1px solid rgba(229,72,77,0.45); border-radius: 10px; padding: 12px; margin-bottom: 10px; background: rgba(229,72,77,0.05); transition: border-color 400ms, background 400ms; }
.cc-card.is-fixed { border-color: var(--border); background: transparent; }
.cc-card-top { display: flex; justify-content: space-between; gap: 8px; margin: 0 0 6px; font-size: 11px; }
.cc-card-time { font-family: var(--font-geist-mono), ui-monospace, monospace; color: var(--fg-dim); }
.cc-to { color: #FFB4B6; text-align: right; }
.cc-card.is-fixed .cc-to { color: var(--fg-muted); }
.cc-card h4 { font-size: 14px; font-weight: 500; margin: 0 0 6px; color: var(--fg); }
.cc-msg { font-size: 12.5px; line-height: 1.5; color: var(--fg-muted); margin: 0 0 10px; }
.cc-trail { list-style: none; margin: 0; padding: 0; display: flex; gap: 6px; flex-wrap: wrap; }
.cc-trail li { font-size: 11px; padding: 3px 7px; border-radius: 5px; border: 1px solid var(--border-strong); color: var(--fg-dim); }
.cc-trail li.is-done { color: var(--fg); border-color: var(--fg-dim); }
.cc-trail li.is-fix { color: #7DD3C7; border-color: rgba(42,157,143,0.7); }
.cc-fix { font-size: 12px; color: #7DD3C7; margin: 8px 0 0; line-height: 1.45; }
.cc-by { font-size: 11px; color: var(--fg-dim); margin: 6px 0 0; }

@media (max-width: 1180px) {
  .cc-top { grid-template-columns: 1fr; }
  .cc-clock { border-right: 0; border-bottom: 1px solid var(--border); }
  .cc-speed { padding: 10px 16px; border-top: 1px solid var(--border); }
  .cc-main { grid-template-columns: 1fr; }
  .cc-grid-wrap { border-right: 0; border-bottom: 1px solid var(--border); }
  .cc-side { max-height: none; }
}
@media (max-width: 900px) {
  .cc-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .cc-kpis { grid-template-columns: repeat(2, 1fr); }
  .cc-kpis > div { border-bottom: 1px solid var(--border); }
}
@media (max-width: 600px) {
  .cc-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  .cc-tile { padding: 10px; }
  .cc-tile-amt { font-size: 16px; }
  .cc-tile-stats { grid-template-columns: 1fr 1fr; }
  .cc-tile-stats > div:nth-child(2) { display: none; }
  .cc-grid-wrap { padding: 12px; }
  .cc-close { inset: 12px; padding: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .cc-tile.is-issue, .cc-tile.is-issue .cc-tile-status i { animation: none; }
}
`;
