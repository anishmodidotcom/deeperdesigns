"use client";

import Link from "next/link";
import { WHATSAPP_HREF } from "@/lib/contact";
import { trackLabAuditCTAClick } from "@/lib/meta-events";

// v38: every Lab system ends here. The audit is the call; WhatsApp is the
// shorter road to the same call. Both clicks are tracked against the
// system they came from, so we learn which demo brings people in.
export default function LabCTA({ system, heading, body }: { system: string; heading: string; body: string }) {
  return (
    <section className="lab-cta">
      <div className="lab-cta-inner">
        <h2>{heading}</h2>
        <p>{body}</p>
        <div className="lab-cta-actions">
          <Link href="/audit" className="btn-whatsapp" onClick={() => trackLabAuditCTAClick(system, "audit")}>
            Start with the free AI strategy audit
          </Link>
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            onClick={() => trackLabAuditCTAClick(system, "whatsapp")}
          >
            Or message us on WhatsApp
          </a>
        </div>
      </div>
      <style>{`
        .lab-cta { padding: var(--section-py) 0 0; }
        .lab-cta-inner {
          border-top: 1px solid var(--border);
          padding-top: 48px;
          max-width: 720px;
        }
        .lab-cta h2 { font-size: var(--fs-h2); font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; margin: 0 0 14px; }
        .lab-cta p { font-size: 17px; line-height: 1.6; color: var(--fg-muted); margin: 0 0 28px; max-width: 600px; }
        .lab-cta-actions { display: flex; gap: 12px; flex-wrap: wrap; }
      `}</style>
    </section>
  );
}
