import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SHOWCASES } from "@/lib/showcases";
import { INDUSTRIES, getIndustry } from "@/lib/industries";
import { SLUG_ACCENTS, accentWash } from "@/lib/og";

export const runtime = "nodejs";

// Branded OG card generator for showcase routes + /colophon.
// Template per spec: deep near-black canvas, accent wash, monogram TL,
// eyebrow TR, big sans headline center-left, italic serif tagline below,
// route URL BR.

const W = 1200;
const H = 630;
const BG = "#0B0A10";
const INDIGO = "#7C6CFF";

type CardInput = {
  eyebrow: string;
  headline: string;
  tagline: string;
  url: string;
  accent: string;
};

function colophonCard(): CardInput {
  return {
    eyebrow: "DEEPER DESIGNS",
    headline: "Colophon",
    tagline: "The materials and methods of Deeper Designs.",
    url: "deeperdesigns.in/colophon",
    accent: INDIGO,
  };
}

// v29: the Preflight product page. Its own card rather than a static
// image, so it follows the same template as every other route.
function preflightCard(): CardInput {
  return {
    eyebrow: "PREFLIGHT",
    headline: "Audit your AI-built product before your users do.",
    tagline: "Launch audit suite for AI-built products.",
    url: "deeperdesigns.in/preflight",
    accent: INDIGO,
  };
}

function showcaseCard(slug: string): CardInput | null {
  const s = SHOWCASES.find((x) => x.slug === slug);
  if (!s) return null;
  return {
    eyebrow: s.live ? "LIVE PRODUCT" : "CLIENT BUILD",
    headline: s.cardLabel,
    tagline: s.outcome,
    url: `deeperdesigns.in/work/${slug}`,
    accent: SLUG_ACCENTS[slug] ?? INDIGO,
  };
}

// v19.7: branded card for a live /for/[slug] industry page. Industry slugs
// never collide with showcase slugs, so this is tried after showcaseCard.
function forCard(slug: string): CardInput | null {
  const ind = getIndustry(slug);
  if (!ind || !ind.live) return null;
  return {
    eyebrow: ind.heroEyebrow,
    headline: ind.name,
    tagline: ind.heroHeadline.replace(/\{\/?serif\}/g, ""),
    url: `deeperdesigns.in/for/${slug}`,
    accent: ind.accent,
  };
}

async function loadMonogram(): Promise<string> {
  // Read the source SVG, bake in white fill so satori does not depend
  // on currentColor inheritance, then base64-encode for the <img> src.
  // satori's <img> SVG handling is reliable with data:image/svg+xml;base64.
  // v45: the dd/ mark (paper dd, lime slash, ink square) replaces the v1
  // monogram. It sits beside the fonts so the read stays statically scoped.
  const svg = await readFile(join(process.cwd(), "og-fonts", "dd-mark.svg"), "utf8");
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

// v29.4: the path is joined against a static "og-fonts" segment rather
// than taking a whole relative path. Turbopack could not statically
// scope the old form and warned that it traced the entire project into
// the serverless bundle, public folder included, which bloats the
// deploy. Only the filename varies now.
async function loadFontBuffer(file: string): Promise<ArrayBuffer> {
  const buf = await readFile(join(process.cwd(), "og-fonts", file));
  return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
}

export async function GET(
  _req: Request,
  ctx: { params: Promise<{ slug: string }> },
) {
  const { slug } = await ctx.params;

  const card =
    slug === "colophon"
      ? colophonCard()
      : slug === "preflight"
        ? preflightCard()
        : showcaseCard(slug) ?? forCard(slug);
  if (!card) {
    return new Response("Not found", { status: 404 });
  }

  // Brand fonts shipped under /og-fonts at the repo root. Read at request
  // time so the OG renderer matches site typography.
  // v45: Sora, the dd/studio face, as static Light and Bold instances.
  let fonts: Array<{ name: string; data: ArrayBuffer; weight: 300 | 700; style: "normal" }> = [];
  try {
    const [light, bold] = await Promise.all([loadFontBuffer("Sora-Light.ttf"), loadFontBuffer("Sora-Bold.ttf")]);
    fonts = [
      { name: "Sora", data: light, weight: 300, style: "normal" },
      { name: "Sora", data: bold, weight: 700, style: "normal" },
    ];
  } catch {
    // Fonts not present; satori will fall back to its bundled defaults.
    fonts = [];
  }

  const monogram = await loadMonogram();

  return new ImageResponse(
    (
      <div
        style={{
          width: W,
          height: H,
          background: BG,
          display: "flex",
          flexDirection: "column",
          position: "relative",
          fontFamily: "Sora",
          color: "#F1F1F8",
          padding: 64,
        }}
      >
        {/* accent wash */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: accentWash(card.accent, 0.08),
            display: "flex",
            // No z-index: satori does not support it and warned once per
            // element per card. The wash is painted first and the
            // content after it, so source order already layers them.
          }}
        />

        {/* top row: monogram + eyebrow */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <img
            src={monogram}
            width={56}
            height={56}
            alt=""
            style={{ display: "block" }}
          />
          <span
            style={{
              fontFamily: "Sora",
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "0.22em",
              color: "#F1F1F8",
              textTransform: "uppercase",
            }}
          >
            {card.eyebrow}
          </span>
        </div>

        {/* center: headline + tagline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            paddingTop: 40,
            paddingBottom: 40,
            gap: 28,
          }}
        >
          <div
            style={{
              fontFamily: "Sora",
              fontWeight: 700,
              fontSize: 80,
              lineHeight: 1.02,
              letterSpacing: "-0.045em",
              color: "#F1F1F8",
              maxWidth: 1000,
              display: "flex",
            }}
          >
            {card.headline}
          </div>
          <div
            style={{
              fontFamily: "Sora",
              fontWeight: 300,
              fontSize: 36,
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
              color: card.accent,
              maxWidth: 1000,
              display: "flex",
            }}
          >
            {card.tagline}
          </div>
        </div>

        {/* bottom: route URL */}
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: "Sora",
              fontWeight: 300,
              fontSize: 18,
              letterSpacing: "0.02em",
              color: "#BCBCCA",
            }}
          >
            {card.url}
          </span>
        </div>
      </div>
    ),
    {
      width: W,
      height: H,
      fonts,
    },
  );
}

// Pre-render all known OG cards at build time.
export function generateStaticParams() {
  return [
    ...SHOWCASES.map((s) => ({ slug: s.slug })),
    ...INDUSTRIES.filter((i) => i.live).map((i) => ({ slug: i.slug })),
    { slug: "colophon" },
    { slug: "preflight" },
  ];
}
