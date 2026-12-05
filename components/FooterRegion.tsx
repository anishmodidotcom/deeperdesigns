"use client";

import { useEffect, useState } from "react";

// v52: the footer's two region-dependent lines. The India wording is what
// the server sends. The UAE wording lives in this file's script, not in
// the page's HTML or its data, and replaces it after mount for a UAE
// visitor (<html data-region="ae">, set before first paint by the head
// script in app/layout.tsx).
//
// Why: the footer used to ship both versions to everyone and hide one
// with CSS. A text reader then saw an Arabic line on the India footer,
// two copyright lines on the UAE one, and the +91 number on both.

function useUae(): boolean {
  const [ae, setAe] = useState(false);
  useEffect(() => {
    setAe(document.documentElement.dataset.region === "ae");
  }, []);
  return ae;
}

export function FooterCopyright() {
  const ae = useUae();
  if (!ae) return <>© 2026 Deeper Designs Private Limited · Delhi and Dubai · You own everything we build.</>;
  return (
    <>
      © 2026 Deeper Designs Private Limited · Dubai and Delhi ·{" "}
      <span lang="ar" dir="rtl">
        دبي · دلهي
      </span>{" "}
      · deeperdesigns.studio · You own everything we build.
    </>
  );
}

// v53 (Anish, 5 Dec 2026): the UAE number has WhatsApp. A UAE visitor
// sees +971 as the label, and components/RegionWhatsApp.tsx points the
// link at it.
export function FooterWhatsAppLabel() {
  const ae = useUae();
  return <>{ae ? "+971 58 626 8178" : "+91 99687 16498"}</>;
}
