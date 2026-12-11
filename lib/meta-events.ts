// Meta Pixel + CAPI event helpers.
//
// Every event fires twice (deduplicated on Meta's side by event_id):
//   - Browser: window.fbq('track', name, props, { eventID })
//   - Server:  POST /api/meta-capi with the same event_id, hashed
//              user_data, and custom_data.
//
// trackEvent() is the kernel. Typed wrappers below are the public API.
// Failures are swallowed; analytics must never block the UI.

type EventName =
  | "PageView"
  | "ViewContent"
  | "Lead"
  | "Contact"
  | "InitiateCheckout"
  | "ShowcaseScrolled75"
  | "LiveProductCTAClick"
  | "WhatsAppOpenedFromShowcase"
  // v19.7: /for/[slug] industry-page custom events. All custom (not in
  // STANDARD_EVENTS), so they route through fbq('trackCustom', ...).
  | "ForWhatsAppClick"
  | "ForPageView"
  | "ForScrolled75"
  | "ForBuildCTAClick"
  | "ForLeadCTAClick"
  // v21: fired once when the lead form's first screen submits successfully
  // (confirmation code sent). The funnel step between click and Lead.
  | "LeadFormStart"
  // v23: founders community funnel. Deliberately separate from Lead/
  // LeadFormStart so community signups never count as strategy-call leads.
  // CommunityFormStart mirrors LeadFormStart (code sent); CommunityJoin is
  // the community equivalent of Lead (confirmed signup). Both custom.
  | "CommunityFormStart"
  | "CommunityJoin"
  // v26: the teardown and partner front-end offers, and the software
  // index. All custom. None of them may ever fire Lead.
  // v30: the teardown and the audit are the same offer described two
  // ways, so the teardown events are retired in favour of the audit
  // ones. v36: TeardownRequest left the union once its thirty-day
  // grace period closed on 7 Oct 2026.
  | "AuditFormStart"
  | "AuditRequest"
  // v62: first keystroke in the audit form, and engagement on the homes
  // and audit pages (components/EngagementTracker.tsx). All custom.
  | "AuditFormType"
  | "ScrollDepth"
  | "TimeOnPage"
  | "AuditQuestionClick"
  | "PartnerEnquiry"
  | "SoftwareIndexView"
  // v38: the Systems Lab. LabView fires once per system page (and once
  // for the hub, system "lab"); LabAuditCTAClick when a visitor leaves a
  // demo for the audit. Both custom. Neither may ever fire Lead.
  | "LabView"
  | "LabAuditCTAClick"
  // v39: a call to action on the UAE home (deeperdesigns.studio). Custom;
  // never fires Lead.
  | "UaeCTAClick"
  // v52: a call to action on the India home or the paid pilot section.
  // Custom; never fires Lead.
  | "HomeCTAClick"
  | "CTAClick"
  // v29: Preflight. PreflightView is custom and fires once on page load.
  // Purchase is standard: the fulfilment routine fires it server-side
  // first, and the thank-you page echoes it with the same event_id (the
  // Razorpay payment id) so Meta deduplicates the pair.
  | "PreflightView"
  | "Purchase";

// Meta's standard event allowlist. Anything not in here is a custom
// event and must be sent via fbq('trackCustom', ...) instead of
// fbq('track', ...). Using 'track' on a custom name silently drops the
// browser beacon while server-side CAPI still fires, which is exactly
// what production saw for ShowcaseScrolled75, LiveProductCTAClick, and
// WhatsAppOpenedFromShowcase.
const STANDARD_EVENTS = new Set<EventName>([
  "PageView",
  "ViewContent",
  "Lead",
  "Contact",
  "InitiateCheckout",
  "Purchase",
]);

type UserData = {
  em?: string;
  ph?: string;
  external_id?: string;
};

type CustomData = Record<string, string | number | boolean | string[]>;

declare global {
  interface Window {
    // v30.2: 'set' joins the union for fbq('set', 'autoConfig', on, id),
    // which is how automatic parameter collection is scoped to the routes
    // that have a price on them. Its third argument is the flag and its
    // fourth the pixel id, so the signature widens rather than gaining an
    // overload.
    fbq?: (
      action: "init" | "track" | "trackCustom" | "set",
      name: string,
      props?: CustomData | boolean,
      options?: { eventID?: string } | string,
    ) => void;
  }
}

function uuidv4(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  // Fallback for older browsers.
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

const DEBUG = process.env.NEXT_PUBLIC_META_PIXEL_DEBUG === "true";

function log(name: EventName, event_id: string, custom_data: CustomData) {
  if (!DEBUG) return;
  // Intentionally console.log; this is a build-time flag.
  console.log("[meta-pixel]", name, event_id, custom_data);
}

async function fireServer(
  event_name: EventName,
  event_id: string,
  user_data: UserData,
  custom_data: CustomData,
  // v33.1: which product's dataset this belongs to. Absent for every
  // sitewide event, which is the Deeper Designs dataset.
  product?: string,
): Promise<void> {
  const body = JSON.stringify({
    event_name,
    event_id,
    user_data,
    custom_data,
    ...(product ? { product } : {}),
  });
  // Use sendBeacon when available so the request survives same-tab
  // unloads (e.g. an internal Link nav after a Lead click). Fall back
  // to fetch+keepalive on browsers without sendBeacon or when the
  // beacon API rejects the payload.
  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    try {
      const blob = new Blob([body], { type: "application/json" });
      const ok = navigator.sendBeacon("/api/meta-capi", blob);
      if (ok) return;
    } catch {
      // fall through to fetch fallback
    }
  }
  try {
    await fetch("/api/meta-capi", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
    });
  } catch {
    // Network-level failure, silently drop.
  }
}

// v17.2 used a per-call setTimeout retry loop with a 1 s cap. On slow
// ad-click profiles the MetaPixel afterInteractive script lands later
// than that, the retry expires, and the event is dropped. v17.3 swaps
// to a shared queue + single poller with no per-call expiry:
//   - Every browser call lands in a pending queue when fbq is missing.
//   - One module-scoped poller wakes every 100 ms checking for fbq.
//   - When fbq lands, the poller drains the entire queue, then stops.
//   - If fbq never lands (CSP block, ad-blocker), the queue sits
//     until page unload and gets garbage-collected. No leak.
// Standard vs custom routing stays: STANDARD_EVENTS gates 'track' vs
// 'trackCustom'.

type PendingEvent = {
  event_name: EventName;
  event_id: string;
  custom_data: CustomData;
};

const browserQueue: PendingEvent[] = [];
let pollerHandle: number | null = null;

function callFbq(ev: PendingEvent): void {
  if (typeof window === "undefined" || !window.fbq) return;
  const action: "track" | "trackCustom" = STANDARD_EVENTS.has(ev.event_name)
    ? "track"
    : "trackCustom";
  try {
    window.fbq(action, ev.event_name, ev.custom_data, { eventID: ev.event_id });
  } catch {
    // fbq throwing: silently drop, never block UX.
  }
}

function drainIfReady(): void {
  if (typeof window === "undefined" || !window.fbq) return;
  while (browserQueue.length > 0) {
    const ev = browserQueue.shift();
    if (ev) callFbq(ev);
  }
  if (pollerHandle !== null) {
    window.clearInterval(pollerHandle);
    pollerHandle = null;
  }
}

function ensurePoller(): void {
  if (typeof window === "undefined") return;
  if (pollerHandle !== null) return;
  pollerHandle = window.setInterval(drainIfReady, 100);
  // v27: the poller wakes every 100ms, which is fine while the page lives.
  // An event fired immediately before the visitor leaves could still be
  // sitting in the queue when the page goes away, and the queue dies with
  // it. pagehide is the last reliable moment to hand anything pending to
  // fbq. Belt and braces behind the v27 stub change, which should mean the
  // queue is rarely used at all now.
  window.addEventListener("pagehide", drainIfReady, { once: true });
}

function fireBrowser(
  event_name: EventName,
  event_id: string,
  custom_data: CustomData,
): void {
  if (typeof window === "undefined") return;
  if (window.fbq) {
    callFbq({ event_name, event_id, custom_data });
    return;
  }
  browserQueue.push({ event_name, event_id, custom_data });
  ensurePoller();
}

export function trackEvent(
  event_name: EventName,
  custom_data: CustomData = {},
  user_data: UserData = {},
  // v29: an explicit event_id, for the one case where the id is not ours
  // to invent. The Preflight Purchase is keyed on the Razorpay payment id
  // so the server event and the browser echo carry the same id and Meta
  // collapses them into one conversion.
  explicit_event_id?: string,
  // v33.1: the product slug, for an event that belongs to a product's
  // own Meta dataset rather than the sitewide one. The server resolves
  // the slug to a pixel and a token; nothing about the browser leg
  // changes, because a product page initialises only its own pixel.
  product?: string,
): void {
  const event_id = explicit_event_id ?? uuidv4();
  log(event_name, event_id, custom_data);
  fireBrowser(event_name, event_id, custom_data);
  // Fire-and-forget the server mirror.
  void fireServer(event_name, event_id, user_data, custom_data, product);
}

// ---------- typed event wrappers ----------

// v35 part 1: which hero hook this session was served. The proxy writes
// the number to a readable session cookie, so the browser reports the
// line that was actually rendered rather than recomputing it, and
// because it rides on custom_data it reaches the CAPI mirror too.
function heroHook(): number | undefined {
  if (typeof document === "undefined") return undefined;
  const m = document.cookie.match(/(?:^|;\s*)dd_hook_n=([0-9]+)/);
  if (!m) return undefined;
  const n = Number(m[1]);
  return Number.isInteger(n) && n >= 1 && n <= 5 ? n : undefined;
}

type EarlyPageView = { id: string; path: string; data: CustomData; used?: boolean };

export function trackPageView(): void {
  // v66: the landing PageView already went out from the pixel stub in the
  // page head (components/MetaPixel.tsx), before hydration. Send only its
  // server half, under the same event id, so Meta counts it once.
  if (typeof window !== "undefined") {
    const early = (window as unknown as { __ddPV?: EarlyPageView }).__ddPV;
    if (early && !early.used && early.path === window.location.pathname) {
      early.used = true;
      log("PageView", early.id, early.data);
      void fireServer("PageView", early.id, {}, early.data);
      return;
    }
  }
  // v25.5: this is now the only source of PageView. The base pixel snippet
  // used to fire its own on initial load with no event_id and no server
  // mirror; every PageView now goes browser plus CAPI under one event_id,
  // so iOS 14+ users with a degraded browser signal are still matched on
  // the landing view, which is the one an ad click produces.
  const hero_hook = heroHook();
  trackEvent("PageView", {
    path: typeof window !== "undefined" ? window.location.pathname : "",
    ...(hero_hook === undefined ? {} : { hero_hook }),
  });
}

export function trackViewContent(
  content_name: string,
  content_category: string,
  content_ids: string[],
): void {
  trackEvent("ViewContent", {
    content_name,
    content_category,
    content_ids,
    content_type: "product_group",
  });
}

// v21: the standard Lead event fires in exactly ONE place, the lead form's
// confirmed completion (see trackFormLead below). The old trackLead(source)
// click wrapper was removed: it fired Lead on every WhatsApp open and nav
// CTA click, producing phantom leads Meta optimised toward. Intent clicks
// are tracked by the custom events (ForLeadCTAClick, LeadFormStart, etc).

export function trackContact(source_page: string): void {
  trackEvent("Contact", { source_page });
}

export function trackInitiateCheckout(
  tier_name: string,
  tier_price_band: string,
): void {
  trackEvent("InitiateCheckout", {
    content_name: tier_name,
    content_category: "services_tier",
    value_band: tier_price_band,
  });
}

export function trackShowcaseScrolled75(
  showcase_slug: string,
  showcase_industry: string,
): void {
  trackEvent("ShowcaseScrolled75", { showcase_slug, showcase_industry });
}

export function trackLiveProductCTAClick(
  product: "maplelens" | "deeper-content",
): void {
  trackEvent("LiveProductCTAClick", { product });
}

export function trackWhatsAppOpenedFromShowcase(
  showcase_slug: string,
  showcase_industry: string,
): void {
  trackEvent("WhatsAppOpenedFromShowcase", { showcase_slug, showcase_industry });
}

// v25.5: trackCGEDemoRequest and its CGEDemoRequest event are gone. They
// were defined for a request-access form that was never built, so the name
// only ever existed as dead weight in this union and in Meta's config.

// v25.5: /for pages get their own WhatsApp event instead of borrowing
// WhatsAppOpenedFromShowcase. They used to write an industry slug into
// showcase_slug and an industry display name into showcase_industry, so any
// audience built on those params silently mixed verticals with showcases.
// Showcase pages keep the original event and params untouched.
export function trackForWhatsAppClick(
  for_slug: string,
  for_industry: string,
): void {
  trackEvent("ForWhatsAppClick", { for_slug, for_industry });
}

// ---------- v19.7: /for/[slug] industry-page events ----------
// All custom events; `industry` is the slug so Meta audiences segment by
// vertical without URL parsing.

export function trackForPageView(industry: string): void {
  trackEvent("ForPageView", { industry });
}

export function trackForScrolled75(industry: string): void {
  trackEvent("ForScrolled75", { industry });
}

export function trackForBuildCTAClick(industry: string, build: string): void {
  trackEvent("ForBuildCTAClick", { industry, build });
}

export function trackForLeadCTAClick(
  industry: string,
  cta: "book" | "whatsapp",
): void {
  trackEvent("ForLeadCTAClick", { industry, cta });
}

// v21: fired once when the lead form's first screen submits successfully
// (the confirmation code was sent). Funnel step between the CTA click and
// the confirmed Lead; never fires Lead itself.
export function trackLeadFormStart(industry: string): void {
  trackEvent("LeadFormStart", { industry });
}

// v21: the Lead call site for the lead form. Fires on confirmed completion
// (code verified, completion email sent), attributed to the originating
// industry page (via ?from) when present, and EMQ-enriched with the
// verified email/phone. v49: the audit (trackAuditRequest) and Preflight
// Free (trackPreflightFreeLead) now fire Lead too, each with its own source.
export function trackFormLead(args: {
  industry: string;
  email?: string;
  phone?: string;
}): void {
  // v30.1: a lead from the Preflight service tier reports source_page
  // "preflight" so the two funnels are separable in Meta. It is still the
  // same single Lead call site.
  trackEvent(
    "Lead",
    {
      source_page:
        args.industry === "preflight" ? "preflight" : "/start-your-study",
      industry: args.industry,
    },
    { em: args.email, ph: args.phone },
  );
}

// v23: founders community funnel. These are the ONLY events the community
// form fires. They are custom (route via trackCustom + CAPI), and they are
// intentionally NOT Lead/LeadFormStart, so a community signup is never
// counted as a strategy-call lead. Every community event carries
// source: "community" in custom_data for clean segmentation in Meta.

// Community equivalent of LeadFormStart: fired once when the community
// form's first screen submits successfully (confirmation code sent).
export function trackCommunityFormStart(): void {
  trackEvent("CommunityFormStart", {
    source_page: "/community",
    source: "community",
  });
}

// Community equivalent of Lead: the ONLY CommunityJoin call site. Fires on
// confirmed completion (code verified, signup email sent), EMQ-enriched
// with the verified email/phone. Never fires Lead.
export function trackCommunityJoin(args: {
  email?: string;
  phone?: string;
}): void {
  trackEvent(
    "CommunityJoin",
    { source_page: "/community", source: "community" },
    { em: args.email, ph: args.phone },
  );
}

// v30: the free audit, which replaces the teardown. Confirmed submission
// only, mirroring the community pattern exactly.
// v43: region ("ae" or "in") tells a UAE request from an India one in
// Events Manager. Both events carry it.
// v49: a confirmed audit request is also a standard Lead (DD Marketing
// found the gap, OS Brain 3 Dec 2026). AuditRequest stays as it was. Each
// event gets its own event_id, shared by its browser and server legs, so
// Meta deduplicates each pair; source "audit" separates these Leads from
// the strategy-call and Preflight Free ones.
export function trackAuditRequest(args: {
  email?: string;
  phone?: string;
  region: "ae" | "in";
}): void {
  const custom = { source_page: auditPage(), source: "audit", region: args.region };
  const user = { em: args.email, ph: args.phone };
  trackEvent("AuditRequest", custom, user);
  trackEvent("Lead", custom, user);
}

// v49: a Preflight Free sign-up (the file is sent) is a standard Lead with
// source "preflight-free". The one Lead call site for that form.
export function trackPreflightFreeLead(args: {
  email?: string;
  phone?: string;
  region: "ae" | "in";
}): void {
  trackEvent(
    "Lead",
    { source_page: "/preflight/free", source: "preflight-free", region: args.region },
    { em: args.email, ph: args.phone },
  );
}

// v30: fired once when the audit form's first screen submits, the step
// between arriving and confirming. Mirrors LeadFormStart, and like it is
// custom so it never counts as a Lead.
export function trackAuditFormStart(region: "ae" | "in", attribution: Record<string, string> = {}): void {
  // v62: the ad tracking rides along, so a start can be tied to its ad.
  trackEvent("AuditFormStart", { source_page: auditPage(), source: "audit", region, ...attribution });
}

// v62: the first keystroke in the audit form, before any code is sent.
export function trackAuditFormType(region: "ae" | "in", attribution: Record<string, string> = {}): void {
  trackEvent("AuditFormType", { source_page: auditPage(), source: "audit", region, ...attribution });
}

// v30: which of the seven questions on the homepage band pulls. The slug
// only, never the visitor's own words.
export function trackAuditQuestionClick(question: string): void {
  trackEvent("AuditQuestionClick", { source_page: "/", question });
}

// v26: the partner and consultant referral offer. Confirmed submission
// only. Never fires Lead.
export function trackPartnerEnquiry(args: {
  email?: string;
  phone?: string;
}): void {
  trackEvent(
    "PartnerEnquiry",
    { source_page: "/partners", source: "partner" },
    { em: args.email, ph: args.phone },
  );
}

// v26: fired on a /software/[slug] category page view, carrying the slug,
// so we learn which categories actually pull interest.
export function trackSoftwareIndexView(category: string): void {
  trackEvent("SoftwareIndexView", { category });
}

// ---------- v38: Systems Lab ----------

export function trackLabView(system: string): void {
  trackEvent("LabView", { system });
}

export function trackLabAuditCTAClick(system: string, cta: "audit" | "whatsapp"): void {
  trackEvent("LabAuditCTAClick", { system, cta });
}

export function trackUaeCTAClick(cta: "audit" | "whatsapp" | "lab"): void {
  trackEvent("UaeCTAClick", { cta, source: "uae" });
}

// v52: the India home's calls to action, and the paid pilot's. source says
// where the click happened: "home-in", "pilot" or "audit-page".
export function trackHomeCTAClick(
  cta: "audit" | "whatsapp" | "pilot" | "lab",
  source: "home-in" | "pilot" | "audit-page" = "home-in",
): void {
  trackEvent("HomeCTAClick", { cta, source });
}

// ---------- v29: Preflight ----------

// Fires once when the Preflight landing page mounts. Custom, so it never
// counts as a ViewContent on the services funnel.
export function trackPreflightView(): void {
  trackEvent("PreflightView", { content_name: "Preflight", path: "/preflight" });
}

// v33.1: trackPreflightInitiateCheckout and trackPreflightPurchase are
// gone. They were Preflight-shaped wrappers that a second product's form
// had no reason to know about, which is exactly how the Anish Modi
// checkout shipped without an InitiateCheckout. Both events now come
// from lib/checkout/track.ts, which every product's form calls.


// v57: the audit has two addresses, /audit and /uae/audit (the UAE ads).
function auditPage(): string {
  if (typeof window !== "undefined" && window.location.pathname.startsWith("/uae/audit")) return "/uae/audit";
  return "/audit";
}
