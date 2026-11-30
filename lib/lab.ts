// v38: the Systems Lab. Working demos of the systems Deeper Designs builds,
// each with simulated data and live controls, each ending on the free
// audit. Nothing here names a business: every system is labelled as a demo
// and runs on generated numbers.
//
// One flagship is live per release until all five are built; the rest are
// listed as next so the hub tells the truth about what can be tried today.

export type LabSystem = {
  slug: string;
  name: string;
  // The one line under the name, in the owner's words.
  line: string;
  // What the visitor can do inside it.
  tryIt: string;
  // The room accent, used for the card edge and the flow packets.
  accent: string;
  status: "live" | "next";
};

export const LAB_SYSTEMS: LabSystem[] = [
  {
    slug: "forecaster",
    name: "Demand and cash forecaster",
    line: "The next ninety days of sales, stock and cash on one screen, re-planned the moment something changes.",
    tryIt: "Raise prices, make a supplier late, land a big order, change payment terms. Watch stock and cash move.",
    accent: "#C9921F",
    status: "live",
  },
  {
    slug: "sales-desk",
    name: "Autonomous sales desk",
    line: "Agents research the lead, draft the quote and follow up. A person steps in only when it is time to negotiate.",
    tryIt: "Drop in an enquiry and watch the desk work it.",
    accent: "#7C6CFF",
    status: "next",
  },
  {
    slug: "control-tower",
    name: "Agent control tower",
    line: "Every AI agent in the company: what it can reach, what it did today, and what is waiting for a human yes.",
    tryIt: "Approve, hold or revoke, and see the log update.",
    accent: "#E5484D",
    status: "next",
  },
  {
    slug: "command-centre",
    name: "Multi-branch command centre",
    line: "Every outlet live, anomalies flagged as they happen, each issue routed to the person who can fix it.",
    tryIt: "Watch a branch drift and see who gets the message.",
    accent: "#2A9D8F",
    status: "next",
  },
  {
    slug: "academy",
    name: "Academy OS",
    line: "Enquiry to enrolment, learning, tests, certificates and payments, in one system an institute can run itself.",
    tryIt: "Follow one student from first message to certificate.",
    accent: "#D97706",
    status: "next",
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
