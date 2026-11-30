"use client";

import { useId, useMemo, useState } from "react";

// Lead demo, Gopal's 56: two "try it" pieces on sample data.
//   1. A franchise enquiry is scored on capital, region and experience,
//      routed, and given a follow-up plan. A priority master franchise
//      lead stops at the founder's approval before the call is booked.
//   2. An outlet map: every outlet's day at a glance, one flagged.
// The scoring rules, open regions, outlets and figures are illustrative,
// not Gopal's 56's.

type Model = "master" | "unit";

const REGIONS = [
  { id: "pb", label: "Punjab", open: true, intl: false },
  { id: "rj", label: "Rajasthan", open: true, intl: false },
  { id: "gj", label: "Gujarat", open: true, intl: false },
  { id: "mh", label: "Maharashtra", open: false, intl: false },
  { id: "dl", label: "Delhi NCR", open: false, intl: false },
  { id: "us", label: "United States", open: true, intl: true },
  { id: "ca", label: "Canada", open: true, intl: true },
];

const EXPERIENCE = [
  { id: "none", label: "New to business", pts: 0 },
  { id: "retail", label: "Retail, any category", pts: 12 },
  { id: "fnb", label: "Runs an F&B outlet", pts: 22 },
  { id: "multi", label: "Runs several F&B outlets", pts: 30 },
];

// Sample capital bands, in lakh rupees.
const NEED = { master: 150, unit: 25 };

function score(model: Model, capital: number, regionId: string, expId: string) {
  const region = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];
  const exp = EXPERIENCE.find((e) => e.id === expId) ?? EXPERIENCE[0];
  const need = NEED[model];
  const capPts = Math.round(Math.max(0, Math.min(1, capital / need)) * 45);
  const regionPts = model === "unit" ? 20 : region.open ? 25 : 5;
  const total = Math.min(100, capPts + regionPts + exp.pts);
  const reasons: string[] = [];
  reasons.push(
    capital >= need
      ? `Capital covers the sample ${model === "master" ? "master" : "unit"} band of ₹${need} lakh`
      : `Capital is ₹${need - capital} lakh short of the sample band`,
  );
  if (model === "master")
    reasons.push(region.open ? `${region.label} is open for a master franchise` : `${region.label} already has a master franchise`);
  reasons.push(exp.pts >= 22 ? "Has run food outlets before" : exp.pts > 0 ? "Retail experience, new to food" : "New to business");
  const grade = total >= 75 ? "priority" : total >= 50 ? "nurture" : "nofit";
  const route = region.intl
    ? "The international desk"
    : model === "master" && !region.open
      ? `The ${region.label} master franchisee, as a unit lead`
      : model === "master"
        ? "The franchise head"
        : `The ${region.label} franchise team`;
  return { total, grade, reasons, route, region, model };
}

const PLANS = {
  priority: [
    "Now: brochure and the state plan on WhatsApp, in the founder's voice",
    "Within the hour: a call slot offered, once the founder approves",
    "Day 3: site and capital checklist",
    "Day 7: tasting visit booked",
  ],
  nurture: [
    "Now: brochure on WhatsApp and email",
    "Day 3: answers to the questions people in this band usually ask",
    "Day 10: a unit franchise option, if the master band is out of reach",
    "Day 30: check-in, then quiet",
  ],
  nofit: [
    "Now: a polite note with what the model needs",
    "Kept on file. No calls from the team.",
  ],
};

export function Enquiry() {
  const uid = useId();
  const [model, setModel] = useState<Model>("master");
  const [capital, setCapital] = useState(180);
  const [region, setRegion] = useState("rj");
  const [exp, setExp] = useState("fnb");
  const [approved, setApproved] = useState(false);
  const r = useMemo(() => score(model, capital, region, exp), [model, capital, region, exp]);
  const needsApproval = r.grade === "priority" && r.model === "master" && !approved;
  const touch = () => setApproved(false);

  return (
    <div className="fq">
      <div className="fq-form">
        <fieldset className="fq-seg">
          <legend>Looking for</legend>
          {(["master", "unit"] as Model[]).map((m) => (
            <button
              key={m}
              type="button"
              className={m === model ? "gp-seg is-on" : "gp-seg"}
              aria-pressed={m === model}
              onClick={() => {
                setModel(m);
                touch();
              }}
            >
              {m === "master" ? "Master franchise, a whole state" : "One outlet"}
            </button>
          ))}
        </fieldset>
        <div className="fq-field">
          <label htmlFor={`${uid}-cap`}>Capital available: ₹{capital} lakh</label>
          <input
            id={`${uid}-cap`}
            type="range"
            min={10}
            max={300}
            step={5}
            value={capital}
            onChange={(e) => {
              setCapital(Number(e.target.value));
              touch();
            }}
          />
        </div>
        <div className="fq-field">
          <label htmlFor={`${uid}-reg`}>Region</label>
          <select
            id={`${uid}-reg`}
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              touch();
            }}
          >
            {REGIONS.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </div>
        <div className="fq-field">
          <label htmlFor={`${uid}-exp`}>Experience</label>
          <select
            id={`${uid}-exp`}
            value={exp}
            onChange={(e) => {
              setExp(e.target.value);
              touch();
            }}
          >
            {EXPERIENCE.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </div>
        <p className="fq-note">Sample criteria and open regions, for the demo only.</p>
      </div>

      <div className={`fq-card g-${r.grade}`} aria-live="polite">
        <div className="fq-score">
          <span className="fq-num">{r.total}</span>
          <span className="fq-of">/ 100</span>
          <span className="fq-grade">
            {r.grade === "priority" ? "Priority" : r.grade === "nurture" ? "Nurture" : "Not a fit yet"}
          </span>
        </div>
        <ul className="fq-reasons">
          {r.reasons.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <p className="fq-route">
          <span>Routed to</span> {r.route}
        </p>
        <ol className="fq-plan">
          {PLANS[r.grade as keyof typeof PLANS].map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ol>
        {needsApproval ? (
          <div className="fq-hold">
            <p>A priority master franchise lead. The call is booked once the founder approves the shortlist.</p>
            <button type="button" className="fq-approve" onClick={() => setApproved(true)}>
              Approve for a call
            </button>
          </div>
        ) : r.grade === "priority" && r.model === "master" ? (
          <p className="fq-ok">Approved. A call slot has gone out on WhatsApp.</p>
        ) : null}
      </div>
    </div>
  );
}

// ---- Outlet map ----------------------------------------------------------

type Outlet = { id: string; name: string; x: number; y: number; area: "in" | "na"; sales: number; waste: number; stockDays: number };

// Positions are schematic, not geographic.
const OUTLETS: Outlet[] = [
  { id: "d1", name: "Delhi, outlet 1", x: 118, y: 64, area: "in", sales: 100, waste: 3.1, stockDays: 6 },
  { id: "d2", name: "Delhi, outlet 2", x: 150, y: 78, area: "in", sales: 92, waste: 2.8, stockDays: 7 },
  { id: "d3", name: "Gurugram", x: 104, y: 100, area: "in", sales: 88, waste: 3.4, stockDays: 6 },
  { id: "n1", name: "Noida", x: 170, y: 104, area: "in", sales: 81, waste: 9.6, stockDays: 13 },
  { id: "c1", name: "Chandigarh", x: 96, y: 30, area: "in", sales: 76, waste: 3.0, stockDays: 8 },
  { id: "j1", name: "Jaipur", x: 70, y: 140, area: "in", sales: 84, waste: 2.6, stockDays: 7 },
  { id: "m1", name: "Mumbai", x: 56, y: 214, area: "in", sales: 95, waste: 3.3, stockDays: 6 },
  { id: "us1", name: "California, outlet 1", x: 56, y: 116, area: "na", sales: 90, waste: 2.9, stockDays: 9 },
  { id: "us2", name: "California, outlet 2", x: 78, y: 150, area: "na", sales: 83, waste: 3.2, stockDays: 10 },
  { id: "ca1", name: "Ontario", x: 206, y: 62, area: "na", sales: 87, waste: 2.7, stockDays: 9 },
];

const FLAG = "n1";

export function OutletMap() {
  const [pick, setPick] = useState<string>(FLAG);
  const o = OUTLETS.find((x) => x.id === pick) ?? OUTLETS[0];
  const flagged = o.id === FLAG;

  const panel = (area: "in" | "na", title: string) => (
    <div className="om-panel">
      <p className="om-title">{title}</p>
      <svg viewBox="0 0 260 260" className="om-svg">
        <title>{`${title} outlets`}</title>
        <defs>
          <pattern id={`om-dots-${area}`} width="12" height="12" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1" className="om-grid" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="260" height="260" rx="16" fill={`url(#om-dots-${area})`} />
        {OUTLETS.filter((x) => x.area === area).map((x) => {
          const isFlag = x.id === FLAG;
          const on = x.id === pick;
          return (
            <g key={x.id} transform={`translate(${x.x} ${x.y})`}>
              {isFlag ? <circle r="16" className="om-pulse" /> : null}
              <circle r={on ? 9 : 7} className={isFlag ? "om-dot om-flag" : "om-dot"} />
              {on ? (
                <text x={x.x > 170 ? -14 : 14} y="4" textAnchor={x.x > 170 ? "end" : "start"} className="om-label">
                  {x.name}
                </text>
              ) : null}
              <foreignObject x="-14" y="-14" width="28" height="28">
                <button
                  type="button"
                  className="om-hit"
                  aria-label={`${x.name}${isFlag ? ", flagged" : ""}`}
                  aria-pressed={on}
                  onClick={() => setPick(x.id)}
                />
              </foreignObject>
            </g>
          );
        })}
      </svg>
    </div>
  );

  return (
    <div className="om">
      <div className="om-panels">
        {panel("in", "India")}
        {panel("na", "North America")}
      </div>
      <div className={flagged ? "om-card is-flag" : "om-card"} aria-live="polite">
        <p className="om-name">{o.name}</p>
        <dl className="om-stats">
          <div>
            <dt>Sales today, index</dt>
            <dd>{o.sales}</dd>
          </div>
          <div>
            <dt>Wastage</dt>
            <dd>{o.waste}%</dd>
          </div>
          <div>
            <dt>Stock cover</dt>
            <dd>{o.stockDays} days</dd>
          </div>
        </dl>
        <p className="om-line">
          {flagged
            ? "Flagged: wastage three times the network's level and stock for nearly two weeks. Likely over-ordering after a slow week. The franchise manager gets the outlet's numbers and a smaller next order to approve."
            : "Within the network's range today. Nothing for anyone to do."}
        </p>
      </div>
    </div>
  );
}
