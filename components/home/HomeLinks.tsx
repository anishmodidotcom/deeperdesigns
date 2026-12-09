"use client";

import Link from "next/link";
import { WHATSAPP_HREF } from "@/lib/contact";
import { trackHomeCTAClick } from "@/lib/meta-events";
import { AUDIT_CTA, PILOT_HREF } from "@/lib/offer";

// v52: the India home's calls to action. Two ways in, as on the UAE
// home: the audit form and WhatsApp. No call CTA anywhere.

type Source = "home-in" | "pilot" | "audit-page";

export function HomeAuditButton({
  label = AUDIT_CTA,
  className = "btn-whatsapp",
  href = "/audit",
  source = "home-in",
}: {
  label?: string;
  className?: string;
  href?: string;
  source?: Source;
}) {
  return (
    <Link href={href} className={className} onClick={() => trackHomeCTAClick("audit", source)}>
      {label}
    </Link>
  );
}

export function HomeWhatsAppLink({
  label = "Or message us on WhatsApp",
  className = "uae-text-link",
  source = "home-in",
  href = WHATSAPP_HREF,
}: {
  label?: string;
  className?: string;
  source?: Source;
  href?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => trackHomeCTAClick("whatsapp", source)}
    >
      {label}
    </a>
  );
}

export function PilotLink({ label = "See the paid pilot", className = "btn-outline" }: { label?: string; className?: string }) {
  return (
    <Link href={PILOT_HREF} className={className} onClick={() => trackHomeCTAClick("pilot", "home-in")}>
      {label}
    </Link>
  );
}
