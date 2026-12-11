import { NextResponse } from "next/server";
import { checkRate, clientKey, originAllowed } from "@/lib/api-guards";
import { cleanAttribution } from "@/lib/ad-attribution";
import { CRM_SHEET_ID } from "@/lib/crm";
import { appendRowGetNumber, isSheetsConfigured, readRange, writeRanges } from "@/lib/preflight-sheets";
import { deviceFrom, nowIst, num, placeFrom, str } from "@/lib/track-log";

// v63 (11 Dec 2026): one row per page view in the 'Site visits' tab of DD
// Leads CRM, for every visit to /audit or /uae/audit and every landing
// that carries an ad click (fbclid or utm_source). It joins the ad click
// (fbclid, UTMs, landing time) to what the visitor did next.
//
//   phase "open"    on load: writes the row, returns its row number
//   phase "update"  later: seconds on page, deepest scroll, clicks, and
//                   the time of the first form keystroke and the first
//                   WhatsApp tap. Only writes to a row whose column A
//                   holds the same visit id, so a client cannot touch
//                   any other row.
//
// A Visit ID | B Landed (IST) | C Page | D Region | E fbclid |
// F utm_source | G utm_medium | H utm_campaign | I utm_content |
// J Device | K Place | L Referrer | M Seconds on page | N Max scroll % |
// O Form start (IST) | P WhatsApp tap (IST) | Q Clicks

const TAB = "Site visits";
const VISIT_RE = /^[a-z0-9]{12}$/;

export async function POST(req: Request) {
  if (!originAllowed(req)) return NextResponse.json({ ok: false }, { status: 403 });
  const rate = await checkRate(`visitTrack:${clientKey(req)}`, 300, 60 * 60 * 1000);
  if (!rate.ok) return NextResponse.json({ ok: false }, { status: 429 });
  let raw: Record<string, unknown>;
  try {
    raw = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const visit = str(raw.visit, 12);
  if (!VISIT_RE.test(visit)) return NextResponse.json({ ok: false }, { status: 400 });
  if (!isSheetsConfigured(CRM_SHEET_ID) || !CRM_SHEET_ID) return NextResponse.json({ ok: true, row: 0 });

  try {
    if (raw.phase === "open") {
      const page = str(raw.page, 120);
      if (!page.startsWith("/")) return NextResponse.json({ ok: false }, { status: 400 });
      const a = cleanAttribution(raw.attribution);
      const row = await appendRowGetNumber(CRM_SHEET_ID, `'${TAB}'!A1`, [
        visit,
        nowIst(),
        page,
        raw.region === "ae" ? "UAE" : "India",
        a.fbclid ?? "",
        a.utm_source ?? "",
        a.utm_medium ?? "",
        a.utm_campaign ?? "",
        a.utm_content ?? "",
        deviceFrom(req.headers.get("user-agent")),
        placeFrom(req),
        str(raw.referrer, 200) || "(none)",
        "",
        "",
        "",
        "",
        "",
      ]);
      return NextResponse.json({ ok: true, row });
    }

    if (raw.phase === "update") {
      const row = num(raw.row, 200000);
      if (row < 2) return NextResponse.json({ ok: false }, { status: 400 });
      const cur = (await readRange(CRM_SHEET_ID, `'${TAB}'!A${row}:Q${row}`))[0] ?? [];
      if (cur[0] !== visit) return NextResponse.json({ ok: false }, { status: 409 });
      const data: { range: string; values: (string | number)[][] }[] = [];
      if (raw.seconds !== undefined) {
        data.push({ range: `'${TAB}'!M${row}:N${row}`, values: [[num(raw.seconds, 86400), num(raw.scroll, 100)]] });
      }
      if (raw.clicks !== undefined) data.push({ range: `'${TAB}'!Q${row}`, values: [[str(raw.clicks, 500)]] });
      // First time only: a later keystroke or tap never moves the time.
      if (raw.form_start === true && !cur[14]) data.push({ range: `'${TAB}'!O${row}`, values: [[nowIst()]] });
      if (raw.wa_tap === true && !cur[15]) data.push({ range: `'${TAB}'!P${row}`, values: [[nowIst()]] });
      if (data.length) await writeRanges(CRM_SHEET_ID, data);
      return NextResponse.json({ ok: true });
    }
  } catch (e) {
    console.error(
      JSON.stringify({ route: "track-visit", event: "sheet_failed", error: e instanceof Error ? e.message : String(e) }),
    );
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: false }, { status: 400 });
}
