import { FUNCTIONS } from "./data";

const PHASES = [
  {
    n: 1,
    en: "Marketplace and matching",
    vi: "Chợ giao thương và kết nối",
    goalEn: "Verified suppliers and buyers find each other and agree a deal, in their own languages.",
    goalVi: "Nhà cung cấp và người mua đã xác thực tìm thấy nhau và chốt giao dịch bằng ngôn ngữ của mình.",
    shows: ["Verified profiles", "Requests in English or Arabic", "AI translation", "Matching and quotes", "The shared trade record"],
  },
  {
    n: 2,
    en: "Documents, logistics and finance partners",
    vi: "Chứng từ, logistics và đối tác tài chính",
    goalEn: "The partners join the record: banks, inspection bodies, freight forwarders, customs brokers and insurers.",
    goalVi: "Các đối tác tham gia hồ sơ: ngân hàng, đơn vị kiểm định, vận chuyển, hải quan và bảo hiểm.",
    shows: ["Trade documents in one place", "Booking and customs steps", "Payment and finance steps", "Insurance and claims"],
  },
  {
    n: 3,
    en: "Network and data",
    vi: "Mạng lưới và dữ liệu",
    goalEn: "Market data, promotion and events, and links with authorities. The network grows past Vietnam and the Gulf.",
    goalVi: "Dữ liệu thị trường, xúc tiến và sự kiện, kết nối với cơ quan nhà nước. Mạng lưới mở rộng ra ngoài Việt Nam và vùng Vịnh.",
    shows: ["Market prices and trends", "Trade promotion and events", "Standards and policy updates", "More countries"],
  },
] as const;

export default function Roadmap() {
  return (
    <div>
      <ol className="tz-phases">
        {PHASES.map((p, i) => (
          <li key={p.n} className={`tz-phase p${p.n} tz-rv`} style={{ transitionDelay: `${i * 120}ms` }}>
            <div className="tz-ptag">
              Phase {p.n} <em lang="vi">Giai đoạn {p.n}</em>
            </div>
            <h3 className="tz-h3">{p.en}</h3>
            <p className="tz-vi-line" lang="vi">
              {p.vi}
            </p>
            <p className="tz-p">{p.goalEn}</p>
            <p className="tz-p vi" lang="vi">
              {p.goalVi}
            </p>
            <p className="tz-mini">Functions from your concept <em lang="vi">Chức năng trong ý tưởng</em></p>
            <ul className="tz-fn">
              {FUNCTIONS.filter((f) => f.phase === p.n).map((f) => (
                <li key={f.n}>
                  <b>{f.n}</b>
                  <span>
                    {f.en}
                    <em lang="vi">{f.vi}</em>
                  </span>
                </li>
              ))}
            </ul>
            <p className="tz-mini">What you can show <em lang="vi">Có thể trình bày</em></p>
            <ul className="tz-shows">
              {p.shows.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            {i < PHASES.length - 1 ? (
              <span className="tz-flow" aria-hidden="true">
                <i />
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <p className="tz-hint">Blockchain and equity digitisation stay a research item, subject to feasibility and legal review, as in your concept. Blockchain và số hóa cổ phần vẫn là hạng mục nghiên cứu.</p>
    </div>
  );
}
