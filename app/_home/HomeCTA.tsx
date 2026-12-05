"use client";

import { HomeAuditButton, HomeWhatsAppLink } from "@/components/home/HomeLinks";
import { Blob } from "@/components/brand/Surfaces";

// v45: the closing tile, dd/studio paper with ink text and the ink button.
// v52: the one next step is the free AI strategy audit, with WhatsApp
// beside it. This is the only "Start here" label on the page now.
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
            <p style={{ fontSize: 18, lineHeight: 1.5, maxWidth: 460, margin: 0, color: "var(--ink)", fontWeight: 400 }}>
              The free AI strategy audit finds the first job worth handing over. A proper working session, then a
              written one-page plan within 48 hours.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <HomeAuditButton className="dd-btn dd-btn-ink" />
              <HomeWhatsAppLink className="dd-btn hcta-ghost" />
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
