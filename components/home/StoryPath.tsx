import { renderSerif } from "@/components/industry/text";
import PullQuote from "./PullQuote";
import Illustration from "./Illustration";
import { ILL_BUILD, ILL_FIND, ILL_STUDY } from "@/lib/illustrations";

// v57, voice profile v2 (8 Dec 2026): the story of how we work, as three pictures and
// three short lines. We study the business, find what is holding it back,
// and build what gets it to the goal. Sits under the hero on both homes.
// Less text, more picture: each step is one line, the drawing does the rest.
// v59 (9 Dec 2026): the drawings are people scenes from the illustration kit.

const STEPS = [
  { n: "01", art: <Illustration svg={ILL_STUDY} className="sp-art" />, title: "We study the business", line: "How it runs today, what your customers go through, where you want it to be." },
  { n: "02", art: <Illustration svg={ILL_FIND} className="sp-art" />, title: "We find what holds it back", line: "Usually one or two things. We keep asking until they are plain to see." },
  { n: "03", art: <Illustration svg={ILL_BUILD} className="sp-art" />, title: "We build, and we stay", line: "AI systems on your own accounts. We teach your team, and own the fix when something breaks." },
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
        .sp-art { width: 100%; margin: 0 0 18px; }
        .sp-n { font-size: 12px; letter-spacing: 0.1em; color: var(--lime); margin: 0 0 8px; }
        .sp-t { font-size: clamp(20px, 1.8vw, 24px); font-weight: 600; letter-spacing: -0.02em; line-height: 1.2; margin: 0 0 8px; }
        .sp-l { font-size: 16px; line-height: 1.5; color: var(--fg-muted); margin: 0; }
        .sp-out { list-style: none; margin: 24px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
        .sp-out li { font-size: 15px; font-weight: 600; padding: 9px 16px; border-radius: 999px; border: 1px solid rgba(177,239,74,0.4); color: var(--fg); background: rgba(177,239,74,0.06); }
        @media (max-width: 859px) { .sp-steps { grid-template-columns: 1fr; } .sp-art { max-width: 300px; } }
      `}</style>
    </section>
  );
}
