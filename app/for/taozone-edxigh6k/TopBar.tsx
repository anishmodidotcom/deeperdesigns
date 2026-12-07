"use client";

import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { usePublic } from "./brand";
import { Lotus } from "./Motifs";

function barBottom() {
  return Math.round(document.querySelector(".tz-bar")?.getBoundingClientRect().bottom ?? 60) + 4;
}

const LINKS = [
  { id: "suppliers", en: "Suppliers", vi: "Nhà cung cấp" },
  { id: "request", en: "Request", vi: "Yêu cầu" },
  { id: "quote", en: "Quote", vi: "Báo giá" },
  { id: "record", en: "Trade record", vi: "Hồ sơ" },
  { id: "ecosystem", en: "Ecosystem", vi: "Hệ sinh thái" },
  { id: "roadmap", en: "Roadmap", vi: "Lộ trình" },
  { id: "together", en: "Together", vi: "Cùng xây dựng" },
];

// The prototype's own bar: the wordmark and one tap to each step, so the
// page can be driven in a call without scrolling to find things.
export default function TopBar() {
  const pub = usePublic();
  const lenis = useLenis();
  const [active, setActive] = useState("");

  useEffect(() => {
    const els = LINKS.map((l) => document.getElementById(l.id)).filter((e): e is HTMLElement => Boolean(e));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = document.querySelector<HTMLElement>(`.tz-nav a[data-id="${active}"]`);
    const nav = el?.parentElement;
    if (el && nav) nav.scrollTo({ left: el.offsetLeft - nav.clientWidth / 2 + el.clientWidth / 2, behavior: "smooth" });
  }, [active]);

  const jump = (e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -barBottom() });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="tz-bar">
      <div className="tz-bar-in">
        <a href="#top" className="tz-mark">
          <Lotus size={26} />
          <span>{pub ? "Trade Platform" : "Taozone"}</span>
        </a>
        <nav className="tz-nav" aria-label="Prototype steps" data-lenis-prevent>
          {LINKS.map((l, i) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              data-id={l.id}
              aria-current={active === l.id ? "true" : undefined}
              onClick={(e) => jump(e, l.id)}
            >
              <span className="tz-nav-n">{i + 1}</span>
              <span>
                {l.en}
                <span lang="vi">{l.vi}</span>
              </span>
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
