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
  REGION_CHOICE_COOKIE,
  REGION_COOKIE,
  REGION_HEADER,
  REGION_PICKED_COOKIE,
  REGION_SESSION_COOKIE,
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


// v47: the region for this request.
// v50 (Anish, 3 Dec 2026): India is the default for everyone outside the
// UAE, and nothing a visitor merely clicks sticks for long. In order:
//   ?region=ae|in      this page, and the rest of this browser session
//   footer choice      the India | UAE switch, kept for a year
//   session pick       an earlier ?region, or opening /uae, this session
//   .studio host       the UAE front door
//   Vercel geo         AE is the UAE, everywhere else India
// Opening /uae counts as a session pick of the UAE (the Gulf brochure
// sends readers there), unless the visitor has chosen in the footer.
function isRegion(v: string | undefined | null): v is Region {
  return v === "ae" || v === "in";
}

function pickRegion(request: NextRequest): { region: Region; session: Region | null } {
  // v62 (Anish, 10 Dec 2026): /audit is always the India page, whatever
  // the geo, a cookie or ?region says. /uae/audit is the UAE one (below).
  if (request.nextUrl.pathname === "/audit") return { region: "in", session: null };
  const q = request.nextUrl.searchParams.get("region");
  if (isRegion(q)) return { region: q, session: q };
  const choice = request.cookies.get(REGION_CHOICE_COOKIE)?.value;
  if (isRegion(choice)) return { region: choice, session: null };
  const path = request.nextUrl.pathname;
  // v57: /uae/audit (and any page under /uae) is the UAE too.
  if (path === "/uae" || path.startsWith("/uae/")) return { region: "ae", session: "ae" };
  const session = request.cookies.get(REGION_SESSION_COOKIE)?.value;
  if (isRegion(session)) return { region: session, session: null };
  if (isUaeHost(request.headers.get("host"))) return { region: "ae", session: null };
  return { region: regionFromCountry(request.headers.get("x-vercel-ip-country")), session: null };
}

// dd_region is written on every page response, for the head script in
// app/layout.tsx; it is a session cookie because the proxy recomputes it
// each time anyway. The old year-long dd_region_picked is deleted wherever
// it is found, which is what releases visitors stuck on the UAE version.
function withRegionCookies(
  response: NextResponse,
  region: Region,
  session: Region | null,
  request: NextRequest,
) {
  const base = { path: "/", sameSite: "lax", httpOnly: false } as const;
  response.cookies.set({ ...base, name: REGION_COOKIE, value: region });
  // v67 (12 Dec 2026): the browsing choice lasts 30 minutes, not "the
  // browser session". Chrome restores session cookies on restart, so an
  // India visitor who once opened a UAE page kept getting the UAE home for
  // days. Every /uae page view renews the 30 minutes.
  if (session) response.cookies.set({ ...base, name: REGION_SESSION_COOKIE, value: session, maxAge: 30 * 60 });
  if (request.cookies.has(REGION_PICKED_COOKIE)) response.cookies.delete(REGION_PICKED_COOKIE);
  return response;
}

function newSessionId(): string {
  return crypto.randomUUID();
}

// v62 (10 Dec 2026): a demo link pasted into WhatsApp or LinkedIn with a
// full stop or bracket after it opens /for/kairus. (a 404). Any /for/<slug>
// followed by . , ) ! ? (or their encoded forms) goes to /for/<slug>,
// with the query string kept.
const TRAILING_PUNCT = /^(\/for\/[a-z0-9-]+?)(?:[.,)!?]|%2[Cc9]|%21|%3[Ff])+\/?$/;

export function proxy(request: NextRequest) {
  const punct = request.nextUrl.pathname.match(TRAILING_PUNCT);
  if (punct) {
    const url = request.nextUrl.clone();
    url.pathname = punct[1];
    return NextResponse.redirect(url, 308);
  }
  const { region, session } = pickRegion(request);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(REGION_HEADER, region);

  // Every page but the home: pass the region on and remember it.
  if (request.nextUrl.pathname !== "/") {
    return withRegionCookies(NextResponse.next({ request: { headers: requestHeaders } }), region, session, request);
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
      session,
      request,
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

  return withRegionCookies(response, region, session, request);
}
