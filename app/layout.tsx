import type { Metadata } from "next";
import { Geist_Mono, Sora } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import { MotionConfig } from "motion/react";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import RegionWhatsApp from "@/components/RegionWhatsApp";
import ShowcaseNavigator from "@/components/ShowcaseNavigator";
import MetaPixel from "@/components/MetaPixel";
import MetaPageViewOnRouteChange from "@/components/MetaPageViewOnRouteChange";
import MetaAutoParams from "@/components/MetaAutoParams";
import AttributionCapture from "@/components/AttributionCapture";
import EngagementTracker from "@/components/EngagementTracker";
import VisitTracker from "@/components/VisitTracker";
import ShowcaseRouteProvider from "@/components/ShowcaseRouteProvider";
import SiteChrome from "@/components/SiteChrome";
import { StructuredData, ORGANIZATION_LD } from "@/components/StructuredData";

// v45: dd/studio. Sora is the one face people read; Geist Mono stays for
// labels, data and the live log. Instrument Serif and Geist Sans are
// retired: globals.css points their old variables at Sora, so every
// component that still names them renders in Sora without an edit.
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// v25.5: two fixes here.
//
// 1. alternates.canonical is gone. A canonical in the root layout is
//    inherited by every route that does not set its own, which meant the
//    48 /demos pages and the 404 all declared the homepage as their
//    canonical while also being noindexed, a contradictory pair of
//    signals. The homepage sets its own canonical in app/page.tsx.
// 2. The title and description here were the v21 homepage copy, kept
//    alive only as a fallback and already superseded by app/page.tsx. They
//    now describe the site generically, so any route that somehow lacks
//    metadata gets something accurate rather than stale homepage copy.
export const metadata: Metadata = {
  metadataBase: new URL("https://www.deeperdesigns.in"),
  // v47.1: no Call CTA anywhere (Anish, 2 Dec 2026). The footer shows the
  // numbers as plain text, and this stops iOS Safari turning them back
  // into tap-to-call links on its own.
  formatDetection: { telephone: false },
  title: "Deeper Designs",
  description: "A studio in Delhi and Dubai that builds AI systems around how your business already runs. Fixed price, owned by you.",
  openGraph: {
    title: "Deeper Designs",
    description: "A studio in Delhi and Dubai that builds AI systems around how your business already runs. Fixed price, owned by you.",
    url: "https://www.deeperdesigns.in/",
    siteName: "Deeper Designs",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: "Deeper Designs · Custom tools, built around how your business actually works." }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    // v52: this is the fallback every page without its own twitter block
    // inherits, so it names no market. It was "Custom tools for Indian
    // businesses", which is what /uae and /preflight/free were showing.
    title: "Deeper Designs · AI systems, built around your business",
    description: "We find what is holding your business back and build the AI systems that get you to your goal. Fixed price, owned by you.",
    images: ["/brand/og-deeperdesigns.png"],
  },
  // v30.2: the DD monogram from brand/v1 replaces the set that had been
  // left on the Next.js default (app/favicon.ico was still the Vercel
  // triangle). The tab icon is served as two media-scoped SVGs so a dark
  // tab strip gets the off-white mark and a light one the near-black
  // mark. app/favicon.ico (32 and 16), app/icon.png (512) and
  // app/apple-icon.png (180) are picked up by file convention.
  // Every icon is listed rather than left to the file convention: a
  // metadata.icons block replaces the convention's own links, so an
  // unlisted app/icon.png or app/apple-icon.png would ship as a route
  // nothing points at.
  icons: {
    icon: [
      { url: "/icon-dark.svg", media: "(prefers-color-scheme: dark)" },
      { url: "/icon-light.svg", media: "(prefers-color-scheme: light)" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
  // Meta domain verification (v17). Required for Business Manager to
  // attribute deeperdesigns.in to the DD ad account.
  // Google Search Console verification (v18) added alongside so GSC
  // can confirm ownership when Cowork submits the sitemap.
  other: {
    "facebook-domain-verification": "ctti8c403wm28szc3zwnntg41ljhgc",
    "google-site-verification": "xBf34m461jwmjJwAyBWOmSr5PsnrDPcQ21Ut6rzEVfM",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransitions>
      <html
        lang="en"
        className={`${sora.variable} ${geistMono.variable}`}
        suppressHydrationWarning
      >
        <head>
          {/* v47: the region (lib/region.ts) onto <html data-region> before
              first paint, so a UAE visitor's static page shows its .r-ae
              parts with no flash of the India ones. proxy.ts sets the
              cookie; ?region and the .studio host win, as in proxy.ts.
              v50: the cookie is the proxy's full answer (footer choice,
              session, host, geo), so it now comes before the host check. */}
          <script
            dangerouslySetInnerHTML={{
              __html:
                "(function(){try{var q=new URLSearchParams(location.search).get('region');var m=document.cookie.match(/(?:^|; )dd_region=(ae|in)/);var r=location.pathname==='/audit'?'in':/^\\/uae(\\/|$)/.test(location.pathname)?'ae':(q==='ae'||q==='in')?q:(m?m[1]:(/deeperdesigns\\.studio$/.test(location.hostname)?'ae':'in'));document.documentElement.setAttribute('data-region',r)}catch(e){}})();",
            }}
          />
        </head>
        <body>
          {/* v18.1: dd_visitor_id cookie, set once per browser, BEFORE
              hydration / any tracking event fires. Hashed and sent as
              external_id on every CAPI event so returning visitors
              aggregate in Meta. 1-year expiry, SameSite=Lax. */}
          <Script id="dd-visitor-id" strategy="beforeInteractive">
            {`(function(){
              try {
                if (!/(^|;\\s*)dd_visitor_id=/.test(document.cookie)) {
                  var id = (window.crypto && crypto.randomUUID)
                    ? crypto.randomUUID()
                    : (Date.now() + '-' + Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2));
                  document.cookie = 'dd_visitor_id=' + id + '; path=/; max-age=31536000; SameSite=Lax';
                }
              } catch (e) { /* cookies disabled, silent */ }
            })();`}
          </Script>
          {/* v25.5: skip link. The site opens with a fixed nav carrying a
              13-item industries menu, so a keyboard or screen reader user
              had to pass all of it on every page to reach the content. */}
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          {/* v25.5: one MotionConfig retrofits reduced-motion onto every
              motion/react component in the tree. GSAP, Lenis and the
              ambient videos already honoured the preference; the 144 files
              animating through motion/react did not. */}
          <MotionConfig reducedMotion="user">
            <ShowcaseRouteProvider>
              {/* v25.5: SmoothScroll no longer wraps the page. It attaches
                  scroll behaviour and renders nothing, so it sits beside
                  the content and loads as a lazy chunk. */}
              <SmoothScroll />
              {/* v29: the Preflight routes are their own composition, so
                  the sitewide nav, footer and floating WhatsApp button
                  are withheld there. Every other route is unchanged. */}
              <SiteChrome>
                <Nav />
              </SiteChrome>
              {children}
              <SiteChrome>
                <Footer />
                <WhatsAppButton />
                <ShowcaseNavigator />
              </SiteChrome>
              {/* v53: on every route, Preflight included: the UAE WhatsApp
                  number and the click events under every way in. */}
              <RegionWhatsApp />
            </ShowcaseRouteProvider>
          </MotionConfig>
          {/* v18: Organization JSON-LD lives in the head for every route. */}
          <StructuredData data={ORGANIZATION_LD} />
          <Analytics />
          {/* v33.1: AM_META_PIXEL_ID is server-only, so it is read here
              and handed down. MetaPixel decides by pathname which
              dataset the route belongs to. */}
          <MetaPixel amPixelId={process.env.AM_META_PIXEL_ID ?? null} />
          {/* v30.2: before the first PageView, so no event carries the
              automatic parameters on a route that should not send them. */}
          <MetaAutoParams />
          <AttributionCapture />
          <EngagementTracker />
          <VisitTracker />
          <MetaPageViewOnRouteChange />
        </body>
      </html>
    </ViewTransitions>
  );
}
