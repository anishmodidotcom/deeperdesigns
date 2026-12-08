import type { Metadata } from "next";
import { AUDIT_NAME_FREE } from "@/lib/offer";
import AuditView from "../../audit/AuditView";

// v57 (8 Dec 2026): the UAE audit page, where the UAE website ads land.
// Always the UAE version: Dubai copy, AED, WhatsApp (+971) first, then the
// same form. proxy.ts marks every /uae/* page as the UAE, so the form's
// AuditRequest and Lead carry region "UAE".

const TITLE = `${AUDIT_NAME_FREE} in Dubai · Deeper Designs`;
const DESCRIPTION =
  "For owner-led businesses in Dubai and the UAE: a working session with the founder, then a one-page plan within 48 hours. Free.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.deeperdesigns.in/uae/audit" },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.deeperdesigns.in/uae/audit",
    siteName: "Deeper Designs",
    images: [{ url: "/brand/og-deeperdesigns.png", width: 1200, height: 630, alt: TITLE }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/brand/og-deeperdesigns.png"] },
};

export default function UaeAuditPage() {
  return <AuditView ae />;
}
