// v45: the dd/studio wordmark. deeper/designs is the primary mark; on the
// web it grows out of the lime slash, folds back in, and grows out again as
// dd/studio on a 10s loop. Pure CSS (globals.css, .dd-wm), so it renders on
// the server and holds still under reduced motion, showing deeper/designs.

type Variant = "animated" | "still" | "studio";

export default function Wordmark({
  size = 22,
  variant = "animated",
  onLime = false,
  tracking,
  className,
}: {
  size?: number | string;
  variant?: Variant;
  onLime?: boolean;
  tracking?: string;
  className?: string;
}) {
  const cls = [
    "dd-wm",
    variant === "still" ? "is-still" : "",
    variant === "studio" ? "is-studio" : "",
    onLime ? "on-lime" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <span
      className={cls}
      style={{ fontSize: size, ...(tracking ? { letterSpacing: tracking } : {}) }}
      role="img"
      aria-label={variant === "studio" ? "dd/studio" : "deeper/designs"}
    >
      <span className="L a" aria-hidden="true">
        deeper
      </span>
      <span className="L b" aria-hidden="true">
        dd
      </span>
      <span className="s" aria-hidden="true">
        /
      </span>
      <span className="R a" aria-hidden="true">
        designs
      </span>
      <span className="R b" aria-hidden="true">
        studio
      </span>
    </span>
  );
}

// The dd/ mark on its own: favicon size, avatars, the strip breaker.
export function DdMark({ size = 32, pill = false }: { size?: number; pill?: boolean }) {
  if (pill) {
    return (
      <span className="dd-pill" aria-hidden="true">
        dd<i>/</i>
      </span>
    );
  }
  return (
    <span
      className="dd-mark"
      style={{ width: size, fontSize: Math.round(size * 0.42) }}
      role="img"
      aria-label="dd/studio"
    >
      dd<i>/</i>
    </span>
  );
}
