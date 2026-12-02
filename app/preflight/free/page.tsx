import type { Metadata } from "next";
import Link from "next/link";
import "../preflight.css";
import { FREE_PROTOCOLS } from "@/lib/preflight-free";
import FreeForm from "./FreeForm";

// v48: Preflight Free (Anish, 2 Dec 2026). Layer 1 of each protocol,
// free, separately or as a bundle. Full access stays /preflight.

export const metadata: Metadata = {
  title: "Preflight Free · Layer 1 of every protocol",
  description:
    "Layer 1 of all five Preflight audit protocols, free. Paste one into your coding agent, point it at your live product, get a scored layer and a gap list.",
  alternates: { canonical: "https://www.deeperdesigns.in/preflight/free" },
  openGraph: {
    title: "Preflight Free · Layer 1 of every protocol",
    description:
      "Layer 1 of all five Preflight audit protocols, free. Paste one into your coding agent, point it at your live product, get a scored layer and a gap list.",
    url: "https://www.deeperdesigns.in/preflight/free",
    siteName: "Deeper Designs",
    type: "website",
    images: [{ url: "/api/og/preflight", width: 1200, height: 630, alt: "Preflight Free" }],
  },
};

export default function PreflightFree() {
  return (
    <main id="main" className="pf-root pff">
      <section className="pff-hero">
        <div className="pff-inner">
          <p className="pff-kicker">Preflight Free · September 2026 edition</p>
          <h1 className="pff-h1">Layer 1 of every Preflight protocol, free.</h1>
          <p className="pff-lead">
            Paste-and-run audit prompts for your coding agent. Point one at your live product and get a scored layer
            with a gap list. Take one protocol or all five.
          </p>
          <Link href="/preflight" className="pf-link-underline pff-full">
            Full access: every layer, the launch blockers and twelve months of refreshes
          </Link>
        </div>
      </section>

      <section className="pff-body">
        <div className="pff-inner pff-grid">
          <div>
            <p className="pff-eyebrow">What is free</p>
            <ul className="pff-list">
              {FREE_PROTOCOLS.map((p) => (
                <li key={p.slug} className="pff-item">
                  <h2 className="pff-name">{p.name}</h2>
                  <p className="pff-free">Free: Layer 1, {p.layer}</p>
                  <p className="pff-full-note">Full protocol: {p.full}</p>
                </li>
              ))}
            </ul>
            <p className="pff-fine" style={{ marginTop: 20 }}>
              Passing a layer is an evidenced floor, not a guarantee. It shows what was tested and did not reproduce on
              audit day.
            </p>
          </div>
          <FreeForm />
        </div>
      </section>
    </main>
  );
}
