import type { Metadata } from "next";
import { headers } from "next/headers";
import { REGION_HEADER, regionFor } from "@/lib/region";
import { AUDIT_NAME_FREE } from "@/lib/offer";
import AuditView, { AUDIT_DESCRIPTION } from "./AuditView";

// v30: the free audit (replaced /teardown). v52: rebuilt as a sales page.
// v57 (8 Dec 2026): the page body lives in AuditView, shared with
// /uae/audit. This address follows the visitor's region; /uae/audit is
// always the UAE version.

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

export default async function AuditPage({
  searchParams,
}: {
  searchParams: Promise<{ region?: string | string[] }>;
}) {
  const sp = await searchParams;
  const h = await headers();
  const ae =
    regionFor(h.get("host"), typeof sp.region === "string" ? sp.region : undefined, h.get(REGION_HEADER)) === "ae";
  return <AuditView ae={ae} />;
}
