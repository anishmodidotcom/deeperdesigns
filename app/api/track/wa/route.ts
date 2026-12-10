import { NextResponse, after } from "next/server";
import { checkRate, clientKey, originAllowed } from "@/lib/api-guards";
import { WA_TAPS_RANGE, appendTrackRow, deviceFrom, nowIst, placeFrom, str } from "@/lib/track-log";

// v62 (Anish, 10 Dec 2026): every WhatsApp tap on the site, one row in
// the 'WhatsApp taps' tab. Sent by components/RegionWhatsApp.tsx with a
// beacon at the moment of the tap.
//
//   Tapped (IST) | Page | Region | Device | Place | Ad tracking

export async function POST(req: Request) {
  if (!originAllowed(req)) return NextResponse.json({ ok: false }, { status: 403 });
  const rate = await checkRate(`waTrack:${clientKey(req)}`, 60, 60 * 60 * 1000);
  if (!rate.ok) return NextResponse.json({ ok: false }, { status: 429 });
  let raw: Record<string, unknown>;
  try {
    raw = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const page = str(raw.page, 120);
  if (!page.startsWith("/")) return NextResponse.json({ ok: false }, { status: 400 });
  const region = raw.region === "ae" ? "UAE" : "India";
  const row = [nowIst(), page, region, deviceFrom(req.headers.get("user-agent")), placeFrom(req), str(raw.utm, 300)];
  after(() => appendTrackRow(WA_TAPS_RANGE, row));
  return NextResponse.json({ ok: true });
}
