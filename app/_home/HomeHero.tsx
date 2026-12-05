import "../uae/uae-home.css";
import { HomeAuditButton, HomeWhatsAppLink } from "@/components/home/HomeLinks";
import { PitchLines } from "@/components/home/RollingLines";
import RotatingHook from "./RotatingHook";
import { Blob, Ghost } from "@/components/brand/Surfaces";
import KpiCards from "@/components/brand/KpiCards";

// v53 (Anish, 5 Dec 2026): the hero leads with an outcome, in plain
// words. The headline rotates the five pitch lines (lib/rolling-lines.ts);
// the market's gap lines rotate in the band under the hero. Two ways in:
// the audit form and WhatsApp.
//
// An ad that lands with ?h=N still gets line N of the ad sheet, held, so
// message match is unchanged (lib/hero-hooks.ts, proxy.ts).

// What we offer, how it helps, and what working with us is like.
export const HERO_LEAD =
  "Tell us where you want the business to go and where the work piles up. We build the agents that answer, quote and follow up, on your own accounts, and we measure the number they move.";

// Reassurances, in plain sentences (no fixed set of promises).
export const HERO_FINE = "The price is agreed before we start. It is built on your accounts and it is yours to keep.";

export default function HomeHero({ hook, forced = false }: { hook: number; forced?: boolean }) {
  return (
    <section className="uae-hero home-hero uae-hero-outcome">
      <Blob tone="warm" style={{ width: 560, height: 560, right: -140, top: -160 }} />
      <Ghost text="systems" size="clamp(160px, 23vw, 330px)" style={{ top: 120 }} />
      <div className="container" style={{ position: "relative" }}>
        <div className="uae-hero-grid">
          <div className="uae-hero-copy">
            <p className="uae-place mono">Delhi and Dubai · AI agents and systems for owner-led businesses</p>
            <h1 className="uae-h1">{forced ? <RotatingHook start={hook} hold /> : <PitchLines />}</h1>
            <p className="uae-lead">{HERO_LEAD}</p>
            <div className="uae-actions">
              <HomeAuditButton />
            </div>
            <p className="uae-fine uae-fine-link">
              <HomeWhatsAppLink />
            </p>
            {/* Price decision (Anish): no prices on the India home. */}
            <p className="uae-fine">{HERO_FINE}</p>
          </div>
          <div className="uae-hero-card">
            <KpiCards />
          </div>
        </div>
      </div>
      <style>{`
        .home-hero { padding: 140px 0 72px; }
        @media (max-width: 767px) { .home-hero { padding: 104px 0 56px; } .home-hero .uae-place { margin-bottom: 16px; } }
      `}</style>
    </section>
  );
}
