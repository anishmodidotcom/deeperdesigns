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
  // v53 (Anish, 5 Dec 2026): the company facts, the only set: 10 years,
  // 13 industries, 25 builds in 2026, ready for 2027.
  { value: "25", label: "builds in 2026, ready for 2027" },
  { value: "13", label: "industries covered" },
];

// v45: three stat tiles on the dd/studio bento. Real, countable figures,
// so no Sample label. Lime, neutral, sky.
const TONES = ["dd-tile-lime", "", "dd-tile-sky"];

export default function HomeNumbers() {
  return (
    <section style={{ padding: "calc(var(--section-py) * 0.45) 0" }}>
      <div className="container">
        <dl className="dd-bento nums-bento">
          {NUMBERS.map((n, i) => (
            <div key={n.label} className={`dd-tile dd-pop ${TONES[i]}`} style={{ gridColumn: "span 2" }}>
              <dt style={{ fontSize: "clamp(44px, 5vw, 72px)", fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>
                <CountUp value={Number(n.value)} />
              </dt>
              <dd className="dd-label-sm" style={{ margin: "14px 0 0", color: "inherit" }}>
                {n.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <style>{`
        .nums-bento { grid-auto-rows: auto; margin: 0; }
        .nums-bento .dd-tile:not(.dd-tile-lime):not(.dd-tile-sky) dd { color: var(--muted-75); }
      `}</style>
    </section>
  );
}
