// v39: one site, two front doors. deeperdesigns.in is the India site;
// deeperdesigns.studio is the UAE home of the same site (Restart pack,
// 27 Nov 2026, section 14). The proxy rewrites the .studio root to /uae;
// every other page is shared, and a page that shows money or a phone
// number asks this module which region it is serving.

export type Region = "in" | "ae";

export const UAE_HOSTS = ["deeperdesigns.studio", "www.deeperdesigns.studio"] as const;

export const UAE_ORIGIN = "https://www.deeperdesigns.studio";
export const IN_ORIGIN = "https://www.deeperdesigns.in";

export function isUaeHost(host: string | null | undefined): boolean {
  if (!host) return false;
  const h = host.toLowerCase().split(":")[0];
  return (UAE_HOSTS as readonly string[]).includes(h);
}

/** Region for a request: the .studio host, or an explicit ?region=ae
 *  (used on previews and for links from UAE ads before the domain is
 *  live). Anything else is India. */
export function regionFor(host: string | null | undefined, regionParam?: string | null): Region {
  if (isUaeHost(host)) return "ae";
  if (regionParam === "ae") return "ae";
  return "in";
}
