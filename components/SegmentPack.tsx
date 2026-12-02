import Image from "next/image";
import Link from "next/link";
import { ADAPTED_SEGMENTS, SEGMENT_PACKS } from "@/lib/segment-packs";

// v31: the pack section on each /business/[slug] page.
//
// The site claimed industry packs and showed none. Every item here is a
// build that exists in this repo, with the interface capture the industry
// page itself renders, so the claim and the evidence are the same file.

export default function SegmentPack({
  slug,
  name,
}: {
  slug: string;
  name: string;
}) {
  const items = SEGMENT_PACKS[slug];
  if (!items || items.length === 0) return null;

  // v32.1: four of the seven segments are served by work built for a
  // neighbouring trade. Their intro says so rather than letting the
  // section imply the systems were made for them.
  //
  // v35 part 3.5: the mechanics sentence is gone from both variants. The
  // list itself is unchanged.
  const intro = ADAPTED_SEGMENTS.has(slug)
    ? "Systems from previous work that shape to your business fast. Some were built for a neighbouring trade and adapt directly."
    : "Systems from previous work that shape to your business fast.";

  return (
    <section style={{ paddingBottom: "var(--section-py)" }}>
      <div className="container" style={{ maxWidth: "880px" }}>
        <p
          className="mono"
          style={{
            fontSize: "12px",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "var(--accent)",
            margin: "0 0 20px",
          }}
        >
          The pack
        </p>
        <h2
          style={{
            fontSize: "var(--fs-h2)",
            fontWeight: 500,
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            margin: "0 0 20px",
          }}
        >
          What we have already built for {name.toLowerCase()}.
        </h2>
        <p
          style={{
            margin: "0 0 clamp(32px,4vw,48px)",
            fontSize: "17px",
            lineHeight: 1.65,
            color: "var(--fg-muted)",
            maxWidth: "68ch",
            textWrap: "pretty",
          }}
        >
          {intro}
        </p>

        <div className="segpack-grid">
          {items.map((item) => (
            <Link key={`${item.name}-${item.shot}`} href={item.href} className="segpack-item">
              <span className="segpack-shot">
                <Image
                  src={item.shot}
                  alt={item.alt}
                  width={1440}
                  height={900}
                  sizes="(max-width: 767px) 100vw, 420px"
                  style={{ width: "100%", height: "auto", display: "block" }}
                />
              </span>
              <span className="segpack-name">{item.name}</span>
              <span className="segpack-line">{item.line}</span>
            </Link>
          ))}
        </div>
        {/* v45 tidy pass: the screens are demos with made-up numbers. */}
        <p className="dd-label-sm dd-sample" style={{ marginTop: 16 }}>
          Sample data · made-up businesses
        </p>
      </div>

      <style>{`
        .segpack-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
          gap: 24px;
        }
        .segpack-item {
          display: block;
          color: inherit;
          text-decoration: none;
          border: 1px solid var(--border);
          border-radius: 14px;
          overflow: hidden;
          background: var(--bg-card, #15151F);
          transition: border-color 200ms var(--ease-out);
        }
        .segpack-item:hover { border-color: var(--accent); }
        .segpack-shot {
          display: block;
          border-bottom: 1px solid var(--border);
          background: var(--bg-elev);
        }
        .segpack-name {
          display: block;
          padding: 16px 18px 6px;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.3;
        }
        .segpack-line {
          display: block;
          padding: 0 18px 18px;
          font-size: 15px;
          line-height: 1.55;
          color: var(--fg-muted);
          text-wrap: pretty;
        }
      `}</style>
    </section>
  );
}
