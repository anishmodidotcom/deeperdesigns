import type { FlowEdge, FlowNode } from "@/components/lab/FlowStage";

// v41: the control tower's flow. Every agent reports into one place, the
// rules sit between the agents and the systems, and the people who own the
// risk see one screen.
export const TOWER_NODES: FlowNode[] = [
  { id: "sales", label: "Sales agents", sub: "front desk, scorer, quotes", col: 0 },
  { id: "money", label: "Money agents", sub: "collections, matching, payments", col: 0 },
  { id: "ops", label: "Operations agents", sub: "stock, purchase, brief", col: 0 },
  { id: "rules", label: "Rules and limits", col: 1 },
  { id: "log", label: "One activity log", col: 1 },
  { id: "asks", label: "Approval queue", col: 1 },
  { id: "owner", label: "Owner", sub: "approves, pauses, revokes", col: 2 },
  { id: "finance", label: "Finance head", sub: "money moves", col: 2 },
  { id: "it", label: "IT or auditor", sub: "the full record", col: 2 },
];

export const TOWER_EDGES: FlowEdge[] = [
  { from: "sales", to: "rules", delay: 0 },
  { from: "money", to: "rules", delay: 0.8 },
  { from: "ops", to: "rules", delay: 1.6 },
  { from: "sales", to: "log", delay: 1.2 },
  { from: "money", to: "asks", delay: 2.0 },
  { from: "ops", to: "log", delay: 0.4 },
  { from: "asks", to: "owner", delay: 1.1 },
  { from: "asks", to: "finance", delay: 2.4 },
  { from: "rules", to: "owner", delay: 2.0 },
  { from: "log", to: "it", delay: 0.7 },
];

export const TOWER_CAPTIONS: [string, string, string] = [
  "Every agent in the company",
  "One place that governs them",
  "People who own the risk",
];
