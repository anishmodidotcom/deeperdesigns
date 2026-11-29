"use client";

import { useEffect, useRef } from "react";
import { trackLabView } from "@/lib/meta-events";

// v38: fires LabView once per mount with the system slug ("lab" for the
// hub). Mount-only, renders nothing, never fires Lead.
export default function LabAnalytics({ system }: { system: string }) {
  const fired = useRef(false);
  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    try {
      trackLabView(system);
    } catch {
      // Analytics never blocks the page.
    }
  }, [system]);
  return null;
}
