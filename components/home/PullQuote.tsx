// v57 (8 Dec 2026): one of Anish's own lines, set large as a pull quote.
// The site carries about a third of his voice; these quotes are where it
// shows. Words are his, from his dictated answers (8 Dec); keep them as he
// said them.
export default function PullQuote({ children, cite = "Anish Modi, founder" }: { children: string; cite?: string }) {
  return (
    <figure className="dd-pq">
      <blockquote className="dd-pq-q">{children}</blockquote>
      <figcaption className="mono dd-pq-c">{cite}</figcaption>
      <style>{`
        .dd-pq { margin: 48px 0; padding: 0 0 0 clamp(18px, 2.4vw, 32px); border-left: 3px solid var(--lime); max-width: 860px; }
        .dd-pq-q { margin: 0; font-family: var(--font-instrument-serif), 'Instrument Serif', Georgia, serif; font-style: italic; font-weight: 400; font-size: clamp(28px, 3.6vw, 48px); line-height: 1.12; letter-spacing: -0.015em; color: var(--fg); text-wrap: balance; }
        .dd-pq-c { display: block; margin-top: 16px; font-size: 12px; letter-spacing: 0.12em; color: var(--fg-dim); }
      `}</style>
    </figure>
  );
}
