"use client";

import { useRef, useState } from "react";
import { PublicCtx } from "./brand";
import { DrumFace, Lotus, Star8 } from "./ornaments";
import { useReveal } from "./hooks";
import Rfq from "./Rfq";
import Roadmap from "./Roadmap";
import Suppliers from "./Suppliers";
import TradeRecord from "./TradeRecord";
import type { Quote } from "./logic";

const wa = (t: string) => `https://wa.me/971586268178?text=${encodeURIComponent(t)}`;
const WA_PRIVATE = wa("Hi Anish, I went through the Taozone prototype. Let's talk about the first phase.");
const WA_PUBLIC = wa("Hi Anish, I went through the Vietnam to Gulf trade platform demo. I want something like it for my business.");

function Head({ n, id, en, vi, ar, lead }: { n: string; id: string; en: string; vi: string; ar?: string; lead?: string }) {
  return (
    <header className="tz-head tz-rv" id={id}>
      <p className="tz-eyebrow">
        <span className="tz-num">{n}</span>
      </p>
      <h2 className="tz-h2">{en}</h2>
      <p className="tz-vi-line" lang="vi">
        {vi}
      </p>
      {ar ? (
        <p className="tz-ar-line" lang="ar" dir="rtl">
          {ar}
        </p>
      ) : null}
      {lead ? <p className="tz-p lead">{lead}</p> : null}
    </header>
  );
}

function Route() {
  return (
    <svg className="tz-route" viewBox="0 0 380 150" fill="none" aria-hidden="true">
      <path id="tz-path" d="M42 112 C 120 8, 262 8, 338 96" stroke="#D4AF5A" strokeWidth="1.4" strokeDasharray="3 6" />
      <circle cx="42" cy="112" r="5" fill="#A3171B" stroke="#D4AF5A" />
      <circle cx="338" cy="96" r="5" fill="#D4AF5A" />
      <circle r="4" fill="#F3EBDD">
        <animateMotion dur="5.5s" repeatCount="indefinite" path="M42 112 C 120 8, 262 8, 338 96" />
      </circle>
      <text x="42" y="135" textAnchor="middle" className="tz-rt" lang="vi">
        Việt Nam
      </text>
      <text x="338" y="119" textAnchor="middle" className="tz-rt">
        UAE
      </text>
      <text x="338" y="136" textAnchor="middle" className="tz-rt ar" lang="ar">
        الإمارات
      </text>
    </svg>
  );
}

export default function Taozone({ fonts, variant = "private" }: { fonts: string; variant?: "private" | "public" }) {
  const pub = variant === "public";
  const WA = pub ? WA_PUBLIC : WA_PRIVATE;
  const root = useRef<HTMLDivElement>(null);
  useReveal(root);
  const [deal, setDeal] = useState<Quote | null>(null);
  const [dealKey, setDealKey] = useState(0);

  const accept = (q: Quote) => {
    setDeal(q);
    setDealKey((k) => k + 1);
    window.setTimeout(() => document.getElementById("record")?.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
  };

  return (
    <PublicCtx.Provider value={pub}>
    <div ref={root} className={`tz ${fonts}`}>
      <div className="tz-wrap">
        <div className="tz-top">
          <span className="tz-brand">
            <Lotus size={34} />
            <b>{pub ? "TRADE PLATFORM" : "TAOZONE"}</b>
          </span>
          <span className="tz-prep">
            {pub ? "Concept demo by Deeper Designs" : "Prepared for Taozone by Deeper Designs"}
            <em lang="vi">{pub ? "Bản mẫu khái niệm bởi Deeper Designs" : "Chuẩn bị cho Taozone bởi Deeper Designs"}</em>
          </span>
        </div>
      </div>

      <section className="tz-hero">
        <DrumFace className="tz-drum" />
        <div className="tz-wrap tz-herogrid">
          <div>
            <p className="tz-eyebrow">
              Concept prototype, Phase 1 <em lang="vi">Bản mẫu khái niệm, Giai đoạn 1</em>
            </p>
            <h1 className="tz-h1">
              One trade, from first request to delivery, <i>in one shared record.</i>
            </h1>
            <p className="tz-h1vi" lang="vi">
              Một giao dịch, từ yêu cầu đầu tiên đến giao hàng, trong một hồ sơ chung.
            </p>
            <p className="tz-h1ar" lang="ar" dir="rtl">
              من فيتنام إلى الخليج، صفقة واحدة وسجل واحد.
            </p>
            <p className="tz-p lead">
              Try the first phase below: verified Vietnamese suppliers, a UAE buyer who writes in English or Arabic, an AI match, a quote that arrives in the buyer's language, and the record that carries the order through all 8 stages.
            </p>
            <div className="tz-cta">
              <a className="tz-btn gold" href={WA} target="_blank" rel="noopener noreferrer">
                Message Anish on WhatsApp
              </a>
              <a className="tz-textlink" href="#suppliers">
                Or start with the suppliers <em lang="vi">Bắt đầu với nhà cung cấp</em>
              </a>
            </div>
            <p className="tz-sample">
              <b>Sample data</b> <em lang="vi">Dữ liệu mẫu</em>: every name, number and document on this page is made up.
            </p>
          </div>
          <Route />
        </div>
        <nav className="tz-steps tz-wrap" aria-label="Phase 1 parts">
          {[
            ["1", "Suppliers", "Nhà cung cấp", "#suppliers"],
            ["2", "Request", "Yêu cầu", "#request"],
            ["3", "Quote", "Báo giá", "#tz-quote"],
            ["4", "Record", "Hồ sơ", "#record"],
            ["5", "Roadmap", "Lộ trình", "#roadmap"],
            ["6", "Together", "Cùng xây", "#together"],
          ].map(([n, en, vi, href]) => (
            <a key={n} href={href}>
              <b>{n}</b>
              <span>
                {en}
                <em lang="vi">{vi}</em>
              </span>
            </a>
          ))}
        </nav>
      </section>

      <section className="tz-sec">
        <div className="tz-wrap">
          <Head
            n="1"
            id="suppliers"
            en="Verified suppliers"
            vi="Nhà cung cấp đã xác thực"
            lead="Every supplier has a profile that shows how it was checked and which documents are on file. Filter by product and open any profile."
          />
          <div className="tz-rv">
            <Suppliers />
          </div>
        </div>
      </section>

      <div className="tz-orn" aria-hidden="true">
        <Lotus size={44} />
      </div>

      <section className="tz-sec">
        <div className="tz-wrap">
          <Head
            n="2"
            id="request"
            en={pub ? "A buyer asks. The platform matches." : "A buyer asks. Taozone matches."}
            vi={pub ? "Người mua hỏi. Nền tảng kết nối." : "Người mua hỏi. Taozone kết nối."}
            ar={pub ? "المشتري يطلب، والمنصة تطابق" : "المشتري يطلب، وتاو زون يطابق"}
            lead="A buyer in the UAE writes what they need in English or Arabic. It is translated for the supplier and matched to the 3 best suppliers, each with a fit score you can read."
          />
          <div className="tz-rv">
            <Rfq onAccept={accept} />
          </div>
          <span id="tz-quote" className="tz-anchor" />
        </div>
      </section>

      <div className="tz-orn star" aria-hidden="true">
        <Star8 size={26} />
      </div>

      <section className="tz-sec">
        <div className="tz-wrap">
          <Head
            n="4"
            id="record"
            en="One shared trade record"
            vi="Một hồ sơ giao dịch chung"
            lead="Once a quote is accepted, the deal becomes one record that moves through 8 stages. Each stage shows who acts and what is added. Press play, or accept a quote above to see your own."
          />
          <div className="tz-rv">
            <TradeRecord deal={deal} dealKey={dealKey} />
          </div>
        </div>
      </section>

      <div className="tz-orn" aria-hidden="true">
        <Lotus size={44} />
      </div>

      <section className="tz-sec">
        <div className="tz-wrap">
          <Head
            n="5"
            id="roadmap"
            en="The build, in 3 phases"
            vi="Xây dựng theo 3 giai đoạn"
            lead="Your 12 core functions, placed in the order we would build them. Each phase is live before the next one starts."
          />
          <Roadmap />
        </div>
      </section>

      <section className="tz-sec together">
        <div className="tz-wrap">
          <Head n="6" id="together" en="How we would build it together" vi="Chúng ta cùng xây dựng như thế nào" lead={pub ? "We build all of it, phase by phase. The business owner carries the business, the partners and the network." : "We build all of it, phase by phase. Taozone carries the business, the partners and the network."} />
          <div className="tz-two tz-rv">
            <div className="tz-panel">
              <h3 className="tz-h3">
                We build <em lang="vi">Chúng tôi xây dựng</em>
              </h3>
              <ul className="tz-list">
                <li>The platform, one phase at a time, each with a live link you can click</li>
                <li>The AI matching and the English, Arabic and Vietnamese translation</li>
                <li>The shared trade record and the stages</li>
                <li>Connections to partner systems as they sign on</li>
                <li>{pub ? "Security and hosting, on the owner's own accounts" : "Security and hosting, on Taozone's own accounts"}</li>
              </ul>
            </div>
            <div className="tz-panel">
              <h3 className="tz-h3">
                {pub ? "The business owner carries" : "Taozone carries"} <em lang="vi">{pub ? "Chủ doanh nghiệp đảm nhiệm" : "Taozone đảm nhiệm"}</em>
              </h3>
              <ul className="tz-list">
                <li>The business, the brand and the company structure</li>
                <li>Supplier and buyer relationships in Vietnam and the Gulf</li>
                <li>Agreements with banks, inspection bodies, forwarders and customs brokers</li>
                <li>Links with authorities and trade organisations</li>
                <li>Growing the network</li>
              </ul>
            </div>
          </div>
          <ol className="tz-run tz-rv">
            <li>
              <b>1</b>
              <span>
                A one-page plan for the phase, in writing <em lang="vi">Kế hoạch một trang cho mỗi giai đoạn</em>
              </span>
            </li>
            <li>
              <b>2</b>
              <span>
                We build it, and you click through a live version as it grows <em lang="vi">Chúng tôi xây, bạn dùng thử bản chạy thật</em>
              </span>
            </li>
            <li>
              <b>3</b>
              <span>
                We review it together, then start the next phase <em lang="vi">Cùng đánh giá rồi sang giai đoạn tiếp theo</em>
              </span>
            </li>
          </ol>
          <p className="tz-p">The commercial side is agreed together, in writing, before any build starts.</p>
          <p className="tz-p vi" lang="vi">
            Phần thương mại được hai bên thống nhất bằng văn bản trước khi bắt đầu xây dựng.
          </p>
          <div className="tz-cta">
            <a className="tz-btn gold" href={WA} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <footer className="tz-foot">
        <div className="tz-wrap">
          <Lotus size={30} />
          <p>{pub ? "Concept demo by Deeper Designs. All suppliers, buyers and figures are made up. Bản mẫu khái niệm, toàn bộ dữ liệu là dữ liệu mẫu." : "Concept prototype by Deeper Designs for Taozone. Private link, not for sharing. Bản mẫu riêng, vui lòng không chia sẻ."}</p>
        </div>
      </footer>
    </div>
    </PublicCtx.Provider>
  );
}
