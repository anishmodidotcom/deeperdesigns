import AnishNote from "@/components/AnishNote";

export default function HomeStudioMind() {
  return (
    <section style={{ padding: "var(--section-py) 0", background: "var(--bg-elev)" }}>
      <div className="container">
        {/* v30.2: the column used to be centred by narrowing the
            container itself, which pushed the heading in from the
            house measure. The container stays full width and the
            column is set on the block inside it, so the left edge
            sits at 128 at 1440 like every other section. */}
        <div style={{ maxWidth: "880px" }}>
        <AnishNote
          text="I have sat across a lot of founders. The good ones are not waiting for permission. They are waiting for someone to look at their business with them and build the thing."
          align="right"
          variant="margin"
        />
        <h2 className="sd-rise" style={{ fontSize: "var(--fs-h1)", fontWeight: 500, lineHeight: 1.15, letterSpacing: "-0.02em", marginBottom: "40px", clear: "none" }}>
          We build the systems that quietly run the business.
        </h2>
        <p style={{ fontSize: "19px", color: "var(--fg-muted)", lineHeight: 1.6, marginBottom: "24px" }}>
          A lot of businesses do not need more advice. They need someone to sit with them, find the bottleneck, and build the thing that fixes it. That is our work.
        </p>
        <p style={{ fontSize: "19px", color: "var(--fg-muted)", lineHeight: 1.6, clear: "both" }}>
          Sometimes the answer is a small system with a single agent. Sometimes a connected system with several. Sometimes a workflow nobody has mapped yet. We work out which, then we build it.
        </p>
        </div>
      </div>
    </section>
  );
}
