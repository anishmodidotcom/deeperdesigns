import type { FlowEdge, FlowNode } from "@/components/lab/FlowStage";

// v41: Academy OS's flow. Where parents and students already are, the
// agents that carry a student through the term, and the staff who step in.
export const ACADEMY_NODES: FlowNode[] = [
  { id: "wa", label: "WhatsApp", sub: "parents and students", col: 0 },
  { id: "site", label: "Website and forms", sub: "enquiries, enrolment", col: 0 },
  { id: "pay", label: "Payments", sub: "links and receipts", col: 0 },
  { id: "lms", label: "Classes and lessons", sub: "attendance, tests", col: 0 },
  { id: "front", label: "Front desk", col: 1 },
  { id: "book", label: "Booking and enrolment", col: 1 },
  { id: "fees", label: "Fees", col: 1 },
  { id: "progress", label: "Progress and tests", col: 1 },
  { id: "counsel", label: "Counsellors", sub: "sessions booked", col: 2 },
  { id: "centre", label: "Centre heads", sub: "batches and seats", col: 2 },
  { id: "parent", label: "Parents", sub: "a weekly summary", col: 2 },
];

export const ACADEMY_EDGES: FlowEdge[] = [
  { from: "wa", to: "front", delay: 0 },
  { from: "site", to: "book", delay: 0.9 },
  { from: "pay", to: "fees", delay: 1.5 },
  { from: "lms", to: "progress", delay: 0.4 },
  { from: "front", to: "counsel", delay: 1.2 },
  { from: "book", to: "centre", delay: 2.0 },
  { from: "fees", to: "parent", delay: 2.5 },
  { from: "progress", to: "parent", delay: 1.0 },
  { from: "progress", to: "centre", delay: 2.2 },
];

export const ACADEMY_CAPTIONS: [string, string, string] = [
  "Where parents and classes already are",
  "Agents, through the whole term",
  "People, when a person helps",
];
