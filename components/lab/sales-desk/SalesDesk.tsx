"use client";

import { useInView } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { type Currency, full, rate } from "../money";
import { prefersReduced, Tween, Typed } from "../motion";
import {
  contractReply,
  ENQUIRIES,
  type Enquiry,
  localise,
  MARGIN_FLOOR,
  negotiate,
  quoteTotals,
  suggest,
  type Terms,
} from "./data";

// v41: the sales desk at work. The morning's inbox on the left; on the
// right, the six agents take the open enquiry stage by stage, and the
// last panel either sends the reply or hands the one decision to a person.
// On first sight the desk works the whole inbox in order and stops at the
// contract that needs the owner.

const ROOM = "#7C6CFF";
const BEAT = 230;
const STAGES = [
  { key: "read", name: "Front desk", verb: "Reads the message" },
  { key: "research", name: "Researcher", verb: "Checks who is asking" },
  { key: "score", name: "Lead scorer", verb: "Scores it" },
  { key: "quote", name: "Quote builder", verb: "Prices it from your list" },
  { key: "check", name: "Approval desk", verb: "Checks your rules" },
  { key: "send", name: "Follow-up closer", verb: "Replies, books follow-ups" },
] as const;

type Status = "new" | "working" | "sent" | "you" | "yours-sent";

function beatsFor(e: Enquiry): number[] {
  return [e.fields.length, e.research.length, e.factors.length + 1, Math.max(1, e.lines.length) + 1, e.checks.length, 1];
}

// Each stage starts after the one before it ends, plus a short pause.
function schedule(e: Enquiry) {
  const beats = beatsFor(e);
  const starts: number[] = [];
  let t = 0;
  for (const b of beats) {
    starts.push(t);
    t += b + 1;
  }
  return { beats, starts, total: t };
}

function clock(s: number) {
  return `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
}

function addSeconds(at: string, s: number) {
  const [h, m] = at.split(":").map(Number);
  const mins = h * 60 + m + Math.max(1, Math.round(s / 60));
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
}

export default function SalesDesk({ currency = "INR" }: { currency?: Currency }) {
  const cur = currency;
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.15 });
  const [active, setActive] = useState(0);
  // The desk starts empty and fills as it works, so the section only ever
  // grows: nothing above the visitor's eye moves when it starts.
  const [tick, setTick] = useState(0);
  const [chain, setChain] = useState(false);
  const [started, setStarted] = useState(false);
  const [status, setStatus] = useState<Status[]>(["working", "new", "new", "new"]);
  const [terms, setTerms] = useState<Terms>({ discount: 0, credit: 30 });

  const e = ENQUIRIES[active];
  const plan = useMemo(() => schedule(e), [e]);
  const done = tick >= plan.total;

  // First sight: work the whole morning, in order.
  useEffect(() => {
    if (!inView || started) return;
    setStarted(true);
    if (prefersReduced()) {
      setTick(schedule(ENQUIRIES[0]).total);
      return;
    }
    setChain(true);
  }, [inView, started]);

  // The desk's clock: one beat per render of tick.
  // biome-ignore lint/correctness/useExhaustiveDependencies: tick re-arms the timer
  useEffect(() => {
    if (!inView || done) return;
    const id = window.setTimeout(() => setTick((t) => t + 1), BEAT);
    return () => window.clearTimeout(id);
  }, [inView, done, tick]);

  // When an enquiry finishes: mark it, and move on if working the morning.
  // biome-ignore lint/correctness/useExhaustiveDependencies: open only reads setters
  useEffect(() => {
    if (!done) return;
    setStatus((s) => {
      if (s[active] !== "working") return s;
      const next = [...s];
      next[active] = e.outcome === "auto" ? "sent" : "you";
      return next;
    });
    if (!chain || active >= ENQUIRIES.length - 1 || e.outcome === "you") {
      setChain(false);
      return;
    }
    const id = window.setTimeout(() => open(active + 1, true), 1600);
    return () => window.clearTimeout(id);
  }, [done, chain, active, e.outcome]);

  function open(i: number, keepChain = false) {
    const target = ENQUIRIES[i];
    const reduced = prefersReduced();
    setActive(i);
    setChain(keepChain);
    setStatus((s) => {
      // An enquiry left half-worked goes back to new.
      const next = s.map((x, j) => (j !== i && x === "working" ? "new" : x));
      if (next[i] === "yours-sent") return next;
      next[i] = reduced ? (target.outcome === "auto" ? "sent" : "you") : "working";
      return next;
    });
    setTick(reduced ? schedule(target).total : 0);
    if (target.outcome === "you") setTerms({ discount: 0, credit: 30 });
  }

  function replay() {
    setStatus(["working", "new", "new", "new"]);
    open(0, true);
  }

  const stageOf = (i: number) => {
    const start = plan.starts[i];
    const shown = Math.max(0, Math.min(plan.beats[i], tick - start));
    const state = tick < start ? "waiting" : shown >= plan.beats[i] ? "done" : "active";
    return { shown, state } as const;
  };

  const elapsed = Math.min(e.seconds, (e.seconds * tick) / plan.total);
  const L = (s: string) => localise(s, cur).replace("{total}", full(quoteTotals(e, cur).total, cur));

  const answered = status.filter((s) => s === "sent").length;
  const waiting = status.filter((s) => s === "you").length;

  return (
    <div className="sd" ref={root} style={{ ["--room" as string]: ROOM }}>
      {/* Inbox */}
      <aside className="sd-inbox" aria-label="Inbox">
        <div className="sd-inbox-head">
          <p className="sd-kicker">Inbox, Tuesday morning</p>
          <p className="sd-inbox-count">
            {ENQUIRIES.length} enquiries · {answered} answered without you{waiting ? ` · ${waiting} waiting for you` : ""}
          </p>
        </div>
        <ol>
          {ENQUIRIES.map((q, i) => (
            <li key={q.id}>
              <button
                type="button"
                className={`sd-mail${i === active ? " is-open" : ""}`}
                aria-current={i === active}
                onClick={() => open(i)}
              >
                <span className="sd-mail-top">
                  <span className="sd-channel">{q.channel}</span>
                  <span className="sd-at">{q.at}</span>
                </span>
                <span className="sd-mail-subject">{localise(q.subject, cur)}</span>
                <span className="sd-mail-from">{q.from}</span>
                <StatusChip s={status[i]} />
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="sd-replay" onClick={replay}>
          Replay the morning
        </button>
      </aside>

      {/* The desk */}
      <section className="sd-desk" aria-live="polite">
        <header className="sd-head">
          <div className="sd-head-msg">
            <p className="sd-head-meta">
              <span className="sd-channel">{e.channel}</span>
              <span>{e.at}</span>
              <span>{e.from}</span>
            </p>
            <blockquote>{L(e.text)}</blockquote>
          </div>
          <div className="sd-head-clock">
            <span className="sd-clock-label">Desk time</span>
            <span className="sd-clock">{clock(elapsed)}</span>
          </div>
          <ol className="sd-rail" aria-label="Stages">
            {STAGES.map((s, i) => {
              const st = stageOf(i).state;
              return (
                <li key={s.key} className={`is-${st}`}>
                  <span className="sd-rail-dot" />
                  <span className="sd-rail-name">{s.name}</span>
                </li>
              );
            })}
          </ol>
        </header>

        <div className="sd-board">
          {/* Read */}
          <Panel i={0} state={stageOf(0).state}>
            <dl className="sd-fields">
              {e.fields.slice(0, stageOf(0).shown).map(([k, v]) => (
                <div key={k} className="sd-in">
                  <dt>{k}</dt>
                  <dd className={v === "Not stated" || v === "Unknown" ? "is-missing" : ""}>
                    <Typed text={L(v)} />
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>

          {/* Research */}
          <Panel i={1} state={stageOf(1).state}>
            <dl className="sd-fields">
              {e.research.slice(0, stageOf(1).shown).map(([k, v]) => (
                <div key={k} className="sd-in">
                  <dt>{L(k)}</dt>
                  <dd>
                    <Typed text={L(v)} />
                  </dd>
                </div>
              ))}
            </dl>
          </Panel>

          {/* Score */}
          <Panel i={2} state={stageOf(2).state}>
            <ScoreBlock e={e} shown={stageOf(2).shown} />
          </Panel>

          {/* Quote */}
          <Panel i={3} state={stageOf(3).state} wide>
            <QuoteBlock e={e} shown={stageOf(3).shown} cur={cur} L={L} discount={e.outcome === "you" ? terms.discount : 0} />
          </Panel>

          {/* Check */}
          <Panel i={4} state={stageOf(4).state}>
            <ul className="sd-checks">
              {e.checks.slice(0, stageOf(4).shown).map((c) => (
                <li key={c.rule} className={`sd-in ${c.ok ? "is-ok" : "is-flag"}`}>
                  <span className="sd-check-mark" aria-hidden="true">
                    {c.ok ? <Tick /> : <Flag />}
                  </span>
                  <span>
                    <strong>{c.rule}</strong>
                    <span>{L(c.detail)}</span>
                  </span>
                  <span className="sr-only">{c.ok ? "passes" : "needs you"}</span>
                </li>
              ))}
            </ul>
          </Panel>

          {/* Send, or the hand-off */}
          <Panel i={5} state={stageOf(5).state} full>
            {stageOf(5).shown > 0 &&
              (e.outcome === "auto" ? (
                <Sent e={e} L={L} />
              ) : (
                <YourCall
                  e={e}
                  cur={cur}
                  terms={terms}
                  setTerms={setTerms}
                  sent={status[active] === "yours-sent"}
                  onSend={() =>
                    setStatus((s) => {
                      const next = [...s];
                      next[active] = "yours-sent";
                      return next;
                    })
                  }
                />
              ))}
          </Panel>
        </div>
      </section>

      <style>{CSS}</style>
    </div>
  );
}

function StatusChip({ s }: { s: Status }) {
  const map: Record<Status, string> = {
    new: "New",
    working: "Desk working",
    sent: "Answered",
    you: "Waiting for you",
    "yours-sent": "Sent by you",
  };
  return <span className={`sd-status is-${s}`}>{map[s]}</span>;
}

function Panel({
  i,
  state,
  wide,
  full: isFull,
  children,
}: {
  i: number;
  state: "waiting" | "active" | "done";
  wide?: boolean;
  full?: boolean;
  children: React.ReactNode;
}) {
  const s = STAGES[i];
  return (
    <div className={`sd-panel is-${state}${wide ? " is-wide" : ""}${isFull ? " is-full" : ""}`}>
      <p className="sd-panel-head">
        <span className="sd-agent">{s.name}</span>
        <span className="sd-verb">{state === "waiting" ? "Waiting" : state === "active" ? `${s.verb}…` : s.verb}</span>
      </p>
      {children}
    </div>
  );
}

function ScoreBlock({ e, shown }: { e: Enquiry; shown: number }) {
  const factors = e.factors.slice(0, Math.min(shown, e.factors.length));
  const final = shown > e.factors.length;
  const running = factors.reduce((a, f) => a + f.points, 0);
  const value = final ? e.score : Math.max(0, running);
  const C = 2 * Math.PI * 34;
  const band = e.score >= 80 ? "Work it now" : e.score >= 50 ? "Work it today" : "One polite reply";
  return (
    <div className="sd-score">
      <div className="sd-ring">
        <svg viewBox="0 0 80 80" width="88" height="88" aria-hidden="true">
          <circle cx="40" cy="40" r="34" fill="none" stroke="var(--border)" strokeWidth="6" />
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="var(--room)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - value / 100)}
            transform="rotate(-90 40 40)"
            style={{ transition: "stroke-dashoffset 500ms cubic-bezier(.16,1,.3,1)" }}
          />
        </svg>
        <span className="sd-ring-n">
          <Tween value={value} format={(n) => String(Math.round(n))} ms={450} />
        </span>
      </div>
      <div className="sd-factors">
        {factors.map((f) => (
          <div key={f.label} className="sd-factor sd-in">
            <span className="sd-factor-label">{f.label}</span>
            <span className={`sd-factor-pts${f.points < 0 ? " is-neg" : ""}`}>
              {f.points > 0 ? "+" : ""}
              {f.points}
            </span>
          </div>
        ))}
        {final && <p className="sd-band sd-in">{band}</p>}
      </div>
    </div>
  );
}

function QuoteBlock({
  e,
  shown,
  cur,
  L,
  discount,
}: {
  e: Enquiry;
  shown: number;
  cur: Currency;
  L: (s: string) => string;
  discount: number;
}) {
  if (e.lines.length === 0) {
    return shown > 0 ? (
      <p className="sd-noquote sd-in">No quote built. There is no size to price, and 500 boxes is under the minimum run.</p>
    ) : null;
  }
  const lines = e.lines.slice(0, shown);
  const totals = quoteTotals(e, cur, discount);
  const showTotals = shown > e.lines.length;
  const taxName = cur === "INR" ? "GST" : "VAT";
  return (
    <div className="sd-quote">
      <table>
        <thead>
          <tr>
            <th>Item</th>
            <th>Specification</th>
            <th className="num">Qty</th>
            <th className="num">Rate</th>
            <th className="num">Amount</th>
          </tr>
        </thead>
        <tbody>
          {lines.map((l) => {
            const isProduct = l.unit === "box";
            const r = isProduct ? l.rate * (1 - discount) : l.rate;
            return (
              <tr key={l.item} className="sd-in">
                <td>{L(l.item)}</td>
                <td className="dim">{L(l.spec)}</td>
                <td className="num">{l.qty.toLocaleString(cur === "INR" ? "en-IN" : "en-US")}</td>
                <td className="num">{rate(r, cur)}</td>
                <td className="num">
                  <Tween value={l.qty * r} format={(n) => full(n, cur)} />
                </td>
              </tr>
            );
          })}
        </tbody>
        {showTotals && (
          <tfoot className="sd-in">
            <tr>
              <td colSpan={4}>Subtotal</td>
              <td className="num">
                <Tween value={totals.subtotal} format={(n) => full(n, cur)} />
              </td>
            </tr>
            <tr>
              <td colSpan={4}>
                {taxName} {Math.round(totals.taxRate * 100)}%
              </td>
              <td className="num">
                <Tween value={totals.tax} format={(n) => full(n, cur)} />
              </td>
            </tr>
            <tr className="sd-total">
              <td colSpan={4}>Total</td>
              <td className="num">
                <Tween value={totals.total} format={(n) => full(n, cur)} ms={900} />
              </td>
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
}

function Sent({ e, L }: { e: Enquiry; L: (s: string) => string }) {
  const sentAt = addSeconds(e.at, e.seconds);
  return (
    <div className="sd-send sd-in">
      <div>
        <p className="sd-verdict">{e.verdict}</p>
        <div className={`sd-bubble${e.channel === "WhatsApp" ? " is-wa" : ""}`}>
          <p>{L(e.reply)}</p>
          <span className="sd-bubble-meta">
            Sent {sentAt} · {e.seconds} seconds after it arrived
          </span>
        </div>
      </div>
      <FollowUps e={e} />
    </div>
  );
}

function FollowUps({ e }: { e: Enquiry }) {
  return (
    <div className="sd-follow">
      <p className="sd-kicker">Follow-ups booked</p>
      <ol>
        {e.followups.map(([when, what]) => (
          <li key={when}>
            <span className="sd-when">{when}</span>
            <span>{what}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function YourCall({
  e,
  cur,
  terms,
  setTerms,
  sent,
  onSend,
}: {
  e: Enquiry;
  cur: Currency;
  terms: Terms;
  setTerms: (t: Terms) => void;
  sent: boolean;
  onSend: () => void;
}) {
  const r = negotiate(e, terms);
  const tip = useMemo(() => suggest(e), [e]);
  const tipR = negotiate(e, tip);
  const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
  const isTip = Math.abs(terms.discount - tip.discount) < 0.0001 && terms.credit === tip.credit;

  if (sent) {
    return (
      <div className="sd-send sd-in">
        <div>
          <p className="sd-verdict">
            Sent by you at 10:48, on {terms.credit} days and {pct(terms.discount)} off. The desk takes it from here.
          </p>
          <div className="sd-bubble">
            <p>{contractReply(terms, cur)}</p>
            <span className="sd-bubble-meta">Sent 10:48 · rate card attached</span>
          </div>
        </div>
        <FollowUps e={e} />
      </div>
    );
  }

  return (
    <div className="sd-you sd-in">
      <div className="sd-you-head">
        <span className="sd-pulse" aria-hidden="true" />
        <div>
          <p className="sd-verdict">{e.verdict}</p>
          <p className="sd-you-sub">
            The buyer wants 60 days and your best rate. Set the terms; the desk writes the reply and runs the follow-ups.
          </p>
        </div>
      </div>

      <div className="sd-you-grid">
        <div className="sd-you-controls">
          <div className="sd-ctl">
            <div className="sd-ctl-head">
              <label htmlFor="sd-discount">Discount on list</label>
              <span className="sd-ctl-val">{pct(terms.discount)}</span>
            </div>
            <input
              id="sd-discount"
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={terms.discount * 100}
              onChange={(ev) => setTerms({ ...terms, discount: Number(ev.target.value) / 100 })}
            />
          </div>
          <fieldset className="sd-ctl">
            <legend>Credit</legend>
            <div className="sd-seg">
              {([30, 45, 60] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  aria-pressed={terms.credit === d}
                  className={terms.credit === d ? "is-on" : ""}
                  onClick={() => setTerms({ ...terms, credit: d })}
                >
                  {d} days
                </button>
              ))}
            </div>
          </fieldset>
          <div className="sd-tip">
            <p>
              <strong>The desk suggests {tip.credit} days and {pct(tip.discount)} off.</strong> They pay their suppliers in
              52 days anyway, and price lost the 2024 quote. Margin stays {pct(tipR.margin)}, above your{" "}
              {Math.round(MARGIN_FLOOR * 100)}% floor.
            </p>
            {!isTip && (
              <button type="button" className="sd-link" onClick={() => setTerms(tip)}>
                Use the suggestion
              </button>
            )}
          </div>
        </div>

        <dl className="sd-you-figs">
          <div>
            <dt>Contract, a year</dt>
            <dd>
              <Tween value={r.revenue} format={(n) => full(n, cur)} />
            </dd>
          </div>
          <div className={r.belowFloor ? "is-bad" : ""}>
            <dt>Margin</dt>
            <dd>
              <Tween value={r.margin * 100} format={(n) => `${n.toFixed(1)}%`} />
              <small>{r.belowFloor ? `Below your ${Math.round(MARGIN_FLOOR * 100)}% floor` : "Above your floor"}</small>
            </dd>
          </div>
          <div>
            <dt>Cost of the credit</dt>
            <dd>
              <Tween value={r.creditCost} format={(n) => full(n, cur)} />
              <small>money with the buyer, at 12% a year</small>
            </dd>
          </div>
          <div>
            <dt>Profit, a year</dt>
            <dd>
              <Tween value={r.profit} format={(n) => full(n, cur)} />
            </dd>
          </div>
          <div>
            <dt>Desk&rsquo;s estimate of winning</dt>
            <dd>
              <Tween value={r.win * 100} format={(n) => `${Math.round(n)}%`} />
              <span className="sd-bar">
                <span style={{ width: `${Math.round(r.win * 100)}%` }} />
              </span>
            </dd>
          </div>
        </dl>
      </div>

      <div className="sd-you-actions">
        <button type="button" className="btn-whatsapp" onClick={onSend} disabled={r.belowFloor}>
          Approve and send
        </button>
        <span className="sd-you-note">
          {r.belowFloor
            ? "The desk will not send below your floor. Lower the discount."
            : "Sends the rate card, signed off by you, and books three follow-ups."}
        </span>
      </div>
    </div>
  );
}

function Tick() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Flag() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <path d="M4 14V2.5M4 3h7.5l-1.8 2.8L11.5 8.6H4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CSS = `
.sd .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.sd { display: grid; grid-template-columns: 290px 1fr; gap: 20px; align-items: start; }
.sd-kicker { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: var(--fg-dim); margin: 0 0 8px; }

.sd-inbox { border: 1px solid var(--border); border-radius: 14px; background: var(--bg-elev); padding: 16px; position: sticky; top: 96px; }
.sd-inbox-head { padding: 2px 4px 12px; border-bottom: 1px solid var(--border); margin-bottom: 8px; }
.sd-inbox-count { font-size: 13px; color: var(--fg-muted); margin: 0; line-height: 1.45; }
.sd-inbox ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 4px; }
.sd-mail { width: 100%; text-align: left; display: grid; gap: 4px; padding: 12px; border-radius: 10px; border: 1px solid transparent; background: transparent; color: inherit; transition: background 200ms, border-color 200ms; }
.sd-mail:hover { background: rgba(255,255,255,0.03); }
.sd-mail.is-open { border-color: color-mix(in srgb, var(--room) 55%, transparent); background: color-mix(in srgb, var(--room) 8%, transparent); }
.sd-mail-top { display: flex; justify-content: space-between; align-items: center; }
.sd-channel { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--room); }
.sd-at { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; color: var(--fg-dim); }
.sd-mail-subject { font-size: 14px; font-weight: 500; color: var(--fg); line-height: 1.35; }
.sd-mail-from { font-size: 12px; color: var(--fg-dim); line-height: 1.4; }
.sd-status { justify-self: start; margin-top: 4px; font-size: 11px; padding: 3px 8px; border-radius: 999px; border: 1px solid var(--border-strong); color: var(--fg-muted); }
.sd-status.is-working { border-color: var(--room); color: var(--fg); animation: sdBlink 1.2s ease-in-out infinite; }
.sd-status.is-sent, .sd-status.is-yours-sent { border-color: rgba(42,157,143,0.6); color: #7DD3C7; }
.sd-status.is-you { border-color: #E5A13B; color: #F2C27A; }
.sd-replay { margin-top: 12px; font-size: 13px; color: var(--accent); background: none; border: 0; padding: 4px; }

.sd-desk { min-width: 0; border: 1px solid var(--border); border-radius: 16px; background: var(--bg-elev); overflow: hidden; }
.sd-head { display: grid; grid-template-columns: 1fr auto; gap: 16px 24px; padding: 20px 22px; border-bottom: 1px solid var(--border); }
.sd-head-meta { display: flex; gap: 12px; flex-wrap: wrap; align-items: baseline; font-size: 12px; color: var(--fg-dim); margin: 0 0 8px; }
.sd-head blockquote { margin: 0; font-size: 16px; line-height: 1.55; color: var(--fg); max-width: 640px; }
.sd-head-clock { text-align: right; }
.sd-clock-label { display: block; font-size: 11px; color: var(--fg-dim); margin-bottom: 4px; }
.sd-clock { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 30px; letter-spacing: -0.02em; color: var(--fg); font-variant-numeric: tabular-nums; }
.sd-rail { grid-column: 1 / -1; list-style: none; margin: 4px 0 0; padding: 0; display: grid; grid-template-columns: repeat(6, 1fr); position: relative; }
.sd-rail li { display: flex; flex-direction: column; gap: 8px; font-size: 11px; color: var(--fg-dim); position: relative; padding-top: 2px; }
.sd-rail li::before { content: ""; position: absolute; top: 6px; left: 12px; right: 0; height: 1px; background: var(--border-strong); }
.sd-rail li:last-child::before { display: none; }
.sd-rail-dot { width: 12px; height: 12px; border-radius: 50%; border: 1px solid var(--border-strong); background: var(--bg-elev); position: relative; z-index: 1; transition: background 300ms, border-color 300ms, box-shadow 300ms; }
.sd-rail li.is-active { color: var(--fg); }
.sd-rail li.is-active .sd-rail-dot { border-color: var(--room); box-shadow: 0 0 0 4px color-mix(in srgb, var(--room) 25%, transparent); animation: sdBlink 1s ease-in-out infinite; }
.sd-rail li.is-done { color: var(--fg-muted); }
.sd-rail li.is-done .sd-rail-dot { background: var(--room); border-color: var(--room); }
.sd-rail li.is-done::before { background: var(--room); }

.sd-board { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; background: var(--border); }
.sd-panel { background: var(--bg-elev); padding: 16px 18px 18px; min-height: 180px; transition: opacity 300ms; position: relative; }
.sd-panel.is-wide { grid-column: span 2; }
.sd-panel.is-full { grid-column: 1 / -1; min-height: 120px; }
.sd-panel.is-waiting { opacity: 0.38; }
.sd-panel.is-active::after { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 2px; background: var(--room); }
.sd-panel-head { display: flex; justify-content: space-between; gap: 10px; margin: 0 0 12px; align-items: baseline; }
.sd-agent { font-size: 13px; font-weight: 500; color: var(--fg); }
.sd-verb { font-size: 11px; color: var(--fg-dim); text-align: right; }

.sd-in { animation: sdIn 380ms cubic-bezier(.16,1,.3,1) both; }
@keyframes sdIn { from { opacity: 0; transform: translateY(5px); filter: blur(3px); } to { opacity: 1; transform: none; filter: none; } }
@keyframes sdBlink { 50% { opacity: 0.55; } }

.sd-fields { margin: 0; display: flex; flex-direction: column; }
.sd-fields > div { display: grid; grid-template-columns: 92px 1fr; gap: 10px; padding: 6px 0; border-top: 1px solid var(--border); font-size: 13px; line-height: 1.4; }
.sd-fields dt { color: var(--fg-dim); }
.sd-fields dd { margin: 0; color: var(--fg); }
.sd-fields dd.is-missing { color: #F2C27A; }

.sd-score { display: flex; gap: 14px; align-items: flex-start; }
.sd-ring { position: relative; width: 88px; height: 88px; flex-shrink: 0; }
.sd-ring-n { position: absolute; inset: 0; display: grid; place-items: center; font-size: 26px; font-weight: 500; letter-spacing: -0.02em; }
.sd-factors { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 5px; }
.sd-factor { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; line-height: 1.35; color: var(--fg-muted); }
.sd-factor-pts { font-family: var(--font-geist-mono), ui-monospace, monospace; color: #B4ABFF; flex-shrink: 0; }
.sd-factor-pts.is-neg { color: #F2A3A6; }
.sd-band { margin: 6px 0 0; font-size: 13px; font-weight: 500; color: var(--fg); }

.sd-quote { overflow-x: auto; }
.sd-quote table { width: 100%; border-collapse: collapse; font-size: 13px; font-variant-numeric: tabular-nums; }
.sd-quote th { text-align: left; font-weight: 400; font-size: 11px; color: var(--fg-dim); padding: 0 8px 8px 0; border-bottom: 1px solid var(--border-strong); white-space: nowrap; }
.sd-quote td { padding: 8px 8px 8px 0; border-bottom: 1px solid var(--border); color: var(--fg); white-space: nowrap; }
.sd-quote td.dim { color: var(--fg-muted); white-space: normal; }
.sd-quote .num { text-align: right; padding-right: 0; padding-left: 12px; }
.sd-quote tfoot td { border-bottom: 0; color: var(--fg-muted); padding-top: 6px; padding-bottom: 2px; }
.sd-quote tfoot tr:first-child td { padding-top: 12px; }
.sd-quote .sd-total td { color: var(--fg); font-size: 16px; font-weight: 500; padding-top: 8px; }
.sd-noquote { font-size: 14px; color: var(--fg-muted); margin: 0; max-width: 420px; line-height: 1.55; }

.sd-checks { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.sd-checks li { display: grid; grid-template-columns: 22px 1fr; gap: 8px; font-size: 13px; line-height: 1.4; }
.sd-checks li > span:nth-child(2) { display: flex; flex-direction: column; gap: 1px; }
.sd-checks strong { font-weight: 500; color: var(--fg); }
.sd-checks li > span:nth-child(2) > span { color: var(--fg-muted); }
.sd-check-mark { width: 22px; height: 22px; border-radius: 6px; display: grid; place-items: center; }
.sd-checks .is-ok .sd-check-mark { color: #7DD3C7; background: rgba(42,157,143,0.14); }
.sd-checks .is-flag .sd-check-mark { color: #F2C27A; background: rgba(229,161,59,0.16); }

.sd-send { display: grid; grid-template-columns: 1fr minmax(220px, 300px); gap: 28px; align-items: start; }
.sd-verdict { font-size: 15px; font-weight: 500; color: var(--fg); margin: 0 0 12px; }
.sd-bubble { max-width: 620px; padding: 14px 16px 10px; border-radius: 14px 14px 4px 14px; background: color-mix(in srgb, var(--room) 14%, var(--bg)); border: 1px solid color-mix(in srgb, var(--room) 35%, transparent); }
.sd-bubble.is-wa { background: rgba(37, 211, 102, 0.09); border-color: rgba(37, 211, 102, 0.28); }
.sd-bubble p { margin: 0 0 8px; font-size: 14px; line-height: 1.55; color: var(--fg); }
.sd-bubble-meta { display: block; text-align: right; font-size: 11px; color: var(--fg-dim); }
.sd-follow ol { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.sd-follow li { display: grid; grid-template-columns: 86px 1fr; gap: 10px; padding: 8px 0; border-top: 1px solid var(--border); font-size: 13px; line-height: 1.4; color: var(--fg-muted); }
.sd-when { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 11px; color: var(--room); padding-top: 1px; }

.sd-you-head { display: flex; gap: 14px; align-items: flex-start; margin-bottom: 18px; }
.sd-pulse { width: 10px; height: 10px; border-radius: 50%; background: #E5A13B; margin-top: 6px; flex-shrink: 0; box-shadow: 0 0 0 0 rgba(229,161,59,0.6); animation: sdPulse 1.6s ease-out infinite; }
@keyframes sdPulse { 0% { box-shadow: 0 0 0 0 rgba(229,161,59,0.55); } 100% { box-shadow: 0 0 0 14px rgba(229,161,59,0); } }
.sd-you-sub { font-size: 14px; color: var(--fg-muted); margin: -6px 0 0; line-height: 1.5; max-width: 640px; }
.sd-you-grid { display: grid; grid-template-columns: minmax(240px, 340px) 1fr; gap: 28px; align-items: start; }
.sd-you-controls { display: flex; flex-direction: column; gap: 18px; }
.sd-ctl { border: 0; margin: 0; padding: 0; min-width: 0; display: flex; flex-direction: column; gap: 10px; }
.sd-ctl legend { font-size: 14px; color: var(--fg); padding: 0; margin-bottom: 10px; }
.sd-ctl-head { display: flex; justify-content: space-between; align-items: baseline; }
.sd-ctl-head label { font-size: 14px; color: var(--fg); }
.sd-ctl-val { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 12px; color: #B4ABFF; }
.sd-ctl input[type=range] { width: 100%; accent-color: var(--room); height: 24px; margin: 0; cursor: pointer; }
.sd-seg { display: grid; grid-template-columns: repeat(3, 1fr); border: 1px solid var(--border-strong); border-radius: 10px; overflow: hidden; }
.sd-seg button { padding: 9px 0; font-size: 13px; background: transparent; color: var(--fg-muted); border: 0; border-left: 1px solid var(--border-strong); transition: background 200ms, color 200ms; }
.sd-seg button:first-child { border-left: 0; }
.sd-seg button.is-on { background: var(--room); color: #0B0A10; }
.sd-tip { border-left: 2px solid var(--room); padding: 2px 0 2px 12px; }
.sd-tip p { margin: 0; font-size: 13px; line-height: 1.55; color: var(--fg-muted); }
.sd-tip strong { color: var(--fg); font-weight: 500; }
.sd-link { margin-top: 8px; font-size: 13px; color: var(--accent); background: none; border: 0; padding: 0; }
.sd-you-figs { margin: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; }
.sd-you-figs > div { background: var(--bg); padding: 14px 16px; }
.sd-you-figs > div:last-child { grid-column: span 2; }
.sd-you-figs dt { font-size: 12px; color: var(--fg-muted); margin-bottom: 6px; }
.sd-you-figs dd { margin: 0; font-size: 22px; font-weight: 500; letter-spacing: -0.02em; display: flex; flex-direction: column; gap: 4px; }
.sd-you-figs small { font-size: 11px; font-weight: 400; letter-spacing: 0; color: var(--fg-dim); }
.sd-you-figs .is-bad dd { color: #F2A3A6; }
.sd-bar { display: block; height: 4px; border-radius: 2px; background: var(--border); overflow: hidden; }
.sd-bar span { display: block; height: 100%; background: var(--room); transition: width 500ms cubic-bezier(.16,1,.3,1); }
.sd-you-actions { display: flex; gap: 16px; align-items: center; flex-wrap: wrap; margin-top: 20px; }
.sd-you-actions button:disabled { opacity: 0.45; cursor: not-allowed; }
.sd-you-note { font-size: 13px; color: var(--fg-dim); }

@media (max-width: 1100px) {
  .sd { grid-template-columns: minmax(0, 1fr); }
  .sd-inbox { position: static; min-width: 0; }
  .sd-inbox ol { flex-direction: row; overflow-x: auto; gap: 8px; padding-bottom: 6px; scroll-snap-type: x mandatory; }
  .sd-inbox li { flex: 0 0 240px; scroll-snap-align: start; }
  .sd-mail { border-color: var(--border); height: 100%; }
}
@media (max-width: 860px) {
  .sd-board { grid-template-columns: 1fr; }
  .sd-panel.is-wide, .sd-panel.is-full { grid-column: auto; }
  .sd-panel { min-height: 0; }
  .sd-panel.is-waiting { display: none; }
  .sd-send, .sd-you-grid { grid-template-columns: 1fr; }
  .sd-you-figs { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .sd-head { grid-template-columns: 1fr; }
  .sd-head-clock { text-align: left; display: flex; gap: 10px; align-items: baseline; }
  .sd-rail-name { font-size: 10px; }
}
@media (max-width: 560px) {
  .sd-rail-name { display: none; }
  .sd-rail li.is-active .sd-rail-name { display: block; position: absolute; top: 18px; left: 0; white-space: nowrap; }
  .sd-rail { padding-bottom: 18px; }
}
@media (prefers-reduced-motion: reduce) {
  .sd-in, .sd-status.is-working, .sd-rail li.is-active .sd-rail-dot, .sd-pulse { animation: none; }
}
`;
