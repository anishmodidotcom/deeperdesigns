import { CATS, SUPPLIERS, UNIT_LABEL, type Cat, type Supplier, type Unit } from "./data";

// Everything here runs in the browser on made-up data. The request is read
// with plain keyword rules, so it works for the example requests and for
// similar ones. The real build would use a translation model for free text.

export type Port = "dubai" | "abudhabi" | "sharjah";

export const PORTS: Record<Port, { en: string; vi: string; ar: string }> = {
  dubai: { en: "Jebel Ali, Dubai", vi: "cảng Jebel Ali (Dubai)", ar: "ميناء جبل علي (دبي)" },
  abudhabi: { en: "Abu Dhabi", vi: "cảng Abu Dhabi", ar: "ميناء أبوظبي" },
  sharjah: { en: "Sharjah", vi: "cảng Sharjah", ar: "ميناء الشارقة" },
};

const PRODUCT_WORDS: { cat: Cat; re: RegExp }[] = [
  { cat: "coffee", re: /coffee|robusta|arabica|قهوة|بن\s/i },
  { cat: "cashew", re: /cashew|كاجو|كاشو/i },
  { cat: "rice", re: /\brice\b|أرز|ارز|رز\s/i },
  { cat: "shrimp", re: /shrimp|prawn|seafood|روبيان|جمبري|ربيان|مأكولات بحرية/i },
  { cat: "furniture", re: /furniture|sofa|dining|cabinet|أثاث|اثاث/i },
  { cat: "garments", re: /garment|polo|uniform|shirt|apparel|ملابس|قميص|قمصان|زي موحد|أزياء/i },
];

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";

function normaliseDigits(s: string): string {
  return s
    .replace(/[٠-٩]/g, (d) => String(AR_DIGITS.indexOf(d)))
    .replace(/٬/g, ",")
    .replace(/٫/g, ".");
}

function unitFrom(word: string): "t" | "kg" | "container" | "pcs" | null {
  const w = word.toLowerCase();
  if (/^(ton|tons|tonne|tonnes|mt|t|طن|أطنان|اطنان)$/.test(w)) return "t";
  if (/^(kg|kilo|kilos|كيلو)$/.test(w)) return "kg";
  if (/^(container|containers|حاوية|حاويات)$/.test(w)) return "container";
  if (/^(pcs|pieces|piece|units|unit|shirts|polos|uniforms|قطعة|قطع)$/.test(w)) return "pcs";
  return null;
}

export type Rfq = {
  text: string;
  isArabic: boolean;
  cat: Cat | null;
  spec: string;
  qty: number; // in the category unit
  qtyAssumed: boolean;
  unit: Unit;
  port: Port;
  halal: boolean;
  fsc: boolean;
  organic: boolean;
  english: string;
  vietnamese: string;
};

const DEFAULT_QTY: Record<Cat, number> = { coffee: 20, cashew: 10, rice: 50, shrimp: 10, furniture: 2, garments: 2000 };

export function nf(n: number, locale = "en-US"): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: n < 100 && n % 1 ? 2 : 0 }).format(n);
}

function specFor(cat: Cat, t: string): { en: string; vi: string } {
  const m = t.toLowerCase();
  if (cat === "coffee") {
    if (/robusta/.test(m)) return { en: "Robusta ", vi: " Robusta" };
    if (/arabica/.test(m)) return { en: "Arabica ", vi: " Arabica" };
  }
  if (cat === "cashew") {
    const w = m.match(/w\s?(180|210|240|320|450)/);
    if (w) return { en: `W${w[1]} `, vi: ` W${w[1]}` };
  }
  return { en: "", vi: "" };
}

export function parseRfq(raw: string): Rfq {
  const text = normaliseDigits(raw.trim());
  const isArabic = /[؀-ۿ]/.test(raw);
  const found = PRODUCT_WORDS.find((p) => p.re.test(text + " "));
  const cat = found ? found.cat : null;

  const qm = text.match(/(\d+(?:[.,]\d+)?)\s*(tons?|tonnes?|mt|kg|kilos?|containers?|pcs|pieces?|units?|shirts|polos|uniforms|t(?![a-z])|طن|أطنان|اطنان|كيلو|حاويات|حاوية|قطعة|قطع)/i);
  let qty = 0;
  let qtyAssumed = true;
  const catUnit: Unit = cat ? CATS[cat].unit : "t";
  if (qm) {
    const n = parseFloat(qm[1].replace(/,/g, ""));
    const u = unitFrom(qm[2]);
    if (!Number.isNaN(n) && u) {
      qtyAssumed = false;
      if (u === "kg") qty = n / 1000;
      else if (u === "container") qty = catUnit === "container" ? n : n * 18;
      else qty = n;
    }
  }
  if (qtyAssumed) qty = cat ? DEFAULT_QTY[cat] : 20;

  let port: Port = "dubai";
  if (/abu\s*dhabi|أبوظبي|ابوظبي/i.test(text)) port = "abudhabi";
  else if (/sharjah|الشارقة/i.test(text)) port = "sharjah";

  const halal = /halal|حلال/i.test(text);
  const fsc = /\bfsc\b/i.test(text);
  const organic = /organic|عضوي/i.test(text);
  const sp = cat ? specFor(cat, text) : { en: "", vi: "" };

  const prodEn = cat ? CATS[cat].en.toLowerCase() : "goods";
  const prodVi = cat ? CATS[cat].vi.toLowerCase() : "hàng hóa";
  const unitEn = cat ? (qty === 1 ? UNIT_LABEL[catUnit].en : UNIT_LABEL[catUnit].enPlural) : "tons";
  const unitVi = UNIT_LABEL[catUnit].vi;

  const extrasEn = [halal ? "Halal certified" : "", fsc ? "FSC certified" : "", organic ? "organic" : ""].filter(Boolean);
  const extrasVi = [halal ? "có chứng nhận Halal" : "", fsc ? "có chứng nhận FSC" : "", organic ? "hữu cơ" : ""].filter(Boolean);

  const english = `We need ${nf(qty)} ${unitEn} of ${sp.en}${prodEn}, delivered to ${PORTS[port].en}${extrasEn.length ? `, ${extrasEn.join(", ")}` : ""}. Please quote CIF with lead time.`;
  const vietnamese = `Kính gửi quý nhà cung cấp, người mua tại UAE cần ${nf(qty, "vi-VN")} ${unitVi} ${prodVi}${sp.vi}, giao đến ${PORTS[port].vi}${extrasVi.length ? `, ${extrasVi.join(", ")}` : ""}. Xin báo giá CIF và thời gian giao hàng.`;

  return { text: raw.trim(), isArabic, cat, spec: sp.en.trim(), qty, qtyAssumed, unit: catUnit, port, halal, fsc, organic, english, vietnamese };
}

export type Match = {
  supplier: Supplier;
  score: number;
  parts: { label: string; vi: string; value: number; max: number }[];
  reasons: string[];
  partial: boolean;
};

export function matchSuppliers(rfq: Rfq): Match[] {
  if (!rfq.cat) return [];
  const list = SUPPLIERS.map((s): Match => {
    const sameCat = s.cat === rfq.cat;
    const reasons: string[] = [];
    // Product: the main part of the score.
    let product = sameCat ? 50 : 0;
    if (sameCat) {
      const wanted = rfq.spec.toLowerCase();
      if (wanted && s.specs.some((x) => x.toLowerCase().includes(wanted))) {
        product = 55;
        reasons.push(`Makes exactly ${rfq.spec}`);
      } else if (wanted) {
        product = 40;
        reasons.push(`Does not list ${rfq.spec}`);
      } else {
        reasons.push("Same product line");
      }
    } else {
      reasons.push("Different product line, shown for range");
    }
    // Papers.
    let papers = 6;
    if (rfq.halal) {
      papers = s.halal ? 15 : 0;
      reasons.push(s.halal ? "Halal certificate on file" : "No Halal certificate");
    } else if (rfq.fsc) {
      papers = s.fsc ? 15 : 0;
      reasons.push(s.fsc ? "FSC certificate on file" : "No FSC certificate");
    } else if (rfq.organic) {
      papers = s.organic ? 15 : 0;
      reasons.push(s.organic ? "Organic certificate on file" : "No organic certificate");
    } else {
      papers = Math.min(15, 5 + s.certs.length * 3);
      reasons.push(`${s.certs.length} certificates on file`);
    }
    // Volume.
    let volume = 5;
    if (sameCat) {
      const u = UNIT_LABEL[s.cat === "furniture" ? "container" : s.cat === "garments" ? "pcs" : "t"];
      if (rfq.qty >= s.moq && rfq.qty <= s.capacity) {
        volume = 15;
        reasons.push(`Order fits: minimum ${nf(s.moq)} ${u.en}${s.moq === 1 ? "" : "s"}`);
      } else if (rfq.qty < s.moq) {
        volume = 4;
        reasons.push(`Below the ${nf(s.moq)} ${u.en} minimum`);
      } else {
        volume = 8;
        reasons.push(`Above monthly capacity of ${nf(s.capacity)}`);
      }
    }
    // Speed and record.
    const speed = s.response <= 4 ? 10 : s.response <= 6 ? 8 : 6;
    const record = (s.tier === "gold" ? 6 : 4) + Math.min(4, Math.floor(s.years / 4));
    let score = product + papers + volume + speed + record;
    if (!sameCat) score = Math.min(score, 34);
    score = Math.max(12, Math.min(98, score));
    return {
      supplier: s,
      score,
      partial: !sameCat,
      reasons: reasons.slice(0, 3),
      parts: [
        { label: "Product", vi: "Sản phẩm", value: product, max: 55 },
        { label: "Papers", vi: "Chứng từ", value: papers, max: 15 },
        { label: "Volume", vi: "Sản lượng", value: volume, max: 15 },
        { label: "Speed and record", vi: "Tốc độ và uy tín", value: speed + record, max: 20 },
      ],
    };
  });
  return list.sort((a, b) => b.score - a.score).slice(0, 3);
}

export type Quote = {
  supplier: Supplier;
  rfq: Rfq;
  qtyLabel: { en: string; vi: string; ar: string };
  unitPrice: number;
  total: number;
  lead: number;
  vi: string;
  en: string;
  ar: string;
};

export function makeQuote(supplier: Supplier, rfq: Rfq): Quote {
  const unit = supplier.cat === "furniture" ? "container" : supplier.cat === "garments" ? "pcs" : "t";
  const qty = rfq.cat === supplier.cat ? rfq.qty : DEFAULT_QTY[supplier.cat];
  const unitPrice = supplier.price;
  const total = Math.round(qty * unitPrice);
  const port = PORTS[rfq.port];
  const u = UNIT_LABEL[unit];
  const qtyEn = `${nf(qty)} ${qty === 1 ? u.en : u.enPlural}`;
  const qtyVi = `${nf(qty, "vi-VN")} ${u.vi}`;
  const qtyAr = `${nf(qty, "ar-EG")} ${u.ar}`;
  const priceEn = `USD ${nf(unitPrice)} per ${u.en}`;
  const prod = supplier.productEn.toLowerCase();
  const halalVi = supplier.halal ? " Kèm theo: chứng nhận Halal và phiếu kiểm nghiệm." : " Kèm theo: phiếu kiểm nghiệm.";
  const halalEn = supplier.halal ? " Attached: Halal certificate and lab report." : " Attached: lab report.";
  const halalAr = supplier.halal ? " مرفق: شهادة الحلال وتقرير المختبر." : " مرفق: تقرير المختبر.";

  const vi = `Kính gửi quý khách, cảm ơn quý khách đã gửi yêu cầu. Chúng tôi chào ${qtyVi} ${supplier.productVi.toLowerCase()}, giá ${nf(unitPrice, "vi-VN")} USD/${u.vi}, điều kiện CIF ${port.vi}. Tổng giá trị ${nf(total, "vi-VN")} USD. Giao hàng ${supplier.lead} ngày sau khi nhận tiền cọc. Thanh toán: đặt cọc 30%, 70% còn lại khi nhận bản sao vận đơn. Báo giá có hiệu lực 7 ngày.${halalVi}`;
  const en = `Dear buyer, thank you for your request. We offer ${qtyEn} of ${prod}, at ${priceEn}, CIF ${port.en}. Total value USD ${nf(total)}. Loading ${supplier.lead} days after the deposit is received. Payment: 30% deposit, 70% on receipt of a copy of the bill of lading. This quote is valid for 7 days.${halalEn}`;
  const ar = `السادة الكرام، شكراً لطلبكم. نعرض عليكم ${qtyAr} من ${CATS[supplier.cat].ar} بسعر ${nf(unitPrice, "ar-EG")} دولار أمريكي لكل ${u.ar}، شروط CIF ${port.ar}. إجمالي القيمة ${nf(total, "ar-EG")} دولار أمريكي. التحميل بعد ${nf(supplier.lead, "ar-EG")} يوماً من استلام الدفعة المقدمة. الدفع: ٣٠٪ دفعة مقدمة و٧٠٪ عند استلام نسخة من بوليصة الشحن. العرض ساري لمدة ٧ أيام.${halalAr}`;

  return { supplier, rfq, qtyLabel: { en: qtyEn, vi: qtyVi, ar: qtyAr }, unitPrice, total, lead: supplier.lead, vi, en, ar };
}

export const EXAMPLES: { label: string; flag: string; text: string }[] = [
  { label: "English: coffee", flag: "EN", text: "I need 40 tons of Robusta coffee delivered to Jebel Ali, Halal certified." },
  { label: "العربية: كاجو", flag: "AR", text: "أحتاج ٢٠ طن من حبوب الكاجو W320 إلى دبي، بشهادة حلال." },
  { label: "العربية: ملابس", flag: "AR", text: "نحتاج ٢٠٠٠ قطعة قميص بولو للموظفين، التسليم إلى الشارقة." },
  { label: "English: furniture", flag: "EN", text: "Looking for 2 containers of dining furniture to Abu Dhabi, FSC certified." },
];
