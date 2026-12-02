import Link from "next/link";
import Wordmark from "@/components/brand/Wordmark";

// v30.2: a minimal header for every Preflight route.
//
// The Preflight pages are their own composition and carry no sitewide
// nav, which left them with no way back to the rest of the site above
// the fold. This is the smallest thing that fixes it: the wordmark on
// the left and one mono link on the right, both to the home page, on the
// same hairline and the same 1184 grid as the content below it.
//
// Static rather than fixed, so no route needs to reserve space for it.

const MONO = "var(--font-geist-mono), monospace";

export default function PreflightHeader() {
  return (
    <header
      style={{
        padding: "20px clamp(20px,4vw,48px)",
        background: "#0B0A10",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div
        style={{
          maxWidth: 1184,
          margin: "0 auto",
          minHeight: 41,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
        }}
      >
        <Link
          href="/"
          aria-label="Deeper Designs home"
          style={{ display: "inline-flex", color: "#F1F1F8" }}
        >
          {/* v45: the deeper/designs wordmark replaces the v1 DD monogram. */}
          <Wordmark size={20} />
        </Link>
        <Link
          href="/"
          className="pf-link-underline"
          style={{
            fontFamily: MONO,
            fontSize: 12,
            letterSpacing: "0.14em",
            color: "#C8C8C8",
          }}
        >
          Deeper Designs →
        </Link>
      </div>
    </header>
  );
}
