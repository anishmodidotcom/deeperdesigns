import type { Metadata } from "next";
import { headers } from "next/headers";
import Link from "next/link";
import LabAnalytics from "@/components/lab/LabAnalytics";
import LabCTA from "@/components/lab/LabCTA";
import Tools from "@/components/lab/tools/Tools";
import { StructuredData } from "@/components/StructuredData";
import { renderSerif } from "@/components/industry/text";
import { LAB_DEMO_NOTE, LAB_SYSTEMS } from "@/lib/lab";
import { REGION_HEADER, regionFor } from "@/lib/region";
import { Blob, Ghost } from "@/components/brand/Surfaces";

// v41: the Systems Lab hub. All five flagships are open, each with a small
// moving sign of what it does, and ten tools for the owner's own numbers
// sit underneath.

const TITLE = "Systems Lab · Deeper Designs";
const DESCRIPTION =
  "Working demos of the systems we build for owner-led businesses: a demand and cash forecaster, an autonomous sales desk, an agent control tower, a multi-branch command centre and Academy OS. Plus ten small tools for your own numbers.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.deeperdesigns.in/lab" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.deeperdesigns.in/lab",
    siteName: "Deeper Designs",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: TITLE }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/brand/og-deeperdesigns.png"] },
};

const LD = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Systems Lab",
  description: DESCRIPTION,
  url: "https://www.deeperdesigns.in/lab",
  isPartOf: { "@type": "Organization", name: "Deeper Designs", url: "https://www.deeperdesigns.in" },
};

export default async function LabPage({ searchParams }: { searchParams: Promise<{ region?: string }> }) {
  const region = regionFor((await headers()).get("host"), (await searchParams).region, (await headers()).get(REGION_HEADER));
  const currency = region === "ae" ? "AED" : "INR";
  const live = LAB_SYSTEMS.filter((s) => s.status === "live");

  return (
    <main id="main" style={{ paddingTop: "120px", position: "relative", overflow: "hidden" }}>
      {/* v45: dd/studio atmosphere behind the Lab hero. */}
      <Blob tone="cool" style={{ width: 520, height: 520, right: -160, top: -140 }} />
      <Ghost text="systems" size="clamp(140px, 22vw, 320px)" style={{ top: 150 }} />
      <StructuredData data={LD} />
      <LabAnalytics system="lab" />

      <section style={{ padding: "40px 0 0" }}>
        <div className="container">
          <h1 className="lab-title">{renderSerif("Systems you can try {serif}before you talk to us.{/serif}")}</h1>
          <div className="lab-lead">
            <p>
              Each one is a working system of the kind we build: the tools a business already runs, the agents that do the
              work in between, and the people who decide. Open one, move the controls, read what the system would do
              about it.
            </p>
            <p className="lab-demo-note">{LAB_DEMO_NOTE}</p>
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 0 0" }}>
        <div className="container">
          <ul className="lab-grid">
            {live.map((s, i) => (
              <li key={s.slug} className={`lab-card${i < 2 ? " is-wide" : ""}`} style={{ ["--room" as string]: s.accent }}>
                <Link href={`/lab/${s.slug}`} className="lab-card-link">
                  <Sign slug={s.slug} />
                  <h2>{s.name}</h2>
                  <p className="lab-card-line">{s.line}</p>
                  <p className="lab-card-try">{s.tryIt}</p>
                  <span className="lab-card-cta">{s.cta}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section style={{ padding: "var(--section-py) 0 0" }} id="tools">
        <div className="container">
          <h2 className="lab-h2">Ten small tools. Your numbers, straight answers.</h2>
          <p className="lab-sub">
            Each one runs in your browser and shows its working. Nothing you set leaves this page.
          </p>
          <Tools currency={currency} />
        </div>
      </section>

      <div className="container">
        <LabCTA
          system="lab"
          heading="Want one of these running on your numbers?"
          body="The free AI strategy audit is a proper working session. You tell us what you want to improve, we tell you which number to move first and what it would take to build the system around how you already work."
        />
      </div>

      <style>{`
        .lab-title {
          font-size: var(--fs-display);
          font-weight: 500;
          line-height: 1.02;
          letter-spacing: -0.025em;
          max-width: 980px;
          margin: 0 0 28px;
        }
        .lab-lead { max-width: 720px; }
        .lab-lead p { font-size: 18px; line-height: 1.6; color: var(--fg-muted); margin: 0 0 14px; }
        .lab-demo-note {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 11px !important;
          letter-spacing: 0.08em;
          color: var(--fg-dim) !important;
          border-left: 2px solid #FF6D31;
          padding-left: 10px;
        }
        .lab-h2 { font-size: var(--fs-h2); font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; margin: 0 0 14px; max-width: 760px; }
        .lab-sub { font-size: 17px; line-height: 1.6; color: var(--fg-muted); margin: 0 0 36px; max-width: 640px; }

        .lab-grid { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 16px; }
        .lab-card { grid-column: span 2; }
        .lab-card.is-wide { grid-column: span 3; }
        .lab-card-link {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding: 24px;
          border: 1px solid var(--border);
          border-top: 2px solid var(--room);
          border-radius: 14px;
          background: var(--bg-elev);
          color: inherit;
          transition: border-color 250ms, transform 250ms cubic-bezier(.16,1,.3,1);
        }
        .lab-card-link:hover { border-color: color-mix(in srgb, var(--room) 60%, var(--border)); transform: translateY(-2px); }
        .lab-card-link:focus-visible { outline: 2px solid var(--room); outline-offset: 3px; }
        .lab-card h2 { font-size: 22px; font-weight: 500; letter-spacing: -0.015em; line-height: 1.2; margin: 20px 0 10px; }
        .lab-card-line { font-size: 15px; line-height: 1.55; color: var(--fg-muted); margin: 0 0 10px; }
        .lab-card-try { font-size: 13px; line-height: 1.5; color: var(--fg-dim); margin: 0 0 20px; }
        .lab-card-cta { margin-top: auto; font-size: 14px; font-weight: 500; color: var(--room); }
        .lab-card-cta::after { content: ""; display: inline-block; width: 6px; height: 6px; border-right: 1.5px solid currentColor; border-top: 1.5px solid currentColor; transform: rotate(45deg); margin-left: 8px; vertical-align: 2px; transition: transform 200ms; }
        .lab-card-link:hover .lab-card-cta::after { transform: translateX(3px) rotate(45deg); }

        .sg { height: 72px; border-radius: 10px; background: var(--bg); border: 1px solid var(--border); position: relative; overflow: hidden; }
        .sg svg { width: 100%; height: 100%; display: block; }
        .sg-line { fill: none; stroke: var(--room); stroke-width: 2; vector-effect: non-scaling-stroke; stroke-dasharray: 400; stroke-dashoffset: 400; animation: sgDraw 3.2s cubic-bezier(.16,1,.3,1) infinite; }
        .sg-plan { fill: none; stroke: var(--fg-dim); stroke-width: 1; stroke-dasharray: 3 4; vector-effect: non-scaling-stroke; }
        @keyframes sgDraw { 0% { stroke-dashoffset: 400; } 60%, 100% { stroke-dashoffset: 0; } }
        .sg-row { display: flex; gap: 8px; align-items: center; justify-content: center; height: 100%; }
        .sg-row i { width: 26px; height: 26px; border-radius: 7px; border: 1px solid var(--border-strong); animation: sgLight 3.6s infinite; }
        @keyframes sgLight { 0%, 100% { background: transparent; border-color: var(--border-strong); } 12%, 40% { background: var(--room); border-color: var(--room); } }
        .sg-mx { display: grid; grid-template-columns: repeat(10, 1fr); gap: 9px; padding: 12px 18px; height: 100%; align-content: center; }
        .sg-mx i { width: 7px; height: 7px; border-radius: 50%; background: var(--border-strong); justify-self: center; animation: sgPing 4s infinite; }
        @keyframes sgPing { 0%, 86%, 100% { background: var(--border-strong); box-shadow: none; } 90% { background: var(--room); box-shadow: 0 0 0 4px color-mix(in srgb, var(--room) 25%, transparent); } }
        .sg-tiles { display: grid; grid-template-columns: repeat(6, 1fr); gap: 5px; padding: 10px 14px; height: 100%; }
        .sg-tiles i { border-radius: 4px; border: 1px solid var(--border-strong); }
        .sg-tiles i.is-bad { animation: sgBad 2.4s infinite; }
        @keyframes sgBad { 0%, 100% { border-color: var(--border-strong); background: transparent; } 40%, 70% { border-color: #E5484D; background: rgba(229,72,77,0.18); } }
        .sg-steps { display: flex; align-items: center; height: 100%; padding: 0 18px; gap: 0; }
        .sg-steps i { flex: 1; height: 4px; background: var(--border-strong); position: relative; }
        .sg-steps i::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: var(--room); animation: sgFill 5.6s infinite; animation-delay: calc(var(--d) * 0.5s); }
        .sg-steps b { width: 12px; height: 12px; border-radius: 50%; border: 1.5px solid var(--room); background: var(--bg); flex-shrink: 0; }
        @keyframes sgFill { 0% { width: 0; } 70%, 100% { width: 100%; } }

        @media (max-width: 1023px) {
          .lab-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .lab-card, .lab-card.is-wide { grid-column: span 1; }
          .lab-card:last-child { grid-column: 1 / -1; }
        }
        @media (max-width: 639px) {
          .lab-grid { grid-template-columns: 1fr; }
          .lab-card:last-child { grid-column: auto; }
          .lab-card-link { padding: 20px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sg * , .sg *::before { animation: none !important; }
          .sg-line { stroke-dashoffset: 0; }
        }
      `}</style>
    </main>
  );
}

// A small moving sign of what each system does. Pure CSS, no script.
function Sign({ slug }: { slug: string }) {
  if (slug === "forecaster") {
    return (
      <div className="sg" aria-hidden="true">
        <svg viewBox="0 0 300 72" preserveAspectRatio="none" aria-hidden="true">
          <polyline className="sg-plan" points="0,60 60,52 120,44 180,36 240,28 300,20" />
          <polyline className="sg-line" points="0,62 30,58 60,55 90,47 120,50 150,38 180,41 210,30 240,33 270,22 300,18" />
        </svg>
      </div>
    );
  }
  if (slug === "sales-desk") {
    return (
      <div className="sg" aria-hidden="true">
        <div className="sg-row">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <i key={`s${i}`} style={{ animationDelay: `${i * 0.45}s` }} />
          ))}
        </div>
      </div>
    );
  }
  if (slug === "control-tower") {
    return (
      <div className="sg" aria-hidden="true">
        <div className="sg-mx">
          {Array.from({ length: 30 }, (_, i) => (
            <i key={`m${i}`} style={{ animationDelay: `${((i * 7) % 30) * 0.13}s` }} />
          ))}
        </div>
      </div>
    );
  }
  if (slug === "command-centre") {
    return (
      <div className="sg" aria-hidden="true">
        <div className="sg-tiles">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={`t${i}`} className={i === 4 ? "is-bad" : ""} />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="sg" aria-hidden="true">
      <div className="sg-steps">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span key={`a${i}`} style={{ display: "contents" }}>
            <b />
            <i style={{ ["--d" as string]: i }} />
          </span>
        ))}
        <b />
      </div>
    </div>
  );
}
