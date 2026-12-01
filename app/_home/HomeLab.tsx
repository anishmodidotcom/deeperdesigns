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
        <div className="home-lab" style={{ ["--room" as string]: s.accent }}>
          <div className="home-lab-text">
            <p className="eyebrow" style={{ color: "var(--room)", marginBottom: "16px" }}>
              SYSTEMS LAB
            </p>
            <h2>Try a system before you talk to us.</h2>
            <p className="home-lab-line">
              Five working systems are open: a ninety-day forecaster, a sales desk that answers enquiries, an agent
              control tower, a twelve-store command centre and Academy OS. Plus ten small tools for your own numbers.
              Simulated numbers, real logic.
            </p>
            <div className="home-lab-actions">
              <Link href="/lab" className="btn-whatsapp">
                Open the Systems Lab
              </Link>
              <Link href={`/lab/${s.slug}`} className="btn-outline">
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
          padding: 40px;
          border: 1px solid var(--border);
          border-left: 3px solid var(--room);
          border-radius: 16px;
          background: var(--bg-elev);
        }
        .home-lab h2 { font-size: var(--fs-h2); font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; margin: 0 0 16px; }
        .home-lab-line { font-size: 17px; line-height: 1.6; color: var(--fg-muted); margin: 0 0 28px; }
        .home-lab-actions { display: flex; gap: 12px; flex-wrap: wrap; }
        .home-lab-stage { min-width: 0; }
        @media (max-width: 1023px) {
          .home-lab { grid-template-columns: 1fr; padding: 24px; gap: 32px; }
        }
      `}</style>
    </section>
  );
}
