"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  CATALOGUE,
  type Design,
  Drawing,
  FINISH_LABEL,
  KIND_LABEL,
  MOTIF_LABEL,
  QUERIES,
  type Query,
  STONE_LABEL,
  similarity,
} from "./designs";

// Photo to design, as a feature of Jewel Saathi. The retailer picks the
// photo a customer brought in; the system reads it, names what it sees,
// and returns the closest designs from the catalogue with weight, purity
// and making time. Here the photos and the sixteen designs are samples.

type Phase = "idle" | "reading" | "seeing" | "matching" | "done";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function PhotoMatch({ app = "Jewel Saathi", company = "Jewel Casa" }: { app?: string; company?: string }) {
  const [q, setQ] = useState<Query | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [seen, setSeen] = useState(0);
  const [ms, setMs] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [ordered, setOrdered] = useState<string[]>([]);
  const t0 = useRef(0);
  const timers = useRef<number[]>([]);

  const features = useMemo(() => {
    if (!q) return [];
    return [KIND_LABEL[q.kind], MOTIF_LABEL[q.motif], ...q.stones.map((s) => STONE_LABEL[s]), FINISH_LABEL[q.finish]];
  }, [q]);

  const results = useMemo(() => {
    if (!q) return [];
    return CATALOGUE.map((d) => ({ d, s: similarity(q, d) }))
      .filter((r) => r.s >= 30)
      .sort((a, b) => b.s - a.s)
      .slice(0, 6);
  }, [q]);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  function run(next: Query) {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    setQ(next);
    setSent(false);
    setPick(null);
    t0.current = performance.now();
    if (reduced()) {
      setSeen(99);
      setPhase("done");
      setMs(1900);
      return;
    }
    setSeen(0);
    setPhase("reading");
    const at = (t: number, f: () => void) => timers.current.push(window.setTimeout(f, t));
    at(1100, () => setPhase("seeing"));
    const n = 2 + next.stones.length + 1;
    for (let i = 1; i <= n; i++) at(1100 + i * 190, () => setSeen(i));
    at(1100 + n * 190 + 150, () => setPhase("matching"));
    at(1100 + n * 190 + 750, () => {
      setPhase("done");
      setMs(performance.now() - t0.current);
    });
  }

  const chosen: Design | undefined = results.find((r) => r.d.code === pick)?.d ?? results[0]?.d;
  const chosenScore = results.find((r) => r.d.code === chosen?.code)?.s ?? 0;

  return (
    <div className="pm">
      {/* The photos a customer might bring */}
      <fieldset className="pm-pick">
        <legend>The customer&rsquo;s photo</legend>
        <div className="pm-thumbs">
          {QUERIES.map((x) => (
            <button key={x.id} type="button" className={`pm-thumb${q?.id === x.id ? " is-on" : ""}`} onClick={() => run(x)} aria-pressed={q?.id === x.id}>
              <Photo q={x} small />
              <span>{x.source}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <div className="pm-stage">
        {/* The photo being read */}
        <div className="pm-photo-col">
          <div className={`pm-photo pm-${phase}`}>
            {q ? (
              <>
                <Photo q={q} />
                {phase === "reading" && <span className="pm-scan" aria-hidden="true" />}
              </>
            ) : (
              <p className="pm-empty">Pick a photo above. In {app} the retailer takes it on the counter or forwards it from WhatsApp.</p>
            )}
          </div>
          {q && (
            <ul className="pm-seen" aria-live="polite">
              {phase === "reading" && <li className="pm-reading">Reading the photo</li>}
              {features.slice(0, seen).map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
        </div>

        {/* What came back */}
        <div className="pm-results">
          <div className="pm-results-head">
            <p>
              {phase === "done"
                ? `${results.length} close designs from ${CATALOGUE.length} designs`
                : phase === "matching"
                  ? `Matching against ${CATALOGUE.length} designs`
                  : q
                    ? "Reading"
                    : "Closest designs"}
            </p>
            {phase === "done" && <p className="pm-time">Found in {(ms / 1000).toFixed(1)} s</p>}
          </div>

          {phase === "done" ? (
            <ol className="pm-grid">
              {results.map((r, i) => (
                <li key={r.d.code} style={{ animationDelay: `${i * 70}ms` }}>
                  <button
                    type="button"
                    className={`pm-card${chosen?.code === r.d.code ? " is-on" : ""}`}
                    onClick={() => {
                      setPick(r.d.code);
                      setSent(false);
                    }}
                    aria-pressed={chosen?.code === r.d.code}
                  >
                    <span className="pm-card-art">
                      <Drawing d={r.d} title={r.d.name} />
                    </span>
                    <span className="pm-card-code">{r.d.code}</span>
                    <span className="pm-card-name">{r.d.name}</span>
                    <span className="pm-match">
                      <span className="pm-match-bar">
                        <span style={{ width: `${r.s}%` }} />
                      </span>
                      <span>{r.s}%</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <div className="pm-wait" aria-hidden="true">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={`w${i + 1}`} className={phase === "matching" ? "is-busy" : ""} style={{ animationDelay: `${i * 90}ms` }} />
              ))}
            </div>
          )}

          {phase === "done" && chosen && (
            <div className="pm-detail">
              <div className="pm-detail-art">
                <Drawing d={chosen} title={chosen.name} />
              </div>
              <div className="pm-detail-text">
                <p className="pm-card-code">
                  {chosen.code} · {chosenScore}% match
                </p>
                <h3>{chosen.name}</h3>
                <dl>
                  <div>
                    <dt>Purity</dt>
                    <dd>{chosen.purity}</dd>
                  </div>
                  <div>
                    <dt>Weight</dt>
                    <dd>{chosen.grams}</dd>
                  </div>
                  <div>
                    <dt>Making time</dt>
                    <dd>{chosen.days} days</dd>
                  </div>
                  <div>
                    <dt>Reordered by</dt>
                    <dd>{chosen.reorders + (ordered.includes(chosen.code) ? 1 : 0)} retailers this quarter</dd>
                  </div>
                </dl>
                <div className="pm-actions">
                  <button type="button" className="pm-btn" onClick={() => setSent(true)} disabled={sent}>
                    {sent ? "Sent to the customer" : "Send to the customer"}
                  </button>
                  <button
                    type="button"
                    className="pm-btn pm-btn-main"
                    onClick={() => setOrdered((o) => (o.includes(chosen.code) ? o : [...o, chosen.code]))}
                    disabled={ordered.includes(chosen.code)}
                  >
                    {ordered.includes(chosen.code) ? `Ordered from ${company}` : `Order from ${company}`}
                  </button>
                </div>
                {sent && (
                  <div className="pm-bubble">
                    <p>
                      This is the closest to your photo: {chosen.name.toLowerCase()}, {chosen.purity}, {chosen.grams}. It
                      can be ready in {chosen.days} days. Shall we book it for you?
                    </p>
                    <span>Sent on WhatsApp from the retailer&rsquo;s number</span>
                  </div>
                )}
                {ordered.includes(chosen.code) && (
                  <p className="pm-ordered">
                    Order placed in {app}: {chosen.code}, {chosen.purity}. {company} confirms the slot; the
                    retailer sees the date in the app.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{CSS}</style>
    </div>
  );
}

function Photo({ q, small }: { q: Query; small?: boolean }) {
  return (
    <span className={`pm-ph${small ? " is-small" : ""}`} style={{ transform: `rotate(${q.tilt}deg)` }}>
      <Drawing d={q} title={`${q.source}: ${q.name}`} />
      <svg className="pm-grain" aria-hidden="true">
        <filter id={`g-${q.id}${small ? "s" : ""}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#g-${q.id}${small ? "s" : ""})`} />
      </svg>
    </span>
  );
}

const CSS = `
.pm { display: grid; gap: 22px; }
.pm-pick { border: 0; margin: 0; padding: 0; min-width: 0; }
.pm-pick legend { font-size: 14px; color: var(--sk-dim); margin: 0 0 10px; padding: 0; }
.pm-thumbs { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.pm-thumb { display: grid; gap: 8px; padding: 10px 10px 12px; border-radius: 14px; border: 1px solid var(--sk-rule); background: var(--sk-paper); color: var(--sk-ink); text-align: left; cursor: pointer; transition: border-color 200ms, transform 200ms; }
.pm-thumb:hover { border-color: rgba(30,26,27,0.35); }
.pm-thumb.is-on { border-color: var(--sk-heat); background: rgba(122,31,43,0.05); }
.pm-thumb:focus-visible { outline: 2px solid var(--sk-heat); outline-offset: 2px; }
.pm-thumb > span:last-child { font-size: 13px; line-height: 1.35; color: var(--sk-muted); }

.pm-ph { position: relative; display: block; aspect-ratio: 1; border-radius: 6px; overflow: hidden; background: #2A2019; color: #D4AF5A; box-shadow: 0 1px 0 rgba(0,0,0,0.4), 0 10px 24px rgba(0,0,0,0.35); }
.pm-ph > svg:first-child { position: absolute; inset: 6%; width: 88%; height: 88%; filter: sepia(0.25) saturate(1.1) contrast(1.05); }
.pm-ph.is-small { box-shadow: none; }
.pm-grain { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0.16; mix-blend-mode: overlay; pointer-events: none; }

.pm-stage { display: grid; grid-template-columns: minmax(240px, 340px) minmax(0, 1fr); gap: 24px; align-items: start; }
.pm-photo { position: relative; aspect-ratio: 1; border-radius: 18px; border: 1px solid var(--sk-rule); background: var(--sk-paper); padding: 28px; overflow: hidden; display: grid; place-items: center; }
.pm-photo .pm-ph { width: 100%; }
.pm-empty { font-size: 15px; line-height: 1.55; color: var(--sk-dim); margin: 0; text-align: center; max-width: 240px; }
.pm-scan { position: absolute; left: 0; right: 0; height: 2px; background: #D4AF5A; box-shadow: 0 0 18px 4px rgba(212,175,90,0.45); animation: pmScan 1.1s cubic-bezier(.45,0,.55,1) both; }
@keyframes pmScan { from { top: 6%; } to { top: 94%; } }
.pm-seen { list-style: none; margin: 14px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; min-height: 34px; }
.pm-seen li { font-size: 13px; padding: 6px 10px; border-radius: 999px; border: 1px solid rgba(122,31,43,0.35); color: #7A1F2B; background: rgba(122,31,43,0.05); animation: pmIn 300ms cubic-bezier(.16,1,.3,1) both; }
.pm-seen li.pm-reading { border-style: dashed; color: var(--sk-dim); background: transparent; animation: pmBlink 1s ease-in-out infinite; }
@keyframes pmIn { from { opacity: 0; transform: translateY(4px) scale(0.96); } to { opacity: 1; transform: none; } }
@keyframes pmBlink { 50% { opacity: 0.5; } }

.pm-results { min-width: 0; }
.pm-results-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; margin: 0 0 12px; }
.pm-results-head p { margin: 0; font-size: 14px; color: var(--sk-dim); }
.pm-results-head .pm-time { font-family: var(--jc-mono), ui-monospace, monospace; font-size: 13px; color: #7A1F2B; white-space: nowrap; }
.pm-grid, .pm-wait { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.pm-wait span { aspect-ratio: 0.82; border-radius: 14px; border: 1px dashed var(--sk-rule); }
.pm-wait span.is-busy { border-style: solid; animation: pmPulse 900ms ease-in-out infinite both; }
@keyframes pmPulse { 0%, 100% { background: rgba(122,31,43,0.02); } 50% { background: rgba(122,31,43,0.08); } }
.pm-grid li { animation: pmIn 380ms cubic-bezier(.16,1,.3,1) both; }
.pm-card { width: 100%; display: grid; gap: 4px; padding: 10px 10px 12px; border-radius: 14px; border: 1px solid var(--sk-rule); background: var(--sk-paper); color: var(--sk-ink); text-align: left; cursor: pointer; transition: border-color 200ms; }
.pm-card:hover { border-color: rgba(30,26,27,0.35); }
.pm-card.is-on { border-color: var(--sk-heat); }
.pm-card:focus-visible { outline: 2px solid var(--sk-heat); outline-offset: 2px; }
.pm-card-art { display: block; aspect-ratio: 1.2; background: #FBF5EE; color: #8A6A2F; border-radius: 9px; margin-bottom: 6px; }
.pm-card-art svg { width: 100%; height: 100%; display: block; }
.pm-card-code { font-family: var(--jc-mono), ui-monospace, monospace; font-size: 11px; color: var(--sk-dim); letter-spacing: 0.04em; }
.pm-card-name { font-size: 14px; line-height: 1.3; }
.pm-match { display: grid; grid-template-columns: 1fr auto; gap: 8px; align-items: center; margin-top: 4px; font-family: var(--jc-mono), ui-monospace, monospace; font-size: 12px; color: #7A1F2B; }
.pm-match-bar { height: 4px; border-radius: 2px; background: rgba(30,26,27,0.08); overflow: hidden; }
.pm-match-bar span { display: block; height: 100%; background: #9C7B3C; animation: pmBar 800ms cubic-bezier(.16,1,.3,1) both; }
@keyframes pmBar { from { width: 0; } }

.pm-detail { margin-top: 16px; display: grid; grid-template-columns: 200px minmax(0, 1fr); gap: 20px; padding: 18px; border-radius: 16px; border: 1px solid rgba(122,31,43,0.3); background: #FFFFFF; animation: pmIn 400ms cubic-bezier(.16,1,.3,1) both; }
.pm-detail-art { aspect-ratio: 1; background: #FBF5EE; color: #8A6A2F; border-radius: 12px; }
.pm-detail-art svg { width: 100%; height: 100%; display: block; }
.pm-detail h3 { font-size: 22px; font-weight: 500; letter-spacing: -0.01em; margin: 4px 0 12px; }
.pm-detail dl { margin: 0 0 16px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 18px; }
.pm-detail dt { font-size: 12px; color: var(--sk-dim); }
.pm-detail dd { margin: 2px 0 0; font-size: 15px; }
.pm-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.pm-btn { min-height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid rgba(30,26,27,0.35); background: transparent; color: var(--sk-ink); font-size: 14.5px; font-weight: 500; cursor: pointer; }
.pm-btn-main { background: #7A1F2B; border-color: #7A1F2B; color: #FFFFFF; }
.pm-btn:disabled { opacity: 0.6; cursor: default; }
.pm-btn:focus-visible { outline: 2px solid var(--sk-heat); outline-offset: 2px; }
.pm-bubble { margin-top: 14px; max-width: 460px; padding: 12px 14px 8px; border-radius: 14px 14px 4px 14px; background: rgba(37,211,102,0.1); border: 1px solid rgba(37,211,102,0.3); animation: pmIn 300ms cubic-bezier(.16,1,.3,1) both; }
.pm-bubble p { margin: 0 0 6px; font-size: 14px; line-height: 1.5; }
.pm-bubble span { display: block; text-align: right; font-size: 11px; color: var(--sk-dim); }
.pm-ordered { margin: 14px 0 0; font-size: 14px; line-height: 1.5; color: #2E7D4F; animation: pmIn 300ms cubic-bezier(.16,1,.3,1) both; }

@media (max-width: 899px) {
  .pm-thumbs { grid-template-columns: repeat(5, minmax(120px, 1fr)); overflow-x: auto; padding-bottom: 6px; scroll-snap-type: x mandatory; }
  .pm-thumb { scroll-snap-align: start; }
  .pm-stage { grid-template-columns: minmax(0, 1fr); }
  .pm-photo { max-width: 360px; }
  .pm-grid, .pm-wait { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .pm-detail { grid-template-columns: minmax(0, 1fr); }
  .pm-detail-art { max-width: 220px; }
}
@media (prefers-reduced-motion: reduce) {
  .pm-scan, .pm-seen li, .pm-grid li, .pm-match-bar span, .pm-detail, .pm-bubble, .pm-ordered, .pm-wait span.is-busy, .pm-seen li.pm-reading { animation: none; }
}
`;
