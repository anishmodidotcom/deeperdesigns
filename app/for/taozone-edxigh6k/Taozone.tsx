"use client";

import { PublicCtx } from "./brand";
import { B, Drum, Icon, Lotus, SectionHead } from "./Motifs";
import Prototype from "./Prototype";
import { Ecosystem, Roadmap } from "./Sections";
import TopBar from "./TopBar";

// The whole prototype as one client tree, so the private lead page and the
// public redacted demo can render the same thing with a different variant.

const OURS = [
  { en: "Product design and user experience", vi: "Thiết kế sản phẩm và trải nghiệm người dùng" },
  { en: "Engineering of the whole platform, phase by phase", vi: "Phát triển toàn bộ nền tảng, theo từng giai đoạn" },
  {
    en: "AI matching and translation: Vietnamese, English, Arabic",
    vi: "Ghép nối và dịch thuật bằng AI: tiếng Việt, tiếng Anh, tiếng Ả Rập",
  },
  { en: "Hosting, security and partner integrations", vi: "Vận hành, bảo mật và tích hợp đối tác" },
];
const THEIRS = [
  { en: "The business and its model", vi: "Mô hình và hoạt động kinh doanh" },
  {
    en: "Partners: logistics, banks, inspection, authorities",
    vi: "Đối tác: logistics, ngân hàng, kiểm định, cơ quan nhà nước",
  },
  { en: "The network of sellers and buyers", vi: "Mạng lưới người bán và người mua" },
  {
    en: "The Vietnam side: onboarding and verification on the ground",
    vi: "Phía Việt Nam: tiếp nhận và xác thực tại chỗ",
  },
];
const wa = (t: string) => `https://wa.me/971586268178?text=${encodeURIComponent(t)}`;
const WA_PRIVATE = wa("Hi Anish, I went through the Taozone prototype. Let's talk about the first phase.");
const WA_PUBLIC = wa(
  "Hi Anish, I went through the Vietnam to Gulf trade platform demo. I want something like it for my business.",
);

const RHYTHM = [
  { en: "Agree the scope", vi: "Thống nhất phạm vi" },
  { en: "dd/studio builds", vi: "dd/studio xây dựng" },
  { en: "Taozone tests with real partners", vi: "Taozone thử nghiệm với đối tác thật" },
  { en: "Launch, then the next phase", vi: "Ra mắt, rồi sang giai đoạn tiếp theo" },
];

export default function Taozone({ fonts, variant = "private" }: { fonts: string; variant?: "private" | "public" }) {
  const pub = variant === "public";
  return (
    <PublicCtx.Provider value={pub}>
    <main id="main" className={`tz ${fonts}${pub ? " tz-pub" : ""}`}>
      <TopBar />

      <section className="tz-hero" id="top">
        <Drum className="tz-hero-drum" />
        <div className="tz-wrap tz-hero-in">
          <p className="tz-sample">Prototype with sample data</p>
          <p className="tz-eyebrow">
            <span>Vietnam → Middle East → Global markets</span>
            <span lang="vi">Việt Nam → Trung Đông → Thị trường toàn cầu</span>
          </p>
          <h1 className="tz-h1">One connected trade ecosystem</h1>
          <p className="tz-h1-vi" lang="vi">
            Một hệ sinh thái kết nối toàn bộ quy trình giao thương
          </p>
          <p className="tz-lead">
            <B
              stack
              t={{
                en: `${pub ? "A trade platform concept" : "The Taozone concept"}, made clickable. Phase 1 is a verified marketplace where a Gulf buyer and a Vietnamese exporter meet, each in their own language, on one shared trade record.`,
                vi: `${pub ? "Một ý tưởng nền tảng giao thương" : "Ý tưởng của Taozone"}, giờ có thể bấm thử. Giai đoạn 1 là sàn giao dịch đã xác thực, nơi người mua vùng Vịnh và nhà xuất khẩu Việt Nam gặp nhau, mỗi bên dùng ngôn ngữ của mình, trên một hồ sơ giao dịch chung.`,
              }}
            />
          </p>
          <div className="tz-hero-row">
            <a className="tz-btn tz-btn-gold" href="#request">
              <B t={{ en: "Start with a buyer request", vi: "Bắt đầu từ yêu cầu mua hàng" }} stack />
              <Icon name="arrow" />
            </a>
            <a className="tz-btn tz-btn-ghost" href="#suppliers">
              <B t={{ en: "See the suppliers", vi: "Xem nhà cung cấp" }} stack />
            </a>
          </div>
          <ul className="tz-hero-facts">
            <li>
              <strong>3</strong>
              <B t={{ en: "languages", vi: "ngôn ngữ" }} stack />
              <span lang="ar" dir="rtl" className="tz-ar">
                ثلاث لغات
              </span>
            </li>
            <li>
              <strong>8</strong>
              <B t={{ en: "stages, one record", vi: "giai đoạn, một hồ sơ" }} stack />
            </li>
            <li>
              <strong>9</strong>
              <B t={{ en: "partner groups", vi: "nhóm đối tác" }} stack />
            </li>
          </ul>
        </div>
      </section>

      <Prototype />
      <Ecosystem />
      <Roadmap />

      <section className="tz-section tz-section-dark" id="together" aria-labelledby="together-title">
        <Drum className="tz-together-drum" />
        <div className="tz-wrap">
          <SectionHead n="07" id="together" title={{ en: "How we build it together", vi: "Cách chúng ta cùng xây dựng" }}>
            <p>
              <B
                stack
                t={{
                  en: "dd/studio builds the whole platform, in phases. Taozone leads the business, the partners, the network and the Vietnam side.",
                  vi: "dd/studio xây dựng toàn bộ nền tảng, theo từng giai đoạn. Taozone dẫn dắt kinh doanh, đối tác, mạng lưới và phía Việt Nam.",
                }}
              />
            </p>
          </SectionHead>

          <div className="tz-pair">
            <div className="tz-pair-col">
              <p className="tz-pair-who">dd/studio</p>
              <h3>
                <B t={{ en: "Builds the platform", vi: "Xây dựng nền tảng" }} stack />
              </h3>
              <ul>
                {OURS.map((t) => (
                  <li key={t.en}>
                    <span className="tz-check-dot">
                      <Icon name="check" size={13} />
                    </span>
                    <B t={t} stack />
                  </li>
                ))}
              </ul>
            </div>
            <div className="tz-pair-mid" aria-hidden="true">
              <Lotus size={40} />
            </div>
            <div className="tz-pair-col tz-pair-tz">
              <p className="tz-pair-who">{pub ? "Business owner" : "Taozone"}</p>
              <h3>
                <B t={{ en: "Leads the business", vi: "Dẫn dắt kinh doanh" }} stack />
              </h3>
              <ul>
                {THEIRS.map((t) => (
                  <li key={t.en}>
                    <span className="tz-check-dot">
                      <Icon name="check" size={13} />
                    </span>
                    <B t={t} stack />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <h3 className="tz-rhythm-h">
            <B t={{ en: "The rhythm of every phase", vi: "Nhịp làm việc của mỗi giai đoạn" }} stack />
          </h3>
          <ol className="tz-rhythm">
            {RHYTHM.map((r, i) => (
              <li key={r.en}>
                <span className="tz-rhythm-n">{i + 1}</span>
                <B t={r} stack />
              </li>
            ))}
          </ol>

          <div className="tz-next">
            <p className="tz-next-k">
              <B t={{ en: "Next step", vi: "Bước tiếp theo" }} />
            </p>
            <p className="tz-next-t">Agree the scope of Phase 1, together.</p>
            <p className="tz-next-vi" lang="vi">
              Cùng nhau thống nhất phạm vi Giai đoạn 1.
            </p>
          </div>

          <p className="tz-terms">
            <B
              stack
              t={{
                en: "The commercial side is agreed together, in writing, before each phase starts.",
                vi: "Phần thương mại được hai bên thống nhất bằng văn bản trước khi bắt đầu mỗi giai đoạn.",
              }}
            />
          </p>
          <p className="tz-wa">
            <a className="tz-btn tz-btn-ghost" href={pub ? WA_PUBLIC : WA_PRIVATE} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
          </p>

          <p className="tz-foot">
            {pub
              ? "Concept demo by Deeper Designs · dd/studio. All suppliers, buyers and figures are made up."
              : "Taozone, prepared by Deeper Designs · dd/studio"}
          </p>
        </div>
      </section>
    </main>
    </PublicCtx.Provider>
  );
}
