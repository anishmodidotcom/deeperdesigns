"use client";

import { useEffect, useState } from "react";

// v52: the free offer has one name in both markets, the AI strategy
// audit (Anish, 4 Dec 2026). Only the link target differs for a UAE
// visitor, and it swaps after mount.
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
      Free AI strategy audit
    </a>
  );
}
