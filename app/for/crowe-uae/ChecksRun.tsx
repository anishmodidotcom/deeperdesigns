"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Lead demo, Crowe UAE: the "try it". Pick a sample client and run it
// through the January checks: which e-invoicing go-live it is on, whether a
// service provider is appointed, invoice data gaps, supplier verification,
// input tax that needs judgement, and the Q4 return workings. The client
// gets one clear request; anything that needs judgement waits for a partner.
//
// Everything here is sample data: clients, counts and findings are made up
// for the demo, and nothing is sent anywhere.

type Sample = {
  key: string;
  label: string;
  sector: string;
  revenue: number; // AED million
  asp: boolean;
  invoices: number;
  missing: number; // invoices missing a buyer TRN or a required field
  suppliers: number; // suppliers above the firm's verification threshold
  unverified: number;
  benefits: boolean; // input tax claimed on employee benefits
};

const SAMPLES: Sample[] = [
  { key: "trade", label: "Trading group, AED 180m, no service provider yet", sector: "Trading group", revenue: 180, asp: false, invoices: 3420, missing: 212, suppliers: 38, unverified: 3, benefits: false },
  { key: "hotel", label: "Hospitality group, AED 64m, provider appointed", sector: "Hospitality group", revenue: 64, asp: true, invoices: 1240, missing: 96, suppliers: 22, unverified: 0, benefits: true },
  { key: "clinic", label: "Clinic network, AED 140m, supplier gaps", sector: "Clinic network", revenue: 140, asp: true, invoices: 2610, missing: 18, suppliers: 41, unverified: 4, benefits: true },
  { key: "advisory", label: "Consultancy, AED 22m, on the July go-live", sector: "Consultancy", revenue: 22, asp: false, invoices: 380, missing: 9, suppliers: 6, unverified: 0, benefits: false },
];

const START = 9 * 60 + 30;
const clock = (min: number) => {
  const t = START + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
const n = (x: number) => x.toLocaleString("en-US");

type Step = { key: string; title: string; body: string; at: number; kind?: "wait" | "done" | "flag" };

function needsPartner(s: Sample) {
  return (s.revenue >= 50 && !s.asp) || s.unverified > 0 || s.benefits;
}

function stepsFor(s: Sample): Step[] {
  const jan = s.revenue >= 50;
  const steps: Step[] = [
    {
      key: "read",
      title: "Client read",
      body: jan
        ? `${s.sector}, AED ${s.revenue}m revenue: above AED 50m, so e-invoicing goes live for them on 1 January 2027.`
        : `${s.sector}, AED ${s.revenue}m revenue: under AED 50m, so a service provider is due by 31 March 2027 and e-invoicing goes live on 1 July 2027.`,
      at: 0,
    },
    {
      key: "asp",
      title: "Service provider",
      body: s.asp
        ? "Accredited service provider appointed. Connection test booked before go-live."
        : jan
          ? "No accredited service provider appointed, with go-live on 1 January. First item for the partner and the client."
          : "Not appointed yet, which is fine on the July go-live. Reminder set for February.",
      at: 2,
      kind: !s.asp && jan ? "flag" : undefined,
    },
    {
      key: "invoices",
      title: "Invoice data checked",
      body: `${n(s.invoices)} sales invoices from the last quarter checked against the e-invoicing fields. ${n(s.missing)} are missing a buyer TRN or a required field.`,
      at: 9,
    },
    {
      key: "suppliers",
      title: "Suppliers verified",
      body:
        s.unverified > 0
          ? `${s.suppliers} suppliers above the firm's verification threshold. ${s.unverified} could not be verified under the October rules, so input tax on their invoices is held.`
          : `${s.suppliers} suppliers above the firm's verification threshold, all verified under the October rules.`,
      at: 14,
      kind: s.unverified > 0 ? "flag" : undefined,
    },
  ];
  if (s.benefits) {
    steps.push({
      key: "benefits",
      title: "Input tax set aside",
      body: "Input tax claimed on employee benefits, now recoverable only in set cases. Set aside for a partner's view rather than guessed.",
      at: 16,
      kind: "flag",
    });
  }
  steps.push({
    key: "request",
    title: "One request to the client",
    body: `One clear list to the client's finance team: the ${n(s.missing)} invoices to fix at source${s.unverified ? `, certificates for ${s.unverified} suppliers` : ""}${!s.asp && jan ? ", and a service provider shortlist" : ""}. Each item has a date.`,
    at: 19,
  });
  steps.push({
    key: "return",
    title: "Q4 return workings ready",
    body: "Workings for the Q4 VAT return, due 28 January 2027, prepared from the checked data with every adjustment referenced.",
    at: 31,
  });
  if (needsPartner(s)) {
    steps.push({
      key: "review",
      title: "Waiting for a partner",
      body: "The review pack holds only the judgement calls: what to tell the client, what to claim and what to hold. Nothing is filed or sent on these until a partner signs off.",
      at: 33,
      kind: "wait",
    });
  }
  steps.push({ key: "done", title: "Review pack signed off", body: "", at: needsPartner(s) ? 58 : 34, kind: "done" });
  return steps;
}

function doneBody(s: Sample) {
  return needsPartner(s)
    ? "Partner time: one review of the judgement calls. The checks, the client request and the return workings were prepared before it reached you."
    : "Nothing needed a partner this time. The tax team picks up the return workings for the usual review.";
}

type Phase = "idle" | "running" | "waiting" | "done";

export default function ChecksRun() {
  const [pick, setPick] = useState<Sample | null>(null);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [startedAt, setStartedAt] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const reduce = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const approveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => window.clearTimeout(timer.current);
  }, []);
  useEffect(() => {
    if (!startedAt) return;
    stageRef.current?.scrollIntoView({ block: "start", behavior: reduce.current ? "auto" : "smooth" });
  }, [startedAt]);
  useEffect(() => {
    if (phase !== "waiting") return;
    approveRef.current?.scrollIntoView({ block: "nearest", behavior: reduce.current ? "auto" : "smooth" });
  }, [phase]);

  const steps = useMemo(() => (pick ? stepsFor(pick) : []), [pick]);

  useEffect(() => {
    if (phase !== "running" || !pick) return;
    if (shown >= steps.length) {
      setPhase("done");
      return;
    }
    const next = steps[shown];
    timer.current = window.setTimeout(
      () => {
        setShown((x) => x + 1);
        if (next.kind === "wait") setPhase("waiting");
      },
      reduce.current ? 0 : shown === 0 ? 150 : 1000,
    );
    return () => window.clearTimeout(timer.current);
  }, [phase, shown, steps, pick]);

  const run = (s: Sample) => {
    window.clearTimeout(timer.current);
    setPick(s);
    setShown(0);
    setPhase("running");
    setStartedAt(Date.now());
  };

  const current = steps[Math.max(0, shown - 1)];
  const status =
    phase === "idle"
      ? null
      : phase === "waiting"
        ? { label: "Waiting for a partner", tone: "wait" }
        : phase === "done"
          ? { label: "Signed off", tone: "ok" }
          : { label: current?.title ?? "Client read", tone: "open" };

  return (
    <div className="cr">
      <fieldset className="cr-presets">
        <legend className="cr-label">Pick a sample client and run the January checks.</legend>
        {SAMPLES.map((s) => (
          <button
            key={s.key}
            type="button"
            className={pick?.key === s.key ? "cr-chip is-on" : "cr-chip"}
            aria-pressed={pick?.key === s.key}
            onClick={() => run(s)}
          >
            {s.label}
          </button>
        ))}
      </fieldset>

      {pick ? (
        <div className="cr-stage" ref={stageRef}>
          <div className={`cr-slip tone-${status?.tone ?? "open"}`} aria-live="polite">
            <div className="cr-slip-top">
              <span>Review pack · sample</span>
              <span className="cr-slip-status">{status?.label}</span>
            </div>
            <p className="cr-slip-text">{pick.sector}</p>
            <dl className="cr-slip-fields">
              <div>
                <dt>Revenue</dt>
                <dd>AED {pick.revenue}m</dd>
              </div>
              <div>
                <dt>Go-live</dt>
                <dd>{pick.revenue >= 50 ? "1 January 2027" : "1 July 2027"}</dd>
              </div>
              <div>
                <dt>Provider</dt>
                <dd>{pick.asp ? "Appointed" : "Not yet"}</dd>
              </div>
              <div>
                <dt>Invoice gaps</dt>
                <dd>{shown >= 3 ? n(pick.missing) : "checking"}</dd>
              </div>
              <div>
                <dt>Suppliers held</dt>
                <dd>{shown >= 4 ? pick.unverified : "checking"}</dd>
              </div>
              <div>
                <dt>Q4 return</dt>
                <dd>due 28 Jan 2027</dd>
              </div>
            </dl>
            <p className="cr-slip-note">Sample client and findings.</p>
          </div>

          <ol className="cr-steps">
            {steps.slice(0, shown).map((s) => (
              <li key={s.key} className={`cr-step${s.kind ? ` is-${s.kind}` : ""}`}>
                <span className="cr-dot" aria-hidden="true" />
                <div>
                  <p className="cr-step-head">
                    <span className="cr-step-title">{s.title}</span>
                    <span className="cr-time">{clock(s.at)}</span>
                  </p>
                  <p className="cr-step-body">{s.key === "done" ? doneBody(pick) : s.body}</p>
                  {s.kind === "wait" && phase === "waiting" ? (
                    <div className="cr-approve" ref={approveRef}>
                      <button type="button" className="cr-approve-yes" onClick={() => setPhase("running")}>
                        Sign off the review pack
                      </button>
                      <span className="cr-approve-note">This is the partner's approval point. Nothing goes to the client before it.</span>
                    </div>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}
