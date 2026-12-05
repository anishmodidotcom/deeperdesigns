import type { Metadata } from "next";
import Link from "next/link";
import "../preflight.css";
import { FREE_PROTOCOLS } from "@/lib/preflight-free";
import FreeForm from "./FreeForm";

// v48: Preflight Free (Anish, 2 Dec 2026). Layer 1 of each protocol,
// free, separately or as a bundle. Full access stays /preflight.
//
// v52: laid out as a sales page in the six steps: the outcome, the
// problem, the cost of waiting, why this way, proof, one next step (the
// form, beside the headline's promise). Every claim here is already made
// on /preflight; no new figure is introduced.

const TITLE = "Preflight Free · Layer 1 of every protocol";
const DESCRIPTION =
  "Layer 1 of all five Preflight audit protocols, free. Paste one into your coding agent, point it at your live product, get a scored layer and a gap list.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.deeperdesigns.in/preflight/free" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.deeperdesigns.in/preflight/free",
    siteName: "Deeper Designs",
    type: "website",
    images: [{ url: "/api/og/preflight", width: 1200, height: 630, alt: "Preflight Free" }],
  },
  // v52: this page had no twitter block, so it inherited the site-wide
  // fallback title.
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/api/og/preflight"],
  },
};

const WHY = [
  {
    label: "The problem",
    title: "The controls that fail most often look correctly configured.",
    body: "Reading the code passes them. Probing the live product does not. An AI-built product ships fast, and often nobody has tried it with the wrong credentials, the wrong role and the wrong network.",
  },
  {
    label: "The cost of waiting",
    title: "Found before launch, it is a fix. Found by a user, it is an incident.",
    body: "Layer 1 takes one run of your coding agent. The gap it finds is one you can close before anyone else finds it.",
  },
  {
    label: "Why this way",
    title: "A live probe, not a code read.",
    body: "Each protocol is a complete audit prompt. It probes your running product and returns a scored layer and a gap list with fixes.",
  },
  {
    label: "Proof",
    title: "Run on our own products first, it found three things to fix before launch.",
    body: "A cross-tenant data leak, a live credit-minting exploit and a production database with no recovery path. All three were found by these protocols and fixed before launch.",
  },
];

export default function PreflightFree() {
  return (
    <main id="main" className="pf-root pff">
      <section className="pff-hero">
        <div className="pff-inner">
          <p className="pff-kicker">Preflight Free · September 2026 edition</p>
          <h1 className="pff-h1">Find the first real gap in your AI-built product. Free.</h1>
          <p className="pff-lead">
            Layer 1 of every Preflight protocol. Paste one into your coding agent, point it at your live product and
            get a scored layer with a gap list. Take one protocol or all five.
          </p>
          <a href="#get-free" className="pff-btn pff-jump">
            Send me the free layers
          </a>
        </div>
      </section>

      <section className="pff-body">
        <div className="pff-inner pff-grid">
          <div>
            <ul className="pff-why">
              {WHY.map((w) => (
                <li key={w.label}>
                  <p className="pff-eyebrow">{w.label}</p>
                  <h2 className="pff-why-h">{w.title}</h2>
                  <p className="pff-p">{w.body}</p>
                </li>
              ))}
            </ul>

            <p className="pff-eyebrow" style={{ marginTop: 40 }}>
              What is free
            </p>
            <ul className="pff-list">
              {FREE_PROTOCOLS.map((p) => (
                <li key={p.slug} className="pff-item">
                  <h3 className="pff-name">{p.name}</h3>
                  <p className="pff-free">Free: Layer 1, {p.layer}</p>
                  <p className="pff-full-note">Full protocol: {p.full}</p>
                </li>
              ))}
            </ul>
            <p className="pff-fine" style={{ marginTop: 20 }}>
              Passing a layer is an evidenced floor, not a guarantee. It shows what was tested and did not reproduce on
              audit day.
            </p>
            <p style={{ marginTop: 24 }}>
              <Link href="/preflight" className="pf-link-underline pff-full">
                Full access: every layer, the launch blockers and twelve months of refreshes
              </Link>
            </p>
          </div>
          <div id="get-free" className="pff-anchor">
            <FreeForm />
          </div>
        </div>
      </section>
    </main>
  );
}
