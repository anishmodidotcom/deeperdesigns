import CountUp from "@/components/CountUp";

// v28 Part 6: the numbers strip. Only genuinely countable figures, each
// checked against the codebase before shipping.
// v37: "24 builds shipped" counted the concept studies, which are retired
// in v37 as invented-name demos. What remains countable:
//   10  years of business strategy behind the studio (app/about: "A decade
//       in business strategy"; the brochure carries the same figure)
//    3  products still running (Outpost, Oviya Studio, Deeper Content).
//       v40: Maple Lens is a build we made for a client whose engagement
//       has ended, so it no longer counts as live.
//   13  industries with live: true in lib/industries.ts
//
// No percentages, no client counts, no savings claims, no growth figures.

const NUMBERS = [
  { value: "10", label: "years in business strategy" },
  { value: "3", label: "live products running" },
  { value: "13", label: "industries covered" },
];

export default function HomeNumbers() {
  return (
    <section style={{ padding: "calc(var(--section-py) * 0.45) 0" }}>
      <div className="container">
        <dl className="nums-grid">
          {NUMBERS.map((n) => (
            <div key={n.label} className="nums-cell">
              <dt
                style={{
                  fontSize: "clamp(30px, 4vw, 44px)",
                  fontWeight: 500,
                  letterSpacing: "-0.02em",
                  color: "var(--fg)",
                  lineHeight: 1,
                }}
              >
                <CountUp value={Number(n.value)} />
              </dt>
              <dd
                className="mono"
                style={{
                  margin: "10px 0 0",
                  fontSize: "11px",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: "var(--dd-eyebrow-on-dark)",
                }}
              >
                {n.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <style>{`
        .nums-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: var(--border);
          border-block: 1px solid var(--border);
          margin: 0;
        }
        .nums-cell {
          background: var(--bg);
          padding: 32px 24px;
        }
        @media (max-width: 767px) {
          .nums-grid { grid-template-columns: repeat(3, 1fr); }
          .nums-cell { padding: 26px 18px; }
        }
      `}</style>
    </section>
  );
}
