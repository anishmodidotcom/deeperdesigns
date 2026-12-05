"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  trackLiveProductCTAClick,
  trackWhatsAppOpenedFromShowcase,
} from "@/lib/meta-events";
import { useShowcaseContext } from "@/components/ShowcaseContext";
import { useUaeVisitor } from "@/components/RegionAuditLink";
import Wordmark from "@/components/brand/Wordmark";

export default function Nav() {
  const pathname = usePathname() ?? "";
  const ctx = useShowcaseContext();
  // v40 (Block A, W11): Dubai copy says "free AI audit".
  const uae = useUaeVisitor();
  const auditHref = uae ? "/audit?region=ae" : "/audit";
  const auditLabel = "Free AI strategy audit";
  const [onLight, setOnLight] = useState(false);
  const [open, setOpen] = useState(false);
  // "Browse by industry" dropdown (desktop) + mobile section toggle.
  const [industriesOpen, setIndustriesOpen] = useState(false);
  const industriesRef = useRef<HTMLDivElement>(null);
  // v25.5: refs for the mobile dialog and the trigger that opens it, so
  // focus can move in on open and return to the trigger on close.
  const overlayRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const currentIndustry = pathname.startsWith("/for/")
    ? pathname.replace("/for/", "")
    : null;

  const onTalkToUs = () => {
    // v21: Lead no longer fires on CTA clicks. Lead is reserved for the
    // lead form's confirmed completion; clicks are intent signals only.
    try {
      // v17.3: when Nav is rendered on a showcase page, stack the
      // showcase-context events the same way TrackedWhatsAppLink does.
      if (ctx?.slug) {
        trackWhatsAppOpenedFromShowcase(ctx.slug, ctx.industry);
      }
      if (
        ctx?.isLiveProduct &&
        (ctx.slug === "maplelens" || ctx.slug === "deeper-content")
      ) {
        trackLiveProductCTAClick(ctx.slug);
      }
    } catch {
      // Never block navigation.
    }
  };

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // v25.5: hide the page behind the open dialog from the tab order and
    // the accessibility tree. Without this, tabbing past the last menu
    // item walked into content covered by the overlay.
    const main = document.getElementById("main");
    if (main) main.inert = open;
    return () => {
      if (main) main.inert = false;
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the industries dropdown on route change.
  useEffect(() => {
    setIndustriesOpen(false);
  }, [pathname]);

  // v25.5: the mobile overlay is a modal dialog. It previously had no
  // Escape handler, no focus management and left the page behind fully
  // tab-reachable, so a keyboard user could tab straight out of the open
  // menu into content hidden underneath it.
  useEffect(() => {
    if (!open) return;

    const overlay = overlayRef.current;
    const focusable = () =>
      Array.from(
        overlay?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null);

    // Move focus into the dialog so the next Tab lands inside it.
    focusable()[0]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (active === first || !overlay?.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Close the industries dropdown on Escape or a click outside it.
  useEffect(() => {
    if (!industriesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIndustriesOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (
        industriesRef.current &&
        !industriesRef.current.contains(e.target as Node)
      ) {
        setIndustriesOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [industriesOpen]);

  // F1 (v16): light-theme showcases (karan-legal, meera-wellness,
  // earth-and-fire, sugar-lane, nomad-trails) set `data-theme="light"`
  // on the page wrapper. When the wrapper overlaps the top viewport
  // area where the sticky nav sits, switch the nav's colors so the
  // wordmark + links stay readable.
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-theme="light"]');
    if (targets.length === 0) {
      setOnLight(false);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        // The element is "behind" the nav when any part of it sits in
        // the top 120px of the viewport.
        const anyOverlaps = entries.some((e) => e.isIntersecting);
        setOnLight(anyOverlaps);
      },
      { rootMargin: "0px 0px -100% 0px", threshold: 0 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  // v30.2: the bar used to be transparent with no blur until 80px of
  // scroll, so at the top of every page the hero ran straight through the
  // nav links. On /audit the hero heading and the nav text overlapped
  // outright. The bar now carries the base colour at 88 percent, a 16px
  // backdrop blur and a hairline at every scroll position; only the
  // light-section variant is still conditional, and that is a colour
  // choice rather than a visibility one.
  //
  // Light state colour values are inline since they are a function of
  // onLight; a Tailwind class matrix would be noisier than the ternary.
  const navBg = onLight ? "rgba(244,242,238,0.88)" : "rgba(11, 10, 16,0.88)";
  const navBorder = onLight
    ? "1px solid rgba(26,26,26,0.12)"
    : "1px solid var(--border)";
  const wordmarkColor = onLight ? "#0B0A10" : undefined;
  const linkColor = onLight ? "#2A2A2A" : "var(--fg-muted)";

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50"
        data-on-light={onLight ? "true" : "false"}
        style={{
          padding: "20px var(--container-px)",
          background: navBg,
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: navBorder,
          transition: "background 300ms, border-color 300ms, color 300ms",
        }}
      >
        <div
          className="flex items-center justify-between mx-auto"
          style={{ maxWidth: "var(--container-max)" }}
        >
          {/* v45: the dd/studio wordmark replaces the mono DEEPER DESIGNS
              label. It swaps deeper/designs and dd/studio on a 10s loop. */}
          <Link
            href="/"
            aria-label="Deeper Designs, home"
            style={{
              color: wordmarkColor ?? "var(--paper)",
              transition: "color 300ms",
            }}
          >
            <Wordmark size={22} />
          </Link>

          <div className="nav-desktop flex items-center gap-8">
            {/* v53 (Anish, 5 Dec 2026): the approved header. Services, Lab,
                Trust, About and the audit button. Process and the cost page
                are folded into Services; the software, business-type and
                industry pages stay for search and are linked from the
                footer, not from here. */}
            <Link
              href="/services"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              Services
            </Link>
            <Link
              href="/lab"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              Lab
            </Link>
            <Link
              href="/trust"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              Trust
            </Link>
            <Link
              href="/about"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              About
            </Link>

            {/* v47.1: the header Call us link is gone. No Call CTA on any
                page (Anish, 2 Dec 2026); the form and WhatsApp are the
                ways in. */}
            {/* v52: one next step in the header, the free AI strategy audit.
                It was a text link to the audit beside a "Talk to us" button
                to a second form; two ways to raise a hand read as none.
                /start-your-study is still live for the pages that link it. */}
            <Link
              href={auditHref}
              className="btn-whatsapp text-sm"
              onClick={onTalkToUs}
              style={{ padding: "10px 20px" }}
            >
              {auditLabel}
            </Link>
          </div>

          <button
type="button"             ref={triggerRef}
            className="nav-mobile-trigger w-10 h-10 items-center justify-center"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            style={{ display: "none", color: wordmarkColor }}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-[100] flex flex-col"
          style={{
            background: "rgba(11, 10, 16,0.98)",
            backdropFilter: "blur(20px)",
            padding: "20px var(--container-px)",
          }}
        >
          <div className="flex justify-between items-center mb-[60px]">
            <Wordmark size={22} variant="still" />
            <button
type="button"               aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="w-10 h-10 flex items-center justify-center"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-6 text-[32px]">
            <Link href="/services" onClick={() => setOpen(false)}>
              Services
            </Link>
            <Link href="/lab" onClick={() => setOpen(false)}>
              Lab
            </Link>
            <Link href="/trust" onClick={() => setOpen(false)}>
              Trust
            </Link>
            <Link href="/about" onClick={() => setOpen(false)}>
              About
            </Link>
          </nav>
          <div className="mt-auto pb-10 flex flex-col gap-3">
            {/* v47.1: the Call us block with its two tel: rows is gone
                from the mobile sheet. No Call CTA on any page (Anish,
                2 Dec 2026). The numbers stay as plain text in the footer. */}
            {/* v52: the same single next step as the desktop header. The
                second button pointed at /#gallery, retired in v37. */}
            <Link
              href={auditHref}
              className="btn-whatsapp"
              onClick={() => { onTalkToUs(); setOpen(false); }}
            >
              {auditLabel}
            </Link>
            <Link
              href="/lab"
              className="btn-outline"
              onClick={() => setOpen(false)}
            >
              Try a working system
            </Link>
          </div>
        </div>
      )}

      {/* Mobile media-query toggle stays as a plain <style> block (v12
          pattern: never re-introduce styled-jsx). */}
      <style>{`
        /* v45: Sora runs wider than the old face. Links never wrap, the
           gaps tighten on smaller laptops, and below 1260px the menu
           button takes over, as on a phone, instead of the links
           breaking onto two or three lines. */
        .nav-desktop { gap: clamp(16px, 1.5vw, 32px) !important; }
        .nav-desktop a, .nav-desktop button { white-space: nowrap; }
        @media (max-width: 1260px) {
          .nav-desktop { display: none !important; }
          /* v28.1: the hamburger was 38px, under the 44px minimum tap
             target, and it is the primary navigation control on a phone.
             The icon stays 22px; the tappable area grows around it. */
          .nav-mobile-trigger {
            display: flex !important;
            min-width: 44px;
            min-height: 44px;
            margin-right: -4px;
          }
        }
        .nav-industry-item:hover {
          background: rgba(255,255,255,0.06) !important;
          color: #FFFFFF !important;
        }
        .nav-industry-item:active { transform: translateY(1px); }
      `}</style>
    </>
  );
}
