"use client";

import Link from "next/link";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import { WHATSAPP_HREF } from "@/lib/contact";
import { Blob } from "@/components/brand/Surfaces";

// v45: the closing call as the dd/studio paper tile, ink text, with the
// ink button. Copy refreshed 1 Dec 2026 (approved); links unchanged.
export default function HomeCTA() {
  return (
    <section style={{ position: "relative", overflow: "hidden", padding: "var(--section-py) 0" }}>
      <Blob tone="lime" style={{ width: 520, height: 520, right: -200, top: 0 }} />
      <div className="container">
        <div className="dd-tile dd-tile-paper dd-shine hcta-tile">
          <p className="dd-label-sm">Start here</p>
          <h2 style={{ fontSize: "clamp(40px, 5vw, 72px)", margin: "16px 0 0", maxWidth: 760, color: "var(--ink)" }}>
            What should your agents do first?
          </h2>
          <div className="hcta-row">
            <p style={{ fontSize: 18, lineHeight: 1.5, maxWidth: 420, margin: 0, color: "var(--ink)", fontWeight: 400 }}>
              The free audit finds the first job worth handing over. Talk to us.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/start-your-study" className="dd-btn dd-btn-ink">
                Talk to us
              </Link>
              <TrackedWhatsAppLink
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn hcta-ghost"
              >
                Or message us on WhatsApp
              </TrackedWhatsAppLink>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .hcta-tile { padding: clamp(28px, 4vw, 56px); }
        .hcta-row { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; margin-top: 40px; }
        .hcta-ghost { color: var(--ink); border: 1.5px solid var(--ink); padding: 15px 21px; border-radius: 14px; background: transparent; }
      `}</style>
    </section>
  );
}
