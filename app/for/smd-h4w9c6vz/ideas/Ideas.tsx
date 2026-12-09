"use client";

import { useState } from "react";
import { FIXES, REVIEWS, SHELF } from "../data";
import { Ring } from "../ui";

function Shelf() {
  const [sel, setSel] = useState(1);
  const avg = Math.round(SHELF.reduce((x, s) => x + s.pct, 0) / SHELF.length);
  const s = SHELF[sel];
  const tag = (st: string) => (st === "new" ? "md-pill md-pill-g" : st === "mixed" ? "md-pill md-pill-a" : "md-pill md-pill-r");
  return (
    <article className="md-card md-idea">
      <p className="md-tag">Idea 1 · FMCG</p>
      <h3>Shelf check after a rebrand</h3>
      <p>
        The pack is new. Is the shelf? Field staff send one photo per store, each is read for old versus new pack and strips, and you get a shelf-by-shelf percent rebranded.
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Ring value={avg} size={84} label="Shelf rebranded" />
        <span style={{ color: "var(--md-ink)", fontWeight: 600 }}>of the six sample stores' shelf is the new pack</span>
      </div>
      <div>
        {SHELF.map((x, i) => (
          <button key={x.store} type="button" className={`md-row ${i === sel ? "on" : ""}`} onClick={() => setSel(i)} aria-pressed={i === sel}>
            <span>{x.store}</span>
            <span className={tag(x.state)}>{x.state === "new" ? "New pack" : x.state === "mixed" ? "Mixed" : "Old pack"} · {x.pct}%</span>
          </button>
        ))}
      </div>
      <p style={{ color: "var(--md-ink)" }}><b>{s.store}:</b> {s.note}</p>
      {"fix" in s && <p className="md-pill md-pill-r" style={{ borderRadius: 10, padding: "8px 12px" }}>Fix: {s.fix}</p>}
    </article>
  );
}

function Intent() {
  const [t, setT] = useState(75);
  const [scroll, setScroll] = useState(60);
  const [hover, setHover] = useState(2);
  const [pages, setPages] = useState(3);
  const [back, setBack] = useState(false);
  const z = -3.2 + t / 90 + scroll / 70 + hover * 0.45 + pages * 0.22 + (back ? 1.1 : 0);
  const p = Math.round((1 / (1 + Math.exp(-z))) * 100);
  const band = p >= 65 ? "high" : p >= 35 ? "mid" : "low";
  const msg =
    band === "high"
      ? "A WhatsApp note within ten minutes: free delivery on the first bag, and a farm story for the product they lingered on."
      : band === "mid"
        ? "An email that evening with the recipe for the product they viewed, and nothing else."
        : "No message today. Show the farm story the next time they land.";
  return (
    <article className="md-card md-idea">
      <p className="md-tag">Idea 2 · D2C</p>
      <h3>Browsing behaviour to buying chance</h3>
      <p>
        How long they stayed, how far they scrolled, where the cursor hovered, what they viewed. Together that gives a buying chance per visitor, and a follow-up that fits it.
      </p>
      <div>
        <div className="md-slider"><label htmlFor="t">Time on the product page: {t} seconds</label><input id="t" className="md-range" type="range" min={0} max={240} value={t} onChange={(e) => setT(+e.target.value)} /></div>
        <div className="md-slider"><label htmlFor="s">Scrolled {scroll}% of the page</label><input id="s" className="md-range" type="range" min={0} max={100} value={scroll} onChange={(e) => setScroll(+e.target.value)} /></div>
        <div className="md-slider"><label htmlFor="h">Cursor stopped on the price {hover} times</label><input id="h" className="md-range" type="range" min={0} max={6} value={hover} onChange={(e) => setHover(+e.target.value)} /></div>
        <div className="md-slider"><label htmlFor="p">Pages viewed: {pages}</label><input id="p" className="md-range" type="range" min={1} max={8} value={pages} onChange={(e) => setPages(+e.target.value)} /></div>
        <label style={{ display: "flex", gap: 8, alignItems: "center", color: "var(--md-ink)", fontWeight: 600, fontSize: 14 }}>
          <input type="checkbox" checked={back} onChange={(e) => setBack(e.target.checked)} /> Came back within a day
        </label>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Ring value={p} size={84} label="Buying chance" />
        <span style={{ color: "var(--md-ink)", fontWeight: 600 }}>chance this visitor buys, {band}</span>
      </div>
      <p className="md-note-out">{msg}</p>
      <small style={{ color: "var(--md-dim)" }}>Illustrative weights. The live version learns from the brand's own visitors.</small>
    </article>
  );
}

function Reviews() {
  const themes = Object.keys(FIXES);
  const counts = themes.map((th) => ({ th, n: REVIEWS.filter((r) => r.theme === th).length })).filter((x) => x.n > 0).sort((a, b) => b.n - a.n);
  const [th, setTh] = useState(counts[0].th);
  const [made, setMade] = useState<string[]>([]);
  const f = FIXES[th];
  const max = counts[0].n;
  return (
    <article className="md-card md-idea">
      <p className="md-tag">Idea 3 · QSR chain</p>
      <h3>Outlet reviews into fixes</h3>
      <p>
        Reviews from every outlet are read, grouped by what they are about, and turned into one task with an owner and a date. The chain stops reading comments and starts closing them.
      </p>
      <div>
        {counts.map((c) => (
          <button key={c.th} type="button" className={`md-row ${c.th === th ? "on" : ""}`} onClick={() => setTh(c.th)} aria-pressed={c.th === th}>
            <span>{c.th}</span>
            <span className="md-bar-track" style={{ width: 90, marginLeft: "auto" }} aria-hidden="true"><div style={{ width: `${Math.round((c.n / max) * 100)}%`, background: "var(--md-accent)" }} /></span>
            <b>{c.n}</b>
          </button>
        ))}
      </div>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        {REVIEWS.filter((r) => r.theme === th).map((r) => (
          <li key={r.text} style={{ color: "var(--md-ink)", fontSize: 14 }}>{r.outlet}: "{r.text}"</li>
        ))}
      </ul>
      <p className="md-note-out">Fix: {f.fix}{"\n"}Owner: {f.owner}. Due: {f.due}.</p>
      <p>
        <button type="button" className="md-btn md-btn-ac" disabled={made.includes(th)} onClick={() => setMade((m) => [...m, th])}>
          {made.includes(th) ? "Task created and sent to the owner" : "Create the task"}
        </button>
      </p>
    </article>
  );
}

export default function Ideas() {
  return (
    <div className="md-wrap">
      <section className="md-hero">
        <p className="md-kicker">Three more ideas</p>
        <h1>
          Previews of what comes next. <em>Small, and each one a conversation starter.</em>
        </h1>
        <p className="md-lead">Each one is a working sketch on sample data. If one fits a client of yours, we build it properly for them.</p>
        <span className="md-sample">Sample stores, outlets, visitors and reviews, invented for this demo.</span>
      </section>
      <section className="md-sec">
        <div className="md-grid3" style={{ alignItems: "start" }}>
          <Shelf />
          <Intent />
          <Reviews />
        </div>
      </section>
    </div>
  );
}
