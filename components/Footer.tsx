import TrackedEmailLink from "@/components/TrackedEmailLink";
import { INDIA_PHONE, SUPPORT_EMAIL, SUPPORT_EMAIL_HREF, UAE_PHONE } from "@/lib/contact";
import { FooterCopyright, FooterWhatsAppLabel } from "@/components/FooterRegion";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import RegionAuditLink from "@/components/RegionAuditLink";
import RegionSwitch from "@/components/RegionSwitch";
import Wordmark from "@/components/brand/Wordmark";

const EXPLORE = [
  { href: "/software", label: "Software index" },
  { href: "/what-software-costs", label: "What software costs" },
  // v30: segments before industries, and the audit replaces the teardown.
  { href: "/software#by-kind-of-business", label: "By kind of business" },
  { href: "/software#by-industry", label: "Browse by industry" },
  { href: "/lab", label: "Systems Lab" },
  { href: "/trust", label: "Trust and support" },
  { href: "/audit", label: "Free AI strategy audit" },
  { href: "/community", label: "Community" },
  { href: "/partners", label: "For partners" },
];

export default function Footer() {
  return (
    <footer
      id="site-footer"
      className="border-t"
      style={{
        borderColor: "var(--border)",
        padding: "var(--section-py) 0 40px",
        marginTop: "120px",
      }}
    >
      <div className="container">
        {/* v28 Part 4: an Explore column. 41 pages shipped in v26 and v27
            and the footer linked none of them, which left the seven segment
            pages all but unreachable. */}
        <div className="footer-grid grid grid-cols-1 gap-12 mb-20 md:grid-cols-4">
          <div>
            <p className="mono mb-3" style={{ color: "var(--fg-dim)" }}>
              Explore
            </p>
            <div className="flex flex-col">
              {EXPLORE.map((l) =>
                l.href === "/audit" ? (
                  <RegionAuditLink key={l.href} className="text-base dd-tap-row" />
                ) : (
                  <a key={l.href} href={l.href} className="text-base dd-tap-row">
                    {l.label}
                  </a>
                ),
              )}
            </div>
          </div>
          <div>
            <p className="mono mb-3" style={{ color: "var(--fg-dim)" }}>
              Email
            </p>
            <TrackedEmailLink
              href={SUPPORT_EMAIL_HREF}
              className="text-base dd-tap-row"
            >
              {SUPPORT_EMAIL}
            </TrackedEmailLink>
          </div>
          <div>
            <p className="mono mb-3" style={{ color: "var(--fg-dim)" }}>
              WhatsApp
            </p>
            <TrackedWhatsAppLink
              href="https://wa.me/919968716498?text=Hi%2C%20I%27d%20like%20to%20explore%20possibilities%20for%20my%20business."
              className="text-base dd-tap-row"
            >
              <FooterWhatsAppLabel />
            </TrackedWhatsAppLink>
            {/* v47.1: plain text, not tel: links. No Call CTA on any page
                (Anish, 2 Dec 2026); the numbers are here for reference only.
                A UAE visitor sees the UAE number first.
                v52.2 (review, 4 Dec 2026): no separate Phone block. The two
                numbers sit under the WhatsApp link as small plain text. */}
            <div className="flex flex-col gap-1 mt-2 text-sm" style={{ color: "var(--fg-dim)" }}>
              {/* For an India visitor the link above already is this number. */}
              <span className="r-ae">{`India · ${INDIA_PHONE}`}</span>
              <span className="ae-first">{`UAE · ${UAE_PHONE}`}</span>
            </div>
          </div>
          <div>
            <p className="mono mb-3" style={{ color: "var(--fg-dim)" }}>
              Social
            </p>
            <div className="flex flex-col">
              <a
                href="https://instagram.com/deeperdesignsco"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base dd-tap-row"
              >
                Instagram
              </a>
              <a
                href="https://linkedin.com/company/deeperdesigns"
                target="_blank"
                rel="noopener noreferrer"
                className="text-base dd-tap-row"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
        {/* v45: the giant wordmark closes every page, as on the dd/studio
            board. It swaps to dd/studio on the same 10s loop as the nav. */}
        <div className="footer-wordmark" style={{ margin: "0 0 48px", color: "var(--paper)", overflow: "hidden" }}>
          {/* v52.2: the 56px floor was wider than a phone screen, so the mark
              was cut off at "deeper/desig". It now scales down to fit. */}
          <Wordmark size="clamp(30px, 10.5vw, 150px)" tracking="-0.06em" />
        </div>
        <div
          className="footer-bottom pt-6 border-t text-sm"
          style={{ borderColor: "var(--border)", color: "var(--fg-dim)" }}
        >
          <div className="footer-bottom-row flex flex-col gap-3 items-start md:flex-row md:justify-between md:items-center md:gap-0">
            {/* v26 Part 3: trust line set to the exact approved wording.
                No GSTIN or other registration identifier. */}
            <p>
              {/* v52: one copyright line in the HTML; the UAE wording arrives
                  only for a UAE visitor (components/FooterRegion.tsx). */}
              <FooterCopyright />
            </p>
            <div className="flex flex-wrap items-center gap-4">
              {/* v50: India | UAE, so anyone can change the version. */}
              <RegionSwitch />
              {/* v26 Part 5: /partners is footer-only, never in the nav. */}
              <a href="/partners" className="text-sm dd-tap-inline" style={{ color: "var(--fg-dim)" }}>
                Partners
              </a>
              <a href="/privacy" className="text-sm dd-tap-inline" style={{ color: "var(--fg-dim)" }}>
                Privacy
              </a>
              {/* v32: /colophon was in the sitemap and had an OG card but no
                  inbound link from the site. It sits with the legal links. */}
              <a href="/colophon" className="text-sm dd-tap-inline" style={{ color: "var(--fg-dim)" }}>
                Colophon
              </a>
            </div>
          </div>
          <p className="mt-2 text-xs" style={{ color: "var(--fg-dim)" }}>
            Built in Delhi by Anish Modi.
          </p>
        </div>
      </div>
    </footer>
  );
}
