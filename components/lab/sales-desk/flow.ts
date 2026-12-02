import type { FlowEdge, FlowNode } from "@/components/lab/FlowStage";

// v41: the sales desk's flow. Enquiries arrive where they already arrive,
// five agents work them, and people hear only about the ones that need a
// person.
export const SALES_NODES: FlowNode[] = [
  { id: "wa", label: "WhatsApp", sub: "business number", col: 0 },
  { id: "mail", label: "Sales inbox", sub: "email and forms", col: 0 },
  { id: "crm", label: "CRM", sub: "history and terms", col: 0 },
  { id: "erp", label: "Price list and stock", sub: "rates, paper, capacity", col: 0 },
  { id: "front", label: "Front desk", col: 1 },
  { id: "research", label: "Researcher", col: 1 },
  { id: "score", label: "Lead scorer", col: 1 },
  { id: "quote", label: "Quote builder", col: 1 },
  { id: "approve", label: "Approval desk", col: 1 },
  { id: "follow", label: "Follow-up closer", col: 1 },
  { id: "buyer", label: "Buyer", sub: "reply in minutes", col: 2 },
  { id: "owner", label: "Owner", sub: "only to negotiate", col: 2 },
  { id: "plant", label: "Production", sub: "slot held", col: 2 },
];

export const SALES_EDGES: FlowEdge[] = [
  { from: "wa", to: "front", delay: 0 },
  { from: "mail", to: "front", delay: 1.1 },
  { from: "crm", to: "research", delay: 0.5 },
  { from: "crm", to: "score", delay: 1.7 },
  { from: "erp", to: "quote", delay: 0.8 },
  { from: "erp", to: "approve", delay: 2.2 },
  { from: "front", to: "buyer", delay: 1.4 },
  { from: "quote", to: "buyer", delay: 2.0 },
  { from: "follow", to: "buyer", delay: 0.3 },
  { from: "approve", to: "owner", delay: 2.6 },
  { from: "approve", to: "plant", delay: 1.0 },
];

export const SALES_CAPTIONS: [string, string, string] = [
  "Where enquiries already arrive",
  "Agents, on every enquiry",
  "People, only when it matters",
];
