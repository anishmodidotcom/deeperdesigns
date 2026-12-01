"use client";

import { useState } from "react";
import { AGENTS, type AgentGroup } from "@/lib/agents";

// v40: agents as named features. Each group is a row of chips; the chip
// that is selected says what it does on the line beneath. One line per
// group is always showing (the first chip starts selected), so the shelf
// reads without a tap, and the line has a fixed height so choosing a
// different chip never moves the page.

export default function AgentShelf({ groups, accent = "#B1EF4A" }: { groups: AgentGroup[]; accent?: string }) {
  const [picked, setPicked] = useState<Record<string, string>>(() =>
    Object.fromEntries(groups.map((g) => [g.title, g.ids[0]])),
  );

  return (
    <div className="shelf" style={{ ["--shelf-accent" as string]: accent }}>
      {groups.map((g) => {
        const current = picked[g.title];
        const agent = AGENTS[current];
        const lineId = `shelf-line-${g.title.replace(/\W+/g, "-").toLowerCase()}`;
        return (
          <div key={g.title} className="shelf-group">
            <div className="shelf-head">
              <h3 className="shelf-title">{g.title}</h3>
              {g.note ? <p className="shelf-note">{g.note}</p> : null}
            </div>
            <div className="shelf-chips">
              {g.ids.map((id) => {
                const a = AGENTS[id];
                if (!a) return null;
                const on = id === current;
                return (
                  <button
                    key={id}
                    type="button"
                    className={on ? "shelf-chip is-on" : "shelf-chip"}
                    aria-pressed={on}
                    aria-describedby={on ? lineId : undefined}
                    onClick={() => setPicked((p) => ({ ...p, [g.title]: id }))}
                  >
                    <span className="shelf-dot" aria-hidden="true" />
                    {a.name}
                  </button>
                );
              })}
            </div>
            <p id={lineId} className="shelf-line" aria-live="polite">
              {agent ? (
                <>
                  <span className="shelf-line-name">{agent.name}.</span> {agent.line}
                </>
              ) : null}
            </p>
          </div>
        );
      })}

      <style>{`
        .shelf { display: grid; gap: 36px; }
        .shelf-group { padding-top: 24px; border-top: 1px solid var(--border); }
        .shelf-head { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 20px; margin-bottom: 16px; }
        .shelf-title { font-size: 17px; font-weight: 500; letter-spacing: -0.01em; margin: 0; color: var(--fg); }
        .shelf-note { font-size: 14px; color: var(--fg-muted); margin: 0; max-width: 620px; }
        .shelf-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .shelf-chip {
          display: inline-flex; align-items: center; gap: 8px;
          min-height: 40px; padding: 8px 16px;
          border-radius: 999px; border: 1px solid rgba(255,255,255,0.12);
          background: #111114; color: var(--fg-muted);
          font-size: 14px; line-height: 1.2; cursor: pointer;
          transition: border-color 180ms ease, color 180ms ease, background 180ms ease;
        }
        .shelf-chip:hover { color: var(--fg); border-color: rgba(255,255,255,0.28); }
        .shelf-chip:focus-visible { outline: 2px solid var(--shelf-accent); outline-offset: 2px; }
        .shelf-chip.is-on { color: var(--fg); border-color: var(--shelf-accent); background: color-mix(in srgb, var(--shelf-accent) 14%, #111114); }
        .shelf-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--shelf-accent); opacity: 0.45; transition: opacity 180ms ease; }
        .shelf-chip.is-on .shelf-dot { opacity: 1; box-shadow: 0 0 8px var(--shelf-accent); }
        .shelf-line { margin: 16px 0 0; min-height: 3.2em; font-size: 16px; line-height: 1.6; color: var(--fg-muted); max-width: 760px; }
        .shelf-line-name { color: var(--fg); font-weight: 500; }
        @media (prefers-reduced-motion: reduce) {
          .shelf-chip, .shelf-dot { transition: none; }
        }
      `}</style>
    </div>
  );
}
