// v61 (OS Brain, 9 Dec 2026): ad attribution for the audit form.
//
// The five keys are read from the URL on every page load (AttributionCapture
// in the root layout) and kept in sessionStorage, so a visitor who lands on
// the home from an ad and opens the audit later still carries them. A new
// URL that carries any of the keys replaces the stored set (last touch).
// The form sends them with the submission; the server re-checks them
// (cleanAttribution) and stores them with the lead in the sheet and email.

export const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid"] as const;
export type AttributionKey = (typeof ATTRIBUTION_KEYS)[number];
export type Attribution = Partial<Record<AttributionKey, string>>;

const STORE = "dd-attribution";
const MAX = 256;

function clean(v: unknown): string {
  if (typeof v !== "string") return "";
  // biome-ignore lint/suspicious/noControlCharactersInRegex: strip control characters
  return v.replace(/[\u0000-\u001f\u007f]/g, "").trim().slice(0, MAX);
}

/** Server and client: keep only the five known keys, as short plain strings. */
export function cleanAttribution(raw: unknown): Attribution {
  const out: Attribution = {};
  if (!raw || typeof raw !== "object") return out;
  for (const k of ATTRIBUTION_KEYS) {
    const v = clean((raw as Record<string, unknown>)[k]);
    if (v) out[k] = v;
  }
  return out;
}

export function captureAttribution(): void {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const next = cleanAttribution(Object.fromEntries(ATTRIBUTION_KEYS.map((k) => [k, params.get(k)])));
    if (Object.keys(next).length === 0) return;
    window.sessionStorage.setItem(STORE, JSON.stringify(next));
  } catch {
    // Storage blocked. Attribution must never break a page.
  }
}

export function readAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  try {
    // The current URL wins, in case capture has not run yet.
    captureAttribution();
    return cleanAttribution(JSON.parse(window.sessionStorage.getItem(STORE) ?? "{}"));
  } catch {
    return {};
  }
}

/** One line for the sheet and email: "utm_source=meta; utm_campaign=x". */
export function attributionLine(a: Attribution | undefined): string {
  if (!a) return "";
  return ATTRIBUTION_KEYS.filter((k) => a[k]).map((k) => `${k}=${a[k]}`).join("; ");
}
