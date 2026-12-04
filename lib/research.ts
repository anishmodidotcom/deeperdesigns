// v52: third-party figures allowed in public copy.
//
// The only source is the Fable pass research base (Dec 2026, version 2,
// 4 Dec 2026). A figure is here only if its row is marked "Opened" there:
// the linked page was read. Rows marked "headline only" or "search
// result" are not here and must not appear in site copy until OS Brain
// opens them. Do not add a figure from memory.
//
// Wording notes carried over from the research base:
// - Vi Business: the study does not state a sample size for the 57% and
//   25% figures, so copy says "a 2026 Vi Business study", never a count.
// - Vendor blog pricing never appears in public copy.

export type Source = { label: string; href: string };

export const SRC_PEMO: Source = {
  label: "Pemo UAE AI adoption report, via Zawya",
  href: "https://www.zawya.com/en/press-release/research-and-studies/uae-businesses-turn-to-ai-to-drive-resilience-productivity-and-efficiency-as-spend-surges-521-hkyirmgt",
};
export const SRC_WAMDA: Source = {
  label: "Wamda, October 2026",
  href: "https://www.wamda.com/2026/10/trust-ai-adoption-really-looks-like-gulf-smes",
};
export const SRC_VI: Source = {
  label: "Vi Business MSME Growth Insights Study 2026, via CXOToday",
  href: "https://cxotoday.com/daily-news/over-57-of-msmes-view-ai-as-a-vital-scale-driver-25-already-deploy-ai-tools/",
};

// Section 2, UAE small and mid business (Opened rows only).
export const UAE = {
  payingShare: "12%", // of 6,000+ businesses paying for AI tools, Jan to Mar 2026
  payingSample: "6,000+",
  smbShareOfSpend: "59%",
  spendGrowth: "521%", // over 13 months
  oneToolShare: "About two thirds", // of adopters use only one tool; 37% use two or more
  twoPlusShare: "37%",
  firstTimers: "3 times", // first-time adopters Oct to Dec 2025 vs any 2024 quarter
  smeShare: "94%", // of UAE businesses are SMEs (Ministry of Economy, cited by Wamda)
} as const;

// Section 3, India MSME (Opened rows only).
export const INDIA = {
  seeAiAsGrowth: "Over 57%",
  aiInOperations: "25%",
  maturity2023: "55.9",
  maturity2026: "60.8",
  topStates: "Tamil Nadu, Kerala and Delhi",
  laggingSectors: "manufacturing, logistics and professional services",
} as const;
