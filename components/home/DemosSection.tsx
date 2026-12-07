import Link from "next/link";
import { renderSerif } from "@/components/industry/text";

// Anish, 7 Dec 2026: one clear link from both homes to the public Live
// demos index at /demos. It sits right after the proof section. The demos
// are concepts built from real problems on made-up data, so the line says
// what to expect and never implies paid work.
export default function DemosSection() {
  return (
    <section className="uae-section" aria-label="Live demos">
      <div className="container">
        <div className="dsec dd-glass">
          <div>
            <p className="dd-label-sm" style={{ margin: "0 0 12px" }}>
              Live demos
            </p>
            <h2 className="dsec-h">{renderSerif("Built from {serif}real problems.{/serif}")}</h2>
            <p className="dsec-p">
              We took real challenges from real businesses and built the systems that solve them. Click through them on sample data.
            </p>
          </div>
          <Link href="/demos" className="btn-outline">
            See the live demos
          </Link>
        </div>
      </div>
      <style>{`
        .dsec { display: flex; justify-content: space-between; align-items: center; gap: 28px; flex-wrap: wrap; padding: 36px; border-radius: var(--radius-tile); border: 1px solid var(--line-glass); }
        .dsec-h { font-size: clamp(26px, 2.8vw, 38px); line-height: 1.1; letter-spacing: -0.03em; margin: 0 0 12px; max-width: 760px; }
        .dsec-p { font-size: 17px; line-height: 1.6; color: var(--fg-muted); margin: 0; max-width: 640px; }
        @media (max-width: 639px) { .dsec { padding: 24px; } }
      `}</style>
    </section>
  );
}
