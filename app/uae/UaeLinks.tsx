"use client";

import Link from "next/link";
import { WHATSAPP_HREF } from "@/lib/contact";
import { trackUaeCTAClick } from "@/lib/meta-events";
import { AUDIT_CTA } from "@/lib/offer";

// v39: the UAE home's calls to action.
// v53: for a UAE visitor the WhatsApp link opens the +971 number
// (components/RegionWhatsApp.tsx).
// v47.1: the Call button is gone; no Call CTA on any page (Anish,
// 2 Dec 2026).
export function AuditButton({ label = AUDIT_CTA }: { label?: string }) {
  return (
    <Link href="/audit?region=ae" className="btn-whatsapp" onClick={() => trackUaeCTAClick("audit")}>
      {label}
    </Link>
  );
}

export function WhatsAppLink() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className="uae-text-link"
      onClick={() => trackUaeCTAClick("whatsapp")}
    >
      Or message us on WhatsApp
    </a>
  );
}

export function LabLink() {
  return (
    <Link href="/lab/forecaster?region=ae" className="btn-outline" onClick={() => trackUaeCTAClick("lab")}>
      Try the forecaster
    </Link>
  );
}
