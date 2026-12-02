// v48: Preflight Free (Anish, 2 Dec 2026). Layer 1 of each of the five
// protocols, free, separately or as a bundle; full access stays the paid
// Preflight. The files are built from the package by
// scripts/build-preflight-free.py into public/preflight-free/<key>/, a
// folder name nobody can guess, so the links work from an email or a
// WhatsApp message without a login and the page is still the way in.

export const FREE_DIR = "/preflight-free/4af0f223d0";

export type FreeProtocol = {
  slug: string;
  name: string;
  layer: string;
  full: string;
};

// Counted figures only (Preflight canon, September 2026 edition).
export const FREE_PROTOCOLS: FreeProtocol[] = [
  {
    slug: "security-hardening",
    name: "Security Hardening",
    layer: "Identity and access control",
    full: "9 layers plus 2 conditional, 201 checks, 6 launch blockers",
  },
  { slug: "signature", name: "Signature", layer: "Robustness", full: "5 layers, 117 checks" },
  { slug: "hallmark", name: "Hallmark", layer: "Distinctiveness", full: "5 layers, 100 checks" },
  {
    slug: "journey",
    name: "Journey",
    layer: "Performance",
    full: "4 layers plus 6 sub-domains, 133 checks, 5 hard gates",
  },
  {
    slug: "resilience-operations",
    name: "Resilience and Operations",
    layer: "Load, scale and capacity",
    full: "7 layers, 119 checks, 6 launch blockers",
  },
];

export const ALL_FIVE = "all";

export const ROLES = ["Business owner", "Founder", "Manager", "Other"] as const;
export type Role = (typeof ROLES)[number];

export type FreeFile = { name: string; label: string; path: string };

/** The files for a pick: the bundle when all five (or nothing) is picked. */
export function filesFor(picked: string[]): FreeFile[] {
  const valid = FREE_PROTOCOLS.filter((p) => picked.includes(p.slug));
  if (picked.includes(ALL_FIVE) || valid.length === 0 || valid.length === FREE_PROTOCOLS.length) {
    return [
      {
        name: "preflight-free-all-five.md",
        label: "Layer 1 of all five protocols",
        path: `${FREE_DIR}/preflight-free-all-five.md`,
      },
    ];
  }
  return valid.map((p) => ({
    name: `preflight-free-${p.slug}.md`,
    label: `${p.name}, Layer 1`,
    path: `${FREE_DIR}/preflight-free-${p.slug}.md`,
  }));
}

export function pickLabel(picked: string[]): string {
  const files = filesFor(picked);
  return files.length === 1 && files[0].name === "preflight-free-all-five.md"
    ? "All five (bundle)"
    : files.map((f) => f.label.replace(", Layer 1", "")).join(", ");
}

/** A wa.me link that opens WhatsApp on the visitor's own number with the
 *  file links in the message, so they can keep it there ("message
 *  yourself"). Digits only, country code first. */
export function selfWhatsAppHref(phoneDigits: string, origin: string, files: FreeFile[]): string {
  const text = [
    "Preflight Free from Deeper Designs:",
    ...files.map((f) => `${f.label}: ${origin}${f.path}`),
    `Full access: ${origin}/preflight`,
  ].join("\n");
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(text)}`;
}
