"use client";

import { Link } from "next-view-transitions";
import Reveal from "@/components/Reveal";

// v22 A3 (amended): products as proof, four live products. This section is
// the homepage live-products row (the B4 choice: one row, not two). Copy is
// final per the v22 spec and its amendment.
const PRODUCTS = [
  {
    name: "Outpost",
    line: "Finds the businesses that need you and starts the conversation. Verified contacts, personal outreach, every reply in one inbox.",
    href: "/work/outpost",
    accent: "#6366F1",
  },
  {
    name: "Oviya Studio",
    line: "Upload one photo of your product. Get magazine-grade shoots back, your exact piece, no photographer.",
    href: "/work/oviya-studio",
    accent: "#C4485C",
  },
  {
    name: "Deeper Content",
    line: "A content engine that learns your brand and keeps your pages alive without you writing a word.",
    href: "/work/deeper-content",
    accent: "#7C6CFF",
  },
  {
    name: "Maple Lens",
    // v25.6: the homepage described a searchable shoppable catalogue while
    // the showcase described a photo-to-studio-shot tool, which also
    // overlapped Oviya Studio. Both now say the same thing: Maple Lens is
    // the client build that proved the idea, Oviya Studio is the product
    // built from it.
    // v40 (Block A, W10): the engagement has ended, so Maple Lens is shown
    // as a build we made, not a live product.
    line: "The client build that started it: a furniture maker shoots one phone photo and gets back a catalogue shot. The idea now runs as Oviya Studio.",
    href: "/work/maplelens",
    accent: "#C8956D",
    badge: "BUILD",
  },
  // v30 part 9: Preflight, the fifth product. It is sold rather than run
  // for a client, which is why it links to its own page and not /work.
  {
    name: "Preflight",
    line: "A launch audit suite for AI-built products. Five protocols you run yourself. Built because we needed it.",
    href: "/preflight",
    accent: "#7C6CFF",
    // v30.2: five cards badged LIVE against a four-live-products figure
    // read as a miscount. Preflight is the one that is bought rather than
    // run, so it carries DOWNLOAD and the count is right again.
    badge: "DOWNLOAD",
  },
];

export default function HomeProof() {
  return (
    <section style={{ padding: "var(--section-py) 0" }}>
      <div className="container">
        <h2 className="sd-rise"
          style={{
            fontSize: "var(--fs-h2)",
            fontWeight: 500,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            margin: "0 0 16px",
            maxWidth: "760px",
          }}
        >
          We run our own products{" "}
          <span
            style={{
              fontFamily: "var(--font-instrument-serif), 'Instrument Serif', Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
            }}
          >
            on the same systems we sell.
          </span>
        </h2>
        <p style={{ fontSize: "17px", color: "var(--fg-muted)", margin: "0 0 40px", maxWidth: "600px" }}>
          Not slides. Not demos. Products built here, three of them running right now.
        </p>

        <div className="hproof-grid">
          {PRODUCTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 5) * 60}>
              <Link href={p.href} className="hproof-card" style={{ ["--card-accent" as string]: p.accent }}>
                <p className="hproof-live">
                  <span
                    aria-hidden
                    style={
                      p.badge === "BUILD"
                        ? { width: 6, height: 6, borderRadius: "50%", background: "#808080", display: "inline-block" }
                        : { width: 6, height: 6, borderRadius: "50%", background: "var(--dd-accent-signal)", boxShadow: "0 0 6px var(--dd-accent-signal)", display: "inline-block" }
                    }
                  />
                  {p.badge ?? "LIVE"}
                </p>
                <p className="hproof-name">{p.name}</p>
                <p className="hproof-line">{p.line}</p>
                <p className="hproof-more">
                  See the product
                  <span aria-hidden className="hproof-arrow">→</span>
                </p>
              </Link>
            </Reveal>
          ))}
        </div>

        <p
          style={{
            marginTop: "36px",
            fontSize: "17px",
            color: "var(--fg)",
            fontFamily: "var(--font-instrument-serif), 'Instrument Serif', Georgia, serif",
            fontStyle: "italic",
          }}
        >
          If we can build and run these, we can build yours.
        </p>
      </div>

      <style>{`
        .hproof-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 14px;
        }
        .hproof-card {
          display: flex;
          flex-direction: column;
          height: 100%;
          background: var(--dd-surface);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 24px;
          text-decoration: none;
          transition: transform 180ms var(--ease-out), border-color 180ms var(--ease-out);
        }
        .hproof-card:hover {
          transform: translateY(-2px);
          border-color: var(--card-accent);
        }
        .hproof-live {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 10px;
          letter-spacing: 0.1em;
          color: var(--dd-eyebrow-on-dark);
          margin: 0 0 14px;
        }
        .hproof-name {
          font-size: 19px;
          font-weight: 600;
          letter-spacing: -0.01em;
          color: var(--fg);
          margin: 0 0 10px;
        }
        .hproof-line {
          flex: 1;
          font-size: 14.5px;
          line-height: 1.55;
          color: var(--fg-muted);
          margin: 0 0 18px;
        }
        .hproof-more {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 13.5px;
          font-weight: 500;
          color: var(--card-accent);
          margin: 0;
        }
        .hproof-arrow {
          display: inline-block;
          transition: transform 250ms var(--ease-out);
        }
        .hproof-card:hover .hproof-arrow { transform: translateX(4px); }

        @media (max-width: 1023px) {
          .hproof-grid { grid-template-columns: 1fr 1fr; }
        }
        /* v30: five cards need one more step down, or each is too narrow
           to hold its line on a laptop. */
        @media (max-width: 1180px) and (min-width: 1024px) {
          .hproof-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 639px) {
          .hproof-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  );
}
