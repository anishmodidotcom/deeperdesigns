// Anish's definition of a custom system (2 Dec 2026, point B3): custom
// systems are their own offer on deeperdesigns.in, not only tools and
// builds. The core line is his, word for word; use it wherever the offer
// ladder appears. One plain example per market. No prices here, and no
// names of a client's accounting or billing software.

export const SYSTEM_LINE =
  "A system we build is a group of agents, the tools that run and manage them, and the human interface that gives the owner control.";

export const SYSTEM_EXAMPLE_IN =
  "For a distributor in India: agents that take orders on WhatsApp, chase payments and flag low stock, the tools that run them on your data, and one screen where the owner sees what they did and approves discounts and credit.";

export const SYSTEM_EXAMPLE_AE =
  "For a real estate brokerage in Dubai: agents that answer portal enquiries, book viewings and chase documents, the tools that run them on your data, and one screen where the owner sees every lead and approves offers.";

// v52 (Anish's brief, 4 Dec 2026): the free offer has one name on every
// page, in both markets: the AI strategy audit. Never "quick" and never a
// number of minutes: it is a proper working session. Form and WhatsApp
// are the only ways in; there is no call CTA anywhere.
export const AUDIT_NAME = "AI strategy audit";

// v53 (Anish, 5 Dec 2026): the final offers and prices. One ladder, four
// steps. No prices on the homepages, except the one pilot line on the UAE
// home. Build and monthly "from" prices sit deep in the pages.
//   1  AI strategy audit: a proper working session, then a written
//      one-page plan within 48 hours. Free.
//   2  Paid pilot: one agent on one task, on the client's accounts,
//      working in 3 working days, one number we measure. Credited
//      against the build. Refund if we cannot deliver what we promised.
//   3  Build: fixed price agreed before we start.
//   4  Keep it running: support, maintenance, updates, fixes and team
//      training, if the client wants it.
export const AUDIT_PLAN_LINE = "A proper working session, then a written one-page plan within 48 hours.";
export const PILOT_PRICE_IN = "₹30,000";
export const PILOT_CREDIT = "credited against the build";
export const PILOT_DAYS = "3 working days";
export const PILOT_LINE_AE = "Paid pilot: AED 1,500, credited against the build.";
export const BUILD_FROM_AE = "From AED 9,500 per agent";
export const BUILD_FROM_IN = "From ₹75,000";
export const CARE_FROM_AE = "From AED 1,500 a month";
export const CARE_FROM_IN = "From ₹15,000 a month";
export const REFUND_LINE = "If we cannot deliver what we promised, you get a refund.";
// Company facts, the only set.
export const FACTS = { years: "10", industries: "13", builds2026: "25" } as const;
// v52.2 (review, 4 Dec 2026): the return line, one wording, once a page.
export const RETURN_LINE =
  "Every quote shows where the return comes from: lower costs, better margins or more revenue.";
export const AUDIT_NAME_FREE = "Free AI strategy audit";
export const AUDIT_CTA = "Book your free AI strategy audit";
export const AUDIT_SESSION_LINE = "A proper working session, led by the founder.";
// Arabic for the UAE version: "Free AI strategy audit".
export const AUDIT_NAME_AR = "تدقيق مجاني لاستراتيجية الذكاء الاصطناعي";

// The paid pilot (Anish, 4 Dec 2026). AED 1,500 in the UAE. No rupee
// price is set yet, so the India version states none.
export const PILOT_NAME = "Paid pilot";
export const PILOT_PRICE_AE = "AED 1,500";
export const PILOT_HREF = "/services#pilot";
