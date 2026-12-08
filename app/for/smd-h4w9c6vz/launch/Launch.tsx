"use client";

import { useState } from "react";
import { LAUNCH, type Step } from "../data";
import { Copy, Ring, Story } from "../ui";

type Key = keyof typeof LAUNCH;

// stage 0: nothing sent. 1: reminder sent. 2: owner replied with a photo.
// 3: (only when the check fails) fix request sent. 4: owner sent a corrected photo.
function isDone(s: Step, stage: number) {
  return s.done || (stage >= 2 && s.proof.ok) || stage >= 4;
}

const CHECKLIST = [
  "Website and store carry the new brand",
  "Instagram, Google Business and WhatsApp Business profiles updated",
  "Marketplace and delivery-app listings updated",
  "Email signatures, invoices and quotes updated",
  "Packaging artwork proof checked against the palette before printing",
  "Outer cartons and shipper boxes",
  "Shelf strips, shelf-talkers and outlet signage",
  "Menu boards and price lists",
  "Distributor and franchise partner kits",
  "Staff uniforms and ID cards",
  "Vehicles and delivery bags",
  "A photo as proof for every item, from the person who did it",
];

export default function Launch() {
  const [key, setKey] = useState<Key>("kadak");
  const [stages, setStages] = useState<Record<string, number>>({});
  const [sel, setSel] = useState<string>("k-p2");
  const [today, setToday] = useState(18);

  const set = LAUNCH[key];
  const steps = set.steps;
  const stageOf = (id: string) => stages[id] ?? 0;
  const doneN = steps.filter((s) => isDone(s, stageOf(s.id))).length;
  const pct = Math.round((doneN / steps.length) * 100);
  const expected = Math.round((steps.filter((s) => s.due <= today).length / steps.length) * 100);
  const track = (t: Step["track"]) => {
    const l = steps.filter((s) => s.track === t);
    return Math.round((l.filter((s) => isDone(s, stageOf(s.id))).length / l.length) * 100);
  };
  const fixes = steps.filter((s) => !s.done && stageOf(s.id) === 3).length;
  const selected = steps.find((s) => s.id === sel) ?? steps[0];
  const st = stageOf(selected.id);
  const first = selected.owner.split(",")[0];

  function advance(id: string, to: number) {
    setStages((x) => ({ ...x, [id]: to }));
  }
  function switchBrand(k: Key) {
    setKey(k);
    setStages({});
    setSel(LAUNCH[k].steps.find((s) => !s.done)?.id ?? LAUNCH[k].steps[0].id);
  }

  function statusOf(s: Step) {
    const d = isDone(s, stageOf(s.id));
    if (d) return { dot: "done", pill: "md-pill md-pill-g", text: "Done" };
    if (stageOf(s.id) === 3) return { dot: "fix", pill: "md-pill md-pill-r", text: "Fix needed" };
    if (s.due < today) return { dot: "late", pill: "md-pill md-pill-r", text: `${today - s.due} days late` };
    return { dot: "", pill: "md-pill md-pill-a", text: `Due Day ${s.due}` };
  }

  const renderTrack = (t: Step["track"]) => (
    <div style={{ marginBottom: 14 }}>
      <p className="md-label">{t === "Digital" ? "Digital rollout" : "Physical rollout"} · {track(t)}%</p>
      <div className="md-steps">
        {steps.filter((s) => s.track === t).map((s) => {
          const x = statusOf(s);
          return (
            <button key={s.id} type="button" className={`md-step ${s.id === sel ? "on" : ""}`} onClick={() => setSel(s.id)} aria-pressed={s.id === sel}>
              <span className={`md-dot ${x.dot}`} aria-hidden="true">{x.dot === "done" ? "✓" : x.dot === "fix" ? "!" : ""}</span>
              <span>
                <b>{s.title}</b>
                <small>{s.owner} · due Day {s.due}</small>
              </span>
              <span className={x.pill}>{x.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="md-wrap">
      <section className="md-hero">
        <p className="md-kicker">Tool 2</p>
        <h1>
          Launch System. <em>From delivered to 100% deployed.</em>
        </h1>
        <p className="md-lead">
          The day a brand is handed over, the client is walked step by step through every digital and physical rollout, with an owner, a date and a photo as proof. One number says how much of the brand is live.
        </p>
        <span className="md-sample">Sample brands, people and dates, invented for this demo. Days count from the day the brand is delivered.</span>
      </section>

      <section className="md-sec">
        <Story
          items={[
            { k: "Challenge", h: "The brand stalls at the printer", p: "Files go out, then the rollout depends on a dozen people, a printer and a sign maker. No one can say what percent of the brand is actually out there." },
            { k: "Solution", h: "A guided rollout with proof", p: "Each step has an owner and a date. The owner gets a WhatsApp reminder and replies with a photo. The photo is checked against the palette before the step is marked done." },
            { k: "Impact", h: "A live percent-deployed view", p: "The client sees the number climb. You see which step is late, and which photo showed a colour that is off, before a thousand signs are printed." },
          ]}
        />
      </section>

      <section className="md-sec">
        <h2>Roll out a sample brand</h2>
        <p className="md-sub">Pick a step, send the reminder, and play the owner's reply. Move the day to see what runs late.</p>
        <div className="md-tabs">
          {(Object.keys(LAUNCH) as Key[]).map((k) => (
            <button key={k} type="button" className={`md-tab ${k === key ? "on" : ""}`} onClick={() => switchBrand(k)}>
              {LAUNCH[k].name}
              <small>{LAUNCH[k].line}</small>
            </button>
          ))}
        </div>

        <div className="md-kpis">
          <div className="md-kpi" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Ring value={pct} size={78} label="Percent deployed" />
            <span><b style={{ fontSize: 22 }}>deployed</b><span>{doneN} of {steps.length} steps</span></span>
          </div>
          <div className="md-kpi"><b>{expected}%</b><span>should be done by Day {today}</span></div>
          <div className="md-kpi"><b>{fixes}</b><span>{fixes === 1 ? "photo needs a fix" : "photos need a fix"}</span></div>
        </div>

        <div className="md-card" style={{ marginBottom: 16 }}>
          <label htmlFor="today" style={{ color: "var(--md-ink)", fontWeight: 600 }}>Today is Day {today} after delivery</label>
          <input id="today" className="md-range" type="range" min={0} max={45} value={today} onChange={(e) => setToday(Number(e.target.value))} />
          <div className="md-prog" style={{ marginTop: 8 }} aria-hidden="true"><div style={{ width: `${pct}%` }} /></div>
        </div>

        <div className="md-launch">
          <div>
            {renderTrack("Digital")}
            {renderTrack("Physical")}
          </div>
          <div className="md-phone" aria-live="polite">
            <div className="md-phone-top"><span>WhatsApp</span><span>{selected.owner}</span></div>
            <div className="md-chat">
              <div className="md-msg sys">{selected.title}. Due Day {selected.due}.</div>
              {selected.done ? (
                <>
                  <div className="md-msg in">{selected.proof.reply}</div>
                  <div className="md-msg sys">Checked. {selected.proof.check} Marked done.</div>
                </>
              ) : (
                <>
                  {st >= 1 && <div className="md-msg out">Hi {first}, {set.name} step "{selected.title}" is due by Day {selected.due}. Please send a photo when it is done.</div>}
                  {st >= 2 && (
                    <div className="md-msg in">
                      <div className="md-photo">{selected.proof.photo}</div>
                      {selected.proof.reply}
                    </div>
                  )}
                  {st >= 2 && selected.proof.ok && <div className="md-msg sys">Checked. {selected.proof.check} Marked done.</div>}
                  {st >= 2 && !selected.proof.ok && (
                    <>
                      <div className="md-msg bad">Not matching. {selected.proof.check}</div>
                      {st >= 3 && <div className="md-msg out">{selected.proof.fix}</div>}
                    </>
                  )}
                  {st >= 4 && (
                    <>
                      <div className="md-msg in">
                        <div className="md-photo">{selected.proof.photo}, corrected</div>
                        Fixed. New photo attached.
                      </div>
                      <div className="md-msg sys">Checked. Colours now match the palette. Marked done.</div>
                    </>
                  )}
                </>
              )}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 12 }}>
              {!selected.done && st === 0 && <button type="button" className="md-btn md-btn-ac" onClick={() => advance(selected.id, 1)}>Send the WhatsApp reminder</button>}
              {!selected.done && st === 1 && <button type="button" className="md-btn md-btn-ac" onClick={() => advance(selected.id, 2)}>Play the owner's reply with a photo</button>}
              {!selected.done && st === 2 && !selected.proof.ok && <button type="button" className="md-btn md-btn-ac" onClick={() => advance(selected.id, 3)}>Send the fix request</button>}
              {!selected.done && st === 3 && <button type="button" className="md-btn md-btn-ac" onClick={() => advance(selected.id, 4)}>Play the corrected photo</button>}
              {(selected.done || isDone(selected, st)) && <p style={{ color: "#cfe8d8", fontSize: 13, textAlign: "center" }}>This step is done.</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="md-sec">
        <div className="md-card">
          <p className="md-label">Free, and yours to use tomorrow</p>
          <h2 style={{ fontSize: 26, marginBottom: 6 }}>A rollout checklist to hand over with any brand</h2>
          <p className="md-sub" style={{ marginBottom: 12 }}>Twelve things every rollout needs, in the order they usually go live. Works as a one-page handover note.</p>
          <ol className="md-check">{CHECKLIST.map((q) => <li key={q}>{q}</li>)}</ol>
          <p style={{ marginTop: 14 }}><Copy text={`Brand rollout checklist\n\n${CHECKLIST.map((q, i) => `${i + 1}. ${q}`).join("\n")}`} label="Copy the checklist" /></p>
        </div>
      </section>
    </div>
  );
}
