// Single source of truth for the Possibility Studies gallery.
// Drives the homepage filter router, the gallery cards, and the
// filter-aware Next study chain on individual showcase pages.

export const OBJECTIVES = [
  "Customer Experience",
  "Operations",
  "Growth",
  "Founder Overload",
] as const;

export type Objective = (typeof OBJECTIVES)[number];

export const INDUSTRIES = [
  "F&B / Restaurants",
  "Wellness / Beauty / Skincare",
  "Retail / D2C",
  "Professional Services",
  "Manufacturing / Industrial",
  "Hospitality / Travel",
  "Healthcare / Clinics",
  "Creative / Studios",
  "Agriculture / Farms",
  "Other",
] as const;

export type Industry = (typeof INDUSTRIES)[number];

export type Showcase = {
  number: string;
  name: string;
  archetype: string;
  toolKind: string;
  industryLabel: string;
  bg: string;
  slug: string;
  image: string;
  industries: Industry[];
  objectives: Objective[];
  live?: boolean;
  liveUrl?: string;
  timeline?: string;
  pains?: string[];
  pattern?: string;
  cardLabel: string;
  cardDescription: string;
  outcome: string;
};

export const SHOWCASES: Showcase[] = [
  // v37: the four systems that are real and running. Twenty concept
  // studies with invented brand names were retired from the site in
  // v37; their pages redirect to /software and their images are kept
  // under build-artifacts/retired-work for reuse in design work.
  {
    number: "01",
    name: "Maple Lens",
    archetype: "an Indian furniture maker",
    toolKind: "Catalog Generator",
    industryLabel: "Furniture Maker",
    bg: "#1A1612",
    slug: "maplelens",
    image: "/images/maplelens/hero-catalog.webp",
    industries: ["Retail / D2C", "Creative / Studios"],
    objectives: ["Customer Experience", "Growth"],
    cardLabel: "Brand and catalogue system for a furniture maker",
    cardDescription: "Turns workshop photos into catalog-ready studio shots.",
    outcome: "Built to replace the studio shoot entirely.",
    // v40: a build we made; the client engagement has ended, so it is no
    // longer presented as a live product and the app link is withdrawn.
    live: false,
  },
  {
    number: "02",
    name: "Deeper Content",
    archetype: "a Deeper Designs product",
    toolKind: "Content Engine",
    industryLabel: "Deeper Designs",
    bg: "#0E0E14",
    slug: "deeper-content",
    image: "/images/deeper-content/card.jpg",
    industries: ["Creative / Studios", "Retail / D2C"],
    objectives: ["Growth", "Operations"],
    cardLabel: "It learns your brand, then writes posts that sound like you.",
    cardDescription: "Funnel stage, audience, brand, thought through before any image is made.",
    outcome: "Brand-consistent creative, every single post",
    live: true,
    liveUrl: "https://cge.deeperdesigns.in",
  },
  {
    number: "03",
    name: "Outpost",
    archetype: "a Deeper Designs product",
    toolKind: "Outreach Engine",
    industryLabel: "Deeper Designs",
    bg: "#0D0D16",
    slug: "outpost",
    image: "/images/outpost/live-hero.webp",
    industries: ["Professional Services", "Manufacturing / Industrial"],
    objectives: ["Growth", "Operations"],
    cardLabel: "Finds your next customers and starts the conversation",
    cardDescription: "Verified contacts, outreach in your voice, every reply in one inbox.",
    outcome: "Every reply, one inbox",
    live: true,
    liveUrl: "https://outpost.deeperdesigns.in",
  },
  {
    number: "04",
    name: "Oviya Studio",
    archetype: "a Deeper Designs product",
    toolKind: "Product Photo Studio",
    industryLabel: "Deeper Designs",
    bg: "#160C0E",
    slug: "oviya-studio",
    image: "/images/oviya-studio/live-hero.webp",
    industries: ["Retail / D2C", "Wellness / Beauty / Skincare"],
    objectives: ["Growth", "Customer Experience"],
    cardLabel: "A photo studio that already knows the shoot",
    cardDescription: "One photo of your piece becomes a magazine-grade shoot.",
    outcome: "Magazine-grade shoots, no photographer",
    live: true,
    liveUrl: "https://oviyastudio.com",
  },
];

// Filter logic.
export function filterShowcases(
  industries: Industry[],
  objectives: Objective[]
): Showcase[] {
  return SHOWCASES.filter((s) => {
    const industryMatch =
      industries.length === 0 ||
      industries.some((i) => s.industries.includes(i));
    const objectiveMatch =
      objectives.length === 0 ||
      objectives.some((o) => s.objectives.includes(o));
    return industryMatch && objectiveMatch;
  });
}

// Find the next showcase in the filtered list given a slug.
export function nextShowcase(
  slug: string,
  industries: Industry[] = [],
  objectives: Objective[] = []
): Showcase {
  const list = filterShowcases(industries, objectives);
  if (list.length === 0) return SHOWCASES[0];
  const idx = list.findIndex((s) => s.slug === slug);
  if (idx === -1) {
    // Showcase not in current filter, fall back to global next.
    const globalIdx = SHOWCASES.findIndex((s) => s.slug === slug);
    return SHOWCASES[(globalIdx + 1) % SHOWCASES.length];
  }
  return list[(idx + 1) % list.length];
}

// v25.5: the showcase pages each did `SHOWCASES.find(s => s.slug === "x")!`.
// The non-null assertion meant a typo'd or renamed slug compiled fine and
// then crashed at render with "cannot read properties of undefined". This
// throws a named error instead, which surfaces during the static build
// rather than in front of a visitor.
export function showcaseMetadata(slug: string): Showcase {
  const found = SHOWCASES.find((s) => s.slug === slug);
  if (!found) {
    throw new Error(
      `showcaseMetadata: no showcase registered with slug "${slug}". Add it to SHOWCASES in lib/showcases.ts or fix the slug.`,
    );
  }
  return found;
}
