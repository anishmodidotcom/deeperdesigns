import Link from "next/link";
import TrackedWhatsAppLink from "@/components/TrackedWhatsAppLink";
import { WHATSAPP_HREF } from "@/lib/contact";
import { HERO_SUBLINE } from "@/lib/hero-hooks";
import RotatingHook from "./RotatingHook";
import { Blob, Ghost } from "@/components/brand/Surfaces";
import KpiCards from "@/components/brand/KpiCards";

// v45: the dd/studio hero. Text left, the floating glass KPI cards right (v47),
// warm blob and the "systems" ghost word behind. The rotating hooks, the
// sub-line, both CTAs, the audit path and the two trust lines are the same
// copy as before; only the composition and the type change. The hook's
// accent phrase turns lime with the tangerine underline drawn under it.
//
// v35 part 1 (kept): the line is picked in proxy.ts and passed down as a
// number, so the H1 is already in the HTML on first paint.

export default function HomeHero({ hook, forced = false }: { hook: number; forced?: boolean }) {
  return (
    <section className="hero-section">
      <Blob tone="warm" style={{ width: 560, height: 560, right: -140, top: -160 }} />
      <Ghost text="systems" size="clamp(160px, 23vw, 330px)" style={{ top: 120 }} />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="dd-label">Strategy first · Agents that do the work · Your team runs them</p>
          <h1 className="hero-h1">
            <RotatingHook start={hook} hold={forced} accent />
          </h1>
          <p className="hero-sub">{HERO_SUBLINE}</p>
          <div className="hero-ctas">
            <Link href="/start-your-study" className="dd-btn dd-btn-paper dd-shine">
              Talk to us
            </Link>
            <TrackedWhatsAppLink
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="dd-btn dd-btn-glass dd-glass dd-shine"
            >
              Or message us on WhatsApp
            </TrackedWhatsAppLink>
          </div>
          {/* v30: the audit as the quieter third path. */}
          <p style={{ marginTop: 20, fontSize: 15, lineHeight: 1.5 }}>
            <Link href="/audit" className="dd-tap-inline hero-audit">
              Or start with a free business audit
            </Link>
          </p>
          <p className="dd-label-sm" style={{ marginTop: 28 }}>
            A working prototype in as little as seven days.
          </p>
          {/* Price decision (Anish, 2 Dec 2026): no prices on the home page.
              The starting price line becomes how every quote is made. */}
          <p className="dd-label-sm" style={{ marginTop: 8 }}>
            Every quote shows how the system pays you back: lower costs, better margins or more revenue.
          </p>
        </div>
        {/* v47 (Anish, 2 Dec 2026): three owner KPIs replace the single
            collected-this-week amount, which read like our own number. */}
        <div className="hero-card">
          <KpiCards />
        </div>
      </div>

      <style>{`
        .hero-section { position: relative; overflow: hidden; min-height: 100vh; display: flex; align-items: center; padding: 140px 0 90px; }
        .hero-grid { position: relative; display: flex; flex-wrap: wrap; align-items: center; gap: 40px; }
        .hero-copy { flex: 1 1 700px; min-width: 0; }
        .hero-card { flex: 1 1 400px; min-width: 0; max-width: 500px; }
        .hero-h1 { margin: 24px 0 0; font-size: clamp(44px, 5.3vw, 76px); line-height: 0.96; font-weight: 700; letter-spacing: -0.055em; }
        .hero-sub { margin: 40px 0 0; font-size: clamp(17px, 1.4vw, 20px); line-height: 1.5; font-weight: 300; color: var(--muted-80); max-width: 560px; }
        .hero-ctas { display: flex; gap: 12px; margin-top: 32px; flex-wrap: wrap; }
        .hero-audit { color: var(--paper); text-decoration: underline; text-decoration-color: var(--tangerine); text-underline-offset: 5px; text-decoration-thickness: 2px; }
        @media (max-width: 767px) {
          .hero-section { min-height: 0; padding: 120px 0 72px; }
          .hero-card { flex-basis: 100%; max-width: none; }
        }
      `}</style>
    </section>
  );
}
