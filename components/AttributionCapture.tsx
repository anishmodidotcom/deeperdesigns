"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { captureAttribution } from "@/lib/ad-attribution";

// v61: reads utm_* and fbclid from the URL on each page and keeps them for
// the visit (lib/ad-attribution.ts). Renders nothing.
export default function AttributionCapture() {
  const pathname = usePathname();
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-run on navigation
  useEffect(() => {
    captureAttribution();
  }, [pathname]);
  return null;
}
