"use client";

"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";

// Standard Meta Pixel base code, split across two strategies.
//
// v25.5: the base snippet initialises the pixel but no longer fires
// PageView itself. It used to fire one with no event_id and no CAPI
// mirror, so the ad-click landing view was the one hit with no server
// signal to fall back on. MetaPageViewOnRouteChange now fires every
// PageView through lib/meta-events.ts, so all of them, initial load
// included, are deduplicated against the CAPI mirror like every other
// event.
//
// v27: the stub and init move to beforeInteractive, and only the network
// fetch of fbevents.js stays afterInteractive.
//
// Why: Events Manager showed ForScrolled75, ForBuildCTAClick and
// ForLeadCTAClick arriving server side only, while ForPageView and
// ViewContent arrived on both legs. The difference between those two sets
// is when they fire. The working ones fire on mount; the failing ones fire
// on user interaction, late in the page's life, and two of the three are
// immediately followed by a navigation.
//
// With the whole snippet running afterInteractive there was a window in
// which window.fbq did not exist yet. Anything fired in that window went
// into the module-scoped queue in lib/meta-events.ts, which is destroyed
// with the page. Defining the stub and calling init at beforeInteractive
// closes that window: window.fbq exists from the first byte of script, so
// every event lands in fbq's own queue in the right order behind init, and
// fbevents flushes it whenever it arrives. The external script is still
// fetched afterInteractive, so nothing here costs paint time.
//
// v30.2: autoConfig is turned off in the stub, immediately after init.
// With it on, fbevents scans the page for price-like markup and attaches
// what it finds to every event as automatic parameters. On this site that
// produced ap[contents]=[{"item_price":0}] and ap[currency]=INR on every
// page, including pages that sell nothing, so the dataset carried a zero
// priced item against a currency for ordinary content views. Turning it
// off here means no event can carry those parameters before the page has
// decided whether it should. MetaAutoParams turns it back on for the
// Preflight routes, which are the only ones with a price on them.

// v33.1: which pixel a route belongs to. A product sold on someone
// else's behalf reports to their dataset, so its routes initialise
// their pixel and only theirs: two pixels on one page would record the
// sale twice, once in each dataset.
//
// The ids arrive as props because only the Deeper Designs one is
// NEXT_PUBLIC. AM_META_PIXEL_ID is server-only, so the root layout reads
// it and passes it down, which is the pattern lib/products.ts already
// requires of anything the browser needs.
const PRODUCT_PIXEL_PREFIXES: { prefix: string; key: "am" }[] = [
  { prefix: "/checkout/claude-setup-intensive", key: "am" },
];

export default function MetaPixel({
  amPixelId = null,
}: {
  amPixelId?: string | null;
}) {
  const pathname = usePathname() ?? "";
  const productRoute = PRODUCT_PIXEL_PREFIXES.find(
    (p) => pathname === p.prefix || pathname.startsWith(`${p.prefix}/`),
  );

  // A product route uses its own pixel. When that product has no pixel
  // configured it falls back to the sitewide one rather than going dark;
  // the server logs the same fallback when its half of the pair runs.
  const pixelId = productRoute
    ? (amPixelId?.trim() || process.env.NEXT_PUBLIC_META_PIXEL_ID)
    : process.env.NEXT_PUBLIC_META_PIXEL_ID;

  // No-op when the env var is unset (local dev without credentials,
  // or pre-Vercel-config deploys). Keeps the build clean.
  if (!pixelId) return null;

  return (
    <>
      {/* Stub plus init, defined before anything can fire an event.
          v66 (11 Dec 2026): it also starts loading fbevents.js at once
          (async, so it never blocks paint) and fires the landing PageView
          straight away, instead of both waiting for the page's JavaScript
          to hydrate. On a slow phone that wait was seconds, and an ad click
          only counts as a landing page view once this PageView goes out.
          trackPageView() sends the server half under the same event id. */}
      <Script id="meta-pixel-stub" strategy="beforeInteractive">
        {`
!function(f,b,e,v,n){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];var t=b.createElement(e);t.async=!0;t.id='meta-pixel-lib';
t.src='https://connect.facebook.net/en_US/fbevents.js';
var s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script');
fbq('init', '${pixelId}');
fbq('set', 'autoConfig', false, '${pixelId}');
try{var id=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now())+Math.random().toString(16).slice(2);
var d={path:location.pathname};var m=document.cookie.match(/(?:^|;\\s*)dd_hook_n=([0-9]+)/);
if(m){var h=Number(m[1]);if(h>=1&&h<=5)d.hero_hook=h;}
fbq('track','PageView',d,{eventID:id});window.__ddPV={id:id,path:location.pathname,data:d};}catch(x){}
        `}
      </Script>
      <noscript>
        {/* Raw <img> intentional: noscript is JS-disabled fallback,
            next/image would have nothing to bind to. eslint exception
            is the correct treatment. */}
        <img
          height={1}
          width={1}
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
