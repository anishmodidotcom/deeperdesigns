"use client";

import { useState } from "react";
import { ORDERS, TODAY, VENDORS, type Photo } from "./data";

const PHOTO_LABEL: Record<Photo, string> = {
  waiting: "Waiting for photos",
  look: "Photos in, needs your look",
  passed: "Passed",
};

export default function Followup() {
  const [sel, setSel] = useState("o1");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const order = ORDERS.find((o) => o.id === sel) ?? ORDERS[0];

  return (
    <div className="fu-page">
      <p className="fu-conf">Confidential, prepared only for Voidra. Sample data: every name, order and message here is invented.</p>

      <header className="fu-head">
        <div>
          <h1 className="fu-title">Voidra follow-up agent</h1>
          <p className="fu-sub">It follows up with your buyers and vendors on every open order, so you only take the meetings.</p>
        </div>
        <div className="fu-ba">
          <p className="fu-ba-row">
            <span className="fu-ba-k">Today</span> 6 to 7 hours of follow-ups a day
          </p>
          <p className="fu-ba-row">
            <span className="fu-ba-k fu-ba-k2">With the agent</span> a short daily review
          </p>
        </div>
      </header>

      <div className="fu-grid">
        <section className="fu-col" aria-labelledby="h-orders">
          <h2 id="h-orders" className="fu-h">Open orders</h2>
          <ul className="fu-orders">
            {ORDERS.map((o) => (
              <li key={o.id}>
                <button type="button" className={`fu-order ${o.id === sel ? "is-on" : ""}`} onClick={() => setSel(o.id)} aria-pressed={o.id === sel}>
                  <span className="fu-order-item">{o.item}</span>
                  <span className="fu-order-who">
                    {o.buyer} · {o.vendor}
                  </span>
                  <span className={`fu-tag fu-${o.tone}`}>{o.status}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="fu-col fu-mid" aria-labelledby="h-line">
          <h2 id="h-line" className="fu-h">
            What the agent did on this order
          </h2>
          <p className="fu-pick">
            {order.item} for {order.buyer}, made by {order.vendor}
          </p>
          <ol className="fu-line">
            {order.steps.map((s) => (
              <li key={s.when + s.text} className={s.quiet ? "is-quiet" : ""}>
                <span className="fu-when">{s.when}</span>
                <span className="fu-chan">{s.channel}</span>
                <span className="fu-text">
                  To the {s.to.toLowerCase()}: {s.text}
                </span>
                <span className="fu-res">{s.result}</span>
              </li>
            ))}
          </ol>

          <div className="fu-insp">
            <h3 className="fu-h3">Inspection before dispatch</h3>
            <div className="fu-insp-row">
              <div className={`fu-photo fu-p-${order.photo}`} role="img" aria-label="Sample photo placeholder">
                <span>Photo from the vendor (sample)</span>
              </div>
              <div>
                <p className="fu-insp-state">{PHOTO_LABEL[order.photo]}</p>
                <p className="fu-insp-note">{order.photoNote}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="fu-col" aria-labelledby="h-today">
          <h2 id="h-today" className="fu-h">
            What needs Manish today
          </h2>
          <ul className="fu-today">
            {TODAY.map((t) => (
              <li key={t.id} className={done[t.id] ? "is-done" : ""}>
                <button type="button" className="fu-link" onClick={() => setSel(t.order)}>
                  {t.text}
                </button>
                {done[t.id] ? (
                  <span className="fu-done">{t.done}</span>
                ) : (
                  <button type="button" className="fu-btn" onClick={() => setDone((d) => ({ ...d, [t.id]: true }))}>
                    {t.action}
                  </button>
                )}
              </li>
            ))}
          </ul>
          <p className="fu-rest">Every other order was followed up and needs nothing from you.</p>

          <h2 className="fu-h fu-h-gap">How reliable each vendor is</h2>
          <ul className="fu-vendors">
            {VENDORS.map((v) => (
              <li key={v.name}>
                <div className="fu-v-top">
                  <span className="fu-v-name">{v.name}</span>
                  <span className={`fu-score fu-s-${v.score.toLowerCase()}`}>{v.score}</span>
                </div>
                <p className="fu-v-facts">
                  Replies: {v.replies}. Inspection: {v.inspection}. Quality: {v.quality}.
                </p>
                {v.note ? <p className="fu-v-note">{v.note}</p> : null}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer className="fu-foot">
        <p>
          It works on top of the CRM you already use, which on its own does not do outreach, on your own accounts, so the system stays yours. Next: phase 2 connects it to your CRM, and phase 3 is the full operating system for Voidra.
        </p>
      </footer>
    </div>
  );
}
