// v62 (Anish, 10 Dec 2026): visit logs written to tabs of DD Leads CRM.
//   'Demo views'     one row per visit to a /for/<slug> page
//   'WhatsApp taps'  one row per WhatsApp tap anywhere on the site
// RAW writes (lib/preflight-sheets.ts), so nothing a visitor sends can
// run as a formula. Every value is capped and stripped of control
// characters here, on the server.

import { CRM_SHEET_ID, ist } from "@/lib/crm";
import { appendValues, isSheetsConfigured } from "@/lib/preflight-sheets";

export const DEMO_VIEWS_RANGE = "'Demo views'!A1";
export const WA_TAPS_RANGE = "'WhatsApp taps'!A1";

export function str(v: unknown, max = 200): string {
  if (typeof v !== "string") return "";
  // biome-ignore lint/suspicious/noControlCharactersInRegex: strip control characters
  return v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
}

export function num(v: unknown, max: number): number {
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(Math.round(n), max);
}

/** "Android phone · Instagram app", from the user agent. */
export function deviceFrom(ua: string | null): string {
  const u = ua ?? "";
  const os = /iPhone/.test(u)
    ? "iPhone"
    : /iPad/.test(u)
      ? "iPad"
      : /Android/.test(u)
        ? /Mobile/.test(u)
          ? "Android phone"
          : "Android tablet"
        : /Windows/.test(u)
          ? "Windows"
          : /Macintosh/.test(u)
            ? "Mac"
            : /Linux/.test(u)
              ? "Linux"
              : "Other";
  const app = /Instagram/.test(u)
    ? "Instagram app"
    : /FBAN|FBAV|FB_IAB/.test(u)
      ? "Facebook app"
      : /LinkedInApp/.test(u)
        ? "LinkedIn app"
        : /WhatsApp/.test(u)
          ? "WhatsApp"
          : "browser";
  return `${os} · ${app}`;
}

export function placeFrom(req: Request): string {
  const country = req.headers.get("x-vercel-ip-country") ?? "";
  const rawCity = req.headers.get("x-vercel-ip-city") ?? "";
  let city = rawCity;
  try {
    city = decodeURIComponent(rawCity);
  } catch {
    // keep as is
  }
  return [str(city, 60), str(country, 8)].filter(Boolean).join(", ");
}

export async function appendTrackRow(range: string, row: (string | number)[]): Promise<void> {
  if (!isSheetsConfigured(CRM_SHEET_ID)) {
    console.error(JSON.stringify({ route: "track", event: "sheet_not_configured", range }));
    return;
  }
  try {
    await appendValues(CRM_SHEET_ID, [row], range);
  } catch (e) {
    console.error(
      JSON.stringify({
        route: "track",
        event: "append_failed",
        range,
        error: e instanceof Error ? `${e.name}: ${e.message}` : String(e),
      }),
    );
  }
}

export function nowIst(): string {
  return ist(new Date());
}
