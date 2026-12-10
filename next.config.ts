import type { NextConfig } from "next";
import { PUBLIC_DEMOS } from "./lib/public-demos";
import { IN_ORIGIN, UAE_DOMAIN_LIVE, UAE_ORIGIN } from "./lib/region";

// v46: deeperdesigns.studio (apex and www) is attached to this project
// and sends people to deeperdesigns.in with a 308 (Anish, 2 Dec 2026).
// The root lands on /uae, because the Gulf brochure prints
// deeperdesigns.studio as its address. Every other path keeps its path.
// Left alone on .studio, so they serve from this host:
//   /for/...     the per-company email map pages
//   /demos       the Live demos index, and /demos/<slug> for the public
//                demos listed in lib/public-demos.ts. The other pages under
//                /demos (the industry tool demos) still go to .in.
//   /_next/...   the scripts and styles those pages load
//   /api/...     the forms on those pages
//   any file     images, icons, robots.txt and the like
// v56 (Anish, 7 Dec 2026): the public live demos stay on .studio.
const PUBLIC_DEMO_PATHS = PUBLIC_DEMOS.map((d) => d.slug).join("|");
const STUDIO_HOST = [{ type: "host" as const, value: "(www\\.)?deeperdesigns\\.studio" }];

// Content-Security-Policy.
//
// F8 v16 retry on A+ (the v15.2 deferred item): the nonce-based migration
// hit the same wall a second time.
//   - With 'strict-dynamic' + nonce, framework chunk <script src=...>
//     tags were blocked (v15.2 finding).
//   - Without 'strict-dynamic', script chunks load via 'self' fine, but
//     Next.js's inline RSC bootstrap scripts are blocked — they cannot
//     receive an auto-nonce on statically-prerendered pages because the
//     render-time HTML mutation never happens at request time.
// Static prerendering is the architectural constraint. Forcing every
// page through `connection()` to opt out would cost site-wide TTFB for
// one letter on securityheaders.com.
// Per spec, A is accepted and we keep 'unsafe-inline' on script-src.
// Path to A+ in a future PR: pick the highest-traffic surfaces (root,
// /work/maplelens, /work/deeper-content), force them dynamic with
// `await connection()`, measure TTFB, ratchet outward if acceptable.
//
// Tailwind v4 and the inline-styled showcase pages also need
// `style-src 'unsafe-inline'`.
// Vercel Analytics needs vercel.live + va.vercel-scripts.com on
// script/connect. Per-site links into deeperdesigns subdomains
// (cge.deeperdesigns.in, etc.) land via img + connect; allow
// *.deeperdesigns.in across the relevant directives.
//
// v17.1: Meta Pixel needs Facebook + connect.facebook.net domains
// allowlisted on script-src (loads fbevents.js), img-src (the noscript
// tracking pixel + tr beacons), connect-src (fbq POSTs back to FB), and
// frame-src (Pixel uses an iframe for some matching surfaces).
// v29: Razorpay Standard Checkout on /preflight. checkout.js is fetched
// from checkout.razorpay.com and renders the payment modal in an iframe
// served from api.razorpay.com, which then talks back to *.razorpay.com
// and loads bank and wallet artwork from cdn.razorpay.com. Card and
// netbanking flows submit forms into that iframe, so form-action needs
// the same origins.
//
// These are added to the single site-wide CSP rather than a second
// header scoped to /preflight: two Content-Security-Policy headers are
// enforced as their intersection, so a narrower second one would still
// block the script. The origins are inert on every other route because
// nothing else references them.
// v29.3: the Meta Pixel falls back to a form POST to
// https://www.facebook.com/tr/ when it cannot use an image or fetch
// beacon, and form-action listed only 'self' and Razorpay, so the
// browser refused it. Browser-side events, Purchase among them, could
// fail silently. script-src, img-src and connect-src already permitted
// the Facebook origins; form-action did not.
const FACEBOOK = "https://www.facebook.com";

const RAZORPAY_SCRIPT = "https://checkout.razorpay.com";
const RAZORPAY_API = "https://api.razorpay.com";
const RAZORPAY_ANY = "https://*.razorpay.com";

const CSP = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com https://vercel.live https://connect.facebook.net https://*.facebook.net ${RAZORPAY_SCRIPT} ${RAZORPAY_ANY}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  `img-src 'self' data: blob: https://*.deeperdesigns.in https://*.vercel.app https://www.facebook.com https://*.facebook.com https://connect.facebook.net ${RAZORPAY_ANY}`,
  "media-src 'self' https://*.deeperdesigns.in",
  `connect-src 'self' https://*.deeperdesigns.in https://vitals.vercel-insights.com https://vercel.live https://va.vercel-scripts.com https://www.facebook.com https://*.facebook.com https://connect.facebook.net https://graph.facebook.com https://*.conversionsapigateway.com https://fh-118116076e9a4c2a96a99fbb70bea2a0.ecs.us-west-2.on.aws ${RAZORPAY_API} ${RAZORPAY_ANY}`,
  `frame-src 'self' https://vercel.live https://www.facebook.com ${RAZORPAY_API} ${RAZORPAY_SCRIPT} ${RAZORPAY_ANY}`,
  "object-src 'none'",
  "base-uri 'self'",
  `form-action 'self' ${FACEBOOK} ${RAZORPAY_API} ${RAZORPAY_ANY}`,
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
  { key: "Content-Security-Policy", value: CSP },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
  // F14: override any upstream-injected wildcard. Our codebase never sets
  // ACAO, but the v15.0 audit caught `Access-Control-Allow-Origin: *` on
  // the HTML document response. That can only be coming from the Vercel
  // edge (e.g. on redirect responses or CDN defaults). Pinning it to our
  // own origin here makes user-defined-header precedence win and locks
  // the document to same-origin reads.
  { key: "Access-Control-Allow-Origin", value: "https://www.deeperdesigns.in" },
] as const;

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  // v30: the teardown and the audit are the same offer described two
  // ways, so /teardown is retired into /audit. Permanent, so the link
  // equity and any bookmark follow rather than 404.
  // v32.1: the four showcase slugs that carried a brand name colliding with
  // a real company are renamed, and every old path redirects permanently so
  // no external link or index entry breaks.
  async redirects() {
    return [
      { source: "/", has: STUDIO_HOST, destination: `${IN_ORIGIN}/uae`, permanent: true },
      // v62 (Anish, 10 Dec 2026): /audit is always the India page, on
      // either domain. Not permanent, so browsers do not cache it.
      { source: "/audit", has: STUDIO_HOST, destination: `${IN_ORIGIN}/audit`, permanent: false },
      {
        source: `/:path((?!for(?:/|$)|demos$|demos/(?:${PUBLIC_DEMO_PATHS})(?:/|$)|_next/|api/|.*\\.[a-zA-Z0-9]+$).+)`,
        has: STUDIO_HOST,
        // v55 (5 Dec 2026): deeperdesigns.studio is the UAE address, so a
        // path typed on it lands on the UAE version of that page.
        // deeperdesigns.studio/audit used to open the India audit page for
        // anyone outside the UAE. ?region=ae shows the UAE version and
        // holds it for the visit (proxy.ts).
        destination: `${IN_ORIGIN}/:path?region=ae`,
        permanent: true,
      },
      { source: "/teardown", destination: "/audit", permanent: true },
      // v53 (Anish, 5 Dec 2026): one form page. The older "study" form goes
      // to the audit everywhere; its ?from= label travels with it.
      { source: "/start-your-study", destination: "/audit", permanent: true },
      // The process is now the four-step ladder on Services.
      { source: "/process", destination: "/services#how-we-work", permanent: true },
      // v40: once deeperdesigns.studio is live, /uae on the India host
      // goes to its one home, the .studio root.
      ...(UAE_DOMAIN_LIVE
        ? [
            {
              source: "/uae",
              has: [{ type: "host" as const, value: "(www\\.)?deeperdesigns\\.in" }],
              destination: `${UAE_ORIGIN}/`,
              permanent: true,
            },
          ]
        : []),
      // v37: the twenty concept studies are retired. Their pages, and the
      // four pre-v32.1 slugs that pointed at them, go to /software, the
      // page that answers the same question with what is real.
      ...[
        "veda-glow", "brightpath", "autobazaar", "hivedesk",
        "anvaya", "autharo", "bharat-steel", "earth-and-fire",
        "kadak-chai", "karan-legal", "malabar-spice", "meera-wellness",
        "nestworks", "nomad-trails", "oud-and-ember", "pawstay",
        "sahaja-farms", "slateway", "smilefirst", "studio-noor",
        "stumpvision", "sugar-lane", "zaatar-republic", "zara-fitness",
      ].map((slug) => ({
        source: `/work/${slug}`,
        destination: "/software",
        permanent: true,
      })),
    ];
  },

  async headers() {
    // v29: /preflight relaxes Cross-Origin-Opener-Policy by exactly one
    // step, from same-origin to same-origin-allow-popups. Razorpay's
    // netbanking and some UPI flows open the bank in a popup and post
    // the result back through window.opener, which same-origin severs.
    // allow-popups keeps this document isolated from anything that opens
    // IT, which is the property that matters here, and only loosens the
    // link to windows this page opens itself.
    //
    // It is a replacement, not an addition: two COOP headers on one
    // response is undefined behaviour, so the Preflight list is built by
    // swapping the value rather than appending a second entry.
    const preflightHeaders = SECURITY_HEADERS.map((h) =>
      h.key === "Cross-Origin-Opener-Policy"
        ? { key: h.key, value: "same-origin-allow-popups" }
        : { key: h.key, value: h.value },
    );
    // Order matters: Next merges matching entries by header key and the
    // last match wins, so the Preflight entries sit after the catch-all.
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS.map((h) => ({ key: h.key, value: h.value })),
      },
      {
        source: "/preflight",
        headers: preflightHeaders,
      },
      {
        source: "/preflight/:path*",
        headers: preflightHeaders,
      },
      // v38: the email signature source page and its images live under
      // /signature. They are for pasting into mail clients, not for
      // search engines.
      // v38.2: images that are shown inside email have to load from a
      // mail client's origin, and the catch-all's Cross-Origin-Resource-
      // Policy of same-site blocks exactly that: Gmail's signature editor
      // showed the photo and the old monogram as broken images. These two
      // paths hold only public brand images meant to be embedded
      // elsewhere, so they opt out to cross-origin. Nothing else changes.
      {
        source: "/signature/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cross-Origin-Resource-Policy", value: "cross-origin" },
        ],
      },
      {
        source: "/brand/:path*",
        headers: [{ key: "Cross-Origin-Resource-Policy", value: "cross-origin" }],
      },
    ];
  },
};

export default nextConfig;
