"use client";

import Link from "next/link";
import { UAE_PHONE, UAE_PHONE_TEL, WHATSAPP_HREF } from "@/lib/contact";
import { trackUaeCTAClick } from "@/lib/meta-events";

// v39: the UAE home's calls to action. The audit is the call; a phone
// call goes to the UAE number; WhatsApp stays on the India number, the
// only one with a WhatsApp account (lib/contact.ts).
export function AuditButton({ label = "Book your free AI audit" }: { label?: string }) {
  return (
    <Link href="/audit?region=ae" className="btn-whatsapp" onClick={() => trackUaeCTAClick("audit")}>
      {label}
    </Link>
  );
}

export function CallButton() {
  return (
    <a href={`tel:${UAE_PHONE_TEL}`} className="btn-outline" onClick={() => trackUaeCTAClick("call")}>
      Call {UAE_PHONE}
    </a>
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
