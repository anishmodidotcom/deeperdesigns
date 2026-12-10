"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isPreviewBrowser, scrollPercent } from "@/lib/beacon";
import { trackEvent } from "@/lib/meta-events";

// v62 (Anish, 10 Dec 2026): time on page and scroll depth on the two
// homes and both audit pages, as custom pixel events (browser and server
// leg, one event id, like every other event):
//   ScrollDepth   once per threshold reached: 25, 50, 75, 100
//   TimeOnPage    once, the first time the page is hidden or left, with
//                 seconds since it opened and the deepest scroll
// Browsers marked with ?preview=1 send nothing.

const PAGES = new Set(["/", "/uae", "/audit", "/uae/audit"]);
const STEPS = [25, 50, 75, 100];

export default function EngagementTracker() {
  const pathname = usePathname() ?? "";
  useEffect(() => {
    if (!PAGES.has(pathname) || isPreviewBrowser()) return;
    const region = () =>
      // v62: /audit is always India and /uae/* always the UAE, even after a
      // client-side move from a page of the other region.
      window.location.pathname === "/audit"
        ? "in"
        : window.location.pathname.startsWith("/uae")
          ? "ae"
          : document.documentElement.getAttribute("data-region") === "ae"
            ? "ae"
            : "in";
    const started = Date.now();
    const sent = new Set<number>();
    let max = 0;
    let done = false;
    const onScroll = () => {
      const p = scrollPercent();
      if (p > max) max = p;
      for (const s of STEPS) {
        if (p >= s && !sent.has(s)) {
          sent.add(s);
          trackEvent("ScrollDepth", { source_page: pathname, percent: s, region: region() });
        }
      }
    };
    const finish = () => {
      if (done) return;
      done = true;
      trackEvent("TimeOnPage", {
        source_page: pathname,
        seconds: Math.round((Date.now() - started) / 1000),
        max_scroll: max,
        region: region(),
      });
    };
    const onHide = () => {
      if (document.visibilityState === "hidden") finish();
    };
    const t = window.setTimeout(onScroll, 1200);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", finish);
    return () => {
      window.clearTimeout(t);
      finish();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", finish);
    };
  }, [pathname]);
  return null;
}
