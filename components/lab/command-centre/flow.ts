import type { FlowEdge, FlowNode } from "@/components/lab/FlowStage";

// v41: the command centre's flow. Every store's till, stock and refunds
// feed three watchers; each issue goes to the one person who can fix it.
export const CENTRE_NODES: FlowNode[] = [
  { id: "pos", label: "Tills", sub: "every bill, every store", col: 0 },
  { id: "stock", label: "Stock", sub: "shelf and back room", col: 0 },
  { id: "plan", label: "Daily plan", sub: "by store, by hour", col: 0 },
  { id: "returns", label: "Refunds", sub: "reason codes", col: 0 },
  { id: "pace", label: "Pace watcher", col: 1 },
  { id: "stockw", label: "Stock watcher", col: 1 },
  { id: "router", label: "Router", col: 1 },
  { id: "area", label: "Area managers", sub: "store behind plan", col: 2 },
  { id: "inv", label: "Inventory desk", sub: "transfers", col: 2 },
  { id: "it", label: "IT support", sub: "a till goes quiet", col: 2 },
  { id: "owner", label: "Owner", sub: "one summary at close", col: 2 },
];

export const CENTRE_EDGES: FlowEdge[] = [
  { from: "pos", to: "pace", delay: 0 },
  { from: "plan", to: "pace", delay: 1.0 },
  { from: "stock", to: "stockw", delay: 0.5 },
  { from: "returns", to: "router", delay: 1.8 },
  { from: "pos", to: "router", delay: 2.3 },
  { from: "pace", to: "area", delay: 1.4 },
  { from: "stockw", to: "inv", delay: 2.0 },
  { from: "router", to: "it", delay: 0.8 },
  { from: "router", to: "owner", delay: 2.6 },
];

export const CENTRE_CAPTIONS: [string, string, string] = [
  "What every store already records",
  "Agents, every five minutes",
  "The one person who can fix it",
];
