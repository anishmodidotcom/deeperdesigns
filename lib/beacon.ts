// v62: small client helpers shared by the trackers.

export function sendBeacon(url: string, body: unknown): void {
  try {
    const blob = new Blob([JSON.stringify(body)], { type: "application/json" });
    if (navigator.sendBeacon?.(url, blob)) return;
  } catch {
    // fall through to fetch
  }
  try {
    void fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      keepalive: true,
    });
  } catch {
    // tracking must never break a page
  }
}

const PREVIEW_COOKIE = "dd_preview";

/**
 * Our own visits. Opening any page with ?preview=1 marks this browser for a
 * year; ?preview=0 clears it. Marked browsers send no demo or engagement
 * tracking.
 */
export function isPreviewBrowser(): boolean {
  try {
    const q = new URLSearchParams(window.location.search).get("preview");
    if (q === "1") {
      // biome-ignore lint/suspicious/noDocumentCookie: a plain first-party flag
      document.cookie = `${PREVIEW_COOKIE}=1; path=/; max-age=31536000; samesite=lax`;
      return true;
    }
    if (q === "0") {
      // biome-ignore lint/suspicious/noDocumentCookie: a plain first-party flag
      document.cookie = `${PREVIEW_COOKIE}=; path=/; max-age=0; samesite=lax`;
      return false;
    }
    return document.cookie.split(/;\s*/).includes(`${PREVIEW_COOKIE}=1`);
  } catch {
    return false;
  }
}

/** How far down the page the visitor has reached, 0 to 100. */
export function scrollPercent(): number {
  const el = document.documentElement;
  const max = el.scrollHeight - window.innerHeight;
  if (max <= 0) return 100;
  return Math.max(0, Math.min(100, Math.round((window.scrollY / max) * 100)));
}
