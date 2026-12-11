import { NextResponse, after } from "next/server";
import { notifyRecipients } from "@/lib/notify";
import { checkRate, clientKey, originAllowed } from "@/lib/api-guards";
import { isIndustrySlug } from "@/lib/industry-slugs";
import { DEMO_VIEWS_RANGE, appendTrackRow, deviceFrom, nowIst, num, placeFrom, str } from "@/lib/track-log";

// v62 (Anish, 10 Dec 2026): per-lead demo tracking.
//
// The page (components/DemoTracker.tsx) calls this twice per visit:
//   phase "open"   on load. The first open of a lead demo ever emails
//                  Anish. Nothing is written to the sheet yet.
//   phase "close"  when the visitor leaves or hides the tab, with the
//                  seconds on page, deepest scroll and button clicks.
//                  This writes the one row for the visit.
// Our own visits never reach here: ?preview=1 sets a cookie that the
// tracker checks before sending anything.
//
//   Opened (IST) | Demo | First open | Device | Place | Referrer |
//   Seconds on page | Max scroll % | Button clicks | Ad tracking

const SLUG_RE = /^[a-z0-9-]{1,60}$/;
const YEAR_MS = 365 * 24 * 60 * 60 * 1000;
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL ?? "anish.modi@deeperdesigns.in";

export async function POST(req: Request) {
  if (!originAllowed(req)) return NextResponse.json({ ok: false }, { status: 403 });
  const rate = await checkRate(`demoTrack:${clientKey(req)}`, 120, 60 * 60 * 1000);
  if (!rate.ok) return NextResponse.json({ ok: false }, { status: 429 });

  let raw: Record<string, unknown>;
  try {
    raw = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const slug = str(raw.slug, 60);
  if (!SLUG_RE.test(slug)) return NextResponse.json({ ok: false }, { status: 400 });
  const lead = !isIndustrySlug(slug);
  const device = deviceFrom(req.headers.get("user-agent"));
  const place = placeFrom(req);
  const referrer = str(raw.referrer, 200) || "(none)";

  if (raw.phase === "open") {
    // checkRate with a limit of 1 a year is a "first time ever" flag in KV.
    const first = lead ? (await checkRate(`demoFirstOpen:${slug}`, 1, YEAR_MS)).ok : false;
    if (first) after(() => sendFirstOpen(slug, device, place, referrer));
    return NextResponse.json({ ok: true, first });
  }

  if (raw.phase === "close") {
    const row = [
      nowIst(),
      `/for/${slug}`,
      raw.first === true ? "Y" : "N",
      device,
      place,
      referrer,
      num(raw.seconds, 86400),
      num(raw.scroll, 100),
      str(raw.clicks, 500),
      str(raw.utm, 300),
    ];
    after(() => appendTrackRow(DEMO_VIEWS_RANGE, row));
    return NextResponse.json({ ok: true });
  }
  return NextResponse.json({ ok: false }, { status: 400 });
}

async function sendFirstOpen(slug: string, device: string, place: string, referrer: string): Promise<void> {
  if (!process.env.RESEND_API_KEY) {
    console.log(`[track dev] first open /for/${slug}`);
    return;
  }
  const url = `https://www.deeperdesigns.in/for/${slug}`;
  const text = [
    `A demo was opened for the first time.`,
    "",
    `Demo: ${url}`,
    `Opened (IST): ${nowIst()}`,
    `Device: ${device}`,
    `Place: ${place || "unknown"}`,
    `Came from: ${referrer}`,
    "",
    "Time on page, scroll and clicks are added to the 'Demo views' tab when they leave the page.",
  ].join("\n");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${process.env.RESEND_API_KEY}` },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "Deeper Designs <no-reply@deeperdesigns.in>",
        to: notifyRecipients(NOTIFY_EMAIL),
        subject: `Demo opened: /for/${slug}`,
        text,
      }),
    });
    if (!res.ok) {
      console.error(JSON.stringify({ route: "track-demo", event: "first_open_email_failed", status: res.status }));
    }
  } catch (e) {
    console.error(
      JSON.stringify({ route: "track-demo", event: "first_open_email_error", error: e instanceof Error ? e.message : String(e) }),
    );
  }
}
