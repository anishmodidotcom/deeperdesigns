"use client";

import { useEffect, useRef, useState } from "react";
import { nm, usePublic } from "./brand";
import { BUYER, CATS } from "./data";
import { useCountUp } from "./hooks";
import { EXAMPLES, makeQuote, matchSuppliers, nf, parseRfq, type Match, type Quote, type Rfq } from "./logic";
import { TierBadge } from "./Suppliers";

function Words({ text, lang, rtl }: { text: string; lang?: string; rtl?: boolean }) {
  const words = text.split(" ");
  return (
    <span lang={lang} dir={rtl ? "rtl" : undefined}>
      {words.map((w, i) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: static word list
        <span key={i}>
          <span className="tz-word" style={{ animationDelay: `${i * 38}ms` }}>
            {w}
          </span>{" "}
        </span>
      ))}
    </span>
  );
}

function Score({ m, k }: { m: Match; k: string }) {
  const n = useCountUp(m.score, k);
  return (
    <div className="tz-score" role="img" aria-label={`Fit score ${m.score} out of 100`}>
      <span className="tz-score-n">{n}</span>
      <span className="tz-score-l">
        Fit <em lang="vi">Độ phù hợp</em>
      </span>
    </div>
  );
}

function MatchCard({ m, rank, k, onQuote, busy, picked }: { m: Match; rank: number; k: string; onQuote: () => void; busy: boolean; picked: boolean }) {
  const s = m.supplier;
  return (
    <li className={`tz-match ${m.partial ? "partial" : ""} ${picked ? "picked" : ""}`} style={{ animationDelay: `${rank * 140}ms` }}>
      <div className="tz-mtop">
        <span className="tz-rank">{rank + 1}</span>
        <div className="tz-mname">
          <strong lang="vi">{s.nameVi}</strong>
          <span>
            {s.nameEn} · {s.province}
          </span>
        </div>
        <Score m={m} k={k} />
      </div>
      <TierBadge tier={s.tier} />
      <ul className="tz-bars">
        {m.parts.map((p) => (
          <li key={p.label}>
            <span className="tz-bl">
              {p.label} <em lang="vi">{p.vi}</em>
            </span>
            <span className="tz-track">
              <span className="tz-fill" style={{ ["--w" as string]: `${Math.round((p.value / p.max) * 100)}%`, animationDelay: `${rank * 140 + 200}ms` }} />
            </span>
          </li>
        ))}
      </ul>
      <ul className="tz-why">
        {m.reasons.map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <button type="button" className="tz-btn small" onClick={onQuote} disabled={busy}>
        Ask for a quote <em lang="vi">Yêu cầu báo giá</em>
      </button>
    </li>
  );
}

export default function RfqFlow({ onAccept }: { onAccept: (q: Quote) => void }) {
  const pub = usePublic();
  const [text, setText] = useState(EXAMPLES[0].text);
  const [rfq, setRfq] = useState<Rfq | null>(null);
  const [step, setStep] = useState<"idle" | "translating" | "matched">("idle");
  const [matches, setMatches] = useState<Match[]>([]);
  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteState, setQuoteState] = useState<"none" | "typing" | "ready">("none");
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [run, setRun] = useState(0);
  const timers = useRef<number[]>([]);
  const matchRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  const clear = () => {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  };
  useEffect(() => clear, []);

  const send = (value: string) => {
    clear();
    const r = parseRfq(value);
    setRfq(r);
    setQuote(null);
    setQuoteState("none");
    setLang(r.isArabic ? "ar" : "en");
    setStep("translating");
    setRun((n) => n + 1);
    timers.current.push(
      window.setTimeout(() => {
        setMatches(matchSuppliers(r));
        setStep("matched");
        window.setTimeout(() => matchRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 150);
      }, 1500),
    );
  };

  const ask = (m: Match) => {
    if (!rfq) return;
    clear();
    const q = makeQuote(m.supplier, rfq);
    setQuote(q);
    setQuoteState("typing");
    window.setTimeout(() => quoteRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 150);
    timers.current.push(window.setTimeout(() => setQuoteState("ready"), 1800));
  };

  const rtlInput = /[؀-ۿ]/.test(text);

  return (
    <div className="tz-rfq">
      <div className="tz-panel tz-buyer">
        <p className="tz-who">
          <span className="tz-who-dot" aria-hidden="true" />
          {BUYER.name}, {BUYER.city} <span className="ar" lang="ar" dir="rtl">{BUYER.ar}</span>
        </p>
        <label className="tz-label" htmlFor="tz-req">
          Buyer request <em lang="vi">Yêu cầu của người mua</em> <span className="ar" lang="ar" dir="rtl">طلب عرض أسعار</span>
        </label>
        <textarea
          id="tz-req"
          className={`tz-ta ${rtlInput ? "ar" : ""}`}
          dir="auto"
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write in English or Arabic. Try: coffee, cashew, rice, shrimp, furniture or garments."
        />
        <div className="tz-ex" role="group" aria-label="Example requests">
          {EXAMPLES.map((ex) => (
            <button
              key={ex.text}
              type="button"
              className="tz-chipbtn"
              onClick={() => {
                setText(ex.text);
                send(ex.text);
              }}
            >
              <b>{ex.flag}</b> {ex.label.split(": ")[1]}
            </button>
          ))}
        </div>
        <button type="button" className="tz-btn" onClick={() => send(text)} disabled={!text.trim() || step === "translating"}>
          Send request <em lang="vi">Gửi yêu cầu</em>
        </button>
      </div>

      <div className="tz-panel tz-trans" aria-live="polite">
        <p className="tz-label">
          {nm("Taozone AI translates", pub, "en")} <em lang="vi">{nm("AI Taozone dịch", pub, "vi")}</em>
        </p>
        {step === "idle" ? <p className="tz-hint">Send the request to see it translated for the supplier.</p> : null}
        {step === "translating" ? (
          <p className="tz-typing" role="status" aria-label="Translating">
            <span />
            <span />
            <span />
          </p>
        ) : null}
        {rfq && step === "matched" ? (
          <div key={run} className="tz-tlines">
            {rfq.isArabic ? (
              <div className="tz-tline">
                <span className="tz-tag">English</span>
                <p>
                  <Words text={rfq.english} />
                </p>
              </div>
            ) : null}
            <div className="tz-tline vi">
              <span className="tz-tag">Tiếng Việt</span>
              <p>
                <Words text={rfq.vietnamese} lang="vi" />
              </p>
            </div>
            {rfq.qtyAssumed && rfq.cat ? <p className="tz-hint">No quantity found, so a typical order is assumed.</p> : null}
          </div>
        ) : null}
        {rfq && step === "matched" && !rfq.cat ? (
          <p className="tz-hint">
            This demo reads six products: {Object.values(CATS).map((c) => c.en.toLowerCase()).join(", ")}. Pick one of the examples above.
          </p>
        ) : null}
      </div>

      <div ref={matchRef} className="tz-matches">
        {step === "matched" && matches.length > 0 && rfq ? (
          <>
            <h3 className="tz-h3">
              Top 3 matches <em lang="vi">3 nhà cung cấp phù hợp nhất</em>
            </h3>
            <ul className="tz-mgrid" key={`m-${run}`}>
              {matches.map((m, i) => (
                <MatchCard
                  key={m.supplier.id}
                  m={m}
                  rank={i}
                  k={`${run}-${m.supplier.id}`}
                  busy={quoteState === "typing"}
                  picked={quote?.supplier.id === m.supplier.id}
                  onQuote={() => ask(m)}
                />
              ))}
            </ul>
          </>
        ) : null}
      </div>

      <div ref={quoteRef} className="tz-quote">
        {quote && quoteState !== "none" ? (
          <div className="tz-panel">
            <p className="tz-eyebrow">
              <span className="tz-num">3</span>
            </p>
            <h3 className="tz-h3">
              The supplier replies <em lang="vi">Nhà cung cấp phản hồi</em>
            </h3>
            <div className="tz-chat">
              <div className="tz-side">
                <p className="tz-sidehead">
                  <strong lang="vi">{quote.supplier.nameVi}</strong>
                  <span>Writes in Vietnamese</span>
                </p>
                {quoteState === "typing" ? (
                  <p className="tz-typing left" role="status" aria-label="The supplier is writing">
                    <span />
                    <span />
                    <span />
                  </p>
                ) : (
                  <div className="tz-bubble vi" lang="vi">
                    <Words text={quote.vi} lang="vi" />
                  </div>
                )}
              </div>
              <div className="tz-arrowmid" aria-hidden="true">
                <span>auto-translated</span>
              </div>
              <div className="tz-side buyer">
                <p className="tz-sidehead">
                  <strong>{BUYER.name}</strong>
                  <span className="tz-lang" role="group" aria-label="Language the buyer reads">
                    <button type="button" className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>
                      EN
                    </button>
                    <button type="button" className={lang === "ar" ? "on" : ""} aria-pressed={lang === "ar"} onClick={() => setLang("ar")}>
                      العربية
                    </button>
                  </span>
                </p>
                {quoteState === "typing" ? (
                  <p className="tz-typing" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </p>
                ) : (
                  <div key={lang} className={`tz-bubble ${lang === "ar" ? "ar" : ""}`} dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
                    <Words text={lang === "ar" ? quote.ar : quote.en} lang={lang} rtl={lang === "ar"} />
                  </div>
                )}
              </div>
            </div>
            {quoteState === "ready" ? (
              <div className="tz-qsum">
                <dl>
                  <div>
                    <dt>
                      Quantity <em lang="vi">Số lượng</em>
                    </dt>
                    <dd>{quote.qtyLabel.en}</dd>
                  </div>
                  <div>
                    <dt>
                      Unit price <em lang="vi">Đơn giá</em>
                    </dt>
                    <dd>USD {nf(quote.unitPrice)}</dd>
                  </div>
                  <div>
                    <dt>
                      Total <em lang="vi">Tổng</em>
                    </dt>
                    <dd className="big">USD {nf(quote.total)}</dd>
                  </div>
                  <div>
                    <dt>
                      Loading <em lang="vi">Giao hàng</em>
                    </dt>
                    <dd>{quote.lead} days after deposit</dd>
                  </div>
                </dl>
                <button type="button" className="tz-btn" onClick={() => onAccept(quote)}>
                  Accept and open the trade record <em lang="vi">Chấp nhận và mở hồ sơ giao dịch</em>
                </button>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
