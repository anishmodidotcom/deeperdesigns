"use client";

import { useEffect, useRef, useState } from "react";
import { BUYER, STAGES, SUPPLIERS } from "./data";
import { nm, usePublic } from "./brand";
import { useSeen } from "./hooks";
import { makeQuote, nf, parseRfq, EXAMPLES, type Quote } from "./logic";

const DEFAULT_QUOTE: Quote = makeQuote(SUPPLIERS[0], parseRfq(EXAMPLES[0].text));

export default function TradeRecord({ deal, dealKey }: { deal: Quote | null; dealKey: number }) {
  const q = deal ?? DEFAULT_QUOTE;
  const root = useRef<HTMLDivElement>(null);
  const seen = useSeen(root);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Start when first seen. Restart when a quote is accepted above.
  useEffect(() => {
    if (seen) setPlaying(true);
  }, [seen]);
  // biome-ignore lint/correctness/useExhaustiveDependencies: dealKey restarts the record
  useEffect(() => {
    if (dealKey > 0) {
      setActive(0);
      setPlaying(true);
    }
  }, [dealKey]);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      if (active >= STAGES.length - 1) setPlaying(false);
      else setActive((a) => a + 1);
    }, 2600);
    return () => window.clearTimeout(t);
  }, [playing, active]);

  const pub = usePublic();
  const st = STAGES[active];
  const pct = Math.round(((active + 1) / STAGES.length) * 100);
  const recordId = pub ? "TP-2026-0142" : "TZ-2026-0142";

  const docLine = (d: string) => {
    if (d === "Fit score") return `Fit score for ${q.supplier.nameEn}`;
    if (d === "Quote") return `Quote, USD ${nf(q.total)}`;
    return d;
  };

  return (
    <div ref={root} className="tz-record">
      <div className="tz-rhead tz-panel">
        <div>
          <p className="tz-rid">
            Trade record <em lang="vi">Hồ sơ giao dịch</em> <b>{recordId}</b>
          </p>
          <p className="tz-rline">
            <strong>{q.qtyLabel.en}</strong> {q.supplier.productEn.toLowerCase()}
          </p>
          <p className="tz-rparties">
            <span lang="vi">{q.supplier.nameVi}</span> → {BUYER.name} <span className="ar" lang="ar" dir="rtl">{BUYER.ar}</span>
          </p>
        </div>
        <div className="tz-rval">
          <span>USD {nf(q.total)}</span>
          <small>
            Stage {active + 1} of 8 <em lang="vi">Giai đoạn {active + 1}/8</em>
          </small>
        </div>
        <div className="tz-rbar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Trade progress">
          <span style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="tz-ctrl" role="group" aria-label="Record controls">
        <button type="button" className="tz-ctrlbtn" onClick={() => setActive((a) => Math.max(0, a - 1))} disabled={active === 0} aria-label="Previous stage">
          ‹
        </button>
        <button
          type="button"
          className="tz-ctrlbtn wide"
          onClick={() => {
            if (!playing && active >= STAGES.length - 1) setActive(0);
            setPlaying((p) => !p);
          }}
        >
          {playing ? "Pause" : active >= STAGES.length - 1 ? "Replay" : "Play"}
        </button>
        <button type="button" className="tz-ctrlbtn" onClick={() => setActive((a) => Math.min(STAGES.length - 1, a + 1))} disabled={active === STAGES.length - 1} aria-label="Next stage">
          ›
        </button>
      </div>

      <ol className="tz-stages">
        {STAGES.map((s, i) => {
          const state = i < active ? "done" : i === active ? "now" : "next";
          return (
            <li key={s.n} className={`tz-stage ${state}`}>
              <button
                type="button"
                onClick={() => {
                  setActive(i);
                  setPlaying(false);
                }}
                aria-current={i === active ? "step" : undefined}
              >
                <span className="tz-sn">{state === "done" ? "✓" : `0${s.n}`}</span>
                <span className="tz-st">{s.en}</span>
                <span className="tz-sv" lang="vi">
                  {s.vi}
                </span>
                <span className={`tz-ph p${s.phase}`}>Phase {s.phase}</span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="tz-rdetail">
        <div className="tz-panel tz-now" key={active}>
          <p className="tz-eyebrow">
            Now <em lang="vi">Hiện tại</em> · {st.day}
          </p>
          <h3 className="tz-h3">
            {st.en} <em lang="vi">{st.vi}</em>
          </h3>
          <p className="tz-p">{st.actionEn}</p>
          <p className="tz-p vi" lang="vi">
            {st.actionVi}
          </p>
          <p className="tz-mini">
            Who acts <em lang="vi">Ai thực hiện</em>
          </p>
          <ul className="tz-actors">
            {st.actors.map((a) => (
              <li key={a.en}>
                <b>{nm(a.en, pub, "en")}</b>
                <span lang="vi">{nm(a.vi, pub, "vi")}</span>
                <span className="ar" lang="ar" dir="rtl">{nm(a.ar, pub, "ar")}</span>
              </li>
            ))}
          </ul>
          <p className="tz-mini">
            Added to the record <em lang="vi">Thêm vào hồ sơ</em>
          </p>
          <ul className="tz-adds">
            {st.docs.map((d, i) => (
              <li key={d} style={{ animationDelay: `${i * 220}ms` }}>
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                  <path d="M3 7.4 5.8 10 11 4.4" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {docLine(d)}
              </li>
            ))}
          </ul>
          {st.phase === 2 ? <p className="tz-hint">Partners join at this stage in Phase 2. Phase 1 holds the record and the stages.</p> : <p className="tz-hint live">Live in Phase 1.</p>}
        </div>

        <div className="tz-panel tz-ledger">
          <p className="tz-eyebrow">
            Record history <em lang="vi">Lịch sử hồ sơ</em>
          </p>
          <ol>
            {STAGES.slice(0, active + 1).map((s) => (
              <li key={s.n}>
                <span className="tz-ld">{s.day}</span>
                <span className="tz-lt">
                  {s.en}
                  <small>{s.actors.map((a) => nm(a.en, pub, "en")).join(" and ")}</small>
                </span>
              </li>
            ))}
          </ol>
          <p className="tz-hint">One record. Each party sees only what its role allows. Quyền xem theo vai trò.</p>
        </div>
      </div>
    </div>
  );
}
