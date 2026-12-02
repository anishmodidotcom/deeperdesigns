// v35 part 1: hero hook selection, per request, before the homepage
// renders.
//
// Next 16 renamed the middleware file convention to proxy; see
// node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md.
//
// Why here rather than in the page: a page render cannot set a cookie,
// and the session cookie has to exist before the line is chosen, or the
// first request of a session would have nothing to hash. The proxy sets
// the cookie and hands the chosen line down as a request header, so the
// page reads one value and does no picking of its own.

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  REGION_COOKIE,
  REGION_HEADER,
  REGION_PICKED_COOKIE,
  type Region,
  isUaeHost,
  regionFromCountry,
} from "@/lib/region";
import {
  FORCED_COOKIE,
  HOOK_COOKIE,
  HOOK_FORCED_HEADER,
  HOOK_HEADER,
  SESSION_COOKIE,
  hookForSession,
  normaliseHook,
} from "@/lib/hero-hooks";

// Only the homepage carries the hook.
// v47: every page now runs the proxy for the region (UAE visitors by
// geo). API routes, Next's own files and anything with a file extension
// are skipped, so assets never pay for it.
export const config = { matcher: ["/((?!api/|_next/|.*\\.[a-zA-Z0-9]+$).*)"] };

const YEAR = 60 * 60 * 24 * 365;

// v47: the region for this request. ?region=ae|in is an explicit pick and
// is remembered; then a remembered pick; then the .studio host; then
// Vercel's geo country. A geo answer is not remembered as a pick, so it
// follows the visitor (a Dubai owner reading on a trip to Delhi sees the
// India site there).
function pickRegion(request: NextRequest): { region: Region; picked: Region | null } {
  const q = request.nextUrl.searchParams.get("region");
  if (q === "ae" || q === "in") return { region: q, picked: q };
  const remembered = request.cookies.get(REGION_PICKED_COOKIE)?.value;
  if (remembered === "ae" || remembered === "in") return { region: remembered, picked: null };
  if (isUaeHost(request.headers.get("host"))) return { region: "ae", picked: null };
  return { region: regionFromCountry(request.headers.get("x-vercel-ip-country")), picked: null };
}

function withRegionCookies(response: NextResponse, region: Region, picked: Region | null) {
  const base = { path: "/", sameSite: "lax", httpOnly: false } as const;
  response.cookies.set({ ...base, name: REGION_COOKIE, value: region, maxAge: YEAR });
  if (picked) response.cookies.set({ ...base, name: REGION_PICKED_COOKIE, value: picked, maxAge: YEAR });
  return response;
}

function newSessionId(): string {
  return crypto.randomUUID();
}

export function proxy(request: NextRequest) {
  const { region, picked } = pickRegion(request);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(REGION_HEADER, region);

  // Every page but the home: pass the region on and remember it.
  if (request.nextUrl.pathname !== "/") {
    return withRegionCookies(NextResponse.next({ request: { headers: requestHeaders } }), region, picked);
  }

  // v39: deeperdesigns.studio is the UAE home of this site. Its root
  // serves /uae; the address bar keeps showing the root. The hero hook
  // rotation is an India homepage concern and is skipped.
  // v46: next.config.ts redirects the .studio root to .in/uae before the
  // proxy runs, so on .studio this only matters once UAE_DOMAIN_LIVE.
  // v47: a UAE visitor on deeperdesigns.in gets the same UAE home at /.
  if (region === "ae") {
    return withRegionCookies(
      NextResponse.rewrite(new URL("/uae", request.url), { request: { headers: requestHeaders } }),
      region,
      picked,
    );
  }

  const existingSession = request.cookies.get(SESSION_COOKIE)?.value;
  const sessionId = existingSession || newSessionId();

  // ?h=1..5 wins and is remembered for the session, so an ad's message
  // match survives a click into the site and back. Anything else falls
  // through to the hash.
  const fromQuery = normaliseHook(request.nextUrl.searchParams.get("h"));
  const fromCookie = normaliseHook(request.cookies.get(FORCED_COOKIE)?.value);
  const hook = fromQuery ?? fromCookie ?? hookForSession(sessionId);

  requestHeaders.set(HOOK_HEADER, String(hook));
  if (fromQuery ?? fromCookie) requestHeaders.set(HOOK_FORCED_HEADER, "1");

  const response = NextResponse.next({ request: { headers: requestHeaders } });

  // Session cookies: no maxAge, so they end with the browser. Lax is
  // enough, because nothing here is a credential and the value only
  // decides a headline.
  const base = { path: "/", sameSite: "lax", httpOnly: false } as const;
  if (!existingSession) {
    response.cookies.set({ ...base, name: SESSION_COOKIE, value: sessionId });
  }
  if (fromQuery) {
    response.cookies.set({ ...base, name: FORCED_COOKIE, value: String(fromQuery) });
  }
  // Written every time, so the browser's PageView reports the line that
  // was actually rendered rather than recomputing it.
  response.cookies.set({ ...base, name: HOOK_COOKIE, value: String(hook) });

  return withRegionCookies(response, region, picked);
}
