// v40: agents as named features of one system.
//
// From the Dubai playbook (OS Brain, 29 Nov 2026): every system is one
// product with named agents inside it. Two vocabularies sit side by side:
// the names buyers already search for ("market"), and the names we give
// the work we build ("ours"). Segment agents are examples per kind of
// business. One line each, written as what the agent does, not what it
// is made of. No figures.

export type AgentKind = "market" | "ours" | "segment";

export type Agent = {
  id: string;
  name: string;
  line: string;
  kind: AgentKind;
};

const A = (id: string, name: string, kind: AgentKind, line: string): Agent => ({ id, name, kind, line });

export const AGENTS: Record<string, Agent> = Object.fromEntries(
  [
    // The market's own terms.
    A("supplier-finder", "Supplier Finder", "market", "Searches for suppliers that match your spec, price band and delivery terms."),
    A("proposal-evaluator", "Proposal Evaluator", "market", "Reads supplier proposals side by side and scores them against your criteria."),
    A("supply-risk-watch", "Supply Risk Watch", "market", "Watches your key suppliers for delays and warning signs before an order is late."),
    A("contract-reviewer", "Contract Reviewer", "market", "Reads a contract against your standard terms and marks every difference."),
    A("invoice-matcher", "Invoice Matcher", "market", "Matches invoices to orders and payments, and sends only the mismatches to accounts."),
    A("proposal-writer", "Proposal Writer", "market", "Drafts proposals from your past wins, your pricing and the client's brief."),
    A("cv-screener", "CV Screener", "market", "Reads applications against the role and shortlists the ones worth a call."),
    A("lead-scorer", "Lead Scorer", "market", "Ranks every lead by how likely it is to buy, so the team calls the right ones first."),
    A("it-help-desk", "IT Help Desk", "market", "Answers the team's everyday IT questions and logs what needs a person."),

    // Ours.
    A("collections-chaser", "Collections Chaser", "ours", "Sends polite reminders on overdue invoices, in your tone, and tells you only about the disputes."),
    A("quote-builder", "Quote Builder", "ours", "Prices a quote from your own price list and margins, and sends anything below your floor for approval."),
    A("whatsapp-front-desk", "WhatsApp Front Desk", "ours", "Answers every enquiry on WhatsApp, any hour, and hands serious buyers to a person."),
    A("follow-up-closer", "Follow-up Closer", "ours", "Follows up every quote and every quiet buyer, so no deal dies of silence."),
    A("morning-brief", "Owner's Morning Brief", "ours", "One message each morning: cash, orders, what is stuck, and what needs you."),
    A("forecaster", "Cash and Demand Forecaster", "ours", "Plans the next ninety days of sales, stock and cash, and re-plans when something slips."),
    A("einvoice-check", "E-invoice Readiness Check", "ours", "Finds where your invoice data lives, what is missing, and what will break before the deadline."),
    A("approval-desk", "Approval Desk", "ours", "Holds every discount, refund and payment above your limit until you say yes."),
    A("branch-watch", "Branch Watch", "ours", "Compares your branches every day and flags the one drifting off plan."),
    A("control-tower", "Agent Control Tower", "ours", "One screen with every agent, what it can access, what it did today, and what waits for you."),

    // By kind of business.
    A("enquiry-qualifier", "Enquiry Qualifier", "segment", "Asks the questions your agents would, and passes on only the buyers who are serious."),
    A("viewing-scheduler", "Viewing Scheduler", "segment", "Books viewings around the agent's calendar and the buyer's, with reminders on both sides."),
    A("listing-writer", "Listing Writer", "segment", "Writes listings from the property details, in your house style, for every portal."),
    A("commission-tracker", "Commission Tracker", "segment", "Tracks every deal from offer to payout, so no commission goes missing."),
    A("client-onboarding", "Client Onboarding and KYC", "segment", "Collects documents, checks them and opens the file before the first meeting."),
    A("engagement-letter", "Engagement Letter Drafter", "segment", "Drafts the engagement letter from the scope you agreed on the call."),
    A("time-capture", "Time Capture", "segment", "Turns emails, calls and meetings into time entries, ready to bill."),
    A("appointment-reminder", "Appointment Reminder", "segment", "Reminds patients on WhatsApp and confirms or reschedules without a phone call."),
    A("no-show-recovery", "No-show Recovery", "segment", "Reaches patients who missed a visit and books them back in."),
    A("landed-cost", "Landed Cost Calculator", "segment", "Works out the true cost of a shipment, with freight, duty and charges included."),
    A("supplier-payments", "Supplier Payment Tracker", "segment", "Tracks what is due to which supplier, and when, against what has actually arrived."),
  ].map((a) => [a.id, a]),
);

export type AgentGroup = { title: string; note?: string; ids: string[] };

/** India home: grouped by the job the owner recognises. */
export const AGENT_GROUPS_IN: AgentGroup[] = [
  { title: "Money in", ids: ["collections-chaser", "invoice-matcher", "forecaster"] },
  { title: "Sales", ids: ["whatsapp-front-desk", "lead-scorer", "quote-builder", "follow-up-closer", "proposal-writer"] },
  { title: "Buying and stock", ids: ["supplier-finder", "supply-risk-watch", "landed-cost", "supplier-payments"] },
  { title: "Control", ids: ["approval-desk", "branch-watch", "morning-brief", "control-tower"] },
];

/** UAE home: the market's names, ours, and examples by kind of business. */
export const AGENT_GROUPS_AE: AgentGroup[] = [
  {
    title: "What the market calls them",
    note: "The names you will see on every agent marketplace. We build these too, wired into the rest of your business.",
    ids: [
      "supplier-finder",
      "proposal-evaluator",
      "supply-risk-watch",
      "contract-reviewer",
      "invoice-matcher",
      "proposal-writer",
      "cv-screener",
      "lead-scorer",
      "it-help-desk",
    ],
  },
  {
    title: "What we add",
    note: "The work between the tasks: who decides, what overrides, what happens next.",
    ids: [
      "collections-chaser",
      "quote-builder",
      "whatsapp-front-desk",
      "follow-up-closer",
      "morning-brief",
      "forecaster",
      "einvoice-check",
      "approval-desk",
      "branch-watch",
      "control-tower",
    ],
  },
];

export const AGENT_SEGMENTS_AE: AgentGroup[] = [
  { title: "Real estate", ids: ["enquiry-qualifier", "viewing-scheduler", "listing-writer", "commission-tracker"] },
  { title: "Professional services", ids: ["client-onboarding", "engagement-letter", "time-capture"] },
  { title: "Clinics", ids: ["appointment-reminder", "no-show-recovery"] },
  { title: "Trading", ids: ["landed-cost", "supplier-payments"] },
];
