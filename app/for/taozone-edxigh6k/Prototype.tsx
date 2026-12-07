"use client";

import { useLenis } from "lenis/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ACTORS,
  CATEGORIES,
  CATEGORY_BY_ID,
  SAMPLE_REQUESTS,
  STAGES,
  SUPPLIERS,
  type ActorId,
  type CategoryId,
  type Supplier,
} from "./data";
import { usePublic } from "./brand";
import { B, Icon, SectionHead } from "./Motifs";
import {
  SAMPLE_NOTE,
  buildQuote,
  liveReply,
  liveRequest,
  matchSuppliers,
  parseRequest,
  sampleRequestFor,
  type Match,
  type Parsed,
} from "./match";

// The clickable Phase 1 flow: supplier directory, buyer request, quote
// side by side, and the shared trade record. One component, because each
// step hands its result to the next. Sample data only. A typed request or
// supplier note goes to /api/taozone/translate for a live translation; if
// that route is not available the scripted reading below is used instead.

type MatchPhase = "idle" | "reading" | "matching" | "done" | "unknown";
type QuotePhase = "idle" | "writing" | "translating" | "done";

const RECORD_ID = "TZ-2026-0142";
const STAGE_MS = 3200;

// Where the sticky bar ends, so a section lands just below it on both the
// private page and the public one (which sits under the site nav).
function barBottom() {
  return Math.round(document.querySelector(".tz-bar")?.getBoundingClientRect().bottom ?? 60) + 4;
}

function useGo() {
  const lenis = useLenis();
  return useCallback(
    (id: string) => {
      const el = document.getElementById(id);
      if (!el) return;
      if (lenis) lenis.scrollTo(el, { offset: -barBottom() });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [lenis],
  );
}

function Verified({ small = false }: { small?: boolean }) {
  return (
    <span className={`tz-verified${small ? " tz-verified-sm" : ""}`}>
      <Icon name="check" size={small ? 12 : 14} />
      <B t={{ en: "Verified", vi: "Đã xác thực" }} />
    </span>
  );
}

function SupplierSheet({
  s,
  onClose,
  onRequest,
}: {
  s: Supplier;
  onClose: () => void;
  onRequest: (s: Supplier) => void;
}) {
  const cat = CATEGORY_BY_ID[s.category];
  const max = Math.max(...s.history.map((h) => h.shipments));
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="tz-sheet-wrap">
      <button type="button" className="tz-sheet-back" onClick={onClose} aria-label="Close" tabIndex={-1} />
      <div className="tz-sheet" role="dialog" aria-modal="true" aria-label={s.nameEn} data-lenis-prevent>
        <button ref={closeRef} type="button" className="tz-sheet-close" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        <div className="tz-sheet-top">
          <span className="tz-glyph tz-glyph-lg">
            <Icon name={s.category} size={30} />
          </span>
          <div>
            <p className="tz-sheet-cat">
              <B t={cat.name} /> · {s.province}
            </p>
            <h3 className="tz-sheet-name" lang="vi">
              {s.name}
            </h3>
            <Verified />
          </div>
        </div>

        <p className="tz-sheet-products">
          <B t={s.products} stack />
        </p>

        <dl className="tz-facts">
          <div>
            <dt>
              <B t={{ en: "Capacity", vi: "Công suất" }} />
            </dt>
            <dd>
              <B t={s.capacity} stack />
            </dd>
          </div>
          <div>
            <dt>
              <B t={{ en: "Exporting since", vi: "Xuất khẩu từ" }} />
            </dt>
            <dd>{s.founded}</dd>
          </div>
          <div>
            <dt>
              <B t={{ en: "Loading port", vi: "Cảng xếp hàng" }} />
            </dt>
            <dd lang="vi">{s.port}</dd>
          </div>
          <div>
            <dt>
              <B t={{ en: "Shipments to the Gulf", vi: "Lô hàng đến vùng Vịnh" }} />
            </dt>
            <dd>
              {s.gulfShipments} / {s.totalShipments}
            </dd>
          </div>
        </dl>

        <h4 className="tz-sheet-h">
          <B t={{ en: "Verification", vi: "Xác thực" }} />
        </h4>
        <ul className="tz-checks">
          {s.checks.map((c) => (
            <li key={c.label.en}>
              <span className="tz-check-dot">
                <Icon name="check" size={13} />
              </span>
              <B t={c.label} stack />
            </li>
          ))}
        </ul>

        <h4 className="tz-sheet-h">
          <B t={{ en: "Certificates", vi: "Chứng nhận" }} />
        </h4>
        <ul className="tz-certs">
          {s.certificates.map((c) => (
            <li key={c}>
              <Icon name="doc" size={14} />
              {c}
            </li>
          ))}
        </ul>

        <h4 className="tz-sheet-h">
          <B t={{ en: "Export history, shipments per year", vi: "Lịch sử xuất khẩu, số lô hàng mỗi năm" }} />
        </h4>
        <div className="tz-hbars" role="img" aria-label="Shipments per year, sample data">
          {s.history.map((h, i) => (
            <div key={h.year} className="tz-hbar">
              <span className="tz-hbar-n">{h.shipments}</span>
              <span
                className="tz-hbar-fill"
                style={{ height: `${(h.shipments / max) * 100}%`, animationDelay: `${i * 90}ms` }}
              />
              <span className="tz-hbar-y">{h.year}</span>
            </div>
          ))}
        </div>
        <p className="tz-markets">
          <B t={{ en: "Markets", vi: "Thị trường" }} />: {s.markets.join(", ")}
        </p>

        <button type="button" className="tz-btn tz-btn-main tz-sheet-cta" onClick={() => onRequest(s)}>
          <B t={{ en: "Send this supplier a request", vi: "Gửi yêu cầu cho nhà cung cấp này" }} stack />
          <Icon name="arrow" />
        </button>
      </div>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  const c = 2 * Math.PI * 20;
  return (
    <span className="tz-score" role="img" aria-label={`Fit score ${score} out of 100`}>
      <svg viewBox="0 0 48 48" width="56" height="56" aria-hidden="true">
        <circle cx="24" cy="24" r="20" className="tz-score-track" />
        <circle
          cx="24"
          cy="24"
          r="20"
          className="tz-score-arc"
          strokeDasharray={c}
          style={{ ["--tz-off" as string]: `${c * (1 - score / 100)}` }}
        />
      </svg>
      <span className="tz-score-n">{score}</span>
    </span>
  );
}

export default function Prototype() {
  const pub = usePublic();
  const go = useGo();
  const [filter, setFilter] = useState<CategoryId | "all">("all");
  const [detail, setDetail] = useState<Supplier | null>(null);

  const [text, setText] = useState("");
  const [parsed, setParsed] = useState<Parsed | null>(null);
  const [matches, setMatches] = useState<Match[]>([]);
  const [matchPhase, setMatchPhase] = useState<MatchPhase>("idle");

  const [chosen, setChosen] = useState<Supplier | null>(null);
  const [quotePhase, setQuotePhase] = useState<QuotePhase>("idle");
  const [quoteLang, setQuoteLang] = useState<"en" | "ar">("en");
  const [note, setNote] = useState(SAMPLE_NOTE.vi);
  const [noteOut, setNoteOut] = useState<{ en: string; ar: string; live: boolean } | null>(null);
  const [noteBusy, setNoteBusy] = useState(false);

  const [accepted, setAccepted] = useState(false);
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);

  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  }, []);
  const clearTimers = useCallback(() => {
    for (const t of timers.current) clearTimeout(t);
    timers.current = [];
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  const visible = useMemo(
    () => (filter === "all" ? SUPPLIERS : SUPPLIERS.filter((s) => s.category === filter)),
    [filter],
  );

  const run = useRef(0);
  const runMatch = useCallback(
    (value: string) => {
      const v = value.trim();
      if (!v) return;
      clearTimers();
      const id = ++run.current;
      const local = parseRequest(v);
      setParsed(local);
      setChosen(null);
      setQuotePhase("idle");
      setNote(SAMPLE_NOTE.vi);
      setNoteOut(null);
      setAccepted(false);
      setPlaying(false);
      setStage(0);
      setQuoteLang(local.lang === "ar" ? "ar" : "en");
      setMatches([]);
      setMatchPhase("reading");

      const started = Date.now();
      const finish = (p: Parsed) => {
        if (run.current !== id) return;
        // Hold the "translating" state long enough to be read.
        later(
          () => {
            if (run.current !== id) return;
            setParsed(p);
            if (!p.category) {
              setMatchPhase("unknown");
              return;
            }
            setMatchPhase("matching");
            later(() => {
              if (run.current !== id) return;
              setMatches(matchSuppliers(p));
              setMatchPhase("done");
            }, 1200);
          },
          Math.max(0, 1100 - (Date.now() - started)),
        );
      };
      // The hand written samples keep their hand written Vietnamese.
      if (local.handWritten) finish(local);
      else liveRequest(local).then((live) => finish(live ?? local));
    },
    [clearTimers, later],
  );

  const pickSample = useCallback(
    (value: string) => {
      setText(value);
      runMatch(value);
    },
    [runMatch],
  );

  const requestQuote = useCallback(
    (s: Supplier) => {
      clearTimers();
      setChosen(s);
      setAccepted(false);
      setPlaying(false);
      setStage(0);
      setQuotePhase("writing");
      later(() => go("quote"), 60);
      later(() => setQuotePhase("translating"), 2600);
      later(() => setQuotePhase("done"), 4300);
    },
    [clearTimers, go, later],
  );

  const translateNote = useCallback(async () => {
    const v = note.trim();
    if (!v || noteBusy) return;
    setNoteBusy(true);
    const scripted = v === SAMPLE_NOTE.vi;
    const [live] = await Promise.all([
      scripted ? Promise.resolve(null) : liveReply(v),
      new Promise((r) => setTimeout(r, 900)),
    ]);
    if (live) setNoteOut({ en: live.en, ar: live.ar, live: true });
    else {
      // No live route: show the scripted note and its scripted translation.
      if (!scripted) setNote(SAMPLE_NOTE.vi);
      setNoteOut({ en: SAMPLE_NOTE.en, ar: SAMPLE_NOTE.ar, live: false });
    }
    setNoteBusy(false);
  }, [note, noteBusy]);

  const accept = useCallback(() => {
    setAccepted(true);
    setStage(2);
    setPlaying(true);
    later(() => go("record"), 60);
  }, [go, later]);

  const fromDirectory = useCallback(
    (s: Supplier) => {
      setDetail(null);
      const value = sampleRequestFor(s.category);
      setText(value);
      runMatch(value);
      later(() => go("request"), 60);
    },
    [go, later, runMatch],
  );

  // The record plays itself once started, one stage every few seconds.
  useEffect(() => {
    if (!playing) return;
    if (stage >= STAGES.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStage((n) => Math.min(n + 1, STAGES.length - 1)), STAGE_MS);
    return () => clearTimeout(t);
  }, [playing, stage]);

  // Keep the current stage in view on the phone's sideways stage rail.
  const railRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const rail = railRef.current;
    const el = rail?.children[stage] as HTMLElement | undefined;
    if (!rail || !el || rail.scrollWidth <= rail.clientWidth) return;
    rail.scrollTo({ left: el.offsetLeft - rail.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [stage]);

  const recordSupplier = chosen ?? SUPPLIERS[1];
  const recordCat = CATEGORY_BY_ID[recordSupplier.category];
  const recordPort = parsed?.port?.name.en ?? "Jebel Ali, Dubai";
  const quote = useMemo(() => (chosen ? buildQuote(chosen, parsed) : null), [chosen, parsed]);
  const current = STAGES[stage];
  const docs = STAGES.slice(0, stage + 1).flatMap((s) => s.documents.map((d) => ({ d, n: s.n })));

  return (
    <>
      {/* 1. Directory */}
      <section className="tz-section" id="suppliers" aria-labelledby="suppliers-title">
        <div className="tz-wrap">
          <SectionHead
            n="01"
            id="suppliers"
            title={{ en: "Verified supplier directory", vi: "Danh bạ nhà cung cấp đã xác thực" }}
          >
            <p>
              <B
                stack
                t={{
                  en: "Eight sample exporters. Each profile carries its checks, certificates, capacity and export history. Tap a card to open it.",
                  vi: "Tám nhà xuất khẩu mẫu. Mỗi hồ sơ có kết quả xác thực, chứng nhận, công suất và lịch sử xuất khẩu. Chạm vào thẻ để mở.",
                }}
              />
            </p>
          </SectionHead>

          <div className="tz-filters" role="group" aria-label="Filter by product">
            <button
              type="button"
              className="tz-chip"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
            >
              <B t={{ en: "All", vi: "Tất cả" }} />
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                className="tz-chip"
                aria-pressed={filter === c.id}
                onClick={() => setFilter(c.id)}
              >
                <Icon name={c.id} size={15} />
                <B t={c.name} />
              </button>
            ))}
          </div>

          <ul className="tz-grid">
            {visible.map((s, i) => {
              const cat = CATEGORY_BY_ID[s.category];
              return (
                <li key={s.id} style={{ animationDelay: `${i * 50}ms` }}>
                  <button type="button" className="tz-card" onClick={() => setDetail(s)}>
                    <span className="tz-card-top">
                      <span className="tz-glyph">
                        <Icon name={s.category} size={24} />
                      </span>
                      <Verified small />
                    </span>
                    <span className="tz-card-cat">
                      <B t={cat.name} /> · <span lang="vi">{s.province}</span>
                    </span>
                    <span className="tz-card-name" lang="vi">
                      {s.name}
                    </span>
                    <span className="tz-card-products">
                      <B t={s.products} stack />
                    </span>
                    <span className="tz-card-certs">
                      {s.certificates.slice(0, 3).map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                      {s.certificates.length > 3 ? <span>+{s.certificates.length - 3}</span> : null}
                    </span>
                    <span className="tz-card-foot">
                      <span>
                        <strong>{s.capacity.en}</strong>
                        <span lang="vi">{s.capacity.vi}</span>
                      </span>
                      <span className="tz-card-open">
                        <Icon name="arrow" size={16} />
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* 2. Buyer request */}
      <section className="tz-section tz-section-alt" id="request" aria-labelledby="request-title">
        <div className="tz-wrap">
          <SectionHead n="02" id="request" title={{ en: "Buyer request", vi: "Yêu cầu mua hàng" }} ar="طلب شراء">
            <p>
              <B
                stack
                t={{
                  en: "A buyer in the UAE writes in English or Arabic. The seller in Vietnam reads it in Vietnamese, and the three best suppliers come back with reasons.",
                  vi: "Người mua tại UAE viết bằng tiếng Anh hoặc tiếng Ả Rập. Người bán tại Việt Nam đọc bằng tiếng Việt, và ba nhà cung cấp phù hợp nhất được đề xuất kèm lý do.",
                }}
              />
            </p>
          </SectionHead>

          <div className="tz-rfq">
            <form
              className="tz-rfq-form"
              onSubmit={(e) => {
                e.preventDefault();
                runMatch(text);
              }}
            >
              <p className="tz-party">
                <span className="tz-party-dot" />
                <span>
                  <strong>
                    Buyer · Dubai, UAE{" "}
                    <span lang="ar" dir="rtl" className="tz-ar">
                      مشترٍ · دبي
                    </span>
                  </strong>
                  <span lang="vi">Người mua · Dubai, UAE</span>
                </span>
              </p>
              <label className="tz-label" htmlFor="tz-rfq-text">
                <span>What do you need?</span>
                <span lang="ar" dir="rtl" className="tz-ar">
                  ماذا تحتاج؟
                </span>
              </label>
              <textarea
                id="tz-rfq-text"
                className="tz-textarea"
                dir="auto"
                rows={4}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Product, quantity, certificate, port, timing"
              />
              <div className="tz-samples">
                <span className="tz-samples-label">
                  <B t={{ en: "Try a sample", vi: "Thử yêu cầu mẫu" }} />
                </span>
                {SAMPLE_REQUESTS.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="tz-chip tz-chip-sm"
                    dir={s.lang === "ar" ? "rtl" : "ltr"}
                    lang={s.lang}
                    onClick={() => pickSample(s.text)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
              <button type="submit" className="tz-btn tz-btn-main" disabled={!text.trim()}>
                <B t={{ en: "Translate and match", vi: "Dịch và ghép nối" }} stack />
                <Icon name="arrow" />
              </button>
            </form>

            <div className="tz-rfq-out" aria-live="polite">
              {matchPhase === "idle" ? (
                <div className="tz-empty">
                  <Icon name="globe" size={26} />
                  <p>
                    <B
                      stack
                      t={{
                        en: "The Vietnamese version and the matched suppliers appear here.",
                        vi: "Bản tiếng Việt và các nhà cung cấp phù hợp sẽ hiển thị tại đây.",
                      }}
                    />
                  </p>
                </div>
              ) : null}

              {matchPhase === "unknown" ? (
                <div className="tz-empty">
                  <Icon name="globe" size={26} />
                  <p>
                    <B
                      stack
                      t={{
                        en: "This prototype reads eight sample products: coffee, cashew, rice, seafood, pepper, furniture, garments and dragon fruit. Name one of them, or tap a sample.",
                        vi: "Bản mẫu này đọc tám sản phẩm: cà phê, hạt điều, gạo, thủy sản, hồ tiêu, đồ gỗ, dệt may và thanh long. Hãy nêu một sản phẩm hoặc chọn yêu cầu mẫu.",
                      }}
                    />
                  </p>
                </div>
              ) : null}

              {parsed && matchPhase !== "idle" && (parsed.category || parsed.vi || matchPhase === "reading") ? (
                <>
                  <div className="tz-trans">
                    <div className="tz-trans-col" dir={parsed.lang === "ar" ? "rtl" : "ltr"} lang={parsed.lang}>
                      <span className="tz-trans-tag">{parsed.lang === "ar" ? "العربية" : "English"}</span>
                      <p className={parsed.lang === "ar" ? "tz-ar" : undefined}>{parsed.text}</p>
                    </div>
                    <span className="tz-trans-arrow" aria-hidden="true">
                      <Icon name="arrow" size={18} />
                    </span>
                    <div className="tz-trans-col tz-trans-vi" lang="vi">
                      <span className="tz-trans-tag">Tiếng Việt</span>
                      {matchPhase === "reading" ? (
                        <p className="tz-shimmer" role="status" aria-label="Translating">
                          <span />
                          <span />
                          <span />
                        </p>
                      ) : (
                        <>
                          <p className="tz-reveal">{parsed.vi}</p>
                          <span className="tz-src" data-live={parsed.source === "live"}>
                            {parsed.source === "live"
                              ? "Dịch trực tiếp bằng AI · Live AI translation"
                              : "Bản dịch mẫu · Sample translation"}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {matchPhase !== "reading" && parsed.category ? (
                    <ul className="tz-read">
                      <li>
                        <B t={{ en: "Product", vi: "Sản phẩm" }} />
                        <strong>
                          <B t={parsed.category.name} />
                        </strong>
                      </li>
                      {parsed.quantity ? (
                        <li>
                          <B t={{ en: "Quantity", vi: "Số lượng" }} />
                          <strong>
                            {parsed.quantity.toLocaleString("en-US")} {parsed.category.unit.en}
                          </strong>
                        </li>
                      ) : null}
                      {parsed.port ? (
                        <li>
                          <B t={{ en: "Deliver to", vi: "Giao đến" }} />
                          <strong>{parsed.port.name.en}</strong>
                        </li>
                      ) : null}
                      {parsed.halal || parsed.organic ? (
                        <li>
                          <B t={{ en: "Must have", vi: "Bắt buộc" }} />
                          <strong>{[parsed.halal ? "Halal" : null, parsed.organic ? "Organic" : null].filter(Boolean).join(", ")}</strong>
                        </li>
                      ) : null}
                      {parsed.weeks ? (
                        <li>
                          <B t={{ en: "Within", vi: "Trong vòng" }} />
                          <strong>
                            {parsed.weeks} weeks · <span lang="vi">{parsed.weeks} tuần</span>
                          </strong>
                        </li>
                      ) : null}
                    </ul>
                  ) : null}

                  {matchPhase === "matching" ? (
                    <p className="tz-working">
                      <span className="tz-spin" />
                      <B
                        t={{
                          en: "Checking eight verified suppliers",
                          vi: "Đang đối chiếu tám nhà cung cấp đã xác thực",
                        }}
                      />
                    </p>
                  ) : null}

                  {matchPhase === "done" ? (
                    <ol className="tz-matches">
                      {matches.map((m, i) => (
                        <li key={m.supplier.id} className="tz-match" style={{ animationDelay: `${i * 140}ms` }}>
                          <div className="tz-match-head">
                            <ScoreRing score={m.score} />
                            <div>
                              <p className="tz-match-rank">
                                <B
                                  t={
                                    i === 0
                                      ? { en: "Best fit", vi: "Phù hợp nhất" }
                                      : { en: `Match ${i + 1}`, vi: `Lựa chọn ${i + 1}` }
                                  }
                                />
                              </p>
                              <h3 className="tz-match-name" lang="vi">
                                {m.supplier.name}
                              </h3>
                              <p className="tz-match-meta">
                                <Verified small /> <span lang="vi">{m.supplier.province}</span>
                              </p>
                            </div>
                          </div>
                          <ul className="tz-reasons">
                            {m.reasons.map((r) => (
                              <li key={r.text.en} className={r.ok ? "tz-ok" : "tz-partial"}>
                                <span className="tz-reason-dot" aria-hidden="true">
                                  {r.ok ? <Icon name="check" size={12} /> : "!"}
                                </span>
                                <B t={r.text} stack />
                              </li>
                            ))}
                          </ul>
                          <div className="tz-match-actions">
                            <button
                              type="button"
                              className={`tz-btn ${i === 0 ? "tz-btn-main" : "tz-btn-line"}`}
                              onClick={() => requestQuote(m.supplier)}
                            >
                              <B t={{ en: "Request a quote", vi: "Yêu cầu báo giá" }} stack />
                            </button>
                            <button type="button" className="tz-link" onClick={() => setDetail(m.supplier)}>
                              <B t={{ en: "Profile", vi: "Hồ sơ" }} />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Quote */}
      <section className="tz-section" id="quote" aria-labelledby="quote-title">
        <div className="tz-wrap">
          <SectionHead n="03" id="quote" title={{ en: "The quote, side by side", vi: "Báo giá song ngữ" }} ar="عرض السعر">
            <p>
              <B
                stack
                t={{
                  en: "The supplier answers in Vietnamese. The buyer reads the same quote in English or Arabic, line for line.",
                  vi: "Nhà cung cấp trả lời bằng tiếng Việt. Người mua đọc cùng báo giá đó bằng tiếng Anh hoặc tiếng Ả Rập, từng dòng tương ứng.",
                }}
              />
            </p>
          </SectionHead>

          {!chosen || !quote ? (
            <div className="tz-empty tz-empty-wide">
              <Icon name="doc" size={26} />
              <p>
                <B
                  stack
                  t={{
                    en: "Request a quote from a matched supplier to see it here.",
                    vi: "Hãy yêu cầu báo giá từ một nhà cung cấp phù hợp để xem tại đây.",
                  }}
                />
              </p>
              <button
                type="button"
                className="tz-btn tz-btn-line"
                onClick={() => {
                  const first = SAMPLE_REQUESTS[0];
                  setText(first.text);
                  const p = parseRequest(first.text);
                  setParsed(p);
                  setQuoteLang("ar");
                  setMatches(matchSuppliers(p));
                  setMatchPhase("done");
                  requestQuote(SUPPLIERS[1]);
                }}
              >
                <B t={{ en: "Show a sample quote", vi: "Xem báo giá mẫu" }} />
              </button>
            </div>
          ) : (
            <div className="tz-quote" data-phase={quotePhase}>
              <article className="tz-quote-col tz-quote-vi" lang="vi">
                <header className="tz-quote-head">
                  <span className="tz-party-dot tz-party-dot-red" />
                  <span>
                    <strong>{chosen.name}</strong>
                    <span>Người bán · Seller · {chosen.province}</span>
                  </span>
                  <span className="tz-lang-tag">Tiếng Việt</span>
                </header>
                {quotePhase === "writing" ? (
                  <p className="tz-working">
                    <span className="tz-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    Nhà cung cấp đang soạn báo giá
                  </p>
                ) : null}
                <div className="tz-quote-body">
                  <p className="tz-quote-greet">{quote.greeting.vi}</p>
                  <dl className="tz-quote-rows">
                    {quote.rows.map((r, i) => (
                      <div key={r.key} style={{ animationDelay: `${200 + i * 170}ms` }}>
                        <dt>{r.label.vi}</dt>
                        <dd>{r.value.vi}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="tz-quote-close">{quote.closing.vi}</p>
                </div>
                {quotePhase === "done" ? (
                  <div className="tz-note-box">
                    <label htmlFor="tz-note">
                      Ghi chú thêm của nhà cung cấp <span lang="en">· Supplier adds a note</span>
                    </label>
                    <textarea
                      id="tz-note"
                      className="tz-textarea"
                      rows={3}
                      value={note}
                      maxLength={400}
                      onChange={(e) => {
                        setNote(e.target.value);
                        setNoteOut(null);
                      }}
                    />
                    <button type="button" className="tz-btn tz-btn-line" onClick={translateNote} disabled={noteBusy || !note.trim()}>
                      {noteBusy ? <span className="tz-spin" /> : null}
                      Dịch cho người mua <span lang="en">· Translate for the buyer</span>
                    </button>
                  </div>
                ) : null}
              </article>

              <article
                className="tz-quote-col tz-quote-tr"
                lang={quoteLang}
                dir={quoteLang === "ar" ? "rtl" : "ltr"}
              >
                <header className="tz-quote-head">
                  <span className="tz-party-dot" />
                  <span>
                    <strong>{quoteLang === "ar" ? "المشتري · دبي" : "Buyer · Dubai, UAE"}</strong>
                    <span>{quoteLang === "ar" ? "ترجمة تلقائية من الفيتنامية" : "Translated from Vietnamese"}</span>
                  </span>
                  <span className="tz-toggle" role="group" aria-label="Buyer language" dir="ltr">
                    <button type="button" aria-pressed={quoteLang === "en"} onClick={() => setQuoteLang("en")}>
                      English
                    </button>
                    <button
                      type="button"
                      aria-pressed={quoteLang === "ar"}
                      onClick={() => setQuoteLang("ar")}
                      lang="ar"
                      className="tz-ar"
                    >
                      العربية
                    </button>
                  </span>
                </header>
                {quotePhase === "writing" || quotePhase === "translating" ? (
                  <p className="tz-working" dir="ltr" lang="en">
                    {quotePhase === "translating" ? <span className="tz-spin" /> : null}
                    {quotePhase === "translating" ? "Translating the quote" : "Waiting for the supplier"}
                  </p>
                ) : null}
                <div className={`tz-quote-body${quoteLang === "ar" ? " tz-ar" : ""}`} key={quoteLang}>
                  <p className="tz-quote-greet">{quote.greeting[quoteLang]}</p>
                  <dl className="tz-quote-rows">
                    {quote.rows.map((r, i) => (
                      <div key={r.key} style={{ animationDelay: `${i * 90}ms` }}>
                        <dt>{r.label[quoteLang]}</dt>
                        <dd>{r.value[quoteLang]}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="tz-quote-close">{quote.closing[quoteLang]}</p>
                  {noteOut ? (
                    <div className="tz-note-out">
                      <span className="tz-src" data-live={noteOut.live} dir="ltr" lang="en">
                        {noteOut.live ? "Supplier note · Live AI translation" : "Supplier note · Sample translation"}
                      </span>
                      <p>{noteOut[quoteLang]}</p>
                    </div>
                  ) : null}
                </div>
              </article>

              {quotePhase === "done" ? (
                <div className="tz-quote-accept">
                  <button type="button" className="tz-btn tz-btn-main" onClick={accept}>
                    <B t={{ en: "Accept and open the trade record", vi: "Chấp nhận và mở hồ sơ giao dịch" }} stack />
                    <Icon name="arrow" />
                  </button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>

      {/* 4. Trade record */}
      <section className="tz-section tz-section-dark" id="record" aria-labelledby="record-title">
        <div className="tz-wrap">
          <SectionHead n="04" id="record" title={{ en: "One shared trade record", vi: "Một hồ sơ giao dịch chung" }}>
            <p>
              <B
                stack
                t={{
                  en: "A shared transaction record connects each stage. Every party works on the same record and sees only its part.",
                  vi: "Một hồ sơ giao dịch chung kết nối từng giai đoạn. Mỗi bên làm việc trên cùng một hồ sơ và chỉ thấy phần của mình.",
                }}
              />
            </p>
          </SectionHead>

          <div className="tz-record">
            <header className="tz-record-head">
              <div>
                <p className="tz-record-id">{pub ? RECORD_ID.replace("TZ", "TP") : RECORD_ID}</p>
                <p className="tz-record-title">
                  <B t={recordCat.name} /> · <span lang="vi">{recordSupplier.name}</span>
                </p>
              </div>
              <div className="tz-record-ctrl">
                <button
                  type="button"
                  className="tz-btn tz-btn-gold"
                  onClick={() => {
                    if (stage >= STAGES.length - 1) setStage(0);
                    setPlaying((v) => !v);
                  }}
                >
                  <Icon name={playing ? "pause" : "play"} size={16} />
                  <B
                    t={
                      playing
                        ? { en: "Pause", vi: "Tạm dừng" }
                        : stage >= STAGES.length - 1
                          ? { en: "Replay", vi: "Phát lại" }
                          : { en: "Play the trade", vi: "Chạy giao dịch" }
                    }
                  />
                </button>
                <button
                  type="button"
                  className="tz-btn tz-btn-ghost"
                  onClick={() => {
                    setPlaying(false);
                    setStage(0);
                  }}
                  aria-label="Restart"
                >
                  <Icon name="restart" size={16} />
                </button>
              </div>
            </header>

            <div className="tz-route" aria-hidden="true">
              <span className="tz-route-end">
                <strong lang="vi">{recordSupplier.port}</strong>
                <span lang="vi">Việt Nam</span>
              </span>
              <span className="tz-route-line">
                <span className="tz-route-fill" style={{ width: `${current.position * 100}%` }} />
                <span className="tz-route-ship" style={{ left: `${current.position * 100}%` }}>
                  <Icon name="ship" size={18} />
                </span>
              </span>
              <span className="tz-route-end tz-route-end-r">
                <strong>{recordPort}</strong>
                <span lang="ar" dir="rtl" className="tz-ar">
                  {parsed?.port?.name.ar ?? "ميناء جبل علي، دبي"}
                </span>
              </span>
            </div>

            <ol className="tz-stages" data-lenis-prevent ref={railRef}>
              {STAGES.map((s, i) => (
                <li key={s.n}>
                  <button
                    type="button"
                    className="tz-stage"
                    data-state={i < stage ? "done" : i === stage ? "now" : "next"}
                    aria-current={i === stage ? "step" : undefined}
                    onClick={() => {
                      setPlaying(false);
                      setStage(i);
                    }}
                  >
                    <span className="tz-stage-n">{i < stage ? <Icon name="check" size={14} /> : `0${s.n}`}</span>
                    <span className="tz-stage-name">
                      <B t={s.name} stack />
                    </span>
                    {i === stage && playing ? (
                      <span className="tz-stage-bar" style={{ animationDuration: `${STAGE_MS}ms` }} key={`${i}-bar`} />
                    ) : null}
                  </button>
                </li>
              ))}
            </ol>

            <div className="tz-record-body" key={stage}>
              <div className="tz-now">
                <p className="tz-now-tag">
                  <span>
                    Stage {current.n} / 8 · <span lang="vi">Giai đoạn {current.n}</span>
                  </span>
                  <span className={`tz-phase-tag tz-phase-${current.phase}`}>
                    <B
                      t={
                        current.phase === 1
                          ? { en: "Phase 1", vi: "Giai đoạn 1" }
                          : { en: "Phase 2, with partners", vi: "Giai đoạn 2, cùng đối tác" }
                      }
                    />
                  </span>
                </p>
                <h3 className="tz-now-name">
                  <B t={current.name} stack />
                </h3>
                <ul className="tz-events">
                  {current.events.map((e, i) => (
                    <li key={e.text.en} style={{ animationDelay: `${150 + i * 260}ms` }}>
                      <span className="tz-event-who">
                        {e.who === "taozone" ? (pub ? "Platform" : "Taozone") : <B t={ACTORS[e.who]} />}
                      </span>
                      <B t={e.text} stack />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="tz-side">
                <h4 className="tz-side-h">
                  <B t={{ en: "Who acts now", vi: "Bên thực hiện" }} />
                </h4>
                <ul className="tz-actors">
                  {(Object.keys(ACTORS) as ActorId[]).map((a) => (
                    <li key={a} data-on={current.actors.includes(a)}>
                      <span className="tz-actor-en">{ACTORS[a].en}</span>
                      <span lang="vi">{ACTORS[a].vi}</span>
                    </li>
                  ))}
                </ul>
                <h4 className="tz-side-h">
                  <B t={{ en: "On the record", vi: "Trong hồ sơ" }} /> · {docs.length}
                </h4>
                <ul className="tz-docs">
                  {docs.map(({ d, n }) => (
                    <li key={`${n}-${d.en}`} data-new={n === current.n}>
                      <Icon name="doc" size={14} />
                      <B t={d} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {!accepted && stage === 0 && !playing ? (
              <p className="tz-record-hint">
                <B
                  t={{
                    en: "Press play, or tap any stage.",
                    vi: "Nhấn chạy, hoặc chạm vào bất kỳ giai đoạn nào.",
                  }}
                />
              </p>
            ) : null}
          </div>
        </div>
      </section>

      {detail ? <SupplierSheet s={detail} onClose={() => setDetail(null)} onRequest={fromDirectory} /> : null}
    </>
  );
}
