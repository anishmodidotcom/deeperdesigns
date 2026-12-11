"use client";

import { usePathname } from "next/navigation";

// v29: the Preflight routes are their own composition. They carry their
// own footer and no nav, per the design export, so the sitewide chrome is
// withheld on /preflight and everything under it. Every other route is
// unchanged.
//
// The root layout is a server component and cannot read the pathname, so
// this thin client wrapper does it and renders nothing on those routes.

// v33: /checkout carries products sold on someone else's behalf. They
// get no Deeper Designs identity at all, so the sitewide chrome is
// withheld there for a different reason than on /preflight: not because
// the page has its own composition, but because the page is not ours to
// brand.
//
// The private Taozone prototype is its own composition too: it carries its
// own header and one call to action, so no Deeper Designs nav or footer.
const BARE_PREFIXES = ["/preflight", "/checkout", "/for/taozone-edxigh6k", "/for/smd-h4w9c6vz", "/for/voidra-followup", "/for/mastersaccounting-w4k7"];

export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "";
  const bare = BARE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
  if (bare) return null;
  return <>{children}</>;
}
