// The public live demos (Anish, 7 Dec 2026). Each one is the same demo a lead
// was sent, with the company name, logo and product names taken out, and it
// lives at /demos/<slug>. The private lead pages keep their own links under
// /for/<name> with the real name, and are noindex and not linked from here.
//
// The slugs are listed in one place because three things read them: the
// /demos index, each /demos/<slug> page, and the .studio redirect rule in
// next.config.ts (which lets only these paths stay on deeperdesigns.studio).

export type PublicDemo = {
  slug: string;
  // The industry, as the index card heading.
  name: string;
  // The page title, before the site suffix.
  title: string;
  // One line on what the demo shows, for the index card.
  blurb: string;
  // The meta description.
  description: string;
  // Listed on the /demos index. An unlisted demo stays live at its own
  // link but is noindex and not linked from the index (Anish, 7 Dec 2026:
  // the index shows the strongest builds).
  listed: boolean;
};

export const PUBLIC_DEMOS: PublicDemo[] = [
  {
    slug: "custom-merchandise",
    name: "Custom merchandise",
    title: "Custom merchandise: a brief becomes a priced proposal the same day",
    blurb: "A client brief is read, matched to vendors, priced and followed up, then tracked through to delivery.",
    description: "A concept demo for a custom merchandise company: each brief read, priced against vendors, followed up and tracked to delivery. Built on made-up data.",
    listed: true,
  },
  {
    slug: "chemicals-importer",
    name: "Chemical imports",
    title: "Chemical imports: know when to buy and when to wait",
    blurb: "The real cost of each imported product, worked out against the month's average, with a buy or wait call.",
    description: "A concept demo for a specialty chemicals importer: the real cost of each product, a buy or wait call, drafted quotes and stock that does not sit. Built on made-up data.",
    listed: true,
  },
  {
    slug: "jewellery-manufacturer",
    name: "Jewellery manufacturing",
    title: "Jewellery: a customer's photo finds the design",
    blurb: "A retailer shows a customer's photo and the closest designs come back in seconds, ready to order.",
    description: "A concept demo for a jewellery manufacturer: photo search across the design catalogue, with weight, purity and making time. Built on made-up data.",
    listed: true,
  },
  {
    slug: "cloud-kitchens",
    name: "Cloud kitchens",
    title: "Cloud kitchens: every complaint, from the first message to the fix",
    blurb: "Each complaint is confirmed, sent to the right person at the right kitchen and followed until it is closed.",
    description: "A concept demo for a cloud kitchen operator: every complaint confirmed, routed to the right kitchen and closed, with big repairs held for approval. Built on made-up data.",
    listed: true,
  },
  {
    slug: "tax-advisory",
    name: "Tax advisory",
    title: "Tax advisory: every client ready for the new rules",
    blurb: "Each client is checked against new VAT and e-invoicing rules, with one clear request and a review pack.",
    description: "A concept demo for a tax advisory firm: each client checked against new VAT and e-invoicing rules, with judgement calls held for a partner. Built on made-up data.",
    listed: true,
  },
  {
    slug: "food-franchise",
    name: "Food franchise",
    title: "Food franchise: one view of every enquiry and every outlet",
    blurb: "Franchise enquiries scored the day they arrive, and one view of every outlet across regions.",
    description: "A concept demo for a food franchise brand: franchise enquiries scored on arrival and one view of every outlet. Built on made-up data.",
    listed: true,
  },
  {
    slug: "hospitality-franchise",
    name: "Hospitality franchise",
    title: "Hospitality franchise: meet only serious investors",
    blurb: "Each franchise enquiry is read, matched to a format and scored, so the team calls only serious investors.",
    description: "A concept demo for a hospitality franchise brand: each enquiry read, matched to a format and scored before the team picks it up. Built on made-up data.",
    listed: false,
  },
  {
    slug: "packaged-food-trade",
    name: "Packaged food, trade",
    title: "Packaged food: the right trade pack in the right hands, the same day",
    blurb: "Distributor and chain enquiries matched to a tier, with the right pack and price list sent at once.",
    description: "A concept demo for a packaged food brand: trade enquiries matched to a tier, scored, and sent the right pack the same day. Built on made-up data.",
    listed: true,
  },
  {
    slug: "personal-care-reorders",
    name: "Personal care, online",
    title: "Personal care: more second orders without chasing each customer",
    blurb: "One WhatsApp message at the right moment, timed to what each shopper did on the store.",
    description: "A concept demo for an online personal care brand: one well-timed WhatsApp message per shopper, with every offer held for approval. Built on made-up data.",
    listed: true,
  },
  {
    slug: "health-supplements-growth",
    name: "Health supplements, online",
    title: "Health supplements: what to scale, and what to show investors",
    blurb: "Orders joined to ad spend: which product pays back, how fast, and an investor view that stays current.",
    description: "A concept demo for an online health supplements brand: orders joined to ad spend, payback by product, and a current investor view. Built on made-up data.",
    listed: true,
  },
  {
    slug: "energy-equipment-imports",
    name: "Energy equipment imports",
    title: "Energy equipment imports: customers hear about a delay from you first",
    blurb: "Each shipment is checked against every customer date, with updates drafted and costly choices held for a yes.",
    description: "A concept demo for an energy equipment importer: each shipment checked against customer dates, with updates drafted for approval. Built on made-up data.",
    listed: true,
  },
  {
    slug: "vietnam-gulf-trade",
    name: "Cross-border B2B trade",
    title: "Cross-border trade: a buyer's request, matched, quoted and tracked in two languages",
    blurb: "Verified suppliers, a request in English or Arabic matched and translated, and one shared record through every stage.",
    description: "A concept demo for a Vietnam to Gulf B2B trade platform: verified suppliers, a buyer request translated and matched, a quote back in the buyer's language, and one shared trade record. Built on made-up data.",
    listed: true,
  },
];
