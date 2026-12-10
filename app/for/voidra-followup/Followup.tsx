"use client";

import { useState } from "react";
import { BUYER_SCORES, INSIGHTS, REMINDERS, THREADS, VENDOR_SCORES, type Thread } from "./data";

type State = "idle" | "sent" | "paused" | "taken";

const TAG_CLASS: Record<Thread["tag"], string> = {
  "Call today": "fu-need",
  Approve: "fu-need",
  "Check photos": "fu-need",
  Watch: "fu-wait",
  "Agent handled": "fu-ok",
};

function Scores({ title, rows }: { title: string; rows: readonly { name: string; label: string; note: string }[] }) {
  return (
    <div className="fu-sc">
      <h3 className="fu-h3">{title}</h3>
      <ul className="fu-sc-list">
        {rows.map((r) => (
          <li key={r.name}>
            <span className="fu-sc-name">{r.name}</span>
            <span className={`fu-score fu-s-${r.label.toLowerCase()}`}>{r.label}</span>
            <span className="fu-sc-note">{r.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Followup() {
  const [sel, setSel] = useState("t1");
  const [state, setState] = useState<Record<string, State>>({});
  const [agentOn, setAgentOn] = useState(true);
  const t = THREADS.find((x) => x.id === sel) ?? THREADS[0];
  const st: State = state[t.id] ?? "idle";
  const set = (s: State) => setState((m) => ({ ...m, [t.id]: s }));
  const blocked = !agentOn || st === "paused" || st === "taken";

  return (
    <div className="fu-page">
      <p className="fu-conf">Confidential, prepared only for Voidra. Sample data: every name, order and message here is invented.</p>

      <header className="fu-head">
        <div>
          <h1 className="fu-title">Voidra communications agent</h1>
          <p className="fu-sub">It works on top of your CRM and handles the follow-ups with buyers and vendors, so you only take the meetings.</p>
        </div>
        <div className="fu-head-r">
          <div className="fu-ba">
            <p className="fu-ba-row">
              <span className="fu-ba-k">Today</span> 6 to 7 hours of follow-ups a day
            </p>
            <p className="fu-ba-row">
              <span className="fu-ba-k fu-ba-k2">With the agent</span> a short daily review
            </p>
          </div>
          <button type="button" className={`fu-master ${agentOn ? "is-on" : ""}`} onClick={() => setAgentOn((v) => !v)} aria-pressed={agentOn}>
            {agentOn ? "Agent running. Pause everything" : "Agent paused. Resume"}
          </button>
        </div>
      </header>

      <div className="fu-grid">
        <section className="fu-col" aria-labelledby="h-pri">
          <h2 id="h-pri" className="fu-h">
            Priority list, updated all day
          </h2>
          <ol className="fu-pri">
            {THREADS.map((x) => (
              <li key={x.id}>
                <button type="button" className={`fu-row ${x.id === sel ? "is-on" : ""}`} onClick={() => setSel(x.id)} aria-pressed={x.id === sel}>
                  <span className="fu-rank">{x.rank}</span>
                  <span className="fu-row-main">
                    <span className="fu-row-top">
                      <span className="fu-row-name">{x.name}</span>
                      <span className="fu-row-role">{x.role}</span>
                    </span>
                    <span className="fu-row-order">{x.order}</span>
                    <span className="fu-row-why">{x.why}</span>
                    <span className={`fu-tag ${TAG_CLASS[x.tag]}`}>{x.tag}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </section>

        <section className="fu-col fu-mid" aria-labelledby="h-thread">
          <h2 id="h-thread" className="fu-h">
            Every message, one thread
          </h2>
          <p className="fu-pick">
            {t.name}, {t.order}
          </p>
          <ol className="fu-line">
            {t.msgs.map((m) => (
              <li key={m.when + m.text} className={m.quiet ? "is-quiet" : ""}>
                <span className="fu-when">{m.when}</span>
                <span className="fu-chan">{m.channel}</span>
                <span className="fu-text">
                  <span className="fu-who">{m.who === "Agent" ? "Agent" : m.who}:</span> {m.text}
                </span>
                {m.read ? <span className="fu-res">{m.read}</span> : <span />}
              </li>
            ))}
            {st === "sent" ? (
              <li className="is-sent">
                <span className="fu-when">Just now</span>
                <span className="fu-chan">{t.draft.channel}</span>
                <span className="fu-text">
                  <span className="fu-who">You approved:</span> {t.draft.text}
                </span>
                <span className="fu-res">{t.draft.channel === "Call" ? "Added to the team's call list" : "Sent"}</span>
              </li>
            ) : null}
          </ol>

          <div className="fu-next">
            <h3 className="fu-h3">
              Next, drafted by the agent ({t.draft.channel} to {t.draft.to})
            </h3>
            <p className="fu-draft">{t.draft.text}</p>
            {st === "taken" ? (
              <p className="fu-state">You have this thread. The agent stays silent until you hand it back.</p>
            ) : st === "paused" ? (
              <p className="fu-state">This thread is paused. Nothing goes out.</p>
            ) : !agentOn ? (
              <p className="fu-state">The agent is paused. Nothing goes out.</p>
            ) : st === "sent" ? (
              <p className="fu-state fu-state-ok">Done. The agent tracks the reply.</p>
            ) : t.draft.auto ? (
              <p className="fu-state fu-state-ok">The agent sends this kind of message on its own. You can still stop it.</p>
            ) : (
              <p className="fu-state">{t.draft.holdReason} It waits for your OK.</p>
            )}
            <div className="fu-ctl">
              {!t.draft.auto && st === "idle" && agentOn ? (
                <button type="button" className="fu-btn" onClick={() => set("sent")}>
                  {t.draft.channel === "Call" ? "Approve the reminder" : "Approve and send"}
                </button>
              ) : null}
              {st === "paused" || st === "taken" ? (
                <button type="button" className="fu-btn fu-btn-2" onClick={() => set("idle")}>
                  {st === "taken" ? "Hand back to the agent" : "Resume this thread"}
                </button>
              ) : (
                <>
                  <button type="button" className="fu-btn fu-btn-2" onClick={() => set("paused")} disabled={blocked && !agentOn}>
                    Pause this thread
                  </button>
                  <button type="button" className="fu-btn fu-btn-2" onClick={() => set("taken")}>
                    Take over
                  </button>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="fu-col" aria-labelledby="h-ins">
          <h2 id="h-ins" className="fu-h">
            Needs your team today
          </h2>
          <ul className="fu-rem">
            {REMINDERS.map((r) => (
              <li key={r.text}>
                <span className="fu-rem-who">{r.who}</span> {r.text}
              </li>
            ))}
          </ul>
          <p className="fu-rest">Every other thread was followed up and needs nothing from you.</p>

          <h2 className="fu-h fu-h-gap">What the agent noticed</h2>
          <ul className="fu-ins">
            {INSIGHTS.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>

          <h2 className="fu-h fu-h-gap">Who to rely on</h2>
          <Scores title="Vendors" rows={VENDOR_SCORES} />
          <Scores title="Buyers" rows={BUYER_SCORES} />
        </section>
      </div>

      <footer className="fu-foot">
        <p>
          The agent sends routine follow-ups on its own. Anything with a price, a date change or a complaint waits for you. It works on top of the CRM you already use, which does not do outreach on its own, and it runs on your own accounts, so the system stays yours. Next: phase 2 connects it fully to your CRM, and phase 3 is the full operating system for Voidra.
        </p>
      </footer>
    </div>
  );
}
