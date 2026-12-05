import { renderSerif } from "@/components/industry/text";
import { PilotLink } from "@/components/home/HomeLinks";

// v52: the paid pilot, on the homes, with no price (no prices on a home
// page; Anish, 2 Dec 2026). The offer and its price live at /services#pilot.
export default function PilotTeaser() {
  return (
    <section className="uae-section">
      <div className="container">
        <div className="pteaser dd-glass">
          <div>
            <p className="dd-label-sm" style={{ margin: "0 0 12px" }}>
              Paid pilot
            </p>
            <h2 className="pteaser-h">{renderSerif("Not ready for a full build? {serif}Prove it on one job first.{/serif}")}</h2>
            <p className="pteaser-p">
              The first part of your system: one agent on one task, on your own accounts, working in 3 working days, with one number we measure. The
              fee comes off the price if you go on to a build.
            </p>
          </div>
          <PilotLink />
        </div>
      </div>
      <style>{`
        .pteaser { display: flex; justify-content: space-between; align-items: center; gap: 28px; flex-wrap: wrap; padding: 36px; border-radius: var(--radius-tile); border: 1px solid var(--line-glass); }
        .pteaser-h { font-size: clamp(26px, 2.8vw, 38px); line-height: 1.1; letter-spacing: -0.03em; margin: 0 0 12px; max-width: 760px; }
        .pteaser-p { font-size: 17px; line-height: 1.6; color: var(--fg-muted); margin: 0; max-width: 640px; }
        @media (max-width: 639px) { .pteaser { padding: 24px; } }
      `}</style>
    </section>
  );
}
