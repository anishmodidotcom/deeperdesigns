// v39: one site, two front doors. deeperdesigns.in is the India site;
// deeperdesigns.studio is the UAE home of the same site (Restart pack,
// 27 Nov 2026, section 14). The proxy rewrites the .studio root to /uae;
// every other page is shared, and a page that shows money or a phone
// number asks this module which region it is serving.

export type Region = "in" | "ae";

export const UAE_HOSTS = ["deeperdesigns.studio", "www.deeperdesigns.studio"] as const;

export const UAE_ORIGIN = "https://www.deeperdesigns.studio";
export const IN_ORIGIN = "https://www.deeperdesigns.in";

// v40: the domain plan (Anish, 30 Nov 2026). deeperdesigns.in stays
// primary: Indian pages, Indian documents and all email. deeperdesigns.
// studio serves the UAE and global pages (/uae at its root), the Gulf
// brochure and UAE ads, and is where the cold-email domains redirect.
// Every page has one home:
//   /uae          home is the .studio root (canonical already says so)
//   everything else  home is .in, whichever host served it
// Flip this to true once the domain is bought, added to Vercel and
// resolving. It turns on the .in /uae redirect to the .studio root and
// the en-AE hreflang on the India home.
// v46 (Anish, 2 Dec 2026): the domain is bought and attached, but for now
// .studio sends everything except /for/... to .in with a 308 (see
// next.config.ts). So /uae lives at deeperdesigns.in/uae and this stays
// false: turning it on would also send .in/uae to .studio, a loop.
export const UAE_DOMAIN_LIVE = false;

export const IN_HOSTS = ["deeperdesigns.in", "www.deeperdesigns.in"] as const;

export function isInHost(host: string | null | undefined): boolean {
  if (!host) return false;
  const h = host.toLowerCase().split(":")[0];
  return (IN_HOSTS as readonly string[]).includes(h);
}

export function isUaeHost(host: string | null | undefined): boolean {
  if (!host) return false;
  const h = host.toLowerCase().split(":")[0];
  return (UAE_HOSTS as readonly string[]).includes(h);
}

/** Region for a request: the .studio host, or an explicit ?region=ae
 *  (used on previews and for links from UAE ads before the domain is
 *  live). Anything else is India. */
export function regionFor(
  host: string | null | undefined,
  regionParam?: string | null,
  fromProxy?: string | null,
): Region {
  if (isUaeHost(host)) return "ae";
  if (regionParam === "ae" || regionParam === "in") return regionParam;
  if (fromProxy === "ae") return "ae";
  return "in";
}

// v47 (Anish, 2 Dec 2026): UAE visitors get the UAE version without
// asking. proxy.ts decides the region once per request (v50 order):
// ?region=ae|in for that page, then the footer choice, then this
// session's pick, then the .studio host, then Vercel's geo country (AE is
// the UAE, everything else India). It passes the answer
// to server pages as REGION_HEADER and to the browser as REGION_COOKIE,
// which the head script in app/layout.tsx copies onto <html data-region>
// before first paint, so static pages swap with CSS and never flash.
export const REGION_COOKIE = "dd_region";
// v50 (Anish, 3 Dec 2026): India visitors always get India unless they
// choose otherwise. v47 remembered any ?region=ae for a year, so one click
// on a UAE link (the UAE home's audit button carries ?region=ae) left an
// India visitor on the UAE version for a year. Now:
//   REGION_CHOICE_COOKIE   set only by the footer India | UAE switch, a
//                          deliberate choice, kept for a year
//   REGION_SESSION_COOKIE  set by ?region=ae|in or by opening /uae, kept
//                          until the browser closes
//   REGION_PICKED_COOKIE   the old v47 cookie, ignored and deleted
export const REGION_CHOICE_COOKIE = "dd_region_choice";
export const REGION_SESSION_COOKIE = "dd_region_session";
export const REGION_PICKED_COOKIE = "dd_region_picked";
export const REGION_HEADER = "x-dd-region";
export const UAE_COUNTRIES = ["AE"] as const;

export function regionFromCountry(country: string | null | undefined): Region {
  return country && (UAE_COUNTRIES as readonly string[]).includes(country.toUpperCase()) ? "ae" : "in";
}
