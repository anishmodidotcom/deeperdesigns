// v38: the Systems Lab. Working demos of the systems Deeper Designs builds,
// each with simulated data and live controls, each ending on the free
// audit. Nothing here names a business: every system is labelled as a demo
// and runs on generated numbers.
//
// v41: all five flagships are open, and ten small tools sit under them.

export type LabSystem = {
  slug: string;
  name: string;
  // The one line under the name, in the owner's words.
  line: string;
  // What the visitor can do inside it.
  tryIt: string;
  // The room accent, used for the card edge and the flow packets.
  // v45: drawn from the dd/studio palette (tangerine, sky, lime, mint, lavender).
  accent: string;
  status: "live" | "next";
  // The button that opens it.
  cta: string;
};

export const LAB_SYSTEMS: LabSystem[] = [
  {
    slug: "forecaster",
    name: "Demand and cash forecaster",
    line: "The next ninety days of sales, stock and cash on one screen, re-planned the moment something changes.",
    tryIt: "Raise prices, make a supplier late, land a big order, change payment terms. Watch stock and cash move.",
    accent: "#FF6D31",
    status: "live",
    cta: "Open the forecaster",
  },
  {
    slug: "sales-desk",
    name: "Autonomous sales desk",
    line: "Agents research the lead, draft the quote and follow up. A person steps in only when it is time to negotiate.",
    tryIt: "Watch four enquiries worked before eleven, then set the terms on the one that needs you.",
    accent: "#00BFFF",
    status: "live",
    cta: "Open the sales desk",
  },
  {
    slug: "control-tower",
    name: "Agent control tower",
    line: "Every AI agent in the company: what it can reach, what it did today, and what is waiting for a human yes.",
    tryIt: "Approve, hold, pause or revoke, and watch the log record it with your name.",
    accent: "#B1EF4A",
    status: "live",
    cta: "Open the control tower",
  },
  {
    slug: "command-centre",
    name: "Multi-branch command centre",
    line: "Every outlet live, anomalies flagged as they happen, each issue routed to the person who can fix it.",
    tryIt: "Make a store drift and see who gets the message, with the numbers in it.",
    accent: "#77FCBB",
    status: "live",
    cta: "Open the command centre",
  },
  {
    slug: "academy",
    name: "Academy OS",
    line: "Enquiry to enrolment, learning, tests, certificates and payments, in one system an institute can run itself.",
    tryIt: "Follow one student from the parent's first message to the certificate.",
    accent: "#AAAACD",
    status: "live",
    cta: "Open Academy OS",
  },
];

export function labSystem(slug: string): LabSystem {
  const found = LAB_SYSTEMS.find((s) => s.slug === slug);
  if (!found) {
    throw new Error(`labSystem: no lab system registered with slug "${slug}".`);
  }
  return found;
}

export const LAB_DEMO_NOTE =
  "A demo. The numbers are simulated and no real business is shown.";
