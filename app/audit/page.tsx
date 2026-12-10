import type { Metadata } from "next";
import { AUDIT_NAME_FREE } from "@/lib/offer";
import AuditView, { AUDIT_DESCRIPTION } from "./AuditView";

// v30: the free audit (replaced /teardown). v52: rebuilt as a sales page.
// v57 (8 Dec 2026): the page body lives in AuditView, shared with
// /uae/audit. /uae/audit is always the UAE version.

const TITLE = `${AUDIT_NAME_FREE} · Deeper Designs`;

export const metadata: Metadata = {
  title: TITLE,
  description: AUDIT_DESCRIPTION,
  alternates: { canonical: "https://www.deeperdesigns.in/audit" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: AUDIT_DESCRIPTION,
    url: "https://www.deeperdesigns.in/audit",
    siteName: "Deeper Designs",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: TITLE }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: AUDIT_DESCRIPTION, images: ["/brand/og-deeperdesigns.png"] },
};

// v62 (Anish, 10 Dec 2026): /audit is always the India page; /uae/audit
// is the UAE one. No geo, cookie or ?region switch on this address.
export default function AuditPage() {
  return <AuditView ae={false} />;
}
