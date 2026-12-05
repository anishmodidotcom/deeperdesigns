// v52: third-party figures allowed in public copy.
//
// The only source is the Fable pass research base (Dec 2026, revision 9,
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
// Opened on 4 Dec 2026: read on ACN Newswire (15 Nov 2026), which names
// the Pemo SME Spend Index as its source.
export const SRC_PEMO_Q3: Source = {
  label: "Pemo SME Spend Index, Q3 2026, via ACN Newswire",
  href: "https://menafn.com/1111963407/The-UAEs-AI-Adoption-Is-A-World-Record-Paying-For-It-Is-Another-Story",
};
// Opened on 4 Dec 2026: the release itself was read and the wording confirmed.
export const SRC_GARTNER: Source = {
  label: "Gartner, 25 June 2025",
  href: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
};
// Section 5C, opened by OS Brain on 4 Dec 2026.
export const SRC_MICROSOFT: Source = {
  label: "Microsoft, 21 September 2026",
  href: "https://blogs.microsoft.com/on-the-issues/2026/09/21/the-continued-state-of-global-ai-diffusion-in-2026/",
};
// A share of test cases (80 coding tasks, 100+ models), never a share of
// all AI-written code.
export const SRC_VERACODE: Source = {
  label: "Veracode, 30 July 2025",
  href: "https://www.veracode.com/press-release/ai-generated-code-poses-major-security-risks-in-nearly-half-of-all-development-tasks-veracode-research-reveals/",
};
// CVE-2025-48757. The Superblocks write-up is the page that was opened.
export const SRC_CVE_48757: Source = {
  label: "CVE-2025-48757, Superblocks, September 2025",
  href: "https://www.superblocks.com/blog/lovable-vulnerabilities",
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
  paidQ3: "29%", // of UAE businesses paid for at least one AI tool, Q3 2026 (SRC_PEMO_Q3)
  typicalSpend: "AED 268", // a month, typical spend of a paying business, Q3 2026 (SRC_PEMO_Q3)
  genAiUse: "73.3%", // of people aged 15 to 64 used a generative AI product, Q2 2026 (SRC_MICROSOFT)
  genAiUseWorld: "18.8%", // the world figure, same quarter (SRC_MICROSOFT)
} as const;

// Section 4, trends (Opened rows only). The same release's other figures
// are not rows in the research base and stay out.
export const TRENDS = {
  agentProjectsCancelled: "Over 40%", // of agentic AI projects, by end of 2027 (SRC_GARTNER)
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
