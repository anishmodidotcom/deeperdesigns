import {
  CATEGORIES,
  CATEGORY_BY_ID,
  GULF_PORTS,
  SAMPLE_REQUESTS,
  SUPPLIERS,
  type Bi,
  type Category,
  type CategoryId,
  type Supplier,
  type Tri,
} from "./data";

// The prototype's matcher. It reads a request typed in English or Arabic
// with plain keyword rules, so the page works with no server and nothing
// typed leaves the browser. The production build replaces this file with
// model based reading and translation; the screens stay the same.

export type Parsed = {
  text: string;
  lang: "en" | "ar";
  category: Category | null;
  quantity: number | null;
  weeks: number | null;
  port: (typeof GULF_PORTS)[number] | null;
  halal: boolean;
  organic: boolean;
  vi: string;
  handWritten: boolean;
  // "live" when the server route's model call produced the translation and
  // the fields; "scripted" when the keyword rules in this file did.
  source: "live" | "scripted";
};

export type LiveRequest = {
  ok: true;
  isTradeRequest: boolean;
  language: "en" | "ar";
  vi: string;
  category: string | null;
  quantity: number | null;
  port: string | null;
  halal: boolean;
  organic: boolean;
  weeks: number | null;
};

const ROUTE = "/api/taozone/translate";

async function call<T>(body: object, ms: number): Promise<T | null> {
  try {
    const res = await fetch(ROUTE, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(ms),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { ok?: boolean };
    return data.ok ? (data as T) : null;
  } catch {
    return null;
  }
}

// Ask the server route for a live reading of the request. Null on any
// failure, and the caller keeps the scripted reading it already has.
export async function liveRequest(local: Parsed): Promise<Parsed | null> {
  const live = await call<LiveRequest>({ mode: "request", text: local.text }, 9000);
  if (!live) return null;
  const category = CATEGORIES.find((c) => c.id === live.category) ?? null;
  return {
    ...local,
    lang: /[\u0600-\u06FF]/.test(local.text) ? "ar" : "en",
    category: live.isTradeRequest ? category : null,
    quantity: live.quantity,
    weeks: live.weeks,
    port: GULF_PORTS.find((p) => p.key === live.port) ?? null,
    halal: live.halal,
    organic: live.organic,
    vi: live.vi,
    source: "live",
  };
}

export async function liveReply(text: string): Promise<{ en: string; ar: string } | null> {
  return call<{ ok: true; en: string; ar: string }>({ mode: "reply", text }, 9000);
}

export const SAMPLE_NOTE = {
  vi: "Chúng tôi có thể giao lô đầu tiên sớm hơn một tuần nếu Quý khách xác nhận đơn hàng trong tuần này.",
  en: "We can ship the first lot one week earlier if you confirm the order this week.",
  ar: "يمكننا شحن الدفعة الأولى قبل الموعد بأسبوع إذا أكدتم الطلب هذا الأسبوع.",
};

const FOOD: CategoryId[] = ["coffee", "cashew", "rice", "seafood", "pepper", "dragonfruit"];

function normalise(raw: string) {
  return raw
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .toLowerCase();
}

export function fmt(n: number, locale: "en" | "vi" = "en") {
  return n.toLocaleString(locale === "vi" ? "vi-VN" : "en-US");
}

export function weeksText(n: number): Tri {
  return {
    en: `${n} weeks`,
    vi: `${n} tuần`,
    ar: n === 2 ? "أسبوعان" : n <= 10 ? `${n} أسابيع` : `${n} أسبوعاً`,
  };
}

export function parseRequest(raw: string): Parsed {
  const text = raw.trim();
  const t = normalise(text);
  const lang = /[؀-ۿ]/.test(text) ? "ar" : "en";

  let category: Category | null = null;
  let best = -1;
  for (const c of CATEGORIES) {
    for (const k of c.keywords) {
      const at = t.indexOf(k);
      // The longest keyword wins, so "dragon fruit" beats "fruit".
      if (at !== -1 && k.length > best) {
        best = k.length;
        category = c;
      }
    }
  }

  const q = t.match(
    /(\d[\d.,]*)\s*(tonnes?|tons?|mt\b|containers?|pieces?|pcs|units?|طنا?ً?|حاوي(?:ة|ات)|قطعة|tấn|chiếc)/,
  );
  const quantity = q ? Number(q[1].replace(/[.,](?=\d{3}\b)/g, "").replace(",", ".")) || null : null;

  const w = t.match(/(\d+)\s*(weeks?|أسابيع|أسبوع|tuần)/);
  const weeks = w ? Number(w[1]) : null;

  const port = GULF_PORTS.find((p) => p.keywords.some((k) => t.includes(k))) ?? null;
  const halal = /halal|حلال/.test(t);
  const organic = /organic|عضوي|hữu cơ/.test(t);

  const sample = SAMPLE_REQUESTS.find((s) => s.text.trim() === text);
  let vi = sample?.vi ?? "";
  if (!sample && category) {
    const parts = [
      `Chúng tôi cần mua ${quantity ? `${fmt(quantity, "vi")} ${category.unit.vi} ` : ""}${category.name.vi.toLowerCase()}`,
    ];
    if (halal) parts.push("có chứng nhận Halal");
    if (organic) parts.push("đạt chứng nhận hữu cơ");
    if (port) parts.push(`giao đến ${port.name.vi}`);
    if (weeks) parts.push(`trong vòng ${weeks} tuần`);
    vi = `${parts.join(", ")}.`;
  }

  return { text, lang, category, quantity, weeks, port, halal, organic, vi, handWritten: Boolean(sample), source: "scripted" };
}

export type Reason = { ok: boolean; text: Bi };
export type Match = { supplier: Supplier; score: number; relevance: number; reasons: Reason[] };

function relevance(s: Supplier, cat: CategoryId) {
  if (s.category === cat) return 1;
  const listed = s.alsoSupplies[cat];
  if (listed) return listed;
  return FOOD.includes(s.category) === FOOD.includes(cat) ? 0.18 : 0;
}

export function matchSuppliers(p: Parsed): Match[] {
  if (!p.category) return [];
  const cat = p.category;
  const all = SUPPLIERS.map((s): Match => {
    const r = relevance(s, cat.id);
    const asked = [p.halal ? s.halal : null, p.organic ? s.organic : null].filter((v) => v !== null);
    const certFit = asked.length ? asked.filter(Boolean).length / asked.length : s.halal ? 1 : 0.8;
    const sameUnit = s.category === cat.id;
    const capFit = p.quantity && sameUnit ? Math.min(1, s.capacityPerMonth / p.quantity) : 0.8;
    const gulfFit = Math.min(1, s.gulfShipments / 50);
    // A perfect fit tops out at 97: no match is ever presented as certain.
    const score = Math.round(97 * (0.62 * r + 0.14 * certFit + 0.12 * capFit + 0.12 * gulfFit));

    const reasons: Reason[] = [];
    if (r === 1) {
      reasons.push({
        ok: true,
        text: { en: `Core product line: ${s.products.en}`, vi: `Ngành hàng chính: ${s.products.vi}` },
      });
    } else if (s.alsoSupplies[cat.id] && s.secondaryNote) {
      reasons.push({ ok: false, text: s.secondaryNote });
    } else {
      reasons.push({
        ok: false,
        text: {
          en: `${cat.name.en} is not a core line. Shown as an alternative contact.`,
          vi: `${cat.name.vi} không phải ngành hàng chính. Hiển thị như một liên hệ thay thế.`,
        },
      });
    }

    if (p.halal || p.organic) {
      const want = [p.halal ? "Halal" : null, p.organic ? "Organic" : null].filter(Boolean).join(", ");
      const has = (!p.halal || s.halal) && (!p.organic || s.organic);
      reasons.push({
        ok: has,
        text: has
          ? { en: `${want} certificate on file and validated`, vi: `Chứng nhận ${want} có trong hồ sơ và đã đối chiếu` }
          : { en: `${want} certificate not on file yet`, vi: `Chưa có chứng nhận ${want} trong hồ sơ` },
      });
    } else {
      reasons.push({
        ok: true,
        text: {
          en: `Certificates validated: ${s.certificates.slice(0, 3).join(", ")}`,
          vi: `Chứng nhận đã đối chiếu: ${s.certificates.slice(0, 3).join(", ")}`,
        },
      });
    }

    if (p.quantity && sameUnit) {
      const covers = s.capacityPerMonth >= p.quantity;
      reasons.push({
        ok: covers,
        text: covers
          ? {
              en: `Capacity covers ${fmt(p.quantity)} ${cat.unit.en}: ${s.capacity.en}`,
              vi: `Công suất đáp ứng ${fmt(p.quantity, "vi")} ${cat.unit.vi}: ${s.capacity.vi}`,
            }
          : {
              en: `Capacity is below the request: ${s.capacity.en}`,
              vi: `Công suất thấp hơn yêu cầu: ${s.capacity.vi}`,
            },
      });
    }
    reasons.push({
      ok: true,
      text: {
        en: `${s.gulfShipments} shipments to the Gulf on record, from ${s.port} port`,
        vi: `${s.gulfShipments} lô hàng đến vùng Vịnh trong hồ sơ, từ cảng ${s.port}`,
      },
    });

    return { supplier: s, score, relevance: r, reasons: reasons.slice(0, 3) };
  });
  return all
    .filter((m) => m.relevance > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export function sampleRequestFor(cat: CategoryId) {
  const c = CATEGORY_BY_ID[cat];
  const qty: Record<CategoryId, number> = {
    coffee: 120,
    cashew: 40,
    rice: 500,
    seafood: 25,
    pepper: 30,
    furniture: 6,
    garments: 20000,
    dragonfruit: 60,
  };
  const halal = FOOD.includes(cat) ? ", halal certified" : "";
  return `Looking for ${fmt(qty[cat])} ${c.unit.en} of ${c.name.en.toLowerCase()}${halal}, delivered to Jebel Ali within ${c.leadWeeks + 3} weeks.`;
}

export type QuoteRow = { key: string; label: Tri; value: Tri };
export type Quote = { greeting: Tri; rows: QuoteRow[]; closing: Tri };

const PRODUCT_AR: Record<CategoryId, string> = {
  coffee: "قهوة روبوستا درجة أولى وأرابيكا مغسولة",
  cashew: "لب الكاجو W240 و W320، كاجو محمص ومملح",
  rice: "أرز ياسمين وأرز أبيض طويل الحبة",
  seafood: "روبيان مجمد فردياً وفيليه سمك البانغاسيوس",
  pepper: "فلفل أسود وأبيض، قرفة ويانسون نجمي",
  furniture: "أثاث خارجي من خشب الأكاسيا والساج",
  garments: "ملابس محبوكة وأزياء موحدة وملابس عمل",
  dragonfruit: "فاكهة التنين الطازجة، مانجو وبوملي",
};

const DEFAULT_QTY: Record<CategoryId, number> = {
  coffee: 120,
  cashew: 40,
  rice: 500,
  seafood: 25,
  pepper: 30,
  furniture: 6,
  garments: 20000,
  dragonfruit: 60,
};

export function buildQuote(s: Supplier, p: Parsed | null): Quote {
  // A supplier quotes its own core line, in its own unit.
  // On a secondary line it quotes the requested product and says so.
  const asked = p?.category;
  const secondary = Boolean(asked && asked.id !== s.category && s.alsoSupplies[asked.id]);
  const cat = secondary && asked ? asked : CATEGORY_BY_ID[s.category];
  const sameLine = asked?.id === cat.id;
  const qty = (sameLine && p?.quantity) || DEFAULT_QTY[cat.id];
  const port = p?.port ?? GULF_PORTS[0];
  const lead = weeksText(cat.leadWeeks);
  return {
    greeting: {
      vi: `Kính gửi Quý khách hàng, cảm ơn Quý khách đã gửi yêu cầu. ${s.name} xin gửi báo giá như sau:`,
      en: `Dear customer, thank you for your request. ${s.nameEn} is pleased to quote as follows:`,
      ar: `عميلنا الكريم، نشكركم على طلبكم. يسر شركة ${s.nameEn} أن تقدم عرضها كما يلي:`,
    },
    rows: [
      {
        key: "product",
        label: { vi: "Sản phẩm", en: "Product", ar: "المنتج" },
        value: secondary
          ? {
              vi: `${cat.name.vi} (ngành hàng phụ)`,
              en: `${cat.name.en} (secondary line)`,
              ar: `${cat.name.ar} (خط ثانوي)`,
            }
          : { vi: s.products.vi, en: s.products.en, ar: PRODUCT_AR[s.category] },
      },
      {
        key: "qty",
        label: { vi: "Số lượng", en: "Quantity", ar: "الكمية" },
        value: {
          vi: `${fmt(qty, "vi")} ${cat.unit.vi}`,
          en: `${fmt(qty)} ${cat.unit.en}`,
          ar: `${fmt(qty)} ${cat.unit.ar}`,
        },
      },
      {
        key: "terms",
        label: { vi: "Điều kiện giao hàng", en: "Delivery terms", ar: "شروط التسليم" },
        value: {
          vi: `CIF ${port.name.vi}, xuất từ cảng ${s.port}`,
          en: `CIF ${port.name.en}, shipped from ${s.port} port`,
          ar: `CIF ${port.name.ar}، الشحن من ميناء ${s.port}`,
        },
      },
      {
        key: "lead",
        label: { vi: "Thời gian giao hàng", en: "Lead time", ar: "مدة التسليم" },
        value: {
          vi: `${lead.vi} kể từ ngày ký hợp đồng`,
          en: `${lead.en} from contract date`,
          ar: `${lead.ar} من تاريخ العقد`,
        },
      },
      { key: "pack", label: { vi: "Đóng gói", en: "Packaging", ar: "التعبئة" }, value: cat.packaging },
      {
        key: "certs",
        label: { vi: "Chứng nhận", en: "Certificates", ar: "الشهادات" },
        value: { vi: s.certificates.join(", "), en: s.certificates.join(", "), ar: s.certificates.join("، ") },
      },
      {
        key: "pay",
        label: { vi: "Thanh toán", en: "Payment", ar: "الدفع" },
        value: {
          vi: "L/C trả ngay, không hủy ngang",
          en: "Irrevocable L/C at sight",
          ar: "اعتماد مستندي غير قابل للإلغاء عند الاطلاع",
        },
      },
      {
        key: "price",
        label: { vi: "Giá", en: "Price", ar: "السعر" },
        value: {
          vi: "Chia sẻ riêng trong hồ sơ giao dịch",
          en: "Shared privately inside the trade record",
          ar: "يُشارك بسرية داخل سجل الصفقة",
        },
      },
      {
        key: "valid",
        label: { vi: "Hiệu lực", en: "Validity", ar: "الصلاحية" },
        value: { vi: "14 ngày", en: "14 days", ar: "14 يوماً" },
      },
    ],
    closing: {
      vi: "Chúng tôi sẵn sàng gửi mẫu và đón Quý khách đến thăm nhà máy.",
      en: "We are ready to send samples and would welcome a factory visit.",
      ar: "نحن مستعدون لإرسال عينات ونرحب بزيارتكم للمصنع.",
    },
  };
}
