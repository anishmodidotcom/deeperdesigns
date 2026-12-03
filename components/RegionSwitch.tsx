"use client";

import { useEffect, useState } from "react";
import { REGION_CHOICE_COOKIE, REGION_SESSION_COOKIE, type Region } from "@/lib/region";

// v50 (Anish, 3 Dec 2026): the footer India | UAE switch. India is the
// default for everyone outside the UAE; this is how anyone changes it.
// A choice made here is kept for a year (REGION_CHOICE_COOKIE) and beats
// geo, the .studio host and any earlier ?region link in this session.
// The page reloads so the proxy and the head script both see the choice;
// switching to India from /uae goes to the India home.
const YEAR = 60 * 60 * 24 * 365;

function choose(next: Region) {
  const secure = location.protocol === "https:" ? "; secure" : "";
  // biome-ignore lint/suspicious/noDocumentCookie: a plain first-party preference cookie, read by proxy.ts
  document.cookie = `${REGION_CHOICE_COOKIE}=${next}; max-age=${YEAR}; path=/; samesite=lax${secure}`;
  // biome-ignore lint/suspicious/noDocumentCookie: clears this session's earlier pick
  document.cookie = `${REGION_SESSION_COOKIE}=; max-age=0; path=/; samesite=lax${secure}`;
  const url = new URL(location.href);
  url.searchParams.delete("region");
  if (next === "in" && url.pathname === "/uae") url.pathname = "/";
  location.assign(url.toString());
}

export default function RegionSwitch() {
  const [current, setCurrent] = useState<Region | null>(null);
  useEffect(() => {
    setCurrent(document.documentElement.dataset.region === "ae" ? "ae" : "in");
  }, []);
  return (
    <fieldset className="region-switch">
      <legend className="sr-only">Site version</legend>
      <button
        type="button"
        className="region-opt region-opt-in dd-tap-inline"
        aria-pressed={current ? current === "in" : undefined}
        onClick={() => choose("in")}
      >
        India
      </button>
      <span aria-hidden="true" className="region-sep">
        |
      </span>
      <button
        type="button"
        className="region-opt region-opt-ae dd-tap-inline"
        aria-pressed={current ? current === "ae" : undefined}
        onClick={() => choose("ae")}
      >
        UAE
      </button>
    </fieldset>
  );
}
