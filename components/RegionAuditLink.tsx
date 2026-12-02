"use client";

import { useEffect, useState } from "react";

// v40 (Block A, W11): the audit is "free AI audit" in Dubai copy and
// "free audit" in India copy. The India label renders first everywhere;
// on deeperdesigns.studio, /uae or ?region=ae it swaps after mount.
// v47: and for a UAE visitor by geo (<html data-region="ae">).

export function useUaeVisitor(): boolean {
  const [uae, setUae] = useState(false);
  useEffect(() => {
    setUae(
      document.documentElement.dataset.region === "ae" ||
        window.location.hostname.endsWith("deeperdesigns.studio") ||
        window.location.pathname.startsWith("/uae") ||
        new URLSearchParams(window.location.search).get("region") === "ae",
    );
  }, []);
  return uae;
}

export default function RegionAuditLink({ className }: { className?: string }) {
  const uae = useUaeVisitor();
  return (
    <a href={uae ? "/audit?region=ae" : "/audit"} className={className}>
      {uae ? "Free AI audit" : "Free audit"}
    </a>
  );
}
