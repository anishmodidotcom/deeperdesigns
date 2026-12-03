"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Lead demo, Voidra: the "try it". A brief comes in from the site, a chat
// or an email. It is read, matched to vendors in the network, checked
// against the minimum order and the client's date, priced, held for the
// founder's yes when the margin is under the floor, sent, and given a
// follow-up plan so it does not go quiet.
//
// Everything here is sample data: vendors, prices, lead times and dates
// are made up for the demo, and nothing is sent anywhere.

type Vendor = { name: string; low: number; high: number; days: number };

type Category = {
  id: string;
  name: string;
  words: RegExp;
  unit: string;
  moq: number;
  branding: string;
  vendors: [Vendor, Vendor, Vendor];
  // Days in Source, Sample, Brand and Deliver.
  days: [number, number, number, number];
};

const CATEGORIES: Category[] = [
  {
    id: "hoodie",
    name: "Team hoodies",
    words: /hoodie|sweatshirt|jacket/i,
    unit: "pieces",
    moq: 50,
    branding: "embroidery",
    vendors: [
      { name: "Ludhiana knit unit", low: 780, high: 920, days: 22 },
      { name: "Tiruppur knit unit", low: 820, high: 950, days: 20 },
      { name: "Delhi garment unit", low: 860, high: 990, days: 18 },
    ],
    days: [2, 6, 12, 3],
  },
  {
    id: "polo",
    name: "Team polos",
    words: /polo|t-?shirt|tee/i,
    unit: "pieces",
    moq: 50,
    branding: "embroidery",
    vendors: [
      { name: "Tiruppur knit unit", low: 380, high: 460, days: 18 },
      { name: "Ludhiana knit unit", low: 360, high: 440, days: 21 },
      { name: "Delhi garment unit", low: 420, high: 520, days: 15 },
    ],
    days: [2, 5, 10, 3],
  },
  {
    id: "tote",
    name: "Tote bags and pouches",
    words: /tote|bag|pouch|drawstring/i,
    unit: "pieces",
    moq: 100,
    branding: "screen print",
    vendors: [
      { name: "Kolkata jute and cotton unit", low: 140, high: 190, days: 16 },
      { name: "Jaipur print unit", low: 160, high: 210, days: 14 },
      { name: "Surat textile unit", low: 130, high: 175, days: 19 },
    ],
    days: [2, 5, 9, 3],
  },
  {
    id: "stole",
    name: "Guest stoles",
    words: /stole|scarf|dupatta|shawl/i,
    unit: "pieces",
    moq: 50,
    branding: "monogram embroidery",
    vendors: [
      { name: "Varanasi weaving unit", low: 340, high: 460, days: 20 },
      { name: "Amritsar shawl unit", low: 320, high: 430, days: 22 },
      { name: "Jaipur print unit", low: 300, high: 390, days: 16 },
    ],
    days: [2, 6, 11, 3],
  },
  {
    id: "linen",
    name: "Towel and robe sets",
    words: /towel|robe|linen|bath/i,
    unit: "sets",
    moq: 100,
    branding: "woven logo",
    vendors: [
      { name: "Panipat home textile unit", low: 1450, high: 1750, days: 24 },
      { name: "Solapur terry unit", low: 1380, high: 1690, days: 26 },
      { name: "Karur home textile unit", low: 1520, high: 1900, days: 21 },
    ],
    days: [3, 7, 14, 4],
  },
  {
    id: "desk",
    name: "Desk and drinkware kits",
    words: /mug|bottle|notebook|diary|pen|desk|kit/i,
    unit: "kits",
    moq: 100,
    branding: "laser engraving",
    vendors: [
      { name: "Mumbai gifting unit", low: 520, high: 690, days: 14 },
      { name: "Delhi gifting unit", low: 480, high: 640, days: 16 },
      { name: "Bengaluru print unit", low: 560, high: 720, days: 12 },
    ],
    days: [2, 4, 8, 3],
  },
];

const FALLBACK: Category = {
  id: "custom",
  name: "Custom product",
  words: /./,
  unit: "pieces",
  moq: 100,
  branding: "your logo",
  vendors: [
    { name: "Delhi sourcing unit", low: 300, high: 420, days: 20 },
    { name: "Mumbai sourcing unit", low: 320, high: 450, days: 18 },
    { name: "Tiruppur knit unit", low: 280, high: 400, days: 22 },
  ],
  days: [3, 6, 12, 3],
};

const PRESETS = [
  { text: "200 navy polos with our logo embroidered, for a team offsite, by 20 Jan, budget ₹1.1L", channel: "the Start a project form" },
  { text: "500 cotton totes with a screen print for a creator merch drop, by 15 Feb", channel: "WhatsApp" },
  { text: "120 wedding guest stoles with a monogram, needed by 24 Dec", channel: "email" },
  { text: "80 towel and robe sets with our logo for a boutique stay, budget ₹1.9L", channel: "the Start a project form" },
];

// The sample clock starts on Monday 7 December 2026, 10:02.
const BASE_DAY = 341; // day of year for 7 Dec 2026
const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const MONTH_START = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];

type Parsed = {
  text: string;
  channel: string;
  qty: number;
  cat: Category;
  branding: string;
  deadline: { label: string; days: number } | null;
  budget: number | null;
};

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

function parse(text: string, channel?: string): Parsed {
  const t = text.trim();
  const cat = CATEGORIES.find((c) => c.words.test(t)) ?? FALLBACK;

  let budget: number | null = null;
  const b = t.match(/(?:₹|rs\.?|inr|budget)\s*([\d.,]+)\s*(l\b|lakh|lac|k\b)?/i);
  if (b) {
    const n = Number(b[1].replace(/,/g, ""));
    const u = (b[2] ?? "").toLowerCase();
    budget = u.startsWith("l") ? n * 100000 : u === "k" ? n * 1000 : n;
    if (!Number.isFinite(budget) || budget <= 0) budget = null;
  }

  let deadline: Parsed["deadline"] = null;
  const d = t.match(/(\d{1,2})(?:st|nd|rd|th)?\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*/i);
  if (d) {
    const day = Math.min(31, Math.max(1, Number(d[1])));
    const m = MONTHS.indexOf(d[2].toLowerCase());
    let doy = MONTH_START[m] + day;
    if (doy <= BASE_DAY) doy += 365;
    deadline = { label: `${day} ${d[2][0].toUpperCase()}${d[2].slice(1, 3).toLowerCase()}`, days: doy - BASE_DAY };
  }

  // The quantity is the first number that is not a date or a price.
  const cleaned = t
    .replace(/(?:₹|rs\.?|inr|budget)\s*[\d.,]+\s*(?:l\b|lakh|lac|k\b)?/gi, " ")
    .replace(/\d{1,2}(?:st|nd|rd|th)?\s+(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*/gi, " ");
  const q = cleaned.match(/\b(\d{1,5})\b/);
  const qty = q ? Math.max(1, Number(q[1])) : 150;

  const branding = /monogram/i.test(t)
    ? "monogram embroidery"
    : /embroider/i.test(t)
      ? "embroidery"
      : /screen|print/i.test(t)
        ? "screen print"
        : /emboss/i.test(t)
          ? "embossing"
          : /engrav/i.test(t)
            ? "laser engraving"
            : cat.branding;

  return { text: t, channel: channel ?? "the Start a project form", qty, cat, branding, deadline, budget };
}

const START = 10 * 60 + 2;
const clock = (min: number) => {
  const t = START + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
const span = (min: number) => (min >= 60 ? `${Math.floor(min / 60)}h ${String(min % 60).padStart(2, "0")}m` : `${min} min`);

type Plan = {
  best: Vendor;
  others: Vendor[];
  total: number;
  slack: number | null;
  belowMoq: boolean;
  margin: number | null;
  needsYes: boolean;
  sentAt: number;
};

const FLOOR = 0.2;

function plan(p: Parsed): Plan {
  // Best fit: the cheapest vendor that lands on time, else the fastest.
  const [s, sample, brand, deliver] = p.cat.days;
  const fixed = s + sample + deliver;
  const fits = p.cat.vendors.filter((v) => !p.deadline || fixed + Math.max(brand, v.days - fixed) <= p.deadline.days);
  const pool = fits.length ? fits : [...p.cat.vendors].sort((a, c) => a.days - c.days);
  const best = [...pool].sort((a, c) => a.low + a.high - (c.low + c.high))[0];
  const others = p.cat.vendors.filter((v) => v !== best);
  const total = fixed + Math.max(brand, best.days - fixed);
  const slack = p.deadline ? p.deadline.days - total : null;
  const belowMoq = p.qty < p.cat.moq;
  const units = Math.max(p.qty, p.cat.moq);
  let margin: number | null = null;
  if (p.budget) {
    const price = p.budget / units;
    const cost = (best.low + best.high) / 2;
    margin = (price - cost) / price;
  }
  const needsYes = margin !== null && margin < FLOOR;
  return { best, others, total, slack, belowMoq, margin, needsYes, sentAt: needsYes ? 64 : 21 };
}

type Step = { key: string; title: string; body: string; at: number; kind?: "wait" | "done" | "flag" };

function stepsFor(p: Parsed, pl: Plan): Step[] {
  const unitWord = p.cat.unit;
  const steps: Step[] = [
    { key: "in", title: "Brief received", body: `Through ${p.channel}: “${p.text}”`, at: 0 },
  ];

  const known = [`${p.cat.name}, ${p.qty} ${unitWord}, ${p.branding}.`];
  if (p.deadline) known.push(`Needed by ${p.deadline.label}.`);
  if (p.budget) known.push(`Budget ${inr(p.budget)}.`);
  if (!p.deadline) known.push("One question back to the client: the date they need it by.");
  else if (!p.budget) known.push("One question back to the client: a budget range, so the options fit it.");
  steps.push({ key: "read", title: "Brief read", body: known.join(" "), at: 1 });

  steps.push({
    key: "match",
    title: "Vendors matched",
    body: `Three vendors in the network make this: ${pl.best.name}, ${pl.others[0].name} and ${pl.others[1].name}. Best fit: ${pl.best.name}, ${inr(pl.best.low)} to ${inr(pl.best.high)} a ${unitWord.replace(/s$/, "")}.`,
    at: 6,
  });

  if (pl.belowMoq) {
    steps.push({
      key: "moq",
      title: "Minimum checked",
      body: `${p.qty} is under the ${p.cat.moq}-${unitWord.replace(/s$/, "")} minimum. The proposal offers ${p.cat.moq}, or pooling with another order on the same run.`,
      at: 7,
      kind: "flag",
    });
  }

  const stages = `Source ${p.cat.days[0]} days, Sample ${p.cat.days[1]}, Brand ${pl.total - p.cat.days[0] - p.cat.days[1] - p.cat.days[3]}, Deliver ${p.cat.days[3]}: ${pl.total} days in all.`;
  const fit =
    pl.slack === null
      ? "Dates go in once the client confirms."
      : pl.slack >= 0
        ? `Lands ${pl.slack} ${pl.slack === 1 ? "day" : "days"} before ${p.deadline?.label}.`
        : `That is ${-pl.slack} ${pl.slack === -1 ? "day" : "days"} past ${p.deadline?.label}, so the proposal offers express sampling and a split delivery.`;
  steps.push({ key: "time", title: "Timeline set", body: `${stages} ${fit}`, at: 8, kind: pl.slack !== null && pl.slack < 0 ? "flag" : undefined });

  if (pl.needsYes && pl.margin !== null) {
    steps.push({
      key: "yes",
      title: "Waiting for your yes",
      body: `At the client's budget the margin with the best-fit vendor is ${pl.margin < 0 ? "below cost" : `${Math.round(pl.margin * 100)}%`}, under your ${Math.round(FLOOR * 100)}% floor. The proposal waits for you before it goes out.`,
      at: 22,
      kind: "wait",
    });
  }

  steps.push({
    key: "sent",
    title: "Proposal sent",
    body: `Three options with unit prices, minimums and the five-stage timeline, sent back through ${p.channel === "email" ? "email" : p.channel === "WhatsApp" ? "WhatsApp" : "email and WhatsApp"} with a link to request samples.`,
    at: pl.sentAt,
  });
  steps.push({
    key: "follow",
    title: "Follow-up planned",
    body: "No reply in 48 hours: a nudge with photos of a similar past order. No reply in 5 days: a reminder lands with you to call. Replies come back to the same thread.",
    at: pl.sentAt + 1,
  });
  steps.push({ key: "done", title: "On the board", body: "", at: pl.sentAt + 1, kind: "done" });
  return steps;
}

function doneBody(pl: Plan) {
  return pl.needsYes
    ? `Brief to proposal in ${span(pl.sentAt)}. One person touched it: you, for the margin. Your team picks it up at sampling.`
    : `Brief to proposal in ${span(pl.sentAt)}. Nobody had to touch it. Your team picks it up at sampling.`;
}

type Phase = "idle" | "running" | "waiting" | "done";

export default function BriefDesk() {
  const [input, setInput] = useState(PRESETS[0].text);
  const [brief, setBrief] = useState<Parsed | null>(null);
  const [shown, setShown] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [raisedAt, setRaisedAt] = useState(0);
  const timer = useRef<number | undefined>(undefined);
  const reduce = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const approveRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => window.clearTimeout(timer.current);
  }, []);
  useEffect(() => {
    if (!raisedAt) return;
    stageRef.current?.scrollIntoView({ block: "start", behavior: reduce.current ? "auto" : "smooth" });
  }, [raisedAt]);
  useEffect(() => {
    if (phase !== "waiting") return;
    approveRef.current?.scrollIntoView({ block: "nearest", behavior: reduce.current ? "auto" : "smooth" });
  }, [phase]);

  const pl = useMemo(() => (brief ? plan(brief) : null), [brief]);
  const steps = useMemo(() => (brief && pl ? stepsFor(brief, pl) : []), [brief, pl]);

  // Advance one step at a time; stop at the approval point.
  useEffect(() => {
    if (phase !== "running" || !brief) return;
    if (shown >= steps.length) {
      setPhase("done");
      return;
    }
    const next = steps[shown];
    timer.current = window.setTimeout(
      () => {
        setShown((s) => s + 1);
        if (next.kind === "wait") setPhase("waiting");
      },
      reduce.current ? 0 : shown === 0 ? 150 : 1000,
    );
    return () => window.clearTimeout(timer.current);
  }, [phase, shown, steps, brief]);

  const send = (text: string, presetIndex?: number) => {
    const t = text.trim();
    if (!t) return;
    window.clearTimeout(timer.current);
    setBrief(parse(t, presetIndex !== undefined ? PRESETS[presetIndex].channel : undefined));
    setShown(0);
    setPhase("running");
    setRaisedAt(Date.now());
  };

  const current = steps[Math.max(0, shown - 1)];
  const status =
    phase === "idle"
      ? null
      : phase === "waiting"
        ? { label: "Waiting for your yes", tone: "wait" }
        : phase === "done"
          ? { label: "Proposal out", tone: "ok" }
          : { label: current?.title ?? "Brief received", tone: "open" };

  const presetIndex = PRESETS.findIndex((p) => p.text === input);
  const matched = shown >= 3;

  return (
    <div className="bd">
      <div>
        <fieldset className="bd-presets">
          <legend className="bd-label">
            Pick a brief, or type your own. Say the product, how many, any branding, a date and a budget if you have one.
          </legend>
          {PRESETS.map((p, i) => (
            <button
              key={p.text}
              type="button"
              className={input === p.text ? "bd-chip is-on" : "bd-chip"}
              aria-pressed={input === p.text}
              onClick={() => {
                setInput(p.text);
                send(p.text, i);
              }}
            >
              {p.text}
            </button>
          ))}
        </fieldset>
        <form
          className="bd-form"
          onSubmit={(e) => {
            e.preventDefault();
            send(input, presetIndex >= 0 ? presetIndex : undefined);
          }}
        >
          <label htmlFor="bd-text" className="sr-only">
            Brief
          </label>
          <input
            id="bd-text"
            className="bd-text"
            value={input}
            maxLength={160}
            onChange={(e) => setInput(e.target.value)}
            placeholder="For example: 300 hoodies with a printed logo, by 30 Jan, budget ₹2.7L"
            autoComplete="off"
          />
          <button type="submit" className="bd-go">
            Send the brief
          </button>
        </form>
      </div>

      {brief && pl ? (
        <div className="bd-stage" ref={stageRef}>
          <div className={`bd-slip tone-${status?.tone ?? "open"}`} aria-live="polite">
            <div className="bd-slip-top">
              <span>Proposal VD-{1043 + (brief.qty % 50)}</span>
              <span className="bd-slip-status">{status?.label}</span>
            </div>
            <p className="bd-slip-text">{brief.text}</p>
            <dl className="bd-slip-fields">
              <div>
                <dt>Product</dt>
                <dd>{brief.cat.name}</dd>
              </div>
              <div>
                <dt>Quantity</dt>
                <dd>
                  {brief.qty} {brief.cat.unit}
                  {pl.belowMoq && shown >= 4 ? `, offered ${brief.cat.moq}` : ""}
                </dd>
              </div>
              <div>
                <dt>Branding</dt>
                <dd>{brief.branding}</dd>
              </div>
              <div>
                <dt>Needed by</dt>
                <dd>{brief.deadline ? brief.deadline.label : "asked"}</dd>
              </div>
              <div>
                <dt>Vendor</dt>
                <dd>{matched ? pl.best.name : "matching"}</dd>
              </div>
              <div>
                <dt>Per unit</dt>
                <dd>{matched ? `${inr(pl.best.low)} to ${inr(pl.best.high)}` : "pricing"}</dd>
              </div>
            </dl>
            <ol className="bd-stages" aria-label="Five stages">
              {["Brief", "Source", "Sample", "Brand", "Deliver"].map((s, i) => (
                <li key={s} className={phase === "done" && i === 0 ? "is-done" : i === 0 ? "is-now" : ""}>
                  {s}
                </li>
              ))}
            </ol>
            <p className="bd-slip-note">Sample vendors and prices.</p>
          </div>

          <ol className="bd-steps">
            {steps.slice(0, shown).map((s) => (
              <li key={s.key} className={`bd-step${s.kind ? ` is-${s.kind}` : ""}`}>
                <span className="bd-dot" aria-hidden="true" />
                <div>
                  <p className="bd-step-head">
                    <span className="bd-step-title">{s.title}</span>
                    <span className="bd-time">{clock(s.at)}</span>
                  </p>
                  <p className="bd-step-body">{s.key === "done" ? doneBody(pl) : s.body}</p>
                  {s.kind === "wait" && phase === "waiting" ? (
                    <div className="bd-approve" ref={approveRef}>
                      <button type="button" className="bd-approve-yes" onClick={() => setPhase("running")}>
                        Approve the margin
                      </button>
                      <span className="bd-approve-note">
                        This is your approval point. In the real system it is one tap on WhatsApp.
                      </span>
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
