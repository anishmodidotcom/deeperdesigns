import type { Metadata } from "next";
import Link from "next/link";
import DdUntangled from "@/components/DdUntangled";
import { PUBLIC_DEMOS } from "@/lib/public-demos";
import { UAE_ORIGIN } from "@/lib/region";

// The Live demos index (Anish, 7 Dec 2026). A curated selection, framed as
// this month's top builds so it never reads as everything we have made.
// Each is a concept built from a real problem we have seen in an industry.
// Company names are left out. Each opens a page that runs on made-up data.
// Demos with listed: false stay live at their own link but are not shown here.
const URL = `${UAE_ORIGIN}/demos`;
const WHATSAPP = `https://wa.me/919968716498?text=${encodeURIComponent("Hi Anish, I saw the live demos on your site. Let's set up a working session.")}`;

export const metadata: Metadata = {
  title: "Live demos · Deeper Designs",
  description:
    "Concept demos of working systems, built from real problems in each industry and run on made-up data. Click through them to see what a system could do for your business.",
  alternates: { canonical: URL },
  robots: { index: true, follow: true },
};

export default function LiveDemosPage() {
  return (
    <main id="main" className="dm">
      <div className="container dm-wrap">
        <div className="dm-hero">
          <div className="dm-hero-text">
          <p className="dm-kicker">Live demos</p>
          <h1 className="dm-h1">This month's top builds.</h1>
          <p className="dm-lead">
            A selection of the working systems we have built, each from a problem we have seen in that industry. They run on made-up data, so you can click through and see what a system could do.
          </p>
          <div className="dm-cta">
            <a className="dm-btn" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
              Message Anish on WhatsApp
            </a>
          </div>
          </div>
          <figure className="dm-art">
            <DdUntangled className="dm-art-svg" />
            <figcaption className="dm-art-cap">One system in the middle.</figcaption>
          </figure>
        </div>
        <ul className="dm-grid">
          {PUBLIC_DEMOS.filter((d) => d.listed).map((d) => (
            <li key={d.slug}>
              <Link href={`/demos/${d.slug}`} className="dm-card">
                <span className="dm-name">{d.name}</span>
                <span className="dm-blurb">{d.blurb}</span>
                <span className="dm-open">Open the demo</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <style>{`
        .dm { background: #FAF7F2; color: #1A1A1A; padding: 112px 0 96px; min-height: 100vh; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
        .dm-wrap { max-width: 1160px; }
        .dm-kicker { font-size: 13px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #6B645B; margin: 0 0 12px; }
        .dm-h1 { font-size: clamp(32px, 5vw, 56px); font-weight: 650; line-height: 1.06; letter-spacing: -0.02em; margin: 0 0 16px; max-width: 820px; }
        .dm-lead { font-size: 17px; line-height: 1.6; color: #4A4640; max-width: 680px; margin: 0 0 24px; }
        .dm-hero { display: grid; grid-template-columns: minmax(0, 1fr) 360px; gap: 48px; align-items: center; margin: 0 0 40px; }
        .dm-cta { margin: 0; }
        .dm-art { margin: 0; }
        .dm-art-svg { display: block; width: 100%; height: auto; }
        .dm-art-cap { margin-top: 10px; font-size: 13px; color: #6B645B; }
        .dm-btn { display: inline-flex; align-items: center; min-height: 48px; padding: 12px 24px; border-radius: 6px; background: #25D366; color: #0B2416; font-weight: 600; font-size: 15px; text-decoration: none; }
        .dm-btn:hover { filter: brightness(0.95); }
        .dm-btn:focus-visible, .dm-card:focus-visible { outline: 2px solid #1A1A1A; outline-offset: 3px; }
        .dm-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        .dm-card { display: flex; flex-direction: column; gap: 8px; height: 100%; padding: 20px 22px; background: #FFFFFF; border: 1px solid #E6DFD4; border-radius: 12px; text-decoration: none; color: inherit; transition: border-color 160ms ease, transform 160ms ease; }
        .dm-card:hover { border-color: #1A1A1A; transform: translateY(-2px); }
        .dm-name { font-size: 19px; font-weight: 650; }
        .dm-blurb { font-size: 15px; line-height: 1.55; color: #4A4640; }
        .dm-open { margin-top: auto; padding-top: 8px; font-size: 14px; font-weight: 600; text-decoration: underline; text-underline-offset: 3px; }
        @media (max-width: 999px) { .dm-hero { grid-template-columns: 1fr; gap: 28px; } .dm-art { max-width: 420px; } .dm-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 639px) { .dm { padding-top: 88px; } .dm-grid { grid-template-columns: 1fr; } .dm-btn { width: 100%; justify-content: center; } }
      `}</style>
    </main>
  );
}
