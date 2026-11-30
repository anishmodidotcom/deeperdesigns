// v39: the UAE price list, in dirhams. PROPOSED, not yet approved: DD
// Brain sent it to Anish on 29 Nov 2026. Nothing here reaches production
// until he says yes; the page that renders it is noindex until then and
// the .studio domain is not live.
//
// Benchmarks the list is set against (Restart pack, 29 Nov 2026, section
// 17): workflow automation AED 5,000 to 50,000 and custom AI agents
// AED 35,000 to 180,000+ (Startupik); a platform WhatsApp agent about
// AED 700 a month (SleekFlow).

export const UAE_PRICES_APPROVED = false;

export type UaePrice = {
  name: string;
  price: string;
  body: string;
};

export const UAE_PRICES: UaePrice[] = [
  {
    name: "Free AI audit",
    price: "Free",
    body: "Thirty minutes. You tell us what you want to improve; we tell you which number to move first and what it would take.",
  },
  {
    name: "Working prototype",
    price: "AED 4,500",
    body: "One agent or workflow, working on your own data, in as little as seven days.",
  },
  {
    name: "Single system",
    price: "AED 12,000 to 30,000",
    body: "One agent or workflow in production, connected to the tools you already run.",
  },
  {
    name: "Connected system",
    price: "AED 30,000 to 90,000",
    body: "Several agents and tools working together, with approvals and an owner's view.",
  },
  {
    name: "Operational redesign",
    price: "AED 90,000+",
    body: "The systems a whole business runs on, rebuilt around how it actually works.",
  },
  {
    name: "Chamber AI Hub setup, plus the custom layer",
    price: "AED 3,000 setup",
    body: "The Chamber agents you need, set up on your data. The custom layer that is specific to how you sell, buy and get paid starts at AED 12,000.",
  },
  {
    name: "E-invoicing readiness",
    price: "AED 7,500",
    body: "Your invoicing and accounting data cleaned, a provider shortlist, and a connection plan. The connection build starts at AED 12,000.",
  },
  {
    name: "Continuous improvement",
    price: "From AED 3,500 a month",
    body: "We review the numbers with you, decide the next change, and build it.",
  },
];
