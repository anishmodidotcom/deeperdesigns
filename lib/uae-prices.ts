// v40: the UAE price list, in dirhams, as two options for Anish (30 Nov
// 2026). He wants to sit at 30 to 50% of Dubai industry rates and found
// the v39 list (option A) high, so option B is a leaner list at about 25
// to 35% of the low end of each Dubai range.
//
// Benchmarks (each price is compared with the low end of its range):
//   Startupik, "Selling AI services in Dubai": proof of concept AED
//   10,000 to 50,000; custom AI agent 35,000 to 180,000+; custom AI
//   application 80,000 to 500,000+; enterprise package 120,000 to
//   500,000+; AI automation setup 5,000 to 25,000; strategy and readiness
//   audit 3,000 to 25,000; starter retainer 5,000 to 12,000 a month.
//   SleekFlow, "AI agent cost UAE" (updated 19 Nov 2026): agency-built
//   agents typically start around AED 55,000.
//
// The site shows only three "from" prices and the fixed-quote line; the
// full list is for proposals. Nothing reaches production until Anish
// picks an option: the page is noindex until UAE_PRICES_APPROVED.

// Approved by Anish, 30 Nov 2026: option B.
export const UAE_PRICES_APPROVED = true;

/** Which list is live. Anish chose B on 30 Nov 2026. */
export const UAE_PRICE_OPTION: "A" | "B" = "B";

// Invoicing entity: decided when the first UAE client closes (Anish,
// 30 Nov 2026), so it is not stated on the site.

export type UaePrice = {
  id: string;
  name: string;
  price: string;
  body: string;
};

const LIST: Record<"A" | "B", UaePrice[]> = {
  A: [
    { id: "audit", name: "Free AI audit", price: "Free", body: "Thirty minutes. You tell us what you want to improve; we tell you which number to move first and what it would take." },
    { id: "prototype", name: "Working prototype", price: "AED 4,500", body: "One agent or workflow, working on your own data, in as little as seven days." },
    { id: "single", name: "Single system", price: "AED 12,000 to 30,000", body: "One agent or workflow in production, connected to the tools you already run." },
    { id: "connected", name: "Connected system", price: "AED 30,000 to 90,000", body: "Several agents and tools working together, with approvals and an owner's view." },
    { id: "redesign", name: "Operational redesign", price: "AED 90,000+", body: "The systems a whole business runs on, rebuilt around how it actually works." },
    { id: "chamber", name: "Ready-made agents set up, plus the custom layer", price: "AED 3,000 setup", body: "The ready-made agents you need, set up on your data. The custom layer that is specific to how you sell, buy and get paid starts at AED 12,000." },
    { id: "einvoice", name: "E-invoicing readiness", price: "AED 7,500", body: "Your invoicing and accounting data cleaned, a provider shortlist, and a connection plan. The connection build starts at AED 12,000." },
    { id: "improve", name: "Continuous improvement", price: "From AED 3,500 a month", body: "We review the numbers with you, decide the next change, and build it." },
  ],
  B: [
    { id: "audit", name: "Free AI audit", price: "Free", body: "Thirty minutes. You tell us what you want to improve; we tell you which number to move first and what it would take." },
    { id: "prototype", name: "Working prototype", price: "AED 3,000", body: "One agent or workflow, working on your own data, in as little as seven days." },
    { id: "single", name: "Single system", price: "AED 9,500 to 25,000", body: "One agent or workflow in production, connected to the tools you already run." },
    { id: "connected", name: "Connected system", price: "AED 24,000 to 70,000", body: "Several agents and tools working together, with approvals and an owner's view." },
    { id: "redesign", name: "Operational redesign", price: "From AED 40,000", body: "The systems a whole business runs on, rebuilt around how it actually works." },
    { id: "chamber", name: "Ready-made agents set up, plus the custom layer", price: "AED 1,500 setup", body: "The ready-made agents you need, set up on your data. The custom layer that is specific to how you sell, buy and get paid starts at AED 9,500." },
    { id: "einvoice", name: "E-invoicing readiness", price: "AED 4,500", body: "Your invoicing and accounting data cleaned, a provider shortlist, and a connection plan. The connection build starts at AED 9,500." },
    { id: "improve", name: "Continuous improvement", price: "From AED 1,500 a month", body: "We review the numbers with you, decide the next change, and build it." },
  ],
};

/** The full list, for proposals. */
export const UAE_PRICES: UaePrice[] = LIST[UAE_PRICE_OPTION];

/** What the site shows: three "from" prices. */
const FROM: Record<"A" | "B", Record<string, string>> = {
  A: { prototype: "From AED 4,500", single: "From AED 12,000", einvoice: "From AED 7,500" },
  B: { prototype: "From AED 3,000", single: "From AED 9,500", einvoice: "From AED 4,500" },
};

export const UAE_SITE_PRICES: UaePrice[] = ["prototype", "single", "einvoice"].map((id) => {
  const p = UAE_PRICES.find((x) => x.id === id) as UaePrice;
  return { ...p, price: FROM[UAE_PRICE_OPTION][id] };
});

// Anish's rule: whatever we build should save the client money within the
// first year. This line sits under the three "from" prices.
export const UAE_QUOTE_LINE = "Every build is scoped to pay for itself within the first year. The free AI audit gives you the number.";
