// v57 (8 Dec 2026): one line set large. Voice profile v2 (8 Dec): the
// website carries his voice lightly, so this is a studio line written in
// his spirit, never his quoted words, and it carries no attribution. Pass
// cite only for words a person actually said.
export default function PullQuote({ children, cite }: { children: string; cite?: string }) {
  return (
    <figure className="dd-pq">
      <blockquote className="dd-pq-q">{children}</blockquote>
      {cite ? <figcaption className="mono dd-pq-c">{cite}</figcaption> : null}
      <style>{`
        .dd-pq { margin: 48px 0; padding: 0 0 0 clamp(18px, 2.4vw, 32px); border-left: 3px solid var(--lime); max-width: 860px; }
        .dd-pq-q { margin: 0; font-family: var(--font-instrument-serif), 'Instrument Serif', Georgia, serif; font-style: italic; font-weight: 400; font-size: clamp(28px, 3.6vw, 48px); line-height: 1.12; letter-spacing: -0.015em; color: var(--fg); text-wrap: balance; }
        .dd-pq-c { display: block; margin-top: 16px; font-size: 12px; letter-spacing: 0.12em; color: var(--fg-dim); }
      `}</style>
    </figure>
  );
}
