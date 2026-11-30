// v41: the control tower's company. A trading business with eight agents
// at work, each with the systems it may read or change and the rule that
// limits it. The day's events are scripted and replay in a loop; amounts
// are written in rupees and shown in dirhams to a UAE visitor.

export const SYSTEMS = [
  { id: "wa", label: "WhatsApp" },
  { id: "mail", label: "Email" },
  { id: "crm", label: "CRM" },
  { id: "acc", label: "Accounts" },
  { id: "bank", label: "Bank" },
  { id: "stock", label: "Stock" },
  { id: "price", label: "Price list" },
] as const;

export type SystemId = (typeof SYSTEMS)[number]["id"];

// r: may read. w: may read and change. Absent: no access at all.
export type Access = Partial<Record<SystemId, "r" | "w">>;

export type Agent = {
  id: string;
  name: string;
  rule: string;
  access: Access;
  today: number;
};

export const AGENTS: Agent[] = [
  {
    id: "front",
    name: "WhatsApp front desk",
    rule: "Answers only from approved replies",
    access: { wa: "w", crm: "w", price: "r", stock: "r" },
    today: 214,
  },
  { id: "score", name: "Lead scorer", rule: "Scores and routes, never replies", access: { crm: "w", mail: "r", wa: "r" }, today: 38 },
  {
    id: "quote",
    name: "Quote builder",
    rule: "Discounts up to 8% on its own",
    access: { price: "r", crm: "r", mail: "w", stock: "r" },
    today: 27,
  },
  {
    id: "collect",
    name: "Collections chaser",
    rule: "One reminder in three days; final notices need you",
    access: { acc: "r", wa: "w", mail: "w", crm: "r" },
    today: 61,
  },
  { id: "match", name: "Invoice matcher", rule: "Matches receipts, never moves money", access: { bank: "r", acc: "w" }, today: 143 },
  {
    id: "pay",
    name: "Supplier payment desk",
    rule: "Prepares payments; you release them",
    access: { acc: "r", bank: "w", mail: "w" },
    today: 12,
  },
  { id: "stock", name: "Stock planner", rule: "Orders up to {m:300000} alone", access: { stock: "w", acc: "r", mail: "w", price: "r" }, today: 19 },
  {
    id: "brief",
    name: "Owner's morning brief",
    rule: "Reads everything, writes only to you",
    access: { wa: "w", mail: "r", crm: "r", acc: "r", bank: "r", stock: "r" },
    today: 3,
  },
];

export type Kind = "did" | "ask" | "blocked";

export type Event = {
  agent: string;
  sys: SystemId;
  kind: Kind;
  text: string;
  // For asks: what is being decided, and what approving does.
  title?: string;
  done?: string;
};

export const SCRIPT: Event[] = [
  { agent: "front", sys: "wa", kind: "did", text: "Answered a retailer's delivery-date question in 40 seconds" },
  { agent: "match", sys: "bank", kind: "did", text: "Matched a {m:184300} receipt to invoice 4417" },
  { agent: "score", sys: "crm", kind: "did", text: "Scored a new enquiry 74 and passed it to the sales desk" },
  {
    agent: "collect",
    sys: "wa",
    kind: "ask",
    text: "Wants to send a final notice on invoice 4302: {m:384200}, 47 days overdue",
    title: "the final notice on invoice 4302",
    done: "Sent the final notice by WhatsApp and email, copy to the account file",
  },
  { agent: "quote", sys: "bank", kind: "blocked", text: "Tried to read the bank feed. No access: blocked and logged" },
  { agent: "collect", sys: "wa", kind: "did", text: "Sent a polite reminder on invoice 4380: {m:62500}, 12 days overdue" },
  { agent: "stock", sys: "stock", kind: "did", text: "Flagged three items under ten days of cover" },
  { agent: "front", sys: "crm", kind: "did", text: "Logged a new lead from WhatsApp with city and product" },
  {
    agent: "quote",
    sys: "mail",
    kind: "ask",
    text: "Wants to give 12% off on a {n:9000}-unit order; its limit is 8%",
    title: "12% off on the {n:9000}-unit order",
    done: "Sent the quote at 12% off with your sign-off in the footer",
  },
  { agent: "match", sys: "acc", kind: "did", text: "Marked 14 invoices paid from this morning's bank feed" },
  { agent: "pay", sys: "acc", kind: "did", text: "Prepared six supplier payments due Friday: {m:842000}" },
  { agent: "front", sys: "acc", kind: "blocked", text: "Asked for a customer's ledger to answer a balance question. No access: handed to Accounts" },
  {
    agent: "pay",
    sys: "bank",
    kind: "ask",
    text: "Ready to release {m:612000} to the paper supplier, due today",
    title: "the {m:612000} payment to the paper supplier",
    done: "Released the payment; the bank confirmed the reference",
  },
  { agent: "score", sys: "crm", kind: "did", text: "Moved two cold leads to the monthly newsletter list" },
  { agent: "collect", sys: "wa", kind: "blocked", text: "A third reminder in three days to the same customer: stopped by your rule" },
  { agent: "quote", sys: "mail", kind: "did", text: "Sent a quote for {n:2000} units at list price" },
  {
    agent: "stock",
    sys: "mail",
    kind: "ask",
    text: "Wants to place a purchase order of {m:475000}, over the {m:300000} it may place alone",
    title: "the {m:475000} purchase order",
    done: "Placed the purchase order and booked the delivery slot",
  },
  { agent: "match", sys: "bank", kind: "did", text: "Found a {m:9400} short payment on invoice 4391 and told Collections" },
  { agent: "front", sys: "wa", kind: "did", text: "Sent the price list to a returning customer" },
  { agent: "brief", sys: "wa", kind: "did", text: "Added two lines to tomorrow's brief: cash and one late supplier" },
];

// What the log already holds when the visitor arrives at 11:02.
export const EARLIER: (Event & { at: number })[] = [
  { at: 7 * 60, agent: "brief", sys: "wa", kind: "did", text: "Sent the 07:00 brief: cash for the week, two late payers, one stock risk" },
  { at: 9 * 60 + 31, agent: "match", sys: "bank", kind: "did", text: "Matched 31 receipts from the overnight bank feed" },
  { at: 10 * 60 + 18, agent: "front", sys: "wa", kind: "did", text: "Answered 46 WhatsApp messages since 09:00; passed three to sales" },
  { at: 10 * 60 + 40, agent: "pay", sys: "mail", kind: "did", text: "Sent three suppliers their payment advice for Monday" },
  { at: 10 * 60 + 56, agent: "score", sys: "crm", kind: "did", text: "Scored a marketplace lead 31 and filed it for the newsletter" },
];

export const START_MINUTES = 11 * 60 + 2;
export const ACTIONS_START = AGENTS.reduce((a, g) => a + g.today, 0);
export const BLOCKED_START = 6;
// Model cost per action, in rupees, for the spend counter.
export const COST_PER_ACTION = 0.84;
export const SPEND_START = 418;
