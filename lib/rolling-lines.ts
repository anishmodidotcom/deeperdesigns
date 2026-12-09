// v57 (8 Dec 2026, voice profile v2, sections 6 and 7): fresh wording on
// the positioning, written to an owner whose business already works; never
// his quoted lines, never "daily work". The pitch lines lead with finding what holds the
// business back and building what gets it to its goal. "AI systems that do
// the daily work" is no longer a lead (Anish: it limits us).
// v53 (Anish, 5 Dec 2026): the rolling lines. Written by Anish and OS
// Brain in the final decisions page; the sites rotate them, brochures and
// social pick from them. Do not reword a line here without their say.
//
// Pitch lines: five angles on one offer. The home heroes rotate them.
// Gap lines: what the market looks like today, one set per market. Every
// figure is a row marked Opened in the research base, with its source
// named beside it.

export const PITCH_LINES = [
  "We find what is holding the business back, and build the AI systems that get it to the goal.",
  "Strategy first. Then the build. Then we teach your team, and stay responsible for it.",
  "Whatever the size of the business, we start with the problem, then build what moves it.",
  "More control, sharper decisions and steady growth, with the team you already have.",
  "While others are still testing AI, we put it to work in your business.",
] as const;

export type GapLine = { text: string; source?: string };

export const GAP_LINES_AE: GapLine[] = [
  { text: "72% of UAE businesses say they have adopted AI. 29% pay for a tool.", source: "AWS; Pemo, 2026" },
  { text: "Your people already use AI. Your business does not run on it yet." },
  { text: "Of the UAE businesses that pay for AI, about two thirds use just one tool.", source: "Pemo, 2026" },
  {
    text: "The typical UAE business that pays for AI spends AED 268 a month on it. A subscription is not a system.",
    source: "Pemo, 2026",
  },
  {
    text: "E-invoicing becomes mandatory on 1 July 2027 for businesses under AED 50 million. A good time to get your operations in order.",
    source: "UAE Ministry of Finance",
  },
];

export const GAP_LINES_IN: GapLine[] = [
  {
    text: "Over 57% of Indian MSMEs see AI as a growth tool. 25% have it in their operations.",
    source: "Vi Business, 2026",
  },
  { text: "Your people already use AI. Your business does not run on it yet." },
  { text: "Wanting AI and running on AI are two different things. The work is in the setup." },
  {
    text: "Delhi is among the top three states for AI intent. Intent is not a working system.",
    source: "Vi Business, 2026",
  },
  {
    text: "Manufacturing, logistics and professional services are among the sectors furthest behind on digital maturity. That is where a working system counts most.",
    source: "Vi Business, 2026",
  },
];
