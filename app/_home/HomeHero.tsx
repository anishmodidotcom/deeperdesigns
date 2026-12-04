import "../uae/uae-home.css";
import { renderSerif } from "@/components/industry/text";
import { HomeAuditButton, HomeWhatsAppLink } from "@/components/home/HomeLinks";
import { HERO_SUBLINE } from "@/lib/hero-hooks";
import RotatingHook from "./RotatingHook";
import { Blob, Ghost } from "@/components/brand/Surfaces";
import KpiCards from "@/components/brand/KpiCards";

// v52 (Anish, 4 Dec 2026): the India home is rebuilt on the UAE home's
// skeleton. One buyer, one outcome headline, two ways in (the audit form
// and WhatsApp), the three owner KPIs beside it.
//
// The six rotating hooks no longer rotate for organic visitors: a page
// for one buyer says one thing. An ad that lands with ?h=N still gets
// line N of the ad sheet, held, so message match is unchanged
// (lib/hero-hooks.ts, proxy.ts).

export const HOME_H1 =
  "Enquiries answered. Quotes sent. Payments chased. {serif}Without it all running through you.{/serif}";

export default function HomeHero({ hook, forced = false }: { hook: number; forced?: boolean }) {
  return (
    <section className="uae-hero home-hero">
      <Blob tone="warm" style={{ width: 560, height: 560, right: -140, top: -160 }} />
      <Ghost text="systems" size="clamp(160px, 23vw, 330px)" style={{ top: 120 }} />
      <div className="container" style={{ position: "relative" }}>
        <div className="uae-hero-grid">
          <div className="uae-hero-copy">
            <p className="uae-place mono">Delhi and Dubai · For owner-led businesses</p>
            <h1 className="uae-h1">{forced ? <RotatingHook start={hook} hold /> : renderSerif(HOME_H1)}</h1>
            <p className="uae-lead">
              If you own a manufacturing, trading or distribution business and the work still runs through you, this
              is for you. {HERO_SUBLINE}
            </p>
            <div className="uae-actions">
              <HomeAuditButton />
            </div>
            <p className="uae-fine">
              A working prototype in as little as seven days. Fixed price. You own it. Your team runs it.
            </p>
            <p className="uae-fine uae-fine-link">
              <HomeWhatsAppLink />
            </p>
            {/* Price decision (Anish, 2 Dec 2026): no prices on the home page. */}
            <p className="uae-fine">
              Every quote shows how the system pays you back: lower costs, better margins or more revenue.
            </p>
          </div>
          <div className="uae-hero-card">
            <KpiCards />
          </div>
        </div>
      </div>
      <style>{`
        .home-hero { padding: 140px 0 72px; }
        .home-hero .uae-h1 { font-size: clamp(38px, 4.5vw, 64px); line-height: 1; }
        .home-hero .uae-lead { margin-bottom: 28px; }
        @media (max-width: 767px) {
          .home-hero { padding: 104px 0 56px; }
          .home-hero .uae-place { margin-bottom: 16px; }
          .home-hero .uae-h1 { font-size: 34px; margin-bottom: 20px; }
          .home-hero .uae-lead { font-size: 16.5px; line-height: 1.5; margin-bottom: 22px; }
        }
      `}</style>
    </section>
  );
}
