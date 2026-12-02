// v45: the dd/studio surfaces as small server components. Each is a thin
// wrapper over the classes in globals.css, so pages compose the look
// without repeating the markup. Every number shown in these is sample
// data and is labelled so on screen.

import type { CSSProperties, ReactNode } from "react";
import { DdMark } from "./Wordmark";

type Tone = "warm" | "cool" | "lime";

/** A soft blurred colour field behind a section. Decorative only. */
export function Blob({ tone, style }: { tone: Tone; style?: CSSProperties }) {
  return <div aria-hidden="true" className={`dd-blob dd-blob-${tone}`} style={style} />;
}

/** A giant drifting word behind a section. Decorative only, never content. */
export function Ghost({ text, size = 300, style }: { text: string; size?: number | string; style?: CSSProperties }) {
  return (
    <div aria-hidden="true" className="dd-ghost" style={{ fontSize: size, ...style }}>
      {`${text} / ${text} / ${text} /`}
    </div>
  );
}

/** The lime strip: short promises with dd/ marks between them, scrolling sideways. */
export function Strip({ items, style }: { items: string[]; style?: CSSProperties }) {
  const run = (k: string) =>
    items.flatMap((t, i) => [
      <span key={`${k}-t${i}`}>{t}</span>,
      <DdMark key={`${k}-m${i}`} pill />,
    ]);
  return (
    <div className="dd-strip-wrap" style={{ overflow: "hidden", padding: "28px 0", ...style }}>
      <div className="dd-strip" role="marquee" aria-label={items.join(". ")} style={{ marginInline: "-3%" }}>
        <div className="dd-strip-track" aria-hidden="true">
          {run("a")}
          {run("b")}
        </div>
      </div>
    </div>
  );
}

/** The floating glass chart card from the hero: one number, five bars, one approval. */
export function ChartCard({
  label,
  amount,
  caption,
  approval,
  style,
}: {
  label: string;
  amount: string;
  caption: string;
  approval: string;
  style?: CSSProperties;
}) {
  const bars: Array<[string, string]> = [
    ["34%", "#ffffff24"],
    ["52%", "#ffffff29"],
    ["44%", "#ffffff2e"],
    ["70%", "var(--sky)"],
    ["100%", "var(--lime)"],
  ];
  return (
    <div className="dd-chartcard" style={{ position: "relative", minHeight: 520, ...style }}>
      <div
        aria-hidden="true"
        className="dd-glass dd-float-2"
        style={{ position: "absolute", left: 60, top: 0, width: "80%", height: 300, borderRadius: "var(--radius-sheet)", ["--r" as string]: "-8deg", opacity: 0.45 }}
      />
      <div
        aria-hidden="true"
        className="dd-glass dd-float-3"
        style={{ position: "absolute", left: 0, top: 50, width: "84%", height: 320, borderRadius: "var(--radius-sheet)", ["--r" as string]: "6deg", opacity: 0.6 }}
      />
      <div
        className="dd-glass dd-shine dd-float"
        style={{ position: "relative", margin: "110px 0 0 30px", borderRadius: "var(--radius-tile)", padding: 28, ["--r" as string]: "-3deg" }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <span className="dd-label-sm">{label}</span>
          <span className="dd-label-sm dd-sample">Sample data</span>
        </div>
        <div style={{ fontSize: "clamp(40px, 4.2vw, 60px)", fontWeight: 700, letterSpacing: "-0.05em", marginTop: 12, lineHeight: 1.05 }}>{amount}</div>
        <div style={{ fontSize: 15, color: "var(--muted-80)" }}>{caption}</div>
        <div aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 130, marginTop: 22 }}>
          {bars.map(([h, bg]) => (
            <div key={h} style={{ flex: 1, height: h, borderRadius: "var(--radius-bar)", background: bg }} />
          ))}
        </div>
        <div
          className="dd-glass"
          style={{ marginTop: 20, borderRadius: "var(--radius-button)", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, boxShadow: "none" }}
        >
          <span style={{ fontSize: 15 }}>{approval}</span>
          <span style={{ padding: "8px 14px", borderRadius: 999, background: "var(--lime)", color: "var(--ink)", fontWeight: 700, fontSize: 14 }}>Approve</span>
        </div>
      </div>
    </div>
  );
}

export type LogLine = { t: string; who: string; verb: string; state: "done" | "waiting" | "flagged"; what: string };

/** The control tower's live log. Scrolls on the web; holds still under reduced motion. */
export function LiveLog({ title, lines, footer }: { title: string; lines: LogLine[]; footer?: ReactNode }) {
  const row = (l: LogLine, k: string) => (
    <div key={k}>
      <time>{l.t}</time>
      {l.who} <span className={`dd-${l.state}`}>{l.verb}</span> · {l.what}
    </div>
  );
  return (
    <div className="dd-log">
      <div className="dd-log-head">
        <span className="dd-label-sm">{title}</span>
        <span className="dd-label-sm dd-sample">Sample data</span>
      </div>
      <div className="dd-log-body">
        <div className="dd-log-feed">
          {lines.map((l, i) => row(l, `a${i}`))}
          <div aria-hidden="true" style={{ display: "contents" }}>
            {lines.map((l, i) => row(l, `b${i}`))}
          </div>
        </div>
      </div>
      {footer ? (
        <div className="dd-label-sm dd-cursor" style={{ padding: "14px 24px 20px" }}>
          {footer}
        </div>
      ) : null}
    </div>
  );
}
