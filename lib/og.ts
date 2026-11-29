// Per-slug signature accents for OG card backgrounds. Mirrors
// brand/v1/tokens.css --dd-acc-* and app/globals.css --page-accent-*.
// Sub-products on the DD parent tenant (deeper-content) use DD Indigo
// (decision A, ratified v15).
export const SLUG_ACCENTS: Record<string, string> = {
  "maplelens":        "#C8956D",
  "deeper-content":   "#7C6CFF",
  "outpost":          "#6366F1",
  "oviya-studio":     "#C4485C",
};

// Translucent overlay derived from the accent. Used as the 8%
// background wash behind the deep near-black canvas.
export function accentWash(hex: string, alpha = 0.08): string {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
