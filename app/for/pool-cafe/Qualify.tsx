"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Lead demo, Pool Cafe: the "try it". A franchise enquiry comes in from a
// portal, the website or WhatsApp. It is read, matched to a format (cafe,
// club, or a hotel or resort project), scored on budget, space, experience
// and timing, and given a next step: a clear note, a proposal pack and a
// task for business development, or the founder's yes for a large project.
//
// Everything here is sample data. The thresholds are sample criteria made
// up for the demo; the brand's real ones would replace them. Nothing is
// sent anywhere.

type Experience = "none" | "business" | "hospitality";
type Timing = "now" | "quarter" | "exploring";

type Enquiry = {
  city: string;
  budget: number; // ₹ lakh
  space: number; // sq ft
  experience: Experience;
  timing: Timing;
  source: string;
};

const PRESETS: { label: string; e: Enquiry }[] = [
  {
    label: "Siliguri, ₹60 lakh, 1,800 sq ft, runs two restaurants, ready now",
    e: { city: "Siliguri", budget: 60, space: 1800, experience: "hospitality", timing: "now", source: "a franchise portal" },
  },
  {
    label: "Bhubaneswar, ₹18 lakh, 600 sq ft, first business, in three months",
    e: { city: "Bhubaneswar", budget: 18, space: 600, experience: "none", timing: "quarter", source: "the website form" },
  },
  {
    label: "Patna, ₹8 lakh, 400 sq ft, just exploring",
    e: { city: "Patna", budget: 8, space: 400, experience: "none", timing: "exploring", source: "a marketplace listing" },
  },
  {
    label: "Guwahati, ₹3 crore, 9,000 sq ft, hotel owner, ready now",
    e: { city: "Guwahati", budget: 300, space: 9000, experience: "hospitality", timing: "now", source: "WhatsApp" },
  },
];

// Sample criteria. Largest format the budget and space both reach.
const FORMATS = [
  { id: "project", name: "Hotel or resort project", minBudget: 200, minSpace: 5000 },
  { id: "club", name: "Club", minBudget: 50, minSpace: 1500 },
  { id: "cafe", name: "Cafe", minBudget: 15, minSpace: 500 },
] as const;

type Format = (typeof FORMATS)[number];

const EXP: Record<Experience, { label: string; pts: number }> = {
  none: { label: "First business", pts: 6 },
  business: { label: "Runs another business", pts: 14 },
  hospitality: { label: "Runs food or hospitality", pts: 20 },
};
const TIME: Record<Timing, { label: string; pts: number }> = {
  now: { label: "Ready now", pts: 20 },
  quarter: { label: "In three months", pts: 12 },
  exploring: { label: "Just exploring", pts: 3 },
};

const money = (lakh: number) => (lakh >= 100 ? `₹${(lakh / 100).toLocaleString("en-IN")} crore` : `₹${lakh} lakh`);

type Result = {
  format: Format | null;
  score: number;
  parts: { name: string; pts: number; max: number }[];
  route: "note" | "pack" | "founder";
};

function assess(e: Enquiry): Result {
  const format = FORMATS.find((f) => e.budget >= f.minBudget && e.space >= f.minSpace) ?? null;
  const cafe = FORMATS[2];
  // Full marks need comfortable headroom over the format's minimum. With no
  // format in reach, budget and space count for half.
  const budgetPts = Math.round(Math.min(1, e.budget / ((format ?? cafe).minBudget * 2)) * 35 * (format ? 1 : 0.5));
  const spacePts = Math.round(Math.min(1, e.space / ((format ?? cafe).minSpace * 1.3)) * 25 * (format ? 1 : 0.5));
  const parts = [
    { name: "Budget", pts: budgetPts, max: 35 },
    { name: "Space", pts: spacePts, max: 25 },
    { name: "Experience", pts: EXP[e.experience].pts, max: 20 },
    { name: "Timing", pts: TIME[e.timing].pts, max: 20 },
  ];
  const score = parts.reduce((a, p) => a + p.pts, 0);
  const route = !format ? "note" : format.id === "project" ? "founder" : "pack";
  return { format, score, parts, route };
}

const START = 11 * 60 + 20;
const clock = (min: number) => {
  const t = START + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

type Step = { key: string; title: string; body: string; at: number; kind?: "wait" | "done" | "flag" };

function stepsFor(e: Enquiry, r: Result): Step[] {
  const steps: Step[] = [
    {
      key: "in",
      title: "Enquiry received",
      body: `Through ${e.source}, from ${e.city}.`,
      at: 0,
    },
    {
      key: "read",
      title: "Enquiry read",
      body: `${money(e.budget)} to invest, ${e.space.toLocaleString("en-IN")} sq ft, ${EXP[e.experience].label.toLowerCase()}, ${TIME[e.timing].label.toLowerCase()}.`,
      at: 1,
    },
  ];

  if (!r.format) {
    steps.push({
      key: "match",
      title: "No format fits yet",
      body: `Under the sample minimum for a cafe (${money(FORMATS[2].minBudget)} and ${FORMATS[2].minSpace} sq ft). Scored ${r.score}.`,
      at: 2,
      kind: "flag",
    });
    steps.push({
      key: "note",
      title: "Clear note sent",
      body: "A polite reply saying what the smallest format needs, so the investor knows where they stand. Kept on file and asked again in six months.",
      at: 3,
    });
    steps.push({ key: "done", title: "Off your team's plate", body: "Business development never had to open it. The investor still got a straight answer the same day.", at: 3, kind: "done" });
    return steps;
  }

  steps.push({
    key: "match",
    title: "Format matched",
    body: `Budget and space fit the ${r.format.name.toLowerCase()} format (sample criteria: from ${money(r.format.minBudget)} and ${r.format.minSpace.toLocaleString("en-IN")} sq ft).`,
    at: 2,
  });
  steps.push({
    key: "score",
    title: `Scored ${r.score} out of 100`,
    body: r.parts.map((p) => `${p.name} ${p.pts}/${p.max}`).join(", ") + ".",
    at: 2,
  });

  if (r.route === "founder") {
    steps.push({
      key: "yes",
      title: "Waiting for the founder's yes",
      body: "A hotel or resort project is a founder conversation. Nothing goes back to the investor until the founder has seen the brief.",
      at: 4,
      kind: "wait",
    });
    steps.push({
      key: "meet",
      title: "Founder meeting set",
      body: "The investor gets two dates with the founder, and the brief, the site details and the conversation so far are in one place before it.",
      at: 26,
    });
    steps.push({ key: "done", title: "On the desk", body: "From enquiry to a founder meeting the same day, with one decision asked of you.", at: 26, kind: "done" });
    return steps;
  }

  steps.push({
    key: "pack",
    title: "Proposal pack sent",
    body: `The ${r.format.name.toLowerCase()} pack goes out the same hour: the format, a sample layout for ${e.space.toLocaleString("en-IN")} sq ft, the investment outline and what the brand provides.`,
    at: 5,
  });
  steps.push({
    key: "bd",
    title: "Task for business development",
    body:
      r.score >= 75
        ? "A serious investor. Site visit to book this week, with photos and a floor plan requested ahead of it."
        : "Worth a conversation. Business development speaks to them after they have read the pack, with their questions already listed.",
    at: 6,
  });
  steps.push({
    key: "follow",
    title: "Follow-up planned",
    body: "No reply in three days: a nudge with photos from a running outlet. No reply in ten: one last note, then kept for later.",
    at: 6,
  });
  steps.push({ key: "done", title: "On the desk", body: "Your business development lead opens this one already knowing the city, the money, the space and the format.", at: 6, kind: "done" });
  return steps;
}

type Phase = "idle" | "running" | "waiting" | "done";

export default function Qualify() {
  const [form, setForm] = useState<Enquiry>(PRESETS[0].e);
  const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [ranAt, setRanAt] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const reduce = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const approveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => window.clearTimeout(timer.current);
  }, []);
  useEffect(() => {
    if (!ranAt) return;
    stageRef.current?.scrollIntoView({ block: "start", behavior: reduce.current ? "auto" : "smooth" });
  }, [ranAt]);
  useEffect(() => {
    if (phase !== "waiting") return;
    approveRef.current?.scrollIntoView({ block: "nearest", behavior: reduce.current ? "auto" : "smooth" });
  }, [phase]);

  const result = useMemo(() => (enquiry ? assess(enquiry) : null), [enquiry]);
  const steps = useMemo(() => (enquiry && result ? stepsFor(enquiry, result) : []), [enquiry, result]);

  useEffect(() => {
    if (phase !== "running" || !enquiry) return;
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
      reduce.current ? 0 : shown === 0 ? 150 : 950,
    );
    return () => window.clearTimeout(timer.current);
  }, [phase, shown, steps, enquiry]);

  const run = (e: Enquiry) => {
    const clean: Enquiry = {
      ...e,
      city: e.city.trim().slice(0, 40) || "Your city",
      budget: Math.min(5000, Math.max(1, Math.round(e.budget) || 1)),
      space: Math.min(200000, Math.max(50, Math.round(e.space) || 50)),
    };
    window.clearTimeout(timer.current);
    setForm(clean);
    setEnquiry(clean);
    setShown(0);
    setPhase("running");
    setRanAt(Date.now());
  };

  const status =
    phase === "waiting"
      ? { label: "Waiting for the founder", tone: "wait" }
      : phase === "done"
        ? { label: result?.route === "note" ? "Answered, kept for later" : "On the desk", tone: "ok" }
        : { label: steps[Math.max(0, shown - 1)]?.title ?? "Enquiry received", tone: "open" };

  return (
    <div className="ql">
      <fieldset className="ql-presets">
        <legend className="ql-label">Pick a sample enquiry, or change the details below and qualify your own.</legend>
        {PRESETS.map((p) => (
          <button key={p.label} type="button" className="ql-chip" onClick={() => run(p.e)}>
            {p.label}
          </button>
        ))}
      </fieldset>

      <form
        className="ql-form"
        onSubmit={(ev) => {
          ev.preventDefault();
          run({ ...form, source: "the website form" });
        }}
      >
        <label>
          <span>City</span>
          <input value={form.city} maxLength={40} onChange={(ev) => setForm({ ...form, city: ev.target.value })} autoComplete="off" />
        </label>
        <label>
          <span>Budget, ₹ lakh</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={5000}
            value={form.budget}
            onChange={(ev) => setForm({ ...form, budget: Number(ev.target.value) })}
          />
        </label>
        <label>
          <span>Space, sq ft</span>
          <input
            type="number"
            inputMode="numeric"
            min={50}
            max={200000}
            value={form.space}
            onChange={(ev) => setForm({ ...form, space: Number(ev.target.value) })}
          />
        </label>
        <label>
          <span>Experience</span>
          <select value={form.experience} onChange={(ev) => setForm({ ...form, experience: ev.target.value as Experience })}>
            {(Object.keys(EXP) as Experience[]).map((k) => (
              <option key={k} value={k}>
                {EXP[k].label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Timing</span>
          <select value={form.timing} onChange={(ev) => setForm({ ...form, timing: ev.target.value as Timing })}>
            {(Object.keys(TIME) as Timing[]).map((k) => (
              <option key={k} value={k}>
                {TIME[k].label}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="ql-go">
          Qualify it
        </button>
      </form>

      {enquiry && result ? (
        <div className="ql-stage" ref={stageRef}>
          <div className={`ql-slip tone-${status.tone}`} aria-live="polite">
            <div className="ql-slip-top">
              <span>Enquiry · sample</span>
              <span className="ql-slip-status">{status.label}</span>
            </div>
            <p className="ql-slip-city">{enquiry.city}</p>
            <div className="ql-score">
              <span className="ql-score-n">{shown >= 3 ? result.score : "··"}</span>
              <span className="ql-score-of">out of 100</span>
            </div>
            <dl className="ql-slip-fields">
              <div>
                <dt>Format</dt>
                <dd>{shown >= 3 ? (result.format ? result.format.name : "None yet") : "matching"}</dd>
              </div>
              <div>
                <dt>Budget</dt>
                <dd>{money(enquiry.budget)}</dd>
              </div>
              <div>
                <dt>Space</dt>
                <dd>{enquiry.space.toLocaleString("en-IN")} sq ft</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>{EXP[enquiry.experience].label}</dd>
              </div>
              <div>
                <dt>Timing</dt>
                <dd>{TIME[enquiry.timing].label}</dd>
              </div>
            </dl>
            <p className="ql-slip-note">Sample criteria. Your real ones replace these.</p>
          </div>

          <ol className="ql-steps">
            {steps.slice(0, shown).map((s) => (
              <li key={s.key} className={`ql-step${s.kind ? ` is-${s.kind}` : ""}`}>
                <span className="ql-dot" aria-hidden="true" />
                <div>
                  <p className="ql-step-head">
                    <span className="ql-step-title">{s.title}</span>
                    <span className="ql-time">{clock(s.at)}</span>
                  </p>
                  <p className="ql-step-body">{s.body}</p>
                  {s.kind === "wait" && phase === "waiting" ? (
                    <div className="ql-approve" ref={approveRef}>
                      <button type="button" className="ql-approve-yes" onClick={() => setPhase("running")}>
                        Yes, set the meeting
                      </button>
                      <span className="ql-approve-note">This is the founder's approval point. In the real system it is one tap on WhatsApp.</span>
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
