import { renderSerif } from "@/components/industry/text";
import PullQuote from "./PullQuote";

// v57, voice profile v2 (8 Dec 2026): the story of how we work, as three pictures and
// three short lines. We study the business, find what is holding it back,
// and build what gets it to the goal. Sits under the hero on both homes.
// Less text, more picture: each step is one line, the drawing does the rest.

const LIME = "var(--lime)";
const TANG = "var(--tangerine)";
const SKY = "var(--sky)";
const LINE = "var(--fg-dim)";

/** The business as a grid of moving parts, with a lens over it. */
function StudyArt() {
  const cells = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 5; c++) {
      cells.push(
        <rect key={`${r}-${c}`} x={18 + c * 42} y={22 + r * 34} width={30} height={20} rx={5} fill="none" stroke={LINE} strokeWidth={1.5} />,
      );
    }
  }
  return (
    <svg viewBox="0 0 240 140" role="img" aria-label="The business, looked at closely" className="sp-art">
      {cells}
      <circle cx={150} cy={66} r={30} fill="rgba(177,239,74,0.08)" stroke={LIME} strokeWidth={2.5} />
      <line x1={171} y1={88} x2={196} y2={113} stroke={LIME} strokeWidth={4} strokeLinecap="round" />
    </svg>
  );
}

/** The flow of work, with one node where it gets stuck. */
function FindArt() {
  const xs = [26, 74, 122, 170, 214];
  return (
    <svg viewBox="0 0 240 140" role="img" aria-label="The flow of work, and the point where it gets stuck" className="sp-art">
      <path d="M26 70 H214" stroke={LINE} strokeWidth={1.5} strokeDasharray="4 5" fill="none" />
      {xs.map((x, i) =>
        i === 2 ? null : <circle key={x} cx={x} cy={70} r={9} fill="var(--bg, #0B0A10)" stroke={LINE} strokeWidth={1.5} />,
      )}
      <circle cx={122} cy={70} r={26} fill="none" stroke={TANG} strokeWidth={1.5} opacity={0.45} />
      <circle cx={122} cy={70} r={16} fill="rgba(255,109,49,0.14)" stroke={TANG} strokeWidth={2.5} />
      <path d="M116 64 L128 76 M128 64 L116 76" stroke={TANG} strokeWidth={2.5} strokeLinecap="round" />
    </svg>
  );
}

/** A clear path from where you are to the goal. */
function BuildArt() {
  return (
    <svg viewBox="0 0 240 140" role="img" aria-label="A clear path to the goal" className="sp-art">
      <path d="M24 112 C 80 112, 90 60, 140 60 S 196 30, 206 30" stroke={LIME} strokeWidth={3} fill="none" strokeLinecap="round" />
      <circle cx={24} cy={112} r={7} fill={LIME} />
      <circle cx={92} cy={86} r={5} fill="var(--bg, #0B0A10)" stroke={SKY} strokeWidth={2} />
      <circle cx={140} cy={60} r={5} fill="var(--bg, #0B0A10)" stroke={SKY} strokeWidth={2} />
      <line x1={206} y1={30} x2={206} y2={6} stroke={LINE} strokeWidth={2} />
      <path d="M206 6 L228 13 L206 20 Z" fill={LIME} />
    </svg>
  );
}

const STEPS = [
  { n: "01", art: <StudyArt />, title: "We study the business", line: "How it runs today, what your customers go through, where you want it to be." },
  { n: "02", art: <FindArt />, title: "We find what holds it back", line: "Usually one or two things. We keep asking until they are plain to see." },
  { n: "03", art: <BuildArt />, title: "We build, and we stay", line: "AI systems on your own accounts. We teach your team, and own the fix when something breaks." },
];

const OUTCOMES = ["More control", "Sharper decisions", "Growth"];

export default function StoryPath() {
  return (
    <section className="uae-section sp" aria-labelledby="sp-h">
      <div className="container">
        <h2 id="sp-h" className="uae-h2 sd-rise">
          {renderSerif("We start with your business. {serif}The tools come later.{/serif}")}
        </h2>
        <ol className="sp-steps">
          {STEPS.map((s) => (
            <li key={s.n} className="sp-step dd-tile">
              {s.art}
              <p className="mono sp-n">{s.n}</p>
              <h3 className="sp-t">{s.title}</h3>
              <p className="sp-l">{s.line}</p>
            </li>
          ))}
        </ol>
        <ul className="sp-out" aria-label="What it gets you">
          {OUTCOMES.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
        <PullQuote>Anyone can build an AI tool now. The hard part is knowing what to build, and what to leave alone.</PullQuote>
      </div>
      <style>{`
        .sp-steps { list-style: none; margin: 36px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
        .sp-step { padding: clamp(20px, 2vw, 28px); display: flex; flex-direction: column; }
        .sp-art { width: 100%; height: auto; max-height: 150px; margin: 0 0 18px; }
        .sp-n { font-size: 12px; letter-spacing: 0.1em; color: var(--lime); margin: 0 0 8px; }
        .sp-t { font-size: clamp(20px, 1.8vw, 24px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.2; margin: 0 0 8px; }
        .sp-l { font-size: 16px; line-height: 1.5; color: var(--fg-muted); margin: 0; }
        .sp-out { list-style: none; margin: 24px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
        .sp-out li { font-size: 15px; font-weight: 600; padding: 9px 16px; border-radius: 999px; border: 1px solid rgba(177,239,74,0.4); color: var(--fg); background: rgba(177,239,74,0.06); }
        @media (max-width: 859px) { .sp-steps { grid-template-columns: 1fr; } .sp-art { max-height: 120px; } }
      `}</style>
    </section>
  );
}
