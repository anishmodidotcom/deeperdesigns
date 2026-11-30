import type { Metadata } from "next";
import Link from "next/link";
import FlowStage from "@/components/lab/FlowStage";
import LabAnalytics from "@/components/lab/LabAnalytics";
import LabCTA from "@/components/lab/LabCTA";
import { FORECASTER_EDGES, FORECASTER_NODES } from "@/components/lab/forecaster/flow";
import { StructuredData } from "@/components/StructuredData";
import { renderSerif } from "@/components/industry/text";
import { LAB_DEMO_NOTE, LAB_SYSTEMS } from "@/lib/lab";

// v38: the Systems Lab hub. One flagship is open; the other four are
// listed as next, by name, so the page says exactly what can be tried
// today and nothing more.

const TITLE = "Systems Lab · Deeper Designs";
const DESCRIPTION =
  "Working demos of the systems we build for owner-led businesses: a demand and cash forecaster, an autonomous sales desk, an agent control tower, a multi-branch command centre and an academy OS. Simulated data, live controls.";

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

export default function LabPage() {
  const live = LAB_SYSTEMS.filter((s) => s.status === "live");
  const next = LAB_SYSTEMS.filter((s) => s.status === "next");

  return (
    <main id="main" style={{ paddingTop: "120px" }}>
      <StructuredData data={LD} />
      <LabAnalytics system="lab" />

      <section style={{ padding: "40px 0 0" }}>
        <div className="container">
          <h1 className="lab-title">
            {renderSerif("Systems you can try {serif}before you talk to us.{/serif}")}
          </h1>
          <div className="lab-lead">
            <p>
              Each one is a working system of the kind we build: the tools a business already runs, the agents that
              do the work in between, and the people who decide. Open one, move the controls, read what the system
              would do about it.
            </p>
            <p className="lab-demo-note">{LAB_DEMO_NOTE}</p>
          </div>
        </div>
      </section>

      <section style={{ padding: "64px 0 0" }}>
        <div className="container">
          {live.map((s) => (
            <article key={s.slug} className="lab-flagship" style={{ ["--room" as string]: s.accent }}>
              <div className="lab-flagship-text">
                <p className="lab-flagship-kicker">Open now</p>
                <h2>{s.name}</h2>
                <p className="lab-flagship-line">{s.line}</p>
                <p className="lab-flagship-try">{s.tryIt}</p>
                <Link href={`/lab/${s.slug}`} className="btn-whatsapp">
                  Try the forecaster
                </Link>
              </div>
              <div className="lab-flagship-stage">
                <FlowStage nodes={FORECASTER_NODES} edges={FORECASTER_EDGES} accent={s.accent} compact title={`${s.name}: how it works`} />
              </div>
            </article>
          ))}

          <div className="lab-next">
            <h2 className="lab-h2">Next in the lab, in this order.</h2>
            <ol>
              {next.map((s) => (
                <li key={s.slug} style={{ ["--room" as string]: s.accent }}>
                  <div>
                    <h3>{s.name}</h3>
                    <p>{s.line}</p>
                  </div>
                  <p className="lab-next-try">{s.tryIt}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <div className="container">
        <LabCTA
          system="lab"
          heading="Want one of these running on your numbers?"
          body="The free audit is a thirty-minute call. You tell us what you want to improve, we tell you which number to move first and what it would take to build the system around how you already work."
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
          border-left: 2px solid #C9921F;
          padding-left: 10px;
        }
        .lab-h2 { font-size: var(--fs-h2); font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; margin: 0 0 24px; max-width: 760px; }

        .lab-flagship {
          display: grid;
          grid-template-columns: minmax(280px, 420px) 1fr;
          gap: 40px;
          align-items: center;
          padding: 36px;
          border: 1px solid var(--border);
          border-left: 3px solid var(--room);
          border-radius: 16px;
          background: var(--bg-elev);
        }
        .lab-flagship-kicker {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--room);
          margin: 0 0 14px;
        }
        .lab-flagship h2 { font-size: var(--fs-h2); font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; margin: 0 0 14px; }
        .lab-flagship-line { font-size: 16px; line-height: 1.55; color: var(--fg-muted); margin: 0 0 10px; }
        .lab-flagship-try { font-size: 14px; line-height: 1.55; color: var(--fg-dim); margin: 0 0 24px; }
        .lab-flagship-stage { min-width: 0; }

        .lab-next { margin-top: 72px; }
        .lab-next ol { list-style: none; margin: 0; padding: 0; }
        .lab-next li {
          display: grid;
          grid-template-columns: 1fr minmax(200px, 320px);
          gap: 32px;
          padding: 22px 0 22px 18px;
          border-top: 1px solid var(--border);
          border-left: 3px solid var(--room);
          align-items: start;
        }
        .lab-next li:last-child { border-bottom: 1px solid var(--border); }
        .lab-next h3 { font-size: 20px; font-weight: 500; letter-spacing: -0.01em; margin: 0 0 6px; }
        .lab-next p { font-size: 15px; line-height: 1.55; color: var(--fg-muted); margin: 0; max-width: 560px; }
        .lab-next-try { color: var(--fg-dim) !important; font-size: 14px !important; }

        @media (max-width: 1023px) {
          .lab-flagship { grid-template-columns: 1fr; padding: 24px; }
          .lab-next li { grid-template-columns: 1fr; gap: 8px; }
        }
      `}</style>
    </main>
  );
}
