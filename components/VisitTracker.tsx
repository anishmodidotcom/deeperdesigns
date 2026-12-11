"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { readAttribution } from "@/lib/ad-attribution";
import { isPreviewBrowser, scrollPercent, sendBeacon } from "@/lib/beacon";

// v63 (11 Dec 2026): one 'Site visits' row per page view (app/api/track/visit)
// on /audit and /uae/audit, and on any page that is an ad landing (fbclid
// or utm_source in the address). Records the landing time and ad click,
// then seconds on page, deepest scroll, clicks, the first form keystroke
// and the first WhatsApp tap. Other components report those two moments
// with reportVisit(). Browsers marked with ?preview=1 send nothing; /for
// pages have their own tracker.

const AUDIT = new Set(["/audit", "/uae/audit"]);
const EVENT = "dd:visit";

export function reportVisit(kind: "form_start" | "wa_tap"): void {
  try {
    window.dispatchEvent(new CustomEvent(EVENT, { detail: kind }));
  } catch {
    // never break the page
  }
}

function label(el: Element): string {
  const raw = el.getAttribute("aria-label") || (el as HTMLElement).innerText || el.textContent || "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 40) || el.tagName.toLowerCase();
}

export default function VisitTracker() {
  const pathname = usePathname() ?? "";
  useEffect(() => {
    if (pathname.startsWith("/for/") || isPreviewBrowser()) return;
    const params = new URLSearchParams(window.location.search);
    const adLanding = params.has("fbclid") || params.has("utm_source");
    if (!AUDIT.has(pathname) && !adLanding) return;

    const visit = Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => "abcdefghijklmnopqrstuvwxyz0123456789"[b % 36]).join("");
    const started = Date.now();
    const region = pathname === "/audit" ? "in" : pathname.startsWith("/uae") ? "ae" : document.documentElement.getAttribute("data-region") === "ae" ? "ae" : "in";
    let row = 0;
    let maxScroll = scrollPercent();
    const clicks = new Map<string, number>();
    const pending: Record<string, unknown>[] = [];
    const flags = new Set<string>();

    const send = (patch: Record<string, unknown>) => {
      if (!row) {
        pending.push(patch);
        return;
      }
      sendBeacon("/api/track/visit", { phase: "update", visit, row, ...patch });
    };

    void fetch("/api/track/visit", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ phase: "open", visit, page: pathname, region, referrer: document.referrer, attribution: readAttribution() }),
    })
      .then((r) => r.json())
      .then((j: { row?: number }) => {
        row = j.row ?? 0;
        if (row) for (const p of pending.splice(0)) send(p);
      })
      .catch(() => {});

    const onScroll = () => {
      const p = scrollPercent();
      if (p > maxScroll) maxScroll = p;
    };
    const onClick = (e: Event) => {
      const el = (e.target as Element | null)?.closest?.("button, a, [role=button], summary");
      if (!el) return;
      const k = label(el);
      clicks.set(k, (clicks.get(k) ?? 0) + 1);
    };
    const onMoment = (e: Event) => {
      const kind = (e as CustomEvent<string>).detail;
      if ((kind === "form_start" || kind === "wa_tap") && !flags.has(kind)) {
        flags.add(kind);
        send({ [kind]: true });
      }
    };
    const flush = () =>
      send({
        seconds: Math.round((Date.now() - started) / 1000),
        scroll: maxScroll,
        clicks: [...clicks].map(([k, n]) => (n > 1 ? `${k} x${n}` : k)).join("; "),
      });
    const onHide = () => {
      if (document.visibilityState === "hidden") flush();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    window.addEventListener(EVENT, onMoment);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", flush);
    return () => {
      flush();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener(EVENT, onMoment);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", flush);
    };
  }, [pathname]);
  return null;
}
