"use client";

import { useId, useMemo, useState } from "react";

// Lead demo, Jewel Casa: two "try it" pieces on sample data.
//   1. Live rate billing: weight, purity, making charge and a discount
//      become a bill at a sample gold rate, with GST worked out. A making
//      discount above the owner's limit stops for approval.
//   2. Catalogue search that reads the way customers ask, over a small set
//      of sample pieces.
// Nothing here is Jewel Casa's stock, rate or pricing.

const PURITY = [
  { id: "24", label: "24K", factor: 0.999 },
  { id: "22", label: "22K", factor: 0.916 },
  { id: "18", label: "18K", factor: 0.75 },
  { id: "14", label: "14K", factor: 0.585 },
];

const PIECES = [
  { id: "temple", label: "Temple necklace", weight: 38.5, purity: "22", making: 14, stones: 0 },
  { id: "bangles", label: "Pair of bangles", weight: 24, purity: "22", making: 10, stones: 0 },
  { id: "ring", label: "Diamond ring", weight: 4.2, purity: "18", making: 18, stones: 42000 },
];

const GST = 3;
const DISCOUNT_LIMIT = 25;

const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

export function Billing() {
  const uid = useId();
  const [rate, setRate] = useState(12500);
  const [piece, setPiece] = useState(PIECES[0].id);
  const [weight, setWeight] = useState(PIECES[0].weight);
  const [purity, setPurity] = useState(PIECES[0].purity);
  const [making, setMaking] = useState(PIECES[0].making);
  const [stones, setStones] = useState(PIECES[0].stones);
  const [discount, setDiscount] = useState(0);
  const [approved, setApproved] = useState(false);

  const p = PURITY.find((x) => x.id === purity) ?? PURITY[1];
  const bill = useMemo(() => {
    const gold = weight * rate * p.factor;
    const makingAmt = gold * (making / 100);
    const disc = makingAmt * (discount / 100);
    const taxable = gold + makingAmt - disc + stones;
    const gst = taxable * (GST / 100);
    return { gold, makingAmt, disc, taxable, gst, total: taxable + gst };
  }, [weight, rate, p, making, discount, stones]);

  const needsApproval = discount > DISCOUNT_LIMIT && !approved;

  const pick = (id: string) => {
    const x = PIECES.find((q) => q.id === id);
    if (!x) return;
    setPiece(id);
    setWeight(x.weight);
    setPurity(x.purity);
    setMaking(x.making);
    setStones(x.stones);
    setDiscount(0);
    setApproved(false);
  };

  return (
    <div className="bl">
      <fieldset className="jc-pick">
        <legend className="jc-label">Start from a piece (sample)</legend>
        {PIECES.map((x) => (
          <button
            key={x.id}
            type="button"
            className={x.id === piece ? "jc-chip is-on" : "jc-chip"}
            aria-pressed={x.id === piece}
            onClick={() => pick(x.id)}
          >
            {x.label}
          </button>
        ))}
      </fieldset>

      <div className="bl-grid">
        <div className="bl-form">
          <Field id={`${uid}-rate`} label="Gold rate, 24K, per gram" note="Sample rate, not today's">
            <input
              id={`${uid}-rate`}
              type="number"
              inputMode="numeric"
              min={5000}
              max={30000}
              step={50}
              value={rate}
              onChange={(e) => setRate(Math.max(0, Number(e.target.value)))}
            />
          </Field>
          <Field id={`${uid}-w`} label="Weight, grams">
            <input
              id={`${uid}-w`}
              type="number"
              inputMode="decimal"
              min={0.1}
              max={500}
              step={0.1}
              value={weight}
              onChange={(e) => setWeight(Math.max(0, Number(e.target.value)))}
            />
          </Field>
          <fieldset className="bl-purity">
            <legend>Purity</legend>
            {PURITY.map((x) => (
              <button
                key={x.id}
                type="button"
                className={x.id === purity ? "jc-seg is-on" : "jc-seg"}
                aria-pressed={x.id === purity}
                onClick={() => setPurity(x.id)}
              >
                {x.label}
              </button>
            ))}
          </fieldset>
          <Field id={`${uid}-m`} label={`Making charge, ${making}% of gold value`}>
            <input
              id={`${uid}-m`}
              type="range"
              min={4}
              max={25}
              step={1}
              value={making}
              onChange={(e) => setMaking(Number(e.target.value))}
            />
          </Field>
          <Field id={`${uid}-d`} label={`Discount on making, ${discount}%`} note={`Up to ${DISCOUNT_LIMIT}% at the counter; above that, the owner approves`}>
            <input
              id={`${uid}-d`}
              type="range"
              min={0}
              max={50}
              step={5}
              value={discount}
              onChange={(e) => {
                setDiscount(Number(e.target.value));
                setApproved(false);
              }}
            />
          </Field>
        </div>

        <div className={needsApproval ? "bl-slip is-hold" : "bl-slip"} aria-live="polite">
          <p className="bl-slip-head">
            <span>Estimate</span>
            <span>Rate locked till 6 pm (sample)</span>
          </p>
          <dl className="bl-lines">
            <div>
              <dt>
                Gold, {weight} g at {p.label}
              </dt>
              <dd>{rupees(bill.gold)}</dd>
            </div>
            <div>
              <dt>Making, {making}%</dt>
              <dd>{rupees(bill.makingAmt)}</dd>
            </div>
            {discount > 0 ? (
              <div>
                <dt>Discount on making, {discount}%</dt>
                <dd>-{rupees(bill.disc)}</dd>
              </div>
            ) : null}
            {stones > 0 ? (
              <div>
                <dt>Stones, certified (sample)</dt>
                <dd>{rupees(stones)}</dd>
              </div>
            ) : null}
            <div>
              <dt>GST, {GST}%</dt>
              <dd>{rupees(bill.gst)}</dd>
            </div>
          </dl>
          <p className="bl-total">
            <span>Total</span>
            <span>{rupees(bill.total)}</span>
          </p>
          {needsApproval ? (
            <div className="bl-hold">
              <p>
                A {discount}% discount on making is above the {DISCOUNT_LIMIT}% counter limit. The bill waits for the
                owner.
              </p>
              <button type="button" className="bl-approve" onClick={() => setApproved(true)}>
                Approve as owner
              </button>
            </div>
          ) : (
            <p className="bl-ready">
              {approved ? "Approved by the owner. " : ""}Ready to bill. The same numbers go to the invoice and the stock
              register.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ id, label, note, children }: { id: string; label: string; note?: string; children: React.ReactNode }) {
  return (
    <div className="bl-field">
      <label htmlFor={id}>{label}</label>
      {children}
      {note ? <p className="bl-note">{note}</p> : null}
    </div>
  );
}

// ---- Catalogue search ----------------------------------------------------

type Item = {
  id: string;
  name: string;
  type: "necklace" | "earrings" | "bangles" | "ring" | "pendant" | "chain";
  style: string[];
  occasion: string[];
  grams: number;
  metal: string;
};

const ITEMS: Item[] = [
  { id: "n1", name: "Temple necklace, Lakshmi motif", type: "necklace", style: ["temple", "antique"], occasion: ["wedding", "festive"], grams: 26, metal: "22K gold" },
  { id: "n2", name: "Temple haar, long", type: "necklace", style: ["temple", "antique"], occasion: ["wedding", "bridal"], grams: 68, metal: "22K gold" },
  { id: "n3", name: "Kundan choker", type: "necklace", style: ["kundan", "polki"], occasion: ["wedding", "bridal"], grams: 44, metal: "22K gold" },
  { id: "n4", name: "Floral necklace, everyday", type: "necklace", style: ["floral", "minimal"], occasion: ["daily", "office"], grams: 12, metal: "18K gold" },
  { id: "e1", name: "Temple jhumkas", type: "earrings", style: ["temple", "antique"], occasion: ["wedding", "festive"], grams: 14, metal: "22K gold" },
  { id: "e2", name: "Diamond studs", type: "earrings", style: ["diamond", "minimal"], occasion: ["daily", "gift"], grams: 3, metal: "18K gold" },
  { id: "e3", name: "Polki chandbalis", type: "earrings", style: ["polki", "kundan"], occasion: ["wedding", "festive"], grams: 22, metal: "22K gold" },
  { id: "b1", name: "Antique kadas, pair", type: "bangles", style: ["antique", "temple"], occasion: ["wedding", "festive"], grams: 46, metal: "22K gold" },
  { id: "b2", name: "Light bangles, set of four", type: "bangles", style: ["minimal"], occasion: ["daily", "gift"], grams: 18, metal: "22K gold" },
  { id: "r1", name: "Solitaire ring", type: "ring", style: ["diamond", "minimal"], occasion: ["engagement", "gift"], grams: 3.8, metal: "18K gold" },
  { id: "r2", name: "Temple ring, coin motif", type: "ring", style: ["temple", "antique"], occasion: ["festive", "gift"], grams: 6, metal: "22K gold" },
  { id: "p1", name: "Diamond pendant, small", type: "pendant", style: ["diamond", "minimal"], occasion: ["gift", "daily"], grams: 2.6, metal: "18K gold" },
  { id: "c1", name: "Rope chain", type: "chain", style: ["minimal"], occasion: ["daily", "gift"], grams: 10, metal: "22K gold" },
  { id: "n5", name: "Diamond necklace, fine", type: "necklace", style: ["diamond"], occasion: ["engagement", "party"], grams: 16, metal: "18K gold" },
];

const TYPE_WORDS: Record<Item["type"], RegExp> = {
  necklace: /necklace|haar|choker|neck/i,
  earrings: /earring|jhumk|stud|chandbali|ear/i,
  bangles: /bangle|kada|bracelet/i,
  ring: /\bring/i,
  pendant: /pendant|locket/i,
  chain: /chain/i,
};
const STYLE_WORDS = ["temple", "antique", "kundan", "polki", "diamond", "floral", "minimal"];
const OCCASION_WORDS: Record<string, RegExp> = {
  wedding: /wedding|shaadi|marriage|sangeet|bridal|reception/i,
  bridal: /bride|bridal/i,
  festive: /festive|festival|diwali|puja|pooja/i,
  daily: /daily|everyday|office|work/i,
  gift: /gift|present|anniversary|birthday/i,
  engagement: /engagement|proposal/i,
  party: /party|cocktail/i,
};

function search(q: string) {
  const want = {
    type: (Object.keys(TYPE_WORDS) as Item["type"][]).filter((t) => TYPE_WORDS[t].test(q)),
    style: STYLE_WORDS.filter((s) => new RegExp(s, "i").test(q) || (s === "minimal" && /simple|minimal|sleek/i.test(q))),
    occasion: Object.keys(OCCASION_WORDS).filter((o) => OCCASION_WORDS[o].test(q)),
    light: /light|lightweight|not heavy|delicate|small/i.test(q),
    heavy: /heavy|grand|statement|big/i.test(q),
  };
  const scored = ITEMS.map((it) => {
    let score = 0;
    const why: string[] = [];
    if (want.type.length) {
      if (want.type.includes(it.type)) {
        score += 3;
        why.push(it.type);
      } else return { it, score: -1, why };
    }
    for (const s of want.style)
      if (it.style.includes(s)) {
        score += 2;
        why.push(`${s} work`);
      }
    for (const o of want.occasion)
      if (it.occasion.includes(o)) {
        score += 2;
        why.push(o);
      }
    if (want.light) {
      if (it.grams <= 30) {
        score += 2;
        why.push(`light, ${it.grams} g`);
      } else score -= 2;
    }
    if (want.heavy && it.grams >= 40) {
      score += 2;
      why.push(`statement, ${it.grams} g`);
    }
    return { it, score, why };
  })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.it.grams - b.it.grams);
  return { want, results: scored.slice(0, 4) };
}

const EXAMPLES = [
  "a light temple necklace for a wedding",
  "simple diamond earrings as a gift",
  "heavy bangles for the bride",
  "something for daily office wear",
];

export function Search() {
  const [q, setQ] = useState(EXAMPLES[0]);
  const [ran, setRan] = useState(EXAMPLES[0]);
  const { want, results } = useMemo(() => search(ran), [ran]);
  const understood = [
    ...want.type,
    ...want.style.map((s) => `${s} work`),
    ...want.occasion,
    ...(want.light ? ["light"] : []),
    ...(want.heavy ? ["statement"] : []),
  ];

  return (
    <div className="sr">
      <form
        className="sr-form"
        onSubmit={(e) => {
          e.preventDefault();
          setRan(q);
        }}
      >
        <label htmlFor="sr-q" className="jc-label">
          Ask the way a customer would
        </label>
        <div className="sr-row">
          <input id="sr-q" className="sr-input" value={q} maxLength={90} onChange={(e) => setQ(e.target.value)} autoComplete="off" />
          <button type="submit" className="sr-go">
            Search
          </button>
        </div>
      </form>
      <div className="sr-examples">
        {EXAMPLES.map((x) => (
          <button
            key={x}
            type="button"
            className="jc-chip jc-chip-s"
            onClick={() => {
              setQ(x);
              setRan(x);
            }}
          >
            {x}
          </button>
        ))}
      </div>
      <p className="sr-understood" aria-live="polite">
        {understood.length ? `Understood: ${understood.join(", ")}.` : "Nothing recognised yet. Try a piece, a style or an occasion."}
      </p>
      <ul className="sr-results">
        {results.map(({ it, why }) => (
          <li key={it.id}>
            <span className="sr-glyph" aria-hidden="true">
              {GLYPH[it.type]}
            </span>
            <div>
              <p className="sr-name">{it.name}</p>
              <p className="sr-meta">
                {it.metal}, {it.grams} g
              </p>
              <p className="sr-why">Matched on {why.join(", ")}</p>
            </div>
          </li>
        ))}
        {results.length === 0 ? <li className="sr-empty">No sample piece matches that. The real catalogue has thousands.</li> : null}
      </ul>
    </div>
  );
}

const GLYPH: Record<Item["type"], React.ReactNode> = {
  necklace: (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M6 8c2 14 8 20 14 20s12-6 14-20" />
      <circle cx="20" cy="31" r="3.5" />
    </svg>
  ),
  earrings: (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="13" cy="9" r="2" />
      <path d="M13 11v6M8 25a5 5 0 0 0 10 0l-5-8z" />
      <circle cx="27" cy="9" r="2" />
      <path d="M27 11v6M22 25a5 5 0 0 0 10 0l-5-8z" />
    </svg>
  ),
  bangles: (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <ellipse cx="16" cy="20" rx="9" ry="11" />
      <ellipse cx="24" cy="20" rx="9" ry="11" />
    </svg>
  ),
  ring: (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="20" cy="25" r="9" />
      <path d="M15 12l5-6 5 6-5 4z" />
    </svg>
  ),
  pendant: (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M8 6c3 8 7 12 12 12s9-4 12-12" />
      <path d="M20 18l-5 7 5 8 5-8z" />
    </svg>
  ),
  chain: (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M6 10c4 16 10 22 14 22s10-6 14-22" strokeDasharray="3 2" />
    </svg>
  ),
};
