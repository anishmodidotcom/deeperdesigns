"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Lead demo, GIVMI: the "try it". A trade enquiry comes in from LinkedIn,
// Instagram, WhatsApp or the website. It is read, matched to a tier
// (distributor, superstockist, or a key account for a chain or an online
// platform), scored on reach, first order and experience, and given a next
// step: a clear note, a trade pack and a task for sales, or a partner's yes
// for a key account.
//
// Everything here is sample data. The tiers and minimums are sample
// criteria made up for the demo; the brand's real ones would replace them.
// Nothing is sent anywhere.

type Kind = "trade" | "chain" | "online";
type Experience = "none" | "fmcg" | "food";

type Enquiry = {
  city: string;
  kind: Kind;
  outlets: number;
  cases: number;
  experience: Experience;
  source: string;
};

const PRESETS: { label: string; e: Enquiry }[] = [
  {
    label: "Lucknow distributor, 220 outlets, first order 180 cases, handles food and drinks",
    e: { city: "Lucknow", kind: "trade", outlets: 220, cases: 180, experience: "food", source: "LinkedIn" },
  },
  {
    label: "Indore, 1,400 outlets, first order 1,200 cases, handles food and drinks",
    e: { city: "Indore", kind: "trade", outlets: 1400, cases: 1200, experience: "food", source: "WhatsApp" },
  },
  {
    label: "Kota shop owner, 6 outlets, first order 10 cases, new to distribution",
    e: { city: "Kota", kind: "trade", outlets: 6, cases: 10, experience: "none", source: "Instagram" },
  },
  {
    label: "Jaipur modern trade chain, 45 stores, first order 600 cases",
    e: { city: "Jaipur", kind: "chain", outlets: 45, cases: 600, experience: "food", source: "the website form" },
  },
];

// Sample criteria. A chain or an online platform is a key account. For the
// rest, the largest tier the reach and the first order both meet.
const KEY = { id: "key", name: "Key account", minOutlets: 20, minCases: 300 } as const;
const TIERS = [
  { id: "super", name: "Superstockist", minOutlets: 300, minCases: 500 },
  { id: "dist", name: "Distributor", minOutlets: 50, minCases: 100 },
] as const;

type Tier = typeof KEY | (typeof TIERS)[number];

const KIND: Record<Kind, string> = {
  trade: "Distributor",
  chain: "Modern trade chain",
  online: "Online or quick commerce",
};
const EXP: Record<Experience, { label: string; pts: number }> = {
  none: { label: "New to distribution", pts: 8 },
  fmcg: { label: "Handles other packaged goods", pts: 22 },
  food: { label: "Handles food and drinks", pts: 30 },
};

const n = (x: number) => x.toLocaleString("en-IN");
const unit = (k: Kind) => (k === "chain" ? "stores" : k === "online" ? "locations" : "outlets");

type Result = {
  tier: Tier | null;
  score: number;
  parts: { name: string; pts: number; max: number }[];
  route: "note" | "pack" | "partner";
};

function assess(e: Enquiry): Result {
  const tier: Tier | null =
    e.kind === "trade" ? (TIERS.find((t) => e.outlets >= t.minOutlets && e.cases >= t.minCases) ?? null) : KEY;
  const ref = tier ?? TIERS[1];
  // Full marks need comfortable headroom over the tier's minimum. With no
  // tier in reach, reach and first order count for half.
  const half = tier ? 1 : 0.5;
  const reachPts = Math.round(Math.min(1, e.outlets / (ref.minOutlets * 5)) * 40 * half);
  const orderPts = Math.round(Math.min(1, e.cases / (ref.minCases * 3)) * 30 * half);
  const parts = [
    { name: "Reach", pts: reachPts, max: 40 },
    { name: "First order", pts: orderPts, max: 30 },
    { name: "Experience", pts: EXP[e.experience].pts, max: 30 },
  ];
  const score = parts.reduce((a, p) => a + p.pts, 0);
  const route = !tier ? "note" : tier.id === "key" ? "partner" : "pack";
  return { tier, score, parts, route };
}

const START = 11 * 60 + 20;
const clock = (min: number) => {
  const t = START + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

type Step = { key: string; title: string; body: string; at: number; kind?: "wait" | "done" | "flag" };

function stepsFor(e: Enquiry, r: Result): Step[] {
  const reach = `${n(e.outlets)} ${unit(e.kind)}${e.kind === "trade" ? " served" : ""}`;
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
      body: `${KIND[e.kind]}, ${reach}, first order of ${n(e.cases)} cases, ${EXP[e.experience].label.toLowerCase()}.`,
      at: 1,
    },
  ];

  if (!r.tier) {
    steps.push({
      key: "match",
      title: "Too small for a distributor yet",
      body: `Under the sample minimum for a distributor (${TIERS[1].minOutlets} outlets and ${TIERS[1].minCases} cases). Scored ${r.score}.`,
      at: 2,
      kind: "flag",
    });
    steps.push({
      key: "note",
      title: "Clear note sent",
      body: "A polite reply saying what a distributorship needs and where to buy GIVMI in the meantime. Kept on file and asked again in six months.",
      at: 3,
    });
    steps.push({ key: "done", title: "Off your team's plate", body: "Sales never had to open it. The enquirer still got a straight answer the same day.", at: 3, kind: "done" });
    return steps;
  }

  if (r.route === "partner") {
    steps.push({
      key: "match",
      title: "Key account",
      body: "A chain or an online platform skips the tiers. It is handled as a key account from the first reply.",
      at: 2,
    });
    steps.push({
      key: "score",
      title: `Scored ${r.score} out of 100`,
      body: `${r.parts.map((p) => `${p.name} ${p.pts}/${p.max}`).join(", ")}.`,
      at: 2,
    });
    steps.push({
      key: "yes",
      title: "Waiting for a partner's yes",
      body: "A listing conversation with a chain is a partner decision. Nothing goes back to the buyer until a partner has seen the brief.",
      at: 4,
      kind: "wait",
    });
    steps.push({
      key: "meet",
      title: "Buyer pack sent, meeting set",
      body: "The buyer gets the brand deck, the price list for key accounts and two dates. The brief and the conversation so far sit in one place before the meeting.",
      at: 26,
    });
    steps.push({ key: "done", title: "On the desk", body: "From enquiry to a buyer meeting the same day, with one decision asked of you.", at: 26, kind: "done" });
    return steps;
  }

  steps.push({
    key: "match",
    title: "Tier matched",
    body: `Reach and first order fit the ${r.tier.name.toLowerCase()} tier (sample criteria: from ${n(r.tier.minOutlets)} outlets and ${n(r.tier.minCases)} cases).`,
    at: 2,
  });
  steps.push({
    key: "score",
    title: `Scored ${r.score} out of 100`,
    body: `${r.parts.map((p) => `${p.name} ${p.pts}/${p.max}`).join(", ")}.`,
    at: 2,
  });
  steps.push({
    key: "pack",
    title: "Trade pack sent",
    body: `The ${r.tier.name.toLowerCase()} pack goes out the same hour: product sheets for the noodles and the coconut water, case sizes and minimum order, the price list for that tier, licence details and the Love It or Refund It challenge.`,
    at: 5,
  });
  steps.push({
    key: "sales",
    title: "Task for sales",
    body:
      r.score >= 75
        ? "A serious partner. Meeting to book this week, with their current brands and delivery area requested ahead of it."
        : "Worth a conversation. Sales speaks to them after they have read the pack, with their questions already listed.",
    at: 6,
  });
  steps.push({
    key: "follow",
    title: "Follow-up planned",
    body: "No reply in three days: a nudge with the newest product sheet. No reply in ten: one last note, then kept for later.",
    at: 6,
  });
  steps.push({ key: "done", title: "On the desk", body: "Your sales lead opens this one already knowing the city, the reach, the order size and the tier.", at: 6, kind: "done" });
  return steps;
}

type Phase = "idle" | "running" | "waiting" | "done";

export default function TradeQualify() {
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
      outlets: Math.min(100000, Math.max(1, Math.round(e.outlets) || 1)),
      cases: Math.min(100000, Math.max(1, Math.round(e.cases) || 1)),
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
      ? { label: "Waiting for a partner", tone: "wait" }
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
          <span>Who is asking</span>
          <select value={form.kind} onChange={(ev) => setForm({ ...form, kind: ev.target.value as Kind })}>
            {(Object.keys(KIND) as Kind[]).map((k) => (
              <option key={k} value={k}>
                {KIND[k]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Outlets or stores</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={100000}
            value={form.outlets}
            onChange={(ev) => setForm({ ...form, outlets: Number(ev.target.value) })}
          />
        </label>
        <label>
          <span>First order, cases</span>
          <input
            type="number"
            inputMode="numeric"
            min={1}
            max={100000}
            value={form.cases}
            onChange={(ev) => setForm({ ...form, cases: Number(ev.target.value) })}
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
                <dt>Tier</dt>
                <dd>{shown >= 3 ? (result.tier ? result.tier.name : "None yet") : "matching"}</dd>
              </div>
              <div>
                <dt>Who</dt>
                <dd>{KIND[enquiry.kind]}</dd>
              </div>
              <div>
                <dt>Reach</dt>
                <dd>
                  {n(enquiry.outlets)} {unit(enquiry.kind)}
                </dd>
              </div>
              <div>
                <dt>First order</dt>
                <dd>{n(enquiry.cases)} cases</dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>{EXP[enquiry.experience].label}</dd>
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
                        Yes, send the buyer pack
                      </button>
                      <span className="ql-approve-note">This is a partner's approval point. In the real system it is one tap on WhatsApp.</span>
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
