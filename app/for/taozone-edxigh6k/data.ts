// Sample data for the Taozone prototype. Every supplier, capacity, shipment
// count and trade record here is invented for the demo. Supplier names are
// fictional. Certification schemes, Incoterms, ports and provinces are real
// public terms and places. No prices appear anywhere.

export type Bi = { en: string; vi: string };
export type Tri = { en: string; vi: string; ar: string };

export type CategoryId =
  | "coffee"
  | "cashew"
  | "rice"
  | "seafood"
  | "pepper"
  | "furniture"
  | "garments"
  | "dragonfruit";

export type Category = {
  id: CategoryId;
  name: Tri;
  unit: Tri;
  packaging: Tri;
  leadWeeks: number;
  keywords: string[];
};

export const CATEGORIES: Category[] = [
  {
    id: "coffee",
    name: { en: "Coffee", vi: "Cà phê", ar: "القهوة" },
    unit: { en: "tonnes", vi: "tấn", ar: "طن" },
    packaging: {
      en: "60 kg jute bags with inner liner",
      vi: "Bao đay 60 kg có lớp lót trong",
      ar: "أكياس جوت 60 كغ مع بطانة داخلية",
    },
    leadWeeks: 4,
    keywords: ["coffee", "robusta", "arabica", "cà phê", "ca phe", "قهوة", "القهوة", "بن"],
  },
  {
    id: "cashew",
    name: { en: "Cashew", vi: "Hạt điều", ar: "الكاجو" },
    unit: { en: "tonnes", vi: "tấn", ar: "طن" },
    packaging: {
      en: "Vacuum tins, 2 x 11.34 kg per carton",
      vi: "Thùng thiếc hút chân không, 2 x 11,34 kg mỗi thùng",
      ar: "علب مفرغة الهواء، 2 × 11.34 كغ لكل كرتون",
    },
    leadWeeks: 3,
    keywords: ["cashew", "cashews", "hạt điều", "hat dieu", "كاجو", "الكاجو"],
  },
  {
    id: "rice",
    name: { en: "Rice", vi: "Gạo", ar: "الأرز" },
    unit: { en: "tonnes", vi: "tấn", ar: "طن" },
    packaging: {
      en: "PP bags, 5 kg and 25 kg, buyer's label",
      vi: "Bao PP 5 kg và 25 kg, nhãn của người mua",
      ar: "أكياس بولي بروبيلين 5 و25 كغ بعلامة المشتري",
    },
    leadWeeks: 3,
    keywords: ["rice", "jasmine", "gạo", "gao", "أرز", "الأرز", "ارز"],
  },
  {
    id: "seafood",
    name: { en: "Seafood", vi: "Thủy sản", ar: "المأكولات البحرية" },
    unit: { en: "tonnes", vi: "tấn", ar: "طن" },
    packaging: {
      en: "IQF, 1 kg bags, 10 kg master cartons, reefer container",
      vi: "IQF, túi 1 kg, thùng 10 kg, container lạnh",
      ar: "تجميد فردي سريع، أكياس 1 كغ، كراتين 10 كغ، حاوية مبردة",
    },
    leadWeeks: 5,
    keywords: [
      "seafood",
      "shrimp",
      "prawn",
      "pangasius",
      "fish",
      "thủy sản",
      "tôm",
      "cá tra",
      "روبيان",
      "جمبري",
      "سمك",
      "أسماك",
      "مأكولات بحرية",
    ],
  },
  {
    id: "pepper",
    name: { en: "Pepper", vi: "Hồ tiêu", ar: "الفلفل" },
    unit: { en: "tonnes", vi: "tấn", ar: "طن" },
    packaging: {
      en: "25 kg PP bags, steam sterilised on request",
      vi: "Bao PP 25 kg, tiệt trùng hơi nước theo yêu cầu",
      ar: "أكياس 25 كغ، تعقيم بالبخار عند الطلب",
    },
    leadWeeks: 3,
    keywords: ["pepper", "spice", "spices", "hồ tiêu", "tiêu", "فلفل", "الفلفل", "بهارات", "توابل"],
  },
  {
    id: "furniture",
    name: { en: "Furniture", vi: "Đồ gỗ nội thất", ar: "الأثاث" },
    unit: { en: "containers", vi: "container", ar: "حاوية" },
    packaging: {
      en: "Flat packed, corner protected, 40 ft HC container",
      vi: "Đóng gói phẳng, bọc góc, container 40 ft HC",
      ar: "تعبئة مسطحة مع حماية الزوايا، حاوية 40 قدماً",
    },
    leadWeeks: 8,
    keywords: ["furniture", "chair", "chairs", "table", "tables", "wood", "nội thất", "đồ gỗ", "أثاث", "الأثاث", "كراسي"],
  },
  {
    id: "garments",
    name: { en: "Garments", vi: "Dệt may", ar: "الملابس" },
    unit: { en: "pieces", vi: "chiếc", ar: "قطعة" },
    packaging: {
      en: "Polybag per piece, size ratio cartons",
      vi: "Túi nylon từng chiếc, thùng theo tỷ lệ size",
      ar: "كيس لكل قطعة، كراتين حسب نسب المقاسات",
    },
    leadWeeks: 7,
    keywords: [
      "garment",
      "garments",
      "uniform",
      "uniforms",
      "shirt",
      "shirts",
      "apparel",
      "clothing",
      "workwear",
      "dệt may",
      "quần áo",
      "ملابس",
      "الملابس",
      "زي",
      "قمصان",
    ],
  },
  {
    id: "dragonfruit",
    name: { en: "Dragon fruit", vi: "Thanh long", ar: "فاكهة التنين" },
    unit: { en: "tonnes", vi: "tấn", ar: "طن" },
    packaging: {
      en: "4.5 kg cartons, graded, reefer at 5°C",
      vi: "Thùng 4,5 kg, phân loại, container lạnh 5°C",
      ar: "كراتين 4.5 كغ، مصنفة، حاوية مبردة عند 5 درجات",
    },
    leadWeeks: 2,
    keywords: ["dragon fruit", "dragonfruit", "pitaya", "fruit", "fruits", "thanh long", "trái cây", "فاكهة التنين", "فاكهة", "فواكه"],
  },
];

export const CATEGORY_BY_ID = Object.fromEntries(CATEGORIES.map((c) => [c.id, c])) as Record<CategoryId, Category>;

export type Check = { label: Bi; date: string };

export type Supplier = {
  id: string;
  name: string;
  nameEn: string;
  category: CategoryId;
  province: string;
  port: string;
  products: Bi;
  capacity: Bi;
  capacityPerMonth: number;
  founded: number;
  certificates: string[];
  halal: boolean;
  organic: boolean;
  gulfShipments: number;
  totalShipments: number;
  markets: string[];
  // Secondary lines, with how close each is to a core line (0 to 1).
  alsoSupplies: Partial<Record<CategoryId, number>>;
  secondaryNote?: Bi;
  checks: Check[];
  history: { year: number; shipments: number }[];
};

const STANDARD_CHECKS = (onsite: string): Check[] => [
  { label: { en: "Business licence verified", vi: "Đã xác thực giấy phép kinh doanh" }, date: "Sample" },
  { label: { en: "Factory visit completed", vi: "Đã thẩm định nhà máy" }, date: onsite },
  { label: { en: "Export records checked", vi: "Đã kiểm tra hồ sơ xuất khẩu" }, date: "Sample" },
  { label: { en: "Certificates validated", vi: "Đã đối chiếu chứng nhận" }, date: "Sample" },
];

export const SUPPLIERS: Supplier[] = [
  {
    id: "suong-mai",
    name: "Sương Mai Coffee Export",
    nameEn: "Suong Mai Coffee Export",
    category: "coffee",
    province: "Đắk Lắk",
    port: "Cát Lái",
    products: {
      en: "Robusta grade 1, washed arabica, roasted beans",
      vi: "Robusta loại 1, arabica chế biến ướt, cà phê rang",
    },
    capacity: { en: "600 tonnes per month", vi: "600 tấn mỗi tháng" },
    capacityPerMonth: 600,
    founded: 2009,
    certificates: ["HACCP", "ISO 22000", "Rainforest Alliance", "Halal"],
    halal: true,
    organic: false,
    gulfShipments: 38,
    totalShipments: 214,
    markets: ["UAE", "Saudi Arabia", "Germany", "Japan"],
    alsoSupplies: { pepper: 0.35 },
    secondaryNote: { en: "Coffee is the core line", vi: "Cà phê là ngành hàng chính" },
    checks: STANDARD_CHECKS("On site"),
    history: [
      { year: 2022, shipments: 41 },
      { year: 2023, shipments: 52 },
      { year: 2024, shipments: 57 },
      { year: 2025, shipments: 64 },
    ],
  },
  {
    id: "hat-vang",
    name: "Hạt Vàng Phước Long Cashew",
    nameEn: "Hat Vang Phuoc Long Cashew",
    category: "cashew",
    province: "Bình Phước",
    port: "Cát Lái",
    products: {
      en: "W240 and W320 kernels, roasted and salted cashew",
      vi: "Nhân điều W240 và W320, điều rang muối",
    },
    capacity: { en: "450 tonnes per month", vi: "450 tấn mỗi tháng" },
    capacityPerMonth: 450,
    founded: 2006,
    certificates: ["BRCGS", "HACCP", "ISO 22000", "Halal", "Organic (EU)"],
    halal: true,
    organic: true,
    gulfShipments: 61,
    totalShipments: 305,
    markets: ["UAE", "Saudi Arabia", "Qatar", "Netherlands"],
    alsoSupplies: { dragonfruit: 0.3 },
    checks: STANDARD_CHECKS("On site"),
    history: [
      { year: 2022, shipments: 58 },
      { year: 2023, shipments: 71 },
      { year: 2024, shipments: 83 },
      { year: 2025, shipments: 93 },
    ],
  },
  {
    id: "lua-thom",
    name: "Lúa Thơm Cửu Long Rice",
    nameEn: "Lua Thom Cuu Long Rice",
    category: "rice",
    province: "An Giang",
    port: "Cát Lái",
    products: {
      en: "Jasmine rice, fragrant long grain, 5% broken white rice",
      vi: "Gạo jasmine, gạo thơm hạt dài, gạo trắng 5% tấm",
    },
    capacity: { en: "5,000 tonnes per month", vi: "5.000 tấn mỗi tháng" },
    capacityPerMonth: 5000,
    founded: 2001,
    certificates: ["HACCP", "ISO 22000", "Halal", "GlobalG.A.P."],
    halal: true,
    organic: false,
    gulfShipments: 47,
    totalShipments: 420,
    markets: ["UAE", "Oman", "Philippines", "Ghana"],
    alsoSupplies: {},
    checks: STANDARD_CHECKS("On site"),
    history: [
      { year: 2022, shipments: 88 },
      { year: 2023, shipments: 101 },
      { year: 2024, shipments: 112 },
      { year: 2025, shipments: 119 },
    ],
  },
  {
    id: "bien-ngoc",
    name: "Biển Ngọc Cà Mau Seafood",
    nameEn: "Bien Ngoc Ca Mau Seafood",
    category: "seafood",
    province: "Cà Mau",
    port: "Cát Lái",
    products: {
      en: "IQF black tiger and vannamei shrimp, pangasius fillet",
      vi: "Tôm sú và tôm thẻ IQF, phi lê cá tra",
    },
    capacity: { en: "380 tonnes per month", vi: "380 tấn mỗi tháng" },
    capacityPerMonth: 380,
    founded: 2004,
    certificates: ["BRCGS", "ASC", "HACCP", "Halal"],
    halal: true,
    organic: false,
    gulfShipments: 29,
    totalShipments: 260,
    markets: ["UAE", "Kuwait", "Japan", "Australia"],
    alsoSupplies: {},
    checks: STANDARD_CHECKS("On site"),
    history: [
      { year: 2022, shipments: 55 },
      { year: 2023, shipments: 62 },
      { year: 2024, shipments: 68 },
      { year: 2025, shipments: 75 },
    ],
  },
  {
    id: "tieu-do",
    name: "Tiêu Đỏ Chư Sê Spices",
    nameEn: "Tieu Do Chu Se Spices",
    category: "pepper",
    province: "Gia Lai",
    port: "Cát Lái",
    products: {
      en: "Black pepper 550 g/l, white pepper, cinnamon, star anise",
      vi: "Tiêu đen 550 g/l, tiêu trắng, quế, hoa hồi",
    },
    capacity: { en: "300 tonnes per month", vi: "300 tấn mỗi tháng" },
    capacityPerMonth: 300,
    founded: 2011,
    certificates: ["HACCP", "ISO 22000", "Halal", "Organic (EU)"],
    halal: true,
    organic: true,
    gulfShipments: 44,
    totalShipments: 188,
    markets: ["UAE", "Egypt", "India", "Germany"],
    alsoSupplies: { coffee: 0.6, cashew: 0.55 },
    secondaryNote: {
      en: "Trades robusta and cashew kernels as secondary lines",
      vi: "Kinh doanh thêm robusta và nhân điều như ngành hàng phụ",
    },
    checks: STANDARD_CHECKS("On site"),
    history: [
      { year: 2022, shipments: 36 },
      { year: 2023, shipments: 44 },
      { year: 2024, shipments: 51 },
      { year: 2025, shipments: 57 },
    ],
  },
  {
    id: "moc-an",
    name: "Mộc An Bình Dương Furniture",
    nameEn: "Moc An Binh Duong Furniture",
    category: "furniture",
    province: "Bình Dương",
    port: "Cát Lái",
    products: {
      en: "Acacia and teak outdoor sets, hotel casegoods, rattan pieces",
      vi: "Bàn ghế ngoài trời gỗ keo và gỗ tếch, nội thất khách sạn, hàng mây",
    },
    capacity: { en: "45 containers per month", vi: "45 container mỗi tháng" },
    capacityPerMonth: 45,
    founded: 2008,
    certificates: ["FSC", "ISO 9001", "BSCI"],
    halal: false,
    organic: false,
    gulfShipments: 22,
    totalShipments: 240,
    markets: ["UAE", "Qatar", "United States", "France"],
    alsoSupplies: { garments: 0.25 },
    secondaryNote: { en: "Soft furnishings sourced through partner workshops", vi: "Hàng vải nội thất qua xưởng đối tác" },
    checks: STANDARD_CHECKS("On site"),
    history: [
      { year: 2022, shipments: 49 },
      { year: 2023, shipments: 58 },
      { year: 2024, shipments: 63 },
      { year: 2025, shipments: 70 },
    ],
  },
  {
    id: "kim-chi",
    name: "Kim Chỉ Nam Định Garments",
    nameEn: "Kim Chi Nam Dinh Garments",
    category: "garments",
    province: "Nam Định",
    port: "Hải Phòng",
    products: {
      en: "Knitwear, uniforms and workwear, private label",
      vi: "Hàng dệt kim, đồng phục và đồ bảo hộ, nhãn riêng",
    },
    capacity: { en: "280,000 pieces per month", vi: "280.000 chiếc mỗi tháng" },
    capacityPerMonth: 280000,
    founded: 2003,
    certificates: ["WRAP", "BSCI", "OEKO-TEX Standard 100", "ISO 9001"],
    halal: false,
    organic: false,
    gulfShipments: 31,
    totalShipments: 350,
    markets: ["UAE", "Saudi Arabia", "South Korea", "Spain"],
    alsoSupplies: { furniture: 0.2 },
    secondaryNote: { en: "Home textiles available on request", vi: "Có hàng vải gia dụng theo yêu cầu" },
    checks: STANDARD_CHECKS("On site"),
    history: [
      { year: 2022, shipments: 72 },
      { year: 2023, shipments: 84 },
      { year: 2024, shipments: 93 },
      { year: 2025, shipments: 101 },
    ],
  },
  {
    id: "thanh-long",
    name: "Thanh Long Hàm Thuận Fresh",
    nameEn: "Thanh Long Ham Thuan Fresh",
    category: "dragonfruit",
    province: "Bình Thuận",
    port: "Cát Lái",
    products: {
      en: "Fresh white and red flesh dragon fruit, mango, pomelo, dried fruit",
      vi: "Thanh long ruột trắng và ruột đỏ, xoài, bưởi, trái cây sấy",
    },
    capacity: { en: "900 tonnes per month", vi: "900 tấn mỗi tháng" },
    capacityPerMonth: 900,
    founded: 2013,
    certificates: ["GlobalG.A.P.", "HACCP", "VietGAP", "Halal"],
    halal: true,
    organic: false,
    gulfShipments: 53,
    totalShipments: 230,
    markets: ["UAE", "Bahrain", "China", "Singapore"],
    alsoSupplies: { cashew: 0.4, rice: 0.2 },
    secondaryNote: { en: "Dried fruit and nut mixes as a secondary line", vi: "Trái cây sấy và hạt hỗn hợp là ngành hàng phụ" },
    checks: STANDARD_CHECKS("On site"),
    history: [
      { year: 2022, shipments: 44 },
      { year: 2023, shipments: 55 },
      { year: 2024, shipments: 62 },
      { year: 2025, shipments: 69 },
    ],
  },
];

export const GULF_PORTS: { key: string; name: Tri; keywords: string[] }[] = [
  {
    key: "jebel-ali",
    name: { en: "Jebel Ali, Dubai", vi: "cảng Jebel Ali, Dubai", ar: "ميناء جبل علي، دبي" },
    keywords: ["jebel ali", "dubai", "جبل علي", "دبي"],
  },
  {
    key: "khalifa",
    name: { en: "Khalifa Port, Abu Dhabi", vi: "cảng Khalifa, Abu Dhabi", ar: "ميناء خليفة، أبوظبي" },
    keywords: ["khalifa", "abu dhabi", "خليفة", "أبوظبي", "ابوظبي"],
  },
  {
    key: "dammam",
    name: { en: "Dammam, Saudi Arabia", vi: "cảng Dammam, Ả Rập Xê Út", ar: "ميناء الدمام، السعودية" },
    keywords: ["dammam", "الدمام"],
  },
  {
    key: "jeddah",
    name: { en: "Jeddah, Saudi Arabia", vi: "cảng Jeddah, Ả Rập Xê Út", ar: "ميناء جدة، السعودية" },
    keywords: ["jeddah", "جدة"],
  },
  {
    key: "hamad",
    name: { en: "Hamad Port, Qatar", vi: "cảng Hamad, Qatar", ar: "ميناء حمد، قطر" },
    keywords: ["hamad", "doha", "qatar", "حمد", "الدوحة", "قطر"],
  },
];

export type SampleRequest = { id: string; lang: "en" | "ar"; label: string; text: string; vi: string };

// Hand written requests with hand written Vietnamese. Typed requests get a
// Vietnamese brief composed from the fields the matcher reads.
export const SAMPLE_REQUESTS: SampleRequest[] = [
  {
    id: "cashew-ar",
    lang: "ar",
    label: "العربية · الكاجو",
    text: "نبحث عن 40 طناً من الكاجو المحمص بشهادة حلال، التسليم إلى ميناء جبل علي خلال 6 أسابيع.",
    vi: "Chúng tôi cần mua 40 tấn hạt điều rang, có chứng nhận Halal, giao đến cảng Jebel Ali trong vòng 6 tuần.",
  },
  {
    id: "coffee-en",
    lang: "en",
    label: "English · Coffee",
    text: "Looking for 120 tonnes of robusta coffee, halal certified, delivered to Jebel Ali within 8 weeks.",
    vi: "Chúng tôi cần mua 120 tấn cà phê robusta, có chứng nhận Halal, giao đến cảng Jebel Ali trong vòng 8 tuần.",
  },
  {
    id: "seafood-en",
    lang: "en",
    label: "English · Seafood",
    text: "We need 25 tonnes of frozen vannamei shrimp for hotels in Abu Dhabi, halal, monthly shipments.",
    vi: "Chúng tôi cần 25 tấn tôm thẻ đông lạnh cho khách sạn tại Abu Dhabi, có chứng nhận Halal, giao hàng hằng tháng.",
  },
  {
    id: "garments-ar",
    lang: "ar",
    label: "العربية · الملابس",
    text: "نحتاج إلى 20000 قطعة من الزي الموحد للعمال، التسليم إلى ميناء الدمام خلال 10 أسابيع.",
    vi: "Chúng tôi cần 20.000 chiếc đồng phục công nhân, giao đến cảng Dammam trong vòng 10 tuần.",
  },
];

export type ActorId = "seller" | "buyer" | "freight" | "customs" | "bank" | "inspector";

export const ACTORS: Record<ActorId, Tri> = {
  seller: { en: "Seller", vi: "Người bán", ar: "البائع" },
  buyer: { en: "Buyer", vi: "Người mua", ar: "المشتري" },
  freight: { en: "Freight", vi: "Vận chuyển", ar: "الشحن" },
  customs: { en: "Customs", vi: "Hải quan", ar: "الجمارك" },
  bank: { en: "Bank", vi: "Ngân hàng", ar: "البنك" },
  inspector: { en: "Inspector", vi: "Kiểm định", ar: "المفتش" },
};

export type Stage = {
  n: number;
  name: Bi;
  actors: ActorId[];
  phase: 1 | 2;
  events: { who: ActorId | "taozone"; text: Bi }[];
  documents: Bi[];
  position: number; // 0 to 1 along the Vietnam to Gulf route
};

// The eight stages and their Vietnamese names are taken from the concept
// deck, slide 7. Events and documents are sample content.
export const STAGES: Stage[] = [
  {
    n: 1,
    name: { en: "Market research", vi: "Nghiên cứu thị trường" },
    actors: ["buyer", "seller"],
    phase: 1,
    position: 0.02,
    events: [
      { who: "buyer", text: { en: "Posts a request for the Gulf market", vi: "Đăng yêu cầu mua cho thị trường vùng Vịnh" } },
      { who: "taozone", text: { en: "Shows demand and required standards for the product", vi: "Hiển thị nhu cầu và tiêu chuẩn bắt buộc của sản phẩm" } },
    ],
    documents: [{ en: "Buyer request", vi: "Yêu cầu mua hàng" }],
  },
  {
    n: 2,
    name: { en: "Partner matching & verification", vi: "Kết nối & xác thực đối tác" },
    actors: ["seller", "buyer", "inspector"],
    phase: 1,
    position: 0.06,
    events: [
      { who: "taozone", text: { en: "Matches three verified suppliers with reasons", vi: "Ghép ba nhà cung cấp đã xác thực, kèm lý do" } },
      { who: "inspector", text: { en: "Confirms licence, factory visit and certificates", vi: "Xác nhận giấy phép, thẩm định nhà máy và chứng nhận" } },
    ],
    documents: [
      { en: "Verified supplier profile", vi: "Hồ sơ nhà cung cấp đã xác thực" },
      { en: "Match report", vi: "Báo cáo ghép nối" },
    ],
  },
  {
    n: 3,
    name: { en: "Negotiation & contracting", vi: "Đàm phán & ký hợp đồng" },
    actors: ["seller", "buyer"],
    phase: 1,
    position: 0.1,
    events: [
      { who: "seller", text: { en: "Sends the quote in Vietnamese", vi: "Gửi báo giá bằng tiếng Việt" } },
      { who: "buyer", text: { en: "Reads it in English or Arabic and accepts the terms", vi: "Đọc bằng tiếng Anh hoặc tiếng Ả Rập và chấp nhận điều khoản" } },
    ],
    documents: [
      { en: "Quote, three languages", vi: "Báo giá, ba ngôn ngữ" },
      { en: "Sales contract", vi: "Hợp đồng mua bán" },
    ],
  },
  {
    n: 4,
    name: { en: "Payment arrangements & finance", vi: "Phương thức thanh toán & tài trợ" },
    actors: ["bank", "buyer", "seller"],
    phase: 2,
    position: 0.14,
    events: [
      { who: "bank", text: { en: "Buyer's bank issues the letter of credit", vi: "Ngân hàng của người mua phát hành thư tín dụng" } },
      { who: "bank", text: { en: "Seller's bank advises it to the seller", vi: "Ngân hàng của người bán thông báo cho người bán" } },
    ],
    documents: [{ en: "Letter of credit", vi: "Thư tín dụng (L/C)" }],
  },
  {
    n: 5,
    name: { en: "Testing & certification", vi: "Kiểm nghiệm & chứng nhận" },
    actors: ["inspector", "seller"],
    phase: 2,
    position: 0.2,
    events: [
      { who: "inspector", text: { en: "Samples the lot and uploads the lab result", vi: "Lấy mẫu lô hàng và tải kết quả kiểm nghiệm" } },
      { who: "seller", text: { en: "Attaches Halal and origin certificates", vi: "Đính kèm chứng nhận Halal và xuất xứ" } },
    ],
    documents: [
      { en: "Certificate of analysis", vi: "Phiếu kết quả kiểm nghiệm" },
      { en: "Halal certificate", vi: "Chứng nhận Halal" },
      { en: "Certificate of origin", vi: "Giấy chứng nhận xuất xứ (C/O)" },
    ],
  },
  {
    n: 6,
    name: { en: "Logistics & customs clearance", vi: "Logistics & thông quan" },
    actors: ["freight", "customs"],
    phase: 2,
    position: 0.62,
    events: [
      { who: "freight", text: { en: "Books the container and loads at the Vietnam port", vi: "Đặt container và xếp hàng tại cảng Việt Nam" } },
      { who: "customs", text: { en: "Export cleared in Vietnam, import declared in the Gulf", vi: "Thông quan xuất khẩu tại Việt Nam, khai báo nhập khẩu tại vùng Vịnh" } },
    ],
    documents: [
      { en: "Bill of lading", vi: "Vận đơn (B/L)" },
      { en: "Packing list", vi: "Phiếu đóng gói" },
      { en: "Customs declaration", vi: "Tờ khai hải quan" },
    ],
  },
  {
    n: 7,
    name: { en: "Delivery & settlement", vi: "Giao nhận & quyết toán" },
    actors: ["buyer", "bank", "freight"],
    phase: 2,
    position: 0.98,
    events: [
      { who: "freight", text: { en: "Delivers to the buyer's warehouse", vi: "Giao hàng đến kho của người mua" } },
      { who: "bank", text: { en: "Documents match, payment released to the seller", vi: "Chứng từ hợp lệ, thanh toán cho người bán" } },
    ],
    documents: [
      { en: "Delivery receipt", vi: "Biên bản giao nhận" },
      { en: "Settlement confirmation", vi: "Xác nhận quyết toán" },
    ],
  },
  {
    n: 8,
    name: { en: "After-sales & dispute support", vi: "Hậu mãi & hỗ trợ tranh chấp" },
    actors: ["buyer", "seller"],
    phase: 2,
    position: 1,
    events: [
      { who: "buyer", text: { en: "Rates the supplier and reorders from the same record", vi: "Đánh giá nhà cung cấp và đặt lại từ cùng hồ sơ" } },
      { who: "taozone", text: { en: "Keeps the full record ready if a claim is raised", vi: "Lưu toàn bộ hồ sơ, sẵn sàng khi có khiếu nại" } },
    ],
    documents: [{ en: "Buyer review", vi: "Đánh giá của người mua" }],
  },
];

export type Stakeholder = { n: string; name: Bi; does: Bi; sees: Bi; icon: string };

// The nine groups and their Vietnamese names are from the deck, slide 3.
export const STAKEHOLDERS: Stakeholder[] = [
  {
    n: "01",
    icon: "factory",
    name: { en: "Sellers & manufacturers", vi: "Người bán & nhà sản xuất" },
    does: { en: "List products, answer requests, send quotes in Vietnamese.", vi: "Đăng sản phẩm, trả lời yêu cầu, gửi báo giá bằng tiếng Việt." },
    sees: { en: "Their own profile, requests matched to them, their trades.", vi: "Hồ sơ của mình, yêu cầu được ghép, các giao dịch của mình." },
  },
  {
    n: "02",
    icon: "cart",
    name: { en: "Buyers & distributors", vi: "Người mua & nhà phân phối" },
    does: { en: "Post requests in English or Arabic, compare verified suppliers.", vi: "Đăng yêu cầu bằng tiếng Anh hoặc tiếng Ả Rập, so sánh nhà cung cấp đã xác thực." },
    sees: { en: "Matched suppliers, translated quotes, every stage of their trade.", vi: "Nhà cung cấp phù hợp, báo giá đã dịch, từng giai đoạn giao dịch." },
  },
  {
    n: "03",
    icon: "ship",
    name: { en: "Freight & logistics providers", vi: "Đơn vị vận chuyển & logistics" },
    does: { en: "Book space, update shipment status on the record.", vi: "Đặt chỗ, cập nhật trạng thái lô hàng trên hồ sơ." },
    sees: { en: "Cargo details and shipping documents only.", vi: "Chỉ thông tin hàng hóa và chứng từ vận tải." },
  },
  {
    n: "04",
    icon: "crane",
    name: { en: "Ports, terminals & warehouses", vi: "Cảng, bến bãi & kho hàng" },
    does: { en: "Confirm gate in, loading, discharge and storage.", vi: "Xác nhận vào cổng, xếp dỡ và lưu kho." },
    sees: { en: "Container and handling details only.", vi: "Chỉ thông tin container và xếp dỡ." },
  },
  {
    n: "05",
    icon: "stamp",
    name: { en: "Import-export & customs services", vi: "Dịch vụ xuất nhập khẩu & hải quan" },
    does: { en: "Prepare declarations from documents already on the record.", vi: "Lập tờ khai từ chứng từ đã có trên hồ sơ." },
    sees: { en: "Trade documents needed for clearance.", vi: "Chứng từ cần cho thông quan." },
  },
  {
    n: "06",
    icon: "flask",
    name: { en: "Testing, inspection & certification", vi: "Kiểm nghiệm, kiểm định & chứng nhận" },
    does: { en: "Verify suppliers, upload lab results and certificates.", vi: "Xác thực nhà cung cấp, tải kết quả kiểm nghiệm và chứng nhận." },
    sees: { en: "Product specification and the lot under test.", vi: "Quy cách sản phẩm và lô hàng đang kiểm." },
  },
  {
    n: "07",
    icon: "bank",
    name: { en: "Banks & trade finance providers", vi: "Ngân hàng & tài trợ thương mại" },
    does: { en: "Issue and advise payment instruments, release on matching documents.", vi: "Phát hành và thông báo công cụ thanh toán, giải ngân khi chứng từ hợp lệ." },
    sees: { en: "Contract and the documents their instrument depends on.", vi: "Hợp đồng và chứng từ liên quan đến công cụ thanh toán." },
  },
  {
    n: "08",
    icon: "pillar",
    name: { en: "Authorities & trade organizations", vi: "Cơ quan nhà nước & tổ chức xúc tiến" },
    does: { en: "Publish standards, support promotion and trade events.", vi: "Công bố tiêu chuẩn, hỗ trợ xúc tiến và sự kiện thương mại." },
    sees: { en: "Aggregate trade data, by agreement.", vi: "Dữ liệu thương mại tổng hợp, theo thỏa thuận." },
  },
  {
    n: "09",
    icon: "shield",
    name: { en: "Insurers & legal service providers", vi: "Bảo hiểm & dịch vụ pháp lý" },
    does: { en: "Cover the cargo, support contracts and disputes.", vi: "Bảo hiểm hàng hóa, hỗ trợ hợp đồng và tranh chấp." },
    sees: { en: "The insured shipment and the contract, when invited.", vi: "Lô hàng được bảo hiểm và hợp đồng, khi được mời." },
  },
];

export type Fn = { n: string; name: Bi; phase: 1 | 2 | 3 };

// The twelve functions and their Vietnamese names are from the deck,
// slides 5 and 6. The phase each sits in is our proposal.
export const FUNCTIONS: Fn[] = [
  { n: "01", phase: 1, name: { en: "Core platform & accounts", vi: "Nền tảng lõi & tài khoản" } },
  { n: "02", phase: 1, name: { en: "Business verification & profiles", vi: "Xác thực & hồ sơ doanh nghiệp" } },
  { n: "03", phase: 1, name: { en: "B2B supply & demand matching", vi: "Kết nối cung – cầu B2B" } },
  { n: "04", phase: 2, name: { en: "Transactions & trade documents", vi: "Giao dịch & chứng từ xuất nhập khẩu" } },
  { n: "05", phase: 2, name: { en: "Logistics & trade services", vi: "Logistics & dịch vụ thương mại" } },
  { n: "06", phase: 2, name: { en: "Banking & trade finance", vi: "Ngân hàng & tài chính thương mại" } },
  { n: "07", phase: 3, name: { en: "Government, policy & standards", vi: "Chính phủ, chính sách & tiêu chuẩn" } },
  { n: "08", phase: 3, name: { en: "Market data & intelligence", vi: "Dữ liệu & phân tích thị trường" } },
  { n: "09", phase: 3, name: { en: "Trade promotion & events", vi: "Xúc tiến thương mại & sự kiện" } },
  { n: "10", phase: 2, name: { en: "Risk, insurance & dispute resolution", vi: "Quản trị rủi ro, bảo hiểm & tranh chấp" } },
  { n: "11", phase: 1, name: { en: "AI, multilingual & automation", vi: "AI, đa ngôn ngữ & tự động hóa" } },
  { n: "12", phase: 3, name: { en: "Ecosystem governance & security", vi: "Quản trị hệ sinh thái & bảo mật" } },
];

export type Phase = { n: 1 | 2 | 3; title: Bi; summary: Bi; delivers: Bi[]; taozone: Bi };

export const PHASES: Phase[] = [
  {
    n: 1,
    title: { en: "Matching and verified marketplace", vi: "Kết nối và sàn giao dịch đã xác thực" },
    summary: {
      en: "Buyers and verified sellers find each other and agree terms, in their own languages.",
      vi: "Người mua và người bán đã xác thực tìm thấy nhau và thống nhất điều khoản, bằng ngôn ngữ của mình.",
    },
    delivers: [
      { en: "Accounts for sellers and buyers", vi: "Tài khoản cho người bán và người mua" },
      { en: "Verified supplier directory", vi: "Danh bạ nhà cung cấp đã xác thực" },
      { en: "Buyer requests with matching", vi: "Yêu cầu mua hàng có ghép nối" },
      { en: "Quotes in Vietnamese, English and Arabic", vi: "Báo giá bằng tiếng Việt, tiếng Anh và tiếng Ả Rập" },
      { en: "The shared trade record, stages 1 to 3", vi: "Hồ sơ giao dịch chung, giai đoạn 1 đến 3" },
    ],
    taozone: {
      en: "Taozone brings the first sellers and buyers and runs verification on the ground.",
      vi: "Taozone mời những người bán và người mua đầu tiên, thực hiện xác thực tại chỗ.",
    },
  },
  {
    n: 2,
    title: { en: "Documents, logistics, inspection and finance partners", vi: "Chứng từ, logistics, kiểm định và đối tác tài chính" },
    summary: {
      en: "Partners join the same record, each seeing only what their role needs.",
      vi: "Các đối tác tham gia cùng một hồ sơ, mỗi bên chỉ thấy phần thuộc quyền hạn của mình.",
    },
    delivers: [
      { en: "Trade documents on the record", vi: "Chứng từ thương mại trên hồ sơ" },
      { en: "Freight, port and customs updates", vi: "Cập nhật vận chuyển, cảng và hải quan" },
      { en: "Inspection and certificate uploads", vi: "Tải lên kết quả kiểm định và chứng nhận" },
      { en: "Bank and insurer workspaces", vi: "Không gian làm việc cho ngân hàng và bảo hiểm" },
      { en: "Trade record stages 4 to 8", vi: "Hồ sơ giao dịch giai đoạn 4 đến 8" },
    ],
    taozone: {
      en: "Taozone signs the partner agreements. Integration depends on each one.",
      vi: "Taozone ký thỏa thuận với đối tác. Việc tích hợp phụ thuộc từng thỏa thuận.",
    },
  },
  {
    n: 3,
    title: { en: "Data, network and ecosystem", vi: "Dữ liệu, mạng lưới và hệ sinh thái" },
    summary: {
      en: "The trades already on the platform become market intelligence and a wider network.",
      vi: "Các giao dịch trên nền tảng trở thành dữ liệu thị trường và mạng lưới rộng hơn.",
    },
    delivers: [
      { en: "Market data and intelligence", vi: "Dữ liệu và phân tích thị trường" },
      { en: "Trade promotion and events", vi: "Xúc tiến thương mại và sự kiện" },
      { en: "Standards and policy guidance", vi: "Hướng dẫn tiêu chuẩn và chính sách" },
      { en: "New corridors beyond the Gulf", vi: "Hành lang mới ngoài vùng Vịnh" },
      { en: "Ecosystem governance", vi: "Quản trị hệ sinh thái" },
    ],
    taozone: {
      en: "Taozone grows the network: investors, authorities and partners in new markets.",
      vi: "Taozone mở rộng mạng lưới: nhà đầu tư, cơ quan và đối tác tại thị trường mới.",
    },
  },
];

export const LAYERS: Bi[] = [
  { en: "Ownership & investment strategy", vi: "Chiến lược sở hữu và đầu tư" },
  { en: "12 core business functions", vi: "12 nhóm chức năng nghiệp vụ chiến lược" },
  { en: "Technology infrastructure", vi: "Hạ tầng công nghệ" },
  { en: "Global trade network", vi: "Mạng lưới thương mại toàn cầu" },
];
