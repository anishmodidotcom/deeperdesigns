import type { ReactNode } from "react";

// v47: one piece of copy in two region versions. Both render into the
// static HTML; globals.css shows .r-ae for a UAE visitor and .r-in for
// everyone else, keyed off <html data-region> (set before first paint by
// the head script in app/layout.tsx). The wrappers are display: contents,
// so they never change layout.
export function ByRegion({ india, uae }: { india: ReactNode; uae: ReactNode }) {
  return (
    <>
      <span className="r-in" style={{ display: "contents" }}>
        {india}
      </span>
      <span className="r-ae" style={{ display: "contents" }}>
        {uae}
      </span>
    </>
  );
}
