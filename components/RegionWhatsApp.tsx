"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/meta-events";
import { attributionLine, readAttribution } from "@/lib/ad-attribution";
import { sendBeacon } from "@/lib/beacon";
import { reportVisit } from "@/components/VisitTracker";

// v53 (Anish, 5 Dec 2026). Two site-wide jobs, done once here so no
// button or link can be missed.
//
// 1. The UAE number now has WhatsApp, so UAE pages and UAE buttons open
//    +971 58 626 8178. Every WhatsApp link on the site is written once,
//    with the India number. For a UAE visitor (<html data-region="ae">)
//    this swaps the number on those links, and does it again at the
//    moment of a tap, so a link that rendered later is covered too.
//
// 2. Every WhatsApp click fires the standard Contact event, and every
//    click on a way in (the audit, the pilot, Preflight, the Lab) fires
//    CTAClick, each with the page it happened on. Browser pixel and
//    server leg share one event id, as everywhere else. Buttons that
//    already send their own event (HomeCTAClick, UaeCTAClick and the
//    rest) keep sending it; this is the floor under all of them.

const IN = "https://wa.me/919968716498";
const AE = "https://wa.me/971586268178";

function swap(a: HTMLAnchorElement) {
  const href = a.getAttribute("href") || "";
  if (href.startsWith(IN)) a.setAttribute("href", AE + href.slice(IN.length));
}

function ctaFor(href: string): string | null {
  if (href.startsWith("/audit") || href.startsWith("/uae/audit")) return "audit";
  if (href.startsWith("/services#pilot")) return "pilot";
  if (href.startsWith("/preflight/free")) return "preflight-free";
  if (href.includes("#get-preflight")) return "preflight-buy";
  if (href.startsWith("/lab")) return "lab";
  return null;
}

export default function RegionWhatsApp() {
  useEffect(() => {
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
    const all = () => {
      if (region() === "ae") document.querySelectorAll<HTMLAnchorElement>(`a[href^="${IN}"]`).forEach(swap);
    };
    const anchor = (e: Event) => (e.target as Element | null)?.closest?.("a") as HTMLAnchorElement | null;
    const onPoint = (e: Event) => {
      const a = anchor(e);
      if (a && region() === "ae") swap(a);
    };
    const onClick = (e: Event) => {
      const a = anchor(e);
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const source_page = window.location.pathname;
      if (href.startsWith("https://wa.me/")) {
        if (region() === "ae") swap(a);
        trackEvent("Contact", { source_page, cta: "whatsapp", region: region() });
        // v62: and a row in the 'WhatsApp taps' tab.
        sendBeacon("/api/track/wa", { page: source_page, region: region(), utm: attributionLine(readAttribution()) });
        // v63: and the 'WhatsApp tap' time on this visit's 'Site visits' row.
        reportVisit("wa_tap");
        return;
      }
      const cta = ctaFor(href);
      if (cta) trackEvent("CTAClick", { source_page, cta, region: region() });
    };
    all();
    const t = window.setTimeout(all, 1500);
    document.addEventListener("pointerdown", onPoint, true);
    document.addEventListener("focusin", onPoint, true);
    document.addEventListener("click", onClick, true);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("pointerdown", onPoint, true);
      document.removeEventListener("focusin", onPoint, true);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return null;
}
