"use client";

import { useEffect, useRef, useState } from "react";
import { CATS, SUPPLIERS, UNIT_LABEL, type Cat, type Supplier } from "./data";
import { nf } from "./logic";

function Tick() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <circle cx="7" cy="7" r="7" fill="currentColor" />
      <path d="M4 7.2 6.1 9.2 10 5" stroke="#0F0D0C" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Checks({ s }: { s: Supplier }) {
  const rows: [boolean, string, string][] = [
    [s.checks.business, "Business", "Doanh nghiệp"],
    [s.checks.factory, "Factory", "Nhà máy"],
    [s.checks.docs, "Documents", "Chứng từ"],
  ];
  return (
    <ul className="tz-checks">
      {rows.map(([ok, en, vi]) => (
        <li key={en} className={ok ? "ok" : "no"}>
          {ok ? <Tick /> : <span className="tz-dash" aria-hidden="true" />}
          <span>
            {en} <em lang="vi">{vi}</em>
          </span>
          <span className="tz-sr">{ok ? "checked" : "not yet"}</span>
        </li>
      ))}
    </ul>
  );
}

export function TierBadge({ tier }: { tier: Supplier["tier"] }) {
  return (
    <span className={`tz-tier ${tier}`}>
      <Tick />
      {tier === "gold" ? "Gold verified" : "Silver verified"}
      <em lang="vi">{tier === "gold" ? "Xác thực Vàng" : "Xác thực Bạc"}</em>
    </span>
  );
}

function unitOf(s: Supplier) {
  return UNIT_LABEL[CATS[s.cat].unit];
}

function Profile({ s, onClose }: { s: Supplier; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = prev;
    };
  }, [onClose]);
  const u = unitOf(s);
  return (
    <div className="tz-modal" role="dialog" aria-modal="true" aria-label={`${s.nameEn} profile`}>
      <button type="button" className="tz-modal-bg" aria-label="Close" onClick={onClose} tabIndex={-1} />
      <div className="tz-modal-card">
        <button ref={closeRef} type="button" className="tz-x" onClick={onClose} aria-label="Close profile">
          ×
        </button>
        <p className="tz-eyebrow">
          {CATS[s.cat].en} <em lang="vi">{CATS[s.cat].vi}</em>
        </p>
        <h3 className="tz-mh">{s.nameVi}</h3>
        <p className="tz-msub">
          {s.nameEn} · {s.province}
        </p>
        <TierBadge tier={s.tier} />
        <p className="tz-p">{s.productEn}</p>
        <p className="tz-p vi" lang="vi">
          {s.productVi}
        </p>
        <dl className="tz-stats">
          <div>
            <dt>
              In business <em lang="vi">Số năm hoạt động</em>
            </dt>
            <dd>{s.years} years</dd>
          </div>
          <div>
            <dt>
              Minimum order <em lang="vi">Đơn tối thiểu</em>
            </dt>
            <dd>
              {nf(s.moq)} {s.moq === 1 ? u.en : u.enPlural}
            </dd>
          </div>
          <div>
            <dt>
              Monthly capacity <em lang="vi">Sản lượng/tháng</em>
            </dt>
            <dd>
              {nf(s.capacity)} {u.enPlural}
            </dd>
          </div>
          <div>
            <dt>
              Replies in <em lang="vi">Phản hồi trong</em>
            </dt>
            <dd>about {s.response} hours</dd>
          </div>
        </dl>
        <h4 className="tz-h4">
          How this supplier was checked <em lang="vi">Cách xác thực</em>
        </h4>
        <Checks s={s} />
        <h4 className="tz-h4">
          Documents on file <em lang="vi">Chứng từ đã nộp</em>
        </h4>
        <ul className="tz-docs">
          {s.docs.map((d, i) => (
            <li key={d.en} style={{ animationDelay: `${i * 90}ms` }}>
              <span className={`tz-docdot ${d.status}`} aria-hidden="true" />
              <span className="tz-docname">
                {d.en} <em lang="vi">{d.vi}</em>
              </span>
              <span className={`tz-docnote ${d.status}`}>{d.note}</span>
            </li>
          ))}
        </ul>
        <p className="tz-certs-row">
          {s.certs.map((c) => (
            <span key={c} className="tz-chip">
              {c}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}

export default function Suppliers() {
  const [cat, setCat] = useState<Cat | "all">("all");
  const [open, setOpen] = useState<Supplier | null>(null);
  const list = SUPPLIERS.filter((s) => cat === "all" || s.cat === cat);
  const cats = Object.keys(CATS) as Cat[];
  return (
    <div>
      <div className="tz-filter" role="group" aria-label="Filter suppliers by product">
        <button type="button" className={`tz-fbtn ${cat === "all" ? "on" : ""}`} aria-pressed={cat === "all"} onClick={() => setCat("all")}>
          All <em lang="vi">Tất cả</em>
        </button>
        {cats.map((c) => (
          <button key={c} type="button" className={`tz-fbtn ${cat === c ? "on" : ""}`} aria-pressed={cat === c} onClick={() => setCat(c)}>
            {CATS[c].en} <em lang="vi">{CATS[c].vi}</em>
          </button>
        ))}
      </div>
      <ul className="tz-sgrid">
        {list.map((s, i) => (
          <li key={s.id} className="tz-scard" style={{ animationDelay: `${i * 60}ms` }}>
            <div className="tz-stop">
              <span className="tz-cat">{CATS[s.cat].en}</span>
              <TierBadge tier={s.tier} />
            </div>
            <h3 className="tz-sname" lang="vi">
              {s.nameVi}
            </h3>
            <p className="tz-sen">{s.nameEn}</p>
            <p className="tz-sprov">
              {s.province}, Việt Nam
            </p>
            <p className="tz-sprod">{s.productEn}</p>
            <Checks s={s} />
            <p className="tz-certs-row">
              {s.certs.map((c) => (
                <span key={c} className="tz-chip">
                  {c}
                </span>
              ))}
            </p>
            <button type="button" className="tz-link-btn" onClick={() => setOpen(s)}>
              Open profile <em lang="vi">Xem hồ sơ</em>
            </button>
          </li>
        ))}
      </ul>
      {open ? <Profile s={open} onClose={() => setOpen(null)} /> : null}
    </div>
  );
}
