import type { FlowEdge, FlowNode } from "@/components/lab/FlowStage";

// v38: the forecaster's flow. Four places the numbers already live, three
// agents that read them every night, three people who get the answer.
export const FORECASTER_NODES: FlowNode[] = [
  { id: "tally", label: "Books", sub: "invoices and ledgers", col: 0 },
  { id: "orders", label: "Order book", sub: "WhatsApp and email", col: 0 },
  { id: "bank", label: "Bank feed", sub: "receipts and payments", col: 0 },
  { id: "stock", label: "Stock sheet", sub: "warehouse count", col: 0 },
  { id: "demand", label: "Demand model", col: 1 },
  { id: "planner", label: "Stock planner", col: 1 },
  { id: "cash", label: "Cash projector", col: 1 },
  { id: "owner", label: "Owner", sub: "one brief at 7am", col: 2 },
  { id: "purchase", label: "Purchase desk", sub: "orders to approve", col: 2 },
  { id: "accounts", label: "Accounts", sub: "invoices to chase", col: 2 },
];

export const FORECASTER_EDGES: FlowEdge[] = [
  { from: "tally", to: "demand", delay: 0 },
  { from: "orders", to: "demand", delay: 0.9 },
  { from: "orders", to: "planner", delay: 1.6 },
  { from: "stock", to: "planner", delay: 0.4 },
  { from: "bank", to: "cash", delay: 1.2 },
  { from: "tally", to: "cash", delay: 2.1 },
  { from: "demand", to: "owner", delay: 1.4 },
  { from: "planner", to: "purchase", delay: 1.9 },
  { from: "planner", to: "owner", delay: 2.5 },
  { from: "cash", to: "accounts", delay: 2.3 },
  { from: "cash", to: "owner", delay: 0.6 },
];

export const FORECASTER_CAPTIONS: [string, string, string] = [
  "Where the numbers already live",
  "Agents, every night",
  "People, every morning",
];
