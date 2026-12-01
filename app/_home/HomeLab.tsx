import Link from "next/link";
import FlowStage from "@/components/lab/FlowStage";
import { FORECASTER_EDGES, FORECASTER_NODES } from "@/components/lab/forecaster/flow";
import { labSystem } from "@/lib/lab";

// v38: the homepage door to the Systems Lab, in the slot the concept
// gallery used to hold. One open system, one button, the flow running.
// v41: all five systems are open; the button opens the whole lab.
export default function HomeLab() {
  const s = labSystem("forecaster");
  return (
    <section style={{ padding: "var(--section-py) 0" }}>
      <div className="container">
        <div className="home-lab dd-tile dd-tile-violet dd-shine dd-pop" style={{ ["--room" as string]: s.accent }}>
          <div className="home-lab-text">
            <p className="dd-label-sm" style={{ color: "var(--paper)", marginBottom: "16px" }}>
              dd/lab · Systems Lab
            </p>
            <h2>Try a system before you talk to us.</h2>
            <p className="home-lab-line">
              Five working systems are open: a ninety-day forecaster, a sales desk that answers enquiries, an agent
              control tower, a twelve-store command centre and Academy OS. Plus ten small tools for your own numbers.
              Simulated numbers, real logic.
            </p>
            <div className="home-lab-actions">
              <Link href="/lab" className="dd-btn dd-btn-paper">
                Open the Systems Lab
              </Link>
              <Link href={`/lab/${s.slug}`} className="dd-btn dd-btn-glass dd-glass">
                Try the forecaster
              </Link>
            </div>
          </div>
          <div className="home-lab-stage">
            <FlowStage nodes={FORECASTER_NODES} edges={FORECASTER_EDGES} accent={s.accent} compact title={`${s.name}: how it works`} />
          </div>
        </div>
      </div>
      <style>{`
        .home-lab {
          display: grid;
          grid-template-columns: minmax(280px, 440px) 1fr;
          gap: 48px;
          align-items: center;
          padding: clamp(24px, 3vw, 44px);
        }
        .home-lab-stage { border-radius: 20px; background: var(--ink-deep); padding: 20px; }
        .home-lab h2 { font-size: clamp(32px, 3.4vw, 46px); margin: 0 0 16px; }
        .home-lab-line { font-size: 17px; line-height: 1.6; color: var(--paper); margin: 0 0 28px; }
        .home-lab-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .home-lab .home-lab-stage { min-width: 0; }
        @media (max-width: 1023px) {
          .home-lab { grid-template-columns: 1fr; padding: 24px; gap: 32px; }
        }
      `}</style>
    </section>
  );
}
