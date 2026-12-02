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
import {
  INDIA_PHONE,
  INDIA_PHONE_TEL,
  UAE_PHONE,
  UAE_PHONE_TEL,
} from "@/lib/contact";
import { INDUSTRIES } from "@/lib/industries";
import { SEGMENTS } from "@/lib/segments";
import Wordmark from "@/components/brand/Wordmark";

export default function Nav() {
  const pathname = usePathname() ?? "";
  const ctx = useShowcaseContext();
  // v40 (Block A, W11): Dubai copy says "free AI audit".
  const uae = useUaeVisitor();
  const auditHref = uae ? "/audit?region=ae" : "/audit";
  const auditLabel = uae ? "Free AI audit" : "Free audit";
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
            <Link
              href="/about"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              About
            </Link>
            <Link
              href="/services"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              Services
            </Link>
            <Link
              href="/process"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              Process
            </Link>
            {/* v26: the software index and the cost page sit beside the
                industries dropdown, which is where someone browsing by need
                rather than by vertical will look. */}
            <Link
              href="/software"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              Software
            </Link>
            <Link
              href="/what-software-costs"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              What it costs
            </Link>
            {/* v28 Part 5: the trust page sits beside the cost page. */}
            <Link
              href="/trust"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              Trust
            </Link>
            {/* v38: the Systems Lab, working demos with live controls. */}
            <Link
              href="/lab"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              Lab
            </Link>

            {/* Browse by industry: opens a panel listing all verticals. */}
            <div ref={industriesRef} style={{ position: "relative" }}>
              <button
                type="button"
                className="text-sm"
                aria-haspopup="true"
                aria-expanded={industriesOpen}
                aria-controls="nav-industries-panel"
                onClick={() => setIndustriesOpen((v) => !v)}
                style={{
                  color: linkColor,
                  transition: "color 300ms",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  cursor: "pointer",
                }}
              >
                Browse by industry
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden
                  style={{
                    transform: industriesOpen ? "rotate(180deg)" : "none",
                    transition: "transform 200ms",
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {industriesOpen && (
                // v25.5: this is a disclosure holding a list of links, not
                // an ARIA menu widget. It carried role="menu" and
                // role="menuitem" without any of the arrow-key behaviour
                // those roles promise, so assistive tech announced a
                // keyboard pattern that did not exist. The roles are gone;
                // the button's aria-expanded and aria-controls describe it
                // correctly.
                <div
                  id="nav-industries-panel"
                  aria-label="Industries"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 16px)",
                    right: 0,
                    width: 540,
                    maxWidth: "calc(100vw - 48px)",
                    background: "rgba(17,17,17,0.96)",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    border: "1px solid var(--border)",
                    borderRadius: 16,
                    padding: 14,
                    boxShadow: "0 40px 80px -40px rgba(0,0,0,0.7)",
                  }}
                >
                  <p
                    className="mono"
                    style={{
                      fontSize: 10,
                      letterSpacing: "0.16em",
                      color: "var(--fg-dim)",
                      margin: "4px 8px 12px",
                    }}
                  >
                    BY KIND OF BUSINESS
                  </p>
                  {/* v30: the seven segments come first. An owner knows
                      what kind of business they run before they know
                      which industry label we filed them under. */}
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 2,
                      marginBottom: 14,
                    }}
                  >
                    {SEGMENTS.map((seg) => (
                      <Link
                        key={seg.slug}
                        href={`/business/${seg.slug}`}
                        onClick={() => setIndustriesOpen(false)}
                        className="nav-industry-item"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "10px 12px",
                          borderRadius: 9,
                          fontSize: 14,
                          color: "var(--fg-muted)",
                        }}
                      >
                        {seg.name}
                      </Link>
                    ))}
                  </div>
                  <p
                    className="mono"
                    style={{
                      fontSize: 10,
                      letterSpacing: "0.16em",
                      color: "var(--fg-dim)",
                      margin: "4px 8px 12px",
                    }}
                  >
                    {String(INDUSTRIES.length).padStart(2, "0")} INDUSTRIES WE BUILD FOR
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 2,
                    }}
                  >
                    {INDUSTRIES.map((ind) => {
                      const active = ind.slug === currentIndustry;
                      return (
                        <Link
                          key={ind.slug}
                          href={`/for/${ind.slug}`}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setIndustriesOpen(false)}
                          className="nav-industry-item"
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 10,
                            padding: "10px 12px",
                            borderRadius: 9,
                            fontSize: 14,
                            color: active ? "#FFFFFF" : "var(--fg-muted)",
                            background: active
                              ? "rgba(255,255,255,0.08)"
                              : "transparent",
                            textDecoration: "none",
                          }}
                        >
                          <span>{ind.name}</span>
                          {!ind.live && (
                            <span
                              className="mono"
                              style={{
                                fontSize: 9,
                                letterSpacing: "0.1em",
                                color: "var(--fg-dim)",
                              }}
                            >
                              SOON
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* v28 Part 8: the same sitewide number, callable from the
                header for people who would rather dial than type. */}
            <a
              href="tel:+919968716498"
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              Call us
            </a>
            {/* v30: the audit is the front door, so it sits beside the
                strategy call rather than being buried in the footer. */}
            <Link
              href={auditHref}
              className="text-sm transition-colors duration-200"
              style={{ color: linkColor, transition: "color 300ms" }}
            >
              {auditLabel}
            </Link>
            <Link
              href="/start-your-study"
              className="btn-whatsapp text-sm"
              onClick={onTalkToUs}
              style={{ padding: "10px 20px" }}
            >
              Talk to us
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
            <Link href="/about" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link href="/services" onClick={() => setOpen(false)}>
              Services
            </Link>
            <Link href="/process" onClick={() => setOpen(false)}>
              Process
            </Link>
            <Link href="/software" onClick={() => setOpen(false)}>
              Software
            </Link>
            <Link href="/what-software-costs" onClick={() => setOpen(false)}>
              What it costs
            </Link>
            <Link href="/trust" onClick={() => setOpen(false)}>
              Trust
            </Link>
            <Link href="/lab" onClick={() => setOpen(false)}>
              Lab
            </Link>
            <Link href={auditHref} onClick={() => setOpen(false)}>
              {auditLabel}
            </Link>
            <button
              type="button"
              aria-expanded={industriesOpen}
              onClick={() => setIndustriesOpen((v) => !v)}
              className="text-[32px]"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                textAlign: "left",
              }}
            >
              Industries
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden
                style={{
                  transform: industriesOpen ? "rotate(180deg)" : "none",
                  transition: "transform 200ms",
                }}
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>
          </nav>

          {industriesOpen && (
            <div
              style={{
                marginTop: 20,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 2,
                overflowY: "auto",
              }}
            >
              {INDUSTRIES.map((ind) => {
                const active = ind.slug === currentIndustry;
                return (
                  <Link
                    key={ind.slug}
                    href={`/for/${ind.slug}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => {
                      setIndustriesOpen(false);
                      setOpen(false);
                    }}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 8,
                      padding: "10px 0",
                      fontSize: 15,
                      color: active ? "#FFFFFF" : "var(--fg-muted)",
                    }}
                  >
                    <span>{ind.name}</span>
                    {!ind.live && (
                      <span
                        className="mono"
                        style={{
                          fontSize: 9,
                          letterSpacing: "0.1em",
                          color: "var(--fg-dim)",
                        }}
                      >
                        SOON
                      </span>
                    )}
                  </Link>
                );
              })}
              <p
                className="mono"
                style={{
                  margin: "18px 0 6px",
                  fontSize: 10,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--fg-dim)",
                }}
              >
                By kind of business
              </p>
              {SEGMENTS.map((seg) => (
                <Link
                  key={seg.slug}
                  href={`/business/${seg.slug}`}
                  onClick={() => { setIndustriesOpen(false); setOpen(false); }}
                  style={{ padding: "10px 0", fontSize: 15, color: "var(--fg-muted)" }}
                >
                  {seg.name}
                </Link>
              ))}
            </div>
          )}
          <div className="mt-auto pb-10 flex flex-col gap-3">
            {/* v34 part 5.1: the mobile sheet carried the India number
                alone while the footer and the JSON-LD already carried
                both. Same treatment as the footer: a Call us label, then
                India and the UAE, each its own tel: link. The desktop
                header stays India only. */}
            <div className="flex flex-col">
              <p
                className="mono"
                style={{
                  margin: "0 0 2px",
                  fontSize: 10,
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--fg-dim)",
                }}
              >
                Call us
              </p>
              <a
                href={`tel:${INDIA_PHONE_TEL}`}
                className="text-base dd-tap-row"
                style={{ color: "var(--fg-muted)" }}
              >
                {`India · ${INDIA_PHONE}`}
              </a>
              <a
                href={`tel:${UAE_PHONE_TEL}`}
                className="text-base dd-tap-row ae-first"
                style={{ color: "var(--fg-muted)" }}
              >
                {`UAE · ${UAE_PHONE}`}
              </a>
            </div>
            <Link
              href="/start-your-study"
              className="btn-whatsapp"
              onClick={() => { onTalkToUs(); setOpen(false); }}
            >
              Talk to us
            </Link>
            <Link
              href="/#gallery"
              className="btn-outline"
              onClick={() => setOpen(false)}
            >
              Let us explore ideas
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
