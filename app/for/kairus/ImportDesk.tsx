"use client";

import { useMemo, useState } from "react";

// Hero for the Kairus demo: an import desk. Three sample consignments are on
// their way, each promised to customers by a date. Pick one, say where it is
// held and for how many days, and the desk works out which customer deadlines
// slip, drafts the updates, and holds the choices that cost money for the
// owner's yes.
//
// Every consignment, customer, date and duration is invented for the demo.
// Dates count from an order day, so nothing here depends on the clock.

const STAGES = ["Supplier dispatch", "Loaded and shipped", "In transit", "Port and customs", "Road to site"] as const;
const WHO = ["the supplier", "the shipping line", "the shipping line", "the clearing agent", "the transporter"] as const;

type Customer = { id: string; name: string; deadline: number };
type Consignment = { id: string; name: string; route: string; legs: number[]; customers: Customer[] };

const CONSIGNMENTS: Consignment[] = [
  {
    id: "a",
    name: "Battery modules, 2 containers",
    route: "By sea",
    legs: [12, 3, 24, 5, 4],
    customers: [
      { id: "a1", name: "Storage for a commercial building", deadline: 56 },
      { id: "a2", name: "Backup power for a data room", deadline: 52 },
    ],
  },
  {
    id: "b",
    name: "Inverters, 1 container",
    route: "By sea",
    legs: [8, 2, 20, 4, 3],
    customers: [
      { id: "b1", name: "Solar and storage site", deadline: 45 },
      { id: "b2", name: "Charging depot for an electric fleet", deadline: 40 },
    ],
  },
  {
    id: "c",
    name: "Cables and enclosures",
    route: "By air",
    legs: [6, 1, 3, 3, 2],
    customers: [{ id: "c1", name: "Panel build for a plant", deadline: 20 }],
  },
];

const PRESETS = [
  { label: "Customs hold at the port, 6 days", c: "a", stage: 3, delay: 6 },
  { label: "Supplier ships late, 9 days", c: "b", stage: 0, delay: 9 },
  { label: "Slow sea freight, 4 days", c: "a", stage: 2, delay: 4 },
  { label: "No delay", c: "a", stage: 3, delay: 0 },
];

const MONTHS: [string, number][] = [
  ["Jan", 31],
  ["Feb", 28],
  ["Mar", 31],
  ["Apr", 30],
  ["May", 31],
  ["Jun", 30],
];
const START_DAY = 12;

// Day 0 is 12 Jan in the sample.
function dateOf(day: number) {
  let d = START_DAY + day;
  for (const [m, len] of MONTHS) {
    if (d <= len) return `${d} ${m}`;
    d -= len;
  }
  return `${d}`;
}

type Status = "ok" | "tight" | "slip";

function statusOf(buffer: number): Status {
  if (buffer < 0) return "slip";
  if (buffer <= 2) return "tight";
  return "ok";
}

function plan(c: Consignment, stage: number, delay: number) {
  let run = 0;
  const base = c.legs.map((d) => {
    run += d;
    return run;
  });
  const ends = base.map((e, i) => e + (i >= stage ? delay : 0));
  const eta = ends[ends.length - 1];
  const customers = c.customers.map((cu) => {
    const buffer = cu.deadline - eta;
    return { ...cu, buffer, status: statusOf(buffer) };
  });
  return { base, ends, eta, customers };
}

const days = (n: number) => `${n} day${n === 1 ? "" : "s"}`;

export default function ImportDesk() {
  const [cid, setCid] = useState("a");
  const [stage, setStage] = useState(3);
  const [delay, setDelay] = useState(6);
  const [sentKey, setSentKey] = useState("");

  const key = `${cid}-${stage}-${delay}`;
  const sent = sentKey === key;
  const c = CONSIGNMENTS.find((x) => x.id === cid) ?? CONSIGNMENTS[0];
  const here = useMemo(() => plan(c, stage, delay), [c, stage, delay]);

  const summary = CONSIGNMENTS.map((x) => {
    const p = x.id === cid ? here : plan(x, stage, 0);
    return { x, p };
  });
  const all = summary.flatMap((s) => s.p.customers);
  const atRisk = all.filter((cu) => cu.status !== "ok").length;
  const slipping = all.filter((cu) => cu.status === "slip");
  const needsUpdate = here.customers.filter((cu) => cu.status !== "ok");
  const worst = [...here.customers].sort((a, b) => a.buffer - b.buffer)[0];
  const costly = slipping.some((s) => here.customers.some((cu) => cu.id === s.id)) ? 1 : 0;
  const waiting = delay > 0 && needsUpdate.length > 0 ? (sent ? 0 : needsUpdate.length + 1) + costly : 0;

  const pick = (p: (typeof PRESETS)[number]) => {
    setCid(p.c);
    setStage(p.stage);
    setDelay(p.delay);
  };

  return (
    <section className="kd" aria-label="Sample import desk">
      <div className="kd-top">
        <div className="kd-title">
          <span className="kd-dot" aria-hidden="true" />
          <strong>Import desk</strong>
          <span className="kd-sub">three sample consignments on the way</span>
        </div>
        <span className="kd-clock">Order day 0 is 12 Jan</span>
      </div>

      <dl className="kd-kpis">
        <div>
          <dt>Consignments on the way</dt>
          <dd>{CONSIGNMENTS.length}</dd>
        </div>
        <div>
          <dt>Customer deadlines</dt>
          <dd>{all.length}</dd>
        </div>
        <div className={atRisk ? "is-risk" : ""}>
          <dt>At risk (tight or slipping)</dt>
          <dd>{atRisk}</dd>
        </div>
        <div className={waiting ? "is-wait" : ""}>
          <dt>Waiting for your yes</dt>
          <dd>{waiting}</dd>
        </div>
      </dl>

      <fieldset className="kd-presets">
        <legend className="kd-label">Try a delay</legend>
        {PRESETS.map((p) => (
          <button
            key={p.label}
            type="button"
            className={`kd-chip${p.c === cid && p.stage === stage && p.delay === delay ? " is-on" : ""}`}
            onClick={() => pick(p)}
          >
            {p.label}
          </button>
        ))}
      </fieldset>

      <div className="kd-main">
        <div className="kd-left">
          <p className="kd-label">Consignment</p>
          <ul className="kd-cons">
            {summary.map(({ x, p }) => {
              const bad = p.customers.filter((cu) => cu.status !== "ok").length;
              return (
                <li key={x.id}>
                  <button type="button" className={`kd-con${x.id === cid ? " is-on" : ""}`} onClick={() => setCid(x.id)} aria-pressed={x.id === cid}>
                    <span className="kd-con-name">{x.name}</span>
                    <span className="kd-con-meta">
                      {x.route}, lands on site {dateOf(p.eta)}
                    </span>
                    <span className={`kd-pill ${bad ? "tone-risk" : "tone-ok"}`}>{bad ? `${bad} at risk` : "On track"}</span>
                  </button>
                </li>
              );
            })}
          </ul>

          <fieldset className="kd-stages">
            <legend className="kd-label">Where is it held?</legend>
            {STAGES.map((s, i) => (
              <button key={s} type="button" className={`kd-chip${i === stage ? " is-on" : ""}`} onClick={() => setStage(i)} aria-pressed={i === stage}>
                {s}
              </button>
            ))}
          </fieldset>

          <label className="kd-slide">
            <span>
              Delay <b>{days(delay)}</b>
            </span>
            <input type="range" min={0} max={21} step={1} value={delay} onChange={(e) => setDelay(Number(e.target.value))} aria-label="Days of delay" />
          </label>
        </div>

        <div className="kd-right">
          <ol className="kd-line" aria-label="Where the shipment is expected, stage by stage">
            {STAGES.map((s, i) => {
              const moved = here.ends[i] !== here.base[i];
              return (
                <li key={s} className={`kd-st${i === stage && delay > 0 ? " is-held" : ""}${moved ? " is-moved" : ""}`}>
                  <span className="kd-st-name">{s}</span>
                  <span className="kd-st-date">{dateOf(here.ends[i])}</span>
                  {moved ? <span className="kd-st-was">was {dateOf(here.base[i])}</span> : null}
                </li>
              );
            })}
          </ol>

          <ul className="kd-cust">
            {here.customers.map((cu) => (
              <li key={cu.id} className={`kd-cu tone-${cu.status}`}>
                <div>
                  <span className="kd-cu-name">{cu.name}</span>
                  <span className="kd-cu-meta">
                    Promised {dateOf(cu.deadline)}. Expected {dateOf(here.eta)}.
                  </span>
                </div>
                <span className="kd-cu-chip">
                  {cu.status === "slip" ? `Slips by ${days(-cu.buffer)}` : cu.status === "tight" ? `Tight, ${days(cu.buffer)} spare` : `On track, ${days(cu.buffer)} spare`}
                </span>
              </li>
            ))}
          </ul>

          {needsUpdate.length ? (
            <div className="kd-drafts">
              <p className="kd-label">Drafted by the desk</p>
              <ul className="kd-msgs">
                {needsUpdate.map((cu) => (
                  <li key={cu.id} className="kd-msg">
                    <span className="kd-msg-to">To the customer: {cu.name}</span>
                    <p>
                      {cu.status === "slip"
                        ? `Your order is held at ${STAGES[stage].toLowerCase()}. It is now expected on site on ${dateOf(here.eta)}, ${days(-cu.buffer)} after the date we promised (${dateOf(cu.deadline)}). We are working on options and will confirm by tomorrow.`
                        : `Your order is held at ${STAGES[stage].toLowerCase()}. It is still expected on site on ${dateOf(here.eta)}, ahead of your date of ${dateOf(cu.deadline)}, with ${days(cu.buffer)} to spare. We will tell you at once if that changes.`}
                    </p>
                  </li>
                ))}
                <li className="kd-msg">
                  <span className="kd-msg-to">To {WHO[stage]}</span>
                  <p>
                    {`${c.name} is showing ${days(delay)} behind at ${STAGES[stage].toLowerCase()}. Please confirm the earliest date and tell us what you need from us to get it moving.`}
                  </p>
                </li>
              </ul>

              <div className={`kd-ask${sent ? " is-done" : ""}`}>
                <div>
                  <p className="kd-ask-h">{sent ? "Sent. The updates are on their way." : "These go out when you say yes."}</p>
                  <p className="kd-ask-p">
                    {sent
                      ? "In real life each update goes from your own number, and the replies come back to the same desk."
                      : "Nothing reaches a customer or a supplier before you have seen it."}
                  </p>
                </div>
                <button type="button" className="kd-yes" onClick={() => setSentKey(sent ? "" : key)} aria-pressed={sent}>
                  {sent ? "Undo" : "Approve and send"}
                </button>
              </div>

              {costly && worst ? (
                <div className="kd-opts">
                  <p className="kd-label">Choices that cost money, for you to decide</p>
                  <ul>
                    <li>
                      <b>Split the order.</b> Send part of it on site first for {worst.name.toLowerCase()}, and the rest when the shipment lands.
                    </li>
                    <li>
                      <b>Air-freight a part.</b> The urgent units could land sooner, at extra freight cost.
                    </li>
                    <li>
                      <b>Agree a new date.</b> Move the promise to {dateOf(here.eta)} and say so before they ask.
                    </li>
                  </ul>
                  <p className="kd-opts-note">The desk recommends the first. It waits for your yes.</p>
                </div>
              ) : null}
            </div>
          ) : (
            <p className="kd-calm">All customer dates still hold. The desk has nothing to send.</p>
          )}
        </div>
      </div>
      <p className="kd-note">Sample data. Consignments, customers, dates and durations are made up for the demo.</p>
    </section>
  );
}
