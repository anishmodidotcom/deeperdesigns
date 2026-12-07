// Sample data for the Taozone Phase 1 prototype. Every supplier, buyer,
// document, price and date here is made up. Nothing is a real company.

export type Cat = "coffee" | "cashew" | "rice" | "shrimp" | "furniture" | "garments";
export type Unit = "t" | "container" | "pcs";

export const CATS: Record<Cat, { en: string; vi: string; ar: string; unit: Unit }> = {
  coffee: { en: "Coffee", vi: "Cà phê", ar: "قهوة", unit: "t" },
  cashew: { en: "Cashew", vi: "Hạt điều", ar: "كاجو", unit: "t" },
  rice: { en: "Rice", vi: "Gạo", ar: "أرز", unit: "t" },
  shrimp: { en: "Seafood", vi: "Thủy sản", ar: "مأكولات بحرية", unit: "t" },
  furniture: { en: "Furniture", vi: "Nội thất", ar: "أثاث", unit: "container" },
  garments: { en: "Garments", vi: "May mặc", ar: "ملابس", unit: "pcs" },
};

export const UNIT_LABEL: Record<Unit, { en: string; vi: string; ar: string; enPlural: string }> = {
  t: { en: "ton", enPlural: "tons", vi: "tấn", ar: "طن" },
  container: { en: "container", enPlural: "containers", vi: "container", ar: "حاوية" },
  pcs: { en: "piece", enPlural: "pieces", vi: "chiếc", ar: "قطعة" },
};

export type Doc = { en: string; vi: string; status: "ok" | "soon"; note: string };

export type Supplier = {
  id: string;
  nameVi: string;
  nameEn: string;
  cat: Cat;
  province: string;
  productEn: string;
  productVi: string;
  specs: string[];
  // Minimum order and monthly capacity, in the category unit.
  moq: number;
  capacity: number;
  years: number;
  response: number; // typical hours to first reply
  certs: string[];
  halal: boolean;
  fsc: boolean;
  organic: boolean;
  // Sample price in USD per category unit.
  price: number;
  lead: number; // days from deposit to loading
  tier: "gold" | "silver";
  checks: { business: boolean; factory: boolean; docs: boolean };
  docs: Doc[];
  blurbEn: string;
  blurbVi: string;
};

const D = (en: string, vi: string, status: Doc["status"] = "ok", note = "Checked 12 Nov 2026"): Doc => ({ en, vi, status, note });

export const SUPPLIERS: Supplier[] = [
  {
    id: "tay-nguyen",
    nameVi: "Cà phê Tây Nguyên Xanh",
    nameEn: "Green Highlands Coffee",
    cat: "coffee",
    province: "Đắk Lắk",
    productEn: "Robusta green beans, screen 18",
    productVi: "Cà phê Robusta nhân xanh, sàng 18",
    specs: ["Robusta", "Screen 18", "Washed"],
    moq: 18,
    capacity: 400,
    years: 12,
    response: 4,
    certs: ["ISO 22000", "HACCP", "Halal"],
    halal: true,
    fsc: false,
    organic: false,
    price: 4050,
    lead: 21,
    tier: "gold",
    checks: { business: true, factory: true, docs: true },
    docs: [
      D("Business licence", "Giấy phép kinh doanh"),
      D("Export licence", "Giấy phép xuất khẩu"),
      D("Food safety certificate", "Giấy chứng nhận ATTP"),
      D("Halal certificate", "Chứng nhận Halal", "soon", "Renews in 30 days"),
      D("Lab test report", "Phiếu kiểm nghiệm"),
      D("Factory visit report", "Biên bản thăm nhà máy", "ok", "Visited 3 Oct 2026"),
    ],
    blurbEn: "Washed Robusta from the Central Highlands. Ships full 20ft containers.",
    blurbVi: "Robusta sơ chế ướt từ Tây Nguyên. Giao nguyên container 20ft.",
  },
  {
    id: "suong-mai",
    nameVi: "Cà phê Đà Lạt Sương Mai",
    nameEn: "Mist Valley Specialty Coffee",
    cat: "coffee",
    province: "Lâm Đồng",
    productEn: "Arabica, specialty grade",
    productVi: "Cà phê Arabica, hạng đặc sản",
    specs: ["Arabica", "Specialty", "Honey process"],
    moq: 2,
    capacity: 40,
    years: 7,
    response: 6,
    certs: ["HACCP", "Organic"],
    halal: false,
    fsc: false,
    organic: true,
    price: 8200,
    lead: 14,
    tier: "silver",
    checks: { business: true, factory: false, docs: true },
    docs: [
      D("Business licence", "Giấy phép kinh doanh"),
      D("Export licence", "Giấy phép xuất khẩu"),
      D("Organic certificate", "Chứng nhận hữu cơ"),
      D("Lab test report", "Phiếu kiểm nghiệm"),
    ],
    blurbEn: "Small lots of specialty Arabica for roasters and cafés.",
    blurbVi: "Lô nhỏ Arabica đặc sản cho nhà rang xay và quán cà phê.",
  },
  {
    id: "binh-phuoc",
    nameVi: "Hạt điều Bình Phước Vàng",
    nameEn: "Golden Phuoc Cashew",
    cat: "cashew",
    province: "Bình Phước",
    productEn: "Cashew kernels W320",
    productVi: "Nhân hạt điều W320",
    specs: ["W320", "W240", "Vacuum packed"],
    moq: 10,
    capacity: 300,
    years: 15,
    response: 3,
    certs: ["ISO 22000", "HACCP", "BRC", "Halal"],
    halal: true,
    fsc: false,
    organic: false,
    price: 7100,
    lead: 18,
    tier: "gold",
    checks: { business: true, factory: true, docs: true },
    docs: [
      D("Business licence", "Giấy phép kinh doanh"),
      D("Export licence", "Giấy phép xuất khẩu"),
      D("Food safety certificate", "Giấy chứng nhận ATTP"),
      D("Halal certificate", "Chứng nhận Halal"),
      D("Lab test report", "Phiếu kiểm nghiệm"),
      D("Factory visit report", "Biên bản thăm nhà máy", "ok", "Visited 19 Sep 2026"),
    ],
    blurbEn: "Large cashew processor, vacuum packed for the Gulf.",
    blurbVi: "Nhà chế biến điều quy mô lớn, đóng gói chân không cho thị trường vùng Vịnh.",
  },
  {
    id: "an-phat",
    nameVi: "Hạt điều Đồng Nai An Phát",
    nameEn: "An Phat Cashew Processing",
    cat: "cashew",
    province: "Đồng Nai",
    productEn: "Cashew kernels W240 and W180",
    productVi: "Nhân hạt điều W240 và W180",
    specs: ["W240", "W180", "Roasted option"],
    moq: 5,
    capacity: 150,
    years: 9,
    response: 5,
    certs: ["HACCP", "Halal"],
    halal: true,
    fsc: false,
    organic: false,
    price: 6800,
    lead: 16,
    tier: "silver",
    checks: { business: true, factory: false, docs: true },
    docs: [
      D("Business licence", "Giấy phép kinh doanh"),
      D("Export licence", "Giấy phép xuất khẩu"),
      D("Halal certificate", "Chứng nhận Halal"),
      D("Lab test report", "Phiếu kiểm nghiệm", "soon", "New report due next week"),
    ],
    blurbEn: "Mid-size cashew supplier with a roasted option.",
    blurbVi: "Nhà cung cấp điều quy mô vừa, có tùy chọn rang.",
  },
  {
    id: "sen-viet",
    nameVi: "Gạo Đồng Bằng Sen Việt",
    nameEn: "Lotus Delta Rice",
    cat: "rice",
    province: "Đồng Tháp",
    productEn: "Fragrant jasmine rice, 5% broken",
    productVi: "Gạo thơm Jasmine, tấm 5%",
    specs: ["Jasmine", "5% broken", "Long grain"],
    moq: 25,
    capacity: 2000,
    years: 18,
    response: 5,
    certs: ["ISO 22000", "HACCP", "Halal", "VietGAP"],
    halal: true,
    fsc: false,
    organic: false,
    price: 520,
    lead: 12,
    tier: "gold",
    checks: { business: true, factory: true, docs: true },
    docs: [
      D("Business licence", "Giấy phép kinh doanh"),
      D("Export licence", "Giấy phép xuất khẩu"),
      D("Food safety certificate", "Giấy chứng nhận ATTP"),
      D("Halal certificate", "Chứng nhận Halal"),
      D("Lab test report", "Phiếu kiểm nghiệm"),
      D("Mill visit report", "Biên bản thăm nhà máy xay", "ok", "Visited 27 Aug 2026"),
    ],
    blurbEn: "Mekong Delta rice mill with its own drying and storage.",
    blurbVi: "Nhà máy xay gạo đồng bằng sông Cửu Long, có kho sấy và kho chứa riêng.",
  },
  {
    id: "hai-nam",
    nameVi: "Tôm Cà Mau Mũi Nam",
    nameEn: "Southern Cape Shrimp",
    cat: "shrimp",
    province: "Cà Mau",
    productEn: "Frozen vannamei shrimp, HLSO",
    productVi: "Tôm thẻ chân trắng đông lạnh, HLSO",
    specs: ["Vannamei", "HLSO", "Cold chain"],
    moq: 10,
    capacity: 120,
    years: 11,
    response: 4,
    certs: ["HACCP", "BRC", "Halal"],
    halal: true,
    fsc: false,
    organic: false,
    price: 9800,
    lead: 15,
    tier: "gold",
    checks: { business: true, factory: true, docs: true },
    docs: [
      D("Business licence", "Giấy phép kinh doanh"),
      D("Export licence", "Giấy phép xuất khẩu"),
      D("Food safety certificate", "Giấy chứng nhận ATTP"),
      D("Halal certificate", "Chứng nhận Halal"),
      D("Cold chain log", "Nhật ký chuỗi lạnh"),
      D("Factory visit report", "Biên bản thăm nhà máy", "ok", "Visited 8 Oct 2026"),
    ],
    blurbEn: "Frozen shrimp with a temperature log for every shipment.",
    blurbVi: "Tôm đông lạnh, có nhật ký nhiệt độ cho từng lô hàng.",
  },
  {
    id: "go-viet",
    nameVi: "Nội thất Bình Dương Gỗ Việt",
    nameEn: "Viet Timber Furniture",
    cat: "furniture",
    province: "Bình Dương",
    productEn: "Dining sets and cabinets, rubberwood and teak",
    productVi: "Bộ bàn ăn và tủ, gỗ cao su và gỗ tếch",
    specs: ["Dining sets", "Rubberwood", "Teak"],
    moq: 1,
    capacity: 25,
    years: 14,
    response: 8,
    certs: ["FSC", "ISO 9001"],
    halal: false,
    fsc: true,
    organic: false,
    price: 14500,
    lead: 35,
    tier: "gold",
    checks: { business: true, factory: true, docs: true },
    docs: [
      D("Business licence", "Giấy phép kinh doanh"),
      D("Export licence", "Giấy phép xuất khẩu"),
      D("FSC certificate", "Chứng nhận FSC"),
      D("Timber origin record", "Hồ sơ nguồn gốc gỗ"),
      D("Factory visit report", "Biên bản thăm nhà máy", "ok", "Visited 14 Sep 2026"),
    ],
    blurbEn: "Furniture factory selling by the full container.",
    blurbVi: "Xưởng nội thất bán theo nguyên container.",
  },
  {
    id: "sai-gon-theu",
    nameVi: "May mặc Sài Gòn Thêu",
    nameEn: "Saigon Stitch Garments",
    cat: "garments",
    province: "TP. Hồ Chí Minh",
    productEn: "Knit polo shirts and staff uniforms",
    productVi: "Áo polo dệt kim và đồng phục nhân viên",
    specs: ["Polo", "Uniforms", "Embroidery"],
    moq: 3000,
    capacity: 150000,
    years: 10,
    response: 6,
    certs: ["OEKO-TEX", "ISO 9001"],
    halal: false,
    fsc: false,
    organic: false,
    price: 4.2,
    lead: 28,
    tier: "silver",
    checks: { business: true, factory: false, docs: true },
    docs: [
      D("Business licence", "Giấy phép kinh doanh"),
      D("Export licence", "Giấy phép xuất khẩu"),
      D("OEKO-TEX certificate", "Chứng nhận OEKO-TEX"),
      D("Sample approval record", "Biên bản duyệt hàng mẫu"),
    ],
    blurbEn: "Garment maker for company uniforms, with in-house embroidery.",
    blurbVi: "Xưởng may đồng phục công ty, có thêu tại xưởng.",
  },
];

export const BUYER = { name: "Al Noor Gulf Trading LLC", city: "Dubai", ar: "النور الخليج للتجارة" };

// The 8 stages of Taozone's trade workflow, as in the founders' concept deck.
export type Stage = {
  n: number;
  en: string;
  vi: string;
  actors: { en: string; vi: string; ar: string }[];
  actionEn: string;
  actionVi: string;
  docs: string[];
  phase: 1 | 2;
  day: string;
};

export const STAGES: Stage[] = [
  {
    n: 1,
    en: "Market research",
    vi: "Nghiên cứu thị trường",
    actors: [
      { en: "Buyer", vi: "Người mua", ar: "المشتري" },
      { en: "Taozone data", vi: "Dữ liệu Taozone", ar: "بيانات تاو زون" },
    ],
    actionEn: "The buyer checks price ranges and supplier regions before asking.",
    actionVi: "Người mua xem khung giá và vùng cung cấp trước khi gửi yêu cầu.",
    docs: ["Price range sheet"],
    phase: 1,
    day: "Day 0",
  },
  {
    n: 2,
    en: "Partner matching and verification",
    vi: "Kết nối và xác thực đối tác",
    actors: [
      { en: "Taozone AI", vi: "AI Taozone", ar: "ذكاء تاو زون" },
      { en: "Supplier", vi: "Nhà cung cấp", ar: "المورّد" },
    ],
    actionEn: "The request is translated and matched. The supplier's profile and documents are checked.",
    actionVi: "Yêu cầu được dịch và ghép cặp. Hồ sơ và chứng từ của nhà cung cấp được kiểm tra.",
    docs: ["Verified profile", "Fit score"],
    phase: 1,
    day: "Day 0",
  },
  {
    n: 3,
    en: "Negotiation and contracting",
    vi: "Đàm phán và ký hợp đồng",
    actors: [
      { en: "Buyer", vi: "Người mua", ar: "المشتري" },
      { en: "Supplier", vi: "Nhà cung cấp", ar: "المورّد" },
    ],
    actionEn: "Quote and replies in each side's language. Terms are agreed and the contract is signed.",
    actionVi: "Báo giá và trao đổi bằng ngôn ngữ của mỗi bên. Chốt điều khoản và ký hợp đồng.",
    docs: ["Quote", "Sales contract"],
    phase: 1,
    day: "Day 2",
  },
  {
    n: 4,
    en: "Payment arrangements and finance",
    vi: "Phương thức thanh toán và tài trợ",
    actors: [
      { en: "Buyer", vi: "Người mua", ar: "المشتري" },
      { en: "Bank", vi: "Ngân hàng", ar: "البنك" },
    ],
    actionEn: "Deposit paid. A letter of credit or trade finance is arranged with a partner bank.",
    actionVi: "Đặt cọc. Thư tín dụng hoặc tài trợ thương mại được thu xếp với ngân hàng đối tác.",
    docs: ["Deposit receipt", "Letter of credit draft"],
    phase: 2,
    day: "Day 4",
  },
  {
    n: 5,
    en: "Testing and certification",
    vi: "Kiểm nghiệm và chứng nhận",
    actors: [
      { en: "Inspection body", vi: "Đơn vị kiểm định", ar: "جهة الفحص" },
      { en: "Supplier", vi: "Nhà cung cấp", ar: "المورّد" },
    ],
    actionEn: "The lot is sampled and tested. Quality and Halal papers are added to the record.",
    actionVi: "Lấy mẫu và kiểm nghiệm lô hàng. Giấy chứng nhận chất lượng và Halal được thêm vào hồ sơ.",
    docs: ["Lab report", "Halal certificate"],
    phase: 2,
    day: "Day 14",
  },
  {
    n: 6,
    en: "Logistics and customs clearance",
    vi: "Logistics và thông quan",
    actors: [
      { en: "Freight forwarder", vi: "Đơn vị vận chuyển", ar: "شركة الشحن" },
      { en: "Customs brokers", vi: "Đại lý hải quan", ar: "المخلّص الجمركي" },
    ],
    actionEn: "Booking, loading and export clearance in Vietnam, then import clearance in the UAE.",
    actionVi: "Đặt tàu, đóng hàng và thông quan xuất khẩu tại Việt Nam, sau đó thông quan nhập khẩu tại UAE.",
    docs: ["Bill of lading", "Certificate of origin", "Customs declaration"],
    phase: 2,
    day: "Day 21",
  },
  {
    n: 7,
    en: "Delivery and settlement",
    vi: "Giao nhận và quyết toán",
    actors: [
      { en: "Buyer", vi: "Người mua", ar: "المشتري" },
      { en: "Bank", vi: "Ngân hàng", ar: "البنك" },
    ],
    actionEn: "Goods arrive and are signed for. The final payment is released to the supplier.",
    actionVi: "Hàng đến nơi và được ký nhận. Khoản thanh toán cuối được chuyển cho nhà cung cấp.",
    docs: ["Delivery note", "Final payment"],
    phase: 2,
    day: "Day 40",
  },
  {
    n: 8,
    en: "After-sales and dispute support",
    vi: "Hậu mãi và hỗ trợ tranh chấp",
    actors: [
      { en: "Taozone support", vi: "Hỗ trợ Taozone", ar: "دعم تاو زون" },
      { en: "Buyer and supplier", vi: "Người mua và nhà cung cấp", ar: "المشتري والمورّد" },
    ],
    actionEn: "Feedback is recorded. If there is a claim, both sides work from the same record.",
    actionVi: "Ghi nhận phản hồi. Nếu có khiếu nại, hai bên cùng làm việc trên một hồ sơ.",
    docs: ["Feedback", "Claim window"],
    phase: 2,
    day: "Day 55",
  },
];

// The 12 core business functions in the deck, and which phase builds each.
export const FUNCTIONS: { n: string; en: string; vi: string; phase: 1 | 2 | 3 }[] = [
  { n: "01", en: "Core platform and accounts", vi: "Nền tảng lõi và tài khoản", phase: 1 },
  { n: "02", en: "Business verification and profiles", vi: "Xác thực và hồ sơ doanh nghiệp", phase: 1 },
  { n: "03", en: "B2B supply and demand matching", vi: "Kết nối cung cầu B2B", phase: 1 },
  { n: "11", en: "AI, multilingual and automation", vi: "AI, đa ngôn ngữ và tự động hóa", phase: 1 },
  { n: "12", en: "Ecosystem governance and security", vi: "Quản trị hệ sinh thái và bảo mật", phase: 1 },
  { n: "04", en: "Transactions and trade documents", vi: "Giao dịch và chứng từ xuất nhập khẩu", phase: 2 },
  { n: "05", en: "Logistics and trade services", vi: "Logistics và dịch vụ thương mại", phase: 2 },
  { n: "06", en: "Banking and trade finance", vi: "Ngân hàng và tài chính thương mại", phase: 2 },
  { n: "10", en: "Risk, insurance and dispute resolution", vi: "Quản trị rủi ro, bảo hiểm và tranh chấp", phase: 2 },
  { n: "07", en: "Government, policy and standards", vi: "Chính phủ, chính sách và tiêu chuẩn", phase: 3 },
  { n: "08", en: "Market data and intelligence", vi: "Dữ liệu và phân tích thị trường", phase: 3 },
  { n: "09", en: "Trade promotion and events", vi: "Xúc tiến thương mại và sự kiện", phase: 3 },
];
