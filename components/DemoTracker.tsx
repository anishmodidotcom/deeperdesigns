"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { attributionLine, readAttribution } from "@/lib/ad-attribution";
import { isPreviewBrowser, scrollPercent, sendBeacon } from "@/lib/beacon";

// v62 (Anish, 10 Dec 2026): one row per visit to a /for/<slug> page in the
// 'Demo views' tab (app/api/track/demo). Sends an "open" on load (the
// first open of a lead demo emails Anish) and a "close" the first time
// the page is hidden or left, with seconds on page, deepest scroll and
// the buttons and links clicked. Browsers marked with ?preview=1 send
// nothing.

function label(el: Element): string {
  const raw = el.getAttribute("aria-label") || (el as HTMLElement).innerText || el.textContent || "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 40) || el.tagName.toLowerCase();
}

export default function DemoTracker() {
  const pathname = usePathname() ?? "";
  useEffect(() => {
    const m = pathname.match(/^\/for\/([a-z0-9-]+)\/?$/);
    if (!m || isPreviewBrowser()) return;
    const slug = m[1];
    const started = Date.now();
    let maxScroll = scrollPercent();
    let first = false;
    let closed = false;
    const clicks = new Map<string, number>();

    void fetch("/api/track/demo", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ phase: "open", slug, referrer: document.referrer }),
    })
      .then((r) => r.json())
      .then((j: { first?: boolean }) => {
        first = j.first === true;
      })
      .catch(() => {});

    const onScroll = () => {
      // v65: a step-by-step demo reports its furthest step as the progress.
      const p = Math.max(scrollPercent(), Number(document.documentElement.dataset.demoProgress ?? 0));
      if (p > maxScroll) maxScroll = p;
    };
    const onClick = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.("button, a, [role=button], summary");
      if (!el) return;
      const k = label(el);
      clicks.set(k, (clicks.get(k) ?? 0) + 1);
    };
    const close = () => {
      if (closed) return;
      closed = true;
      onScroll();
      sendBeacon("/api/track/demo", {
        phase: "close",
        slug,
        first,
        seconds: Math.round((Date.now() - started) / 1000),
        scroll: maxScroll,
        clicks: [...clicks].map(([k, n]) => (n > 1 ? `${k} x${n}` : k)).join("; "),
        utm: attributionLine(readAttribution()),
      });
    };
    const onHide = () => {
      if (document.visibilityState === "hidden") close();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", close);
    return () => {
      close();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", close);
    };
  }, [pathname]);
  return null;
}
