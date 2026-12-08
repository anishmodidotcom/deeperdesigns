"use client";

import { useEffect, useState } from "react";
import {
  ASSETS,
  BRANDS,
  CHECKLIST,
  DIMS,
  DRIFT,
  LATEST_DIMS,
  MONTHS,
  SEED_LOG,
  STRATEGY_DIMS,
  assetScore,
  type Asset,
  type Brand,
  type BrandId,
  type LogPost,
} from "../data";
import { Bar, Copy, Ring, Spark, Story } from "../ui";

const tone = (n: number) => (n >= 80 ? "g" : n >= 60 ? "a" : "r");

function Mock({ a, brand }: { a: Asset; brand: Brand }) {
  const wide = a.kind === "Deck slide" || a.kind === "Menu board";
  const font =
    a.look.font === "off"
      ? "Impact, 'Arial Narrow', sans-serif"
      : brand.display === "black"
        ? "var(--md-black), Impact, sans-serif"
        : "var(--md-display), Georgia, serif";
  return (
    <div className={`md-mock ${wide ? "md-mock-wide" : ""}`} style={{ background: a.look.bg, color: a.look.fg }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="md-mock-kind">{a.kind}</span>
        {a.look.mark ? <span className="md-mock-mark" aria-hidden="true" /> : <span className="md-mock-kind">no logo</span>}
      </div>
      <div>
        <h4 style={{ fontFamily: font, textTransform: a.look.font === "off" ? "uppercase" : "none" }}>{a.title}</h4>
        <p style={{ marginTop: 6 }}>{a.caption}</p>
      </div>
    </div>
  );
}

type Check = { dims: number[]; score: number; notes: Asset["notes"]; label: string };

function checkCaption(b: Brand, raw: string): Check | null {
  const t = raw.trim();
  if (!t) return null;
  const low = t.toLowerCase();
  const notes: Asset["notes"] = [];
  let toneS = 90;
  const bad = b.never.filter((w) => low.includes(w));
  for (const w of bad) {
    toneS -= 26;
    notes.push({ kind: "fix", text: `"${w}" is on the never-say list. Say what is actually true instead.` });
  }
  const ex = (t.match(/!/g) ?? []).length;
  if (ex > 1) {
    toneS -= 12 * (ex - 1);
    notes.push({ kind: "fix", text: `${ex} exclamation marks. The tone in the strategy is: ${b.tone.toLowerCase()}` });
  }
  const caps = (t.match(/\b[A-Z]{4,}\b/g) ?? []).length;
  if (caps) {
    toneS -= 10 * Math.min(caps, 3);
    notes.push({ kind: "fix", text: "Shouted words in capitals. Say it at normal volume." });
  }
  const sentences = t.split(/[.!?]+/).filter((x) => x.trim()).length || 1;
  const words = t.split(/\s+/).length;
  if (words / sentences > 22) {
    toneS -= 10;
    notes.push({ kind: "fix", text: "Long sentences. The tone asks for short ones." });
  }
  const pHits = b.promiseWords.filter((w) => low.includes(w)).length;
  const promise = Math.min(95, pHits ? 55 + 18 * pHits : 38);
  notes.push(
    pHits
      ? { kind: "good", text: "The promise comes through." }
      : { kind: "fix", text: `The promise is missing. The strategy says: ${b.promise}` },
  );
  const aHits = b.audienceWords.filter((w) => low.includes(w)).length;
  const audience = Math.min(92, aHits ? 58 + 16 * aHits : 46);
  if (!aHits) notes.push({ kind: "fix", text: "Nothing here speaks to the audience in the strategy yet. Add one detail from their day." });
  const hit = b.pillarWords.map((ws) => ws.some((w) => low.includes(w)));
  const nHit = hit.filter(Boolean).length;
  const pillars = Math.min(95, 32 + 22 * nHit);
  notes.push(
    nHit
      ? { kind: nHit === 3 ? "good" : "fix", text: `Shows ${nHit} of 3 pillars.${nHit < 3 ? ` Missing: ${b.pillars.filter((_, i) => !hit[i]).join(", ")}.` : ""}` }
      : { kind: "fix", text: `No pillar shows up. Pick one of: ${b.pillars.join(", ")}.` },
  );
  const clamp = (n: number) => Math.max(5, Math.min(98, Math.round(n)));
  const positioning = clamp((promise + pillars) / 2);
  const dims = [positioning, clamp(audience), clamp(toneS), clamp(promise), clamp(pillars)];
  const score = Math.round(dims.reduce((x, y) => x + y, 0) / dims.length);
  return { dims, score, notes, label: "Checked against the strategy only. A picture would add logo, colour and type." };
}

const ACTION: Record<string, string> = {
  Positioning: "Re-read the one-line positioning with the team before the next campaign brief.",
  Audience: "Add one detail from the audience's real day to every brief.",
  Tone: "Put the never-say list in front of whoever writes the copy, and read each caption aloud.",
  Promise: "Ask every post to say the promise, or clearly point to it.",
  Pillars: "Rotate the pillars on a content calendar so none goes quiet.",
  Logo: "Share the logo clear-space rule as one picture, and ask for a check before print.",
  Colour: "Send the exact hex values to every outlet and printer, and ask for a photo before anything prints.",
  Type: "Install the brand typefaces on the team's machines and lock the templates.",
};

export default function Alignment() {
  const [brandId, setBrandId] = useState<BrandId>("tilmil");
  const brand = BRANDS.find((b) => b.id === brandId) as Brand;
  const assets = ASSETS.filter((a) => a.brand === brandId);
  const [assetId, setAssetId] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(0);
  const [over, setOver] = useState(false);
  const [log, setLog] = useState<Record<BrandId, LogPost[]>>(SEED_LOG);
  const [added, setAdded] = useState<string[]>([]);
  const [cap, setCap] = useState("");
  const [capRes, setCapRes] = useState<Check | null>(null);
  const [noteFor, setNoteFor] = useState<BrandId | null>(null);
  const [healthId, setHealthId] = useState<BrandId>("kadak");

  const asset = assets.find((a) => a.id === assetId) ?? null;
  const score = asset ? assetScore(asset.dims) : 0;
  const done = revealed >= DIMS.length;

  useEffect(() => {
    if (!asset || revealed === 0 || revealed >= DIMS.length) return;
    const t = setTimeout(() => setRevealed((r) => r + 1), 170);
    return () => clearTimeout(t);
  }, [asset, revealed]);

  function pick(id: string) {
    setAssetId(id);
    setRevealed(0);
  }
  function switchBrand(id: BrandId) {
    setBrandId(id);
    setAssetId(null);
    setRevealed(0);
    setCap("");
    setCapRes(null);
  }
  function addToTracker() {
    if (!asset || added.includes(asset.id)) return;
    setAdded((x) => [...x, asset.id]);
    setLog((l) => ({ ...l, [brandId]: [...l[brandId], { title: asset.title, kind: asset.kind, day: "Today", score }] }));
  }

  const series = log[brandId].map((p) => p.score);
  const last3 = series.slice(-3);
  const avg3 = Math.round(last3.reduce((x, y) => x + y, 0) / last3.length);
  const scorecard = asset
    ? `Brand check: ${brand.name}\nAsset: ${asset.kind}, "${asset.title}"\nScore: ${score} out of 100\n` +
      DIMS.map((d, i) => `${d}: ${asset.dims[i]}`).join("\n") +
      "\n\n" +
      asset.notes.map((n) => `${n.kind === "good" ? "+" : "Fix:"} ${n.text}`).join("\n")
    : "";

  const hb = BRANDS.find((b) => b.id === healthId) as Brand;
  const hm = MONTHS[healthId];
  const cur = hm[hm.length - 1];
  const prev = hm[hm.length - 2];
  const hd = LATEST_DIMS[healthId];
  const worst = hd.indexOf(Math.min(...hd));
  const best = hd.indexOf(Math.max(...hd));
  const monthNote =
    `${hb.name}, December brand health\n` +
    `Score: ${cur.avg} out of 100, ${cur.avg >= prev.avg ? "up" : "down"} ${Math.abs(cur.avg - prev.avg)} on November. ${cur.posts} posts checked so far.\n` +
    `Strongest: ${DIMS[best]} (${hd[best]}). Needs attention: ${DIMS[worst]} (${hd[worst]}).\n` +
    `${DRIFT[healthId]}\n` +
    `Next month: ${ACTION[DIMS[worst]]}`;

  const checklistText = `Brand alignment check, ten questions\n\n${CHECKLIST.map((q, i) => `${i + 1}. ${q}`).join("\n")}`;

  return (
    <div className="md-wrap">
      <section className="md-hero">
        <p className="md-kicker">Tool 1</p>
        <h1>
          Brand Alignment Tracker. <em>Is the brand still the brand?</em>
        </h1>
        <p className="md-lead">
          Drop any post, ad, pack, deck or menu. It is checked against the strategy you wrote, then against the visual rules, and scored with reasons and fixes.
        </p>
        <span className="md-sample">Sample brands and scoring, invented for this demo. The live version reads your own strategy document.</span>
      </section>

      <section className="md-sec">
        <Story
          items={[
            { k: "Challenge", h: "Brands drift, one post at a time", p: "After handover, the team writes captions, briefs printers and designs ads without the strategy open. Nobody sees the drift until it is everywhere." },
            { k: "Solution", h: "Every asset, checked the day it is made", p: "Dropped in, read against positioning, audience, tone, promise and pillars, then logo, colour and type. A score, the reasons, the fixes." },
            { k: "Impact", h: "Brand health you can show", p: "On the sample brands, a dip in paid ads and a slow colour drift across outlets show up within days, and a monthly note says where to look." },
          ]}
        />
      </section>

      <section className="md-sec">
        <h2>Try it</h2>
        <p className="md-sub">Pick a sample brand. Drag an asset into the box, or tap it.</p>
        <div className="md-tabs" role="tablist" aria-label="Sample brands">
          {BRANDS.map((b) => (
            <button key={b.id} type="button" role="tab" aria-selected={b.id === brandId} className={`md-tab ${b.id === brandId ? "on" : ""}`} onClick={() => switchBrand(b.id)}>
              {b.name}
              <small>{b.category}</small>
            </button>
          ))}
        </div>

        <div className="md-card" style={{ marginBottom: 16 }}>
          <p className="md-label">The strategy it checks against</p>
          <dl className="md-strat" style={{ margin: 0 }}>
            <div><dt>Positioning</dt><dd>{brand.positioning}</dd></div>
            <div><dt>Audience</dt><dd>{brand.audience}</dd></div>
            <div><dt>Tone</dt><dd>{brand.tone}</dd></div>
            <div><dt>Promise</dt><dd>{brand.promise}</dd></div>
            <div><dt>Pillars</dt><dd className="md-pills">{brand.pillars.map((p) => <span key={p} className="md-pill">{p}</span>)}</dd></div>
            <div><dt>Never say</dt><dd className="md-pills">{brand.never.map((p) => <span key={p} className="md-pill md-pill-r">{p}</span>)}</dd></div>
            <div><dt>Logo</dt><dd>{brand.logo}</dd></div>
            <div>
              <dt>Colour and type</dt>
              <dd>
                {brand.colours.map((c) => (
                  <span key={c.hex} className="md-swatch"><i style={{ background: c.hex }} />{c.name} {c.hex}</span>
                ))}
                <br />
                {brand.type}
              </dd>
            </div>
          </dl>
        </div>

        <div className="md-assets">
          {assets.map((a) => (
            <button
              key={a.id}
              type="button"
              draggable
              onDragStart={(e) => e.dataTransfer.setData("text/plain", a.id)}
              onClick={() => pick(a.id)}
              className={`md-asset ${a.id === assetId ? "on" : ""}`}
              aria-pressed={a.id === assetId}
            >
              <Mock a={a} brand={brand} />
              <div className="md-asset-meta">{a.kind}</div>
            </button>
          ))}
        </div>

        <section
          aria-label="Drop an asset here"
          className={`md-drop ${over ? "over" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            const id = e.dataTransfer.getData("text/plain");
            if (assets.some((a) => a.id === id)) pick(id);
          }}
        >
          {asset ? (
            <span>
              <b style={{ color: "var(--md-ink)" }}>{asset.kind}</b>, "{asset.title}" is in. {revealed === 0 ? "" : done ? "Checked." : "Checking..."}
            </span>
          ) : (
            "Drop an asset here"
          )}
        </section>
        <button type="button" className="md-btn md-btn-ac" disabled={!asset || revealed > 0} onClick={() => setRevealed(1)}>
          Check it against the brand
        </button>

        {asset && revealed > 0 && (
          <div className="md-card" style={{ marginTop: 18 }}>
            <div className="md-result">
              <div style={{ textAlign: "center" }}>
                {done ? <Ring value={score} /> : <div style={{ height: 120, display: "grid", placeItems: "center", color: "var(--md-dim)" }}>Reading...</div>}
                {done && <p style={{ fontSize: 13, color: "var(--md-dim)" }}>out of 100</p>}
              </div>
              <div>
                <p className="md-label">Against the strategy (70% of the score)</p>
                {DIMS.slice(0, STRATEGY_DIMS).map((d, i) => (i < revealed ? <Bar key={d} label={d} value={asset.dims[i]} /> : null))}
                <p className="md-label" style={{ marginTop: 14 }}>Against the visual rules (30%)</p>
                {DIMS.slice(STRATEGY_DIMS).map((d, i) => (i + STRATEGY_DIMS < revealed ? <Bar key={d} label={d} value={asset.dims[i + STRATEGY_DIMS]} /> : null))}
              </div>
            </div>
            {done && (
              <>
                <ul className="md-notes">
                  {asset.notes.map((n) => (
                    <li key={n.text} className={n.kind}>{n.text}</li>
                  ))}
                </ul>
                <p style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
                  <button type="button" className="md-btn" onClick={addToTracker} disabled={added.includes(asset.id)}>
                    {added.includes(asset.id) ? "Added to the tracker below" : "Add to the tracker"}
                  </button>
                  <Copy text={scorecard} label="Copy as a client scorecard" />
                </p>
              </>
            )}
          </div>
        )}

        <div className="md-card" style={{ marginTop: 18 }}>
          <p className="md-label">Or type a caption</p>
          <textarea className="md-ta" value={cap} onChange={(e) => setCap(e.target.value)} placeholder={`Write a caption for ${brand.name}. Try one with a never-say word in it.`} aria-label="Caption to check" />
          <p style={{ marginTop: 10 }}>
            <button type="button" className="md-btn" onClick={() => setCapRes(checkCaption(brand, cap))} disabled={!cap.trim()}>Check the caption</button>
          </p>
          {capRes && (
            <div style={{ marginTop: 14 }}>
              <p style={{ color: "var(--md-ink)", fontWeight: 700 }}>
                Score <span className={`md-score ${tone(capRes.score)}`}>{capRes.score}</span> <small style={{ fontWeight: 400, color: "var(--md-dim)" }}>{capRes.label}</small>
              </p>
              {capRes.dims.map((v, i) => <Bar key={DIMS[i]} label={DIMS[i]} value={v} />)}
              <ul className="md-notes">
                {capRes.notes.map((n) => <li key={n.text} className={n.kind}>{n.text}</li>)}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="md-sec">
        <h2>Every post, over time</h2>
        <p className="md-sub">Each checked asset lands here, so alignment is measured over time.</p>
        <div className="md-grid2">
          <div className="md-card">
            <p className="md-label">{brand.name}, last {series.length} posts</p>
            <Spark values={series} w={420} h={110} />
            <p style={{ marginTop: 10, color: "var(--md-ink)" }}>
              Last three average <span className={`md-score ${tone(avg3)}`}>{avg3}</span>{" "}
              {avg3 < 70 ? "Below the 70 line. The team hears about it today, well before any quarterly review." : "Holding above the 70 line."}
            </p>
          </div>
          <div className="md-card">
            <p className="md-label">Latest first</p>
            <ul className="md-log">
              {[...log[brandId]].reverse().slice(0, 7).map((p, i) => (
                <li key={`${p.title}-${i}`}>
                  <small>{p.day}</small>
                  <span>{p.title} <small>({p.kind})</small></span>
                  <span className={`md-score ${tone(p.score)}`}>{p.score}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="md-sec">
        <h2>Monthly brand health, per client</h2>
        <p className="md-sub">One view for your client call, and a note you can forward.</p>
        <div className="md-health">
          {BRANDS.map((b) => {
            const m = MONTHS[b.id];
            const c = m[m.length - 1];
            const p = m[m.length - 2];
            const d = c.avg - p.avg;
            return (
              <button key={b.id} type="button" className={`md-hcard ${b.id === healthId ? "on" : ""}`} onClick={() => { setHealthId(b.id); setNoteFor(null); }}>
                <span className="md-label" style={{ display: "block" }}>{b.name}</span>
                <b>{c.avg}</b> <span className={d >= 0 ? "md-delta-up" : "md-delta-dn"}>{d >= 0 ? "+" : ""}{d} on Nov</span>
                <Spark values={m.map((x) => x.avg)} w={220} h={48} />
              </button>
            );
          })}
        </div>
        <div className="md-card" style={{ marginTop: 16 }}>
          <div className="md-grid2">
            <div>
              <p className="md-label">{hb.name}, December, by dimension</p>
              {DIMS.map((d, i) => <Bar key={d} label={d} value={hd[i]} />)}
            </div>
            <div>
              <p className="md-label">Where to look</p>
              <p style={{ color: "var(--md-ink)", fontSize: 16 }}>{DRIFT[healthId]}</p>
              <p style={{ marginTop: 14 }}>
                <button type="button" className="md-btn md-btn-ac" onClick={() => setNoteFor(healthId)}>Write the monthly note</button>
              </p>
              {noteFor === healthId && (
                <div style={{ marginTop: 12 }}>
                  <div className="md-note-out">{monthNote}</div>
                  <p style={{ marginTop: 8 }}><Copy text={monthNote} label="Copy the note" /></p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="md-sec">
        <div className="md-card">
          <p className="md-label">Free, and yours to use tomorrow</p>
          <h2 style={{ fontSize: 26, marginBottom: 6 }}>A ten-question brand check for any client team</h2>
          <p className="md-sub" style={{ marginBottom: 12 }}>The same questions the tracker asks, as a page you can hand over after any brand delivery. No tool needed.</p>
          <ol className="md-check">{CHECKLIST.map((q) => <li key={q}>{q}</li>)}</ol>
          <p style={{ marginTop: 14 }}><Copy text={checklistText} label="Copy the ten questions" /></p>
        </div>
      </section>
    </div>
  );
}
