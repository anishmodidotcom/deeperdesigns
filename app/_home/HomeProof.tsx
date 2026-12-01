"use client";

import { Link } from "next-view-transitions";

// v22 A3 (amended): products as proof, four live products. This section is
// the homepage live-products row (the B4 choice: one row, not two). Copy is
// final per the v22 spec and its amendment.
const PRODUCTS = [
  {
    name: "Outpost",
    line: "Finds the businesses that need you and starts the conversation. Verified contacts, personal outreach, every reply in one inbox.",
    href: "/work/outpost",
    tone: "violet",
    span: "hero",
  },
  {
    name: "Oviya Studio",
    line: "Upload one photo of your product. Get magazine-grade shoots back, your exact piece, no photographer.",
    href: "/work/oviya-studio",
    tone: "tangerine",
    span: "tall",
  },
  {
    name: "Deeper Content",
    line: "A content engine that learns your brand and keeps your pages alive without you writing a word.",
    href: "/work/deeper-content",
    tone: "plain",
    span: "half",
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
    tone: "plain",
    span: "half",
    badge: "BUILD",
  },
  // v30 part 9: Preflight, the fifth product. It is sold rather than run
  // for a client, which is why it links to its own page and not /work.
  {
    name: "Preflight",
    line: "A launch audit suite for AI-built products. Five protocols you run yourself. Built because we needed it.",
    href: "/preflight",
    tone: "sky",
    span: "half",
    // v30.2: five cards badged LIVE against a four-live-products figure
    // read as a miscount. Preflight is the one that is bought rather than
    // run, so it carries DOWNLOAD and the count is right again.
    badge: "DOWNLOAD",
  },
];

// v45: the products as a dd/studio bento. Outpost takes the violet hero
// tile, Oviya Studio the tangerine one, Preflight the sky one; the other
// two sit on neutral tiles. Same names, lines and links as before.
export default function HomeProof() {
  return (
    <section style={{ position: "relative", padding: "var(--section-py) 0" }}>
      <div className="container">
        <p className="dd-label" style={{ marginBottom: 20 }}>dd/proof</p>
        <h2 className="dd-weight" style={{ fontSize: "var(--fs-h1)", margin: "0 0 16px", maxWidth: 900 }}>
          We run our own products{" "}
          <span style={{ fontWeight: 300 }}>on the same systems we sell.</span>
        </h2>
        <p style={{ fontSize: "clamp(17px, 1.4vw, 20px)", color: "var(--muted-80)", margin: "0 0 56px", maxWidth: 600 }}>
          Not slides. Not demos. Products built here, three of them running right now.
        </p>

        <div className="dd-bento hproof-bento">
          {PRODUCTS.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className={`dd-tile dd-pop hproof-${p.span}${p.tone === "plain" ? "" : ` dd-tile-${p.tone}`}${p.span === "hero" || p.span === "tall" ? " dd-shine" : ""}`}
            >
              <p className="dd-label-sm hproof-badge">
                <span aria-hidden className={p.badge === "BUILD" ? "hproof-dot is-build" : "hproof-dot"} />
                {p.badge ?? "LIVE"}
              </p>
              <p className="hproof-name">{p.name}</p>
              <p className="hproof-line">{p.line}</p>
              <p className="hproof-more">
                See the product <span aria-hidden>→</span>
              </p>
            </Link>
          ))}
        </div>

        <p style={{ marginTop: 36, fontSize: 20, color: "var(--fg)", fontWeight: 600, letterSpacing: "-0.02em" }}>
          If we can build and run these, we can build yours.
        </p>
      </div>

      <style>{`
        .hproof-bento { grid-auto-rows: minmax(170px, auto); }
        .hproof-bento > a { display: flex; flex-direction: column; text-decoration: none; }
        .hproof-hero { grid-column: span 4; grid-row: span 2; }
        .hproof-tall { grid-column: span 2; grid-row: span 2; }
        .hproof-half { grid-column: span 2; }
        .hproof-badge { display: inline-flex; align-items: center; gap: 8px; margin: 0 0 14px; color: inherit; }
        .hproof-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--mint); display: inline-block; }
        .dd-tile-tangerine .hproof-dot, .dd-tile-sky .hproof-dot { background: var(--ink); }
        .hproof-dot.is-build { background: var(--muted-60); }
        .hproof-name { font-size: 28px; font-weight: 700; letter-spacing: -0.04em; line-height: 1.05; margin: 0 0 10px; }
        .hproof-hero .hproof-name { font-size: clamp(32px, 3.4vw, 46px); }
        .hproof-hero .hproof-line { font-size: 20px; max-width: 520px; }
        .hproof-line { flex: 1; font-size: 15.5px; line-height: 1.55; margin: 0 0 18px; opacity: 0.92; }
        .dd-tile .hproof-line { font-weight: 300; }
        .dd-tile-tangerine .hproof-line, .dd-tile-sky .hproof-line { font-weight: 400; opacity: 1; }
        .hproof-more { font-size: 14px; font-weight: 700; margin: 0; }
        .hproof-more span { display: inline-block; transition: transform 250ms var(--ease-lift); }
        .dd-tile:hover .hproof-more span { transform: translateX(4px); }
        @media (max-width: 1023px) and (min-width: 768px) {
          .hproof-hero { grid-column: span 6; grid-row: span 1; }
          .hproof-tall, .hproof-half { grid-column: span 3; grid-row: span 1; }
        }
      `}</style>
    </section>
  );
}
