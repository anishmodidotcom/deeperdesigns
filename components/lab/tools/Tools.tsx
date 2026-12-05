"use client";

import Link from "next/link";
import { type ReactNode, useId, useState } from "react";
import { trackLabAuditCTAClick } from "@/lib/meta-events";
import { type Currency, full } from "../money";
import { Tween } from "../motion";

// v41: ten small tools for the Systems Lab. Each one takes the owner's own
// numbers, runs one honest piece of arithmetic in the browser and shows the
// working. Nothing is sent anywhere; nothing is assumed except what the
// visitor sets. Money sliders run in rupees and show dirhams to a UAE
// visitor, in steps that read as round numbers in both.

type Tool = { id: string; title: string; q: string; render: (cur: Currency) => ReactNode };

export default function Tools({ currency = "INR" }: { currency?: Currency }) {
  return (
    <div className="tl">
      {TOOLS.map((t) => (
        <article key={t.id} className="tl-card" id={`tool-${t.id}`}>
          <h3>{t.title}</h3>
          <p className="tl-q">{t.q}</p>
          {t.render(currency)}
          <Link href="/audit" className="tl-cta" onClick={() => trackLabAuditCTAClick(`tool-${t.id}`, "audit")}>
            Work it out from your own books: free AI strategy audit
          </Link>
        </article>
      ))}
      <style>{CSS}</style>
    </div>
  );
}

// ---------- shared pieces ----------

function Slider({
  label,
  value,
  shown,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  shown: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  const id = useId();
  return (
    <div className="tl-ctl">
      <div className="tl-ctl-head">
        <label htmlFor={id}>{label}</label>
        <span>{shown}</span>
      </div>
      <input id={id} type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </div>
  );
}

function Answer({ value, format, label, tone }: { value: number; format: (n: number) => string; label: string; tone?: "bad" | "good" }) {
  return (
    <div className={`tl-ans${tone ? ` is-${tone}` : ""}`}>
      <span className="tl-ans-n">
        <Tween value={value} format={format} ms={500} />
      </span>
      <span className="tl-ans-l">{label}</span>
    </div>
  );
}

const pct = (n: number, d = 0) => `${n.toFixed(d)}%`;
const int = (n: number) => Math.round(n).toLocaleString("en-IN");

// ---------- the ten ----------

function Payback({ cur }: { cur: Currency }) {
  const [cost, setCost] = useState(480000);
  const [hours, setHours] = useState(20);
  const [rate, setRate] = useState(600);
  const yearly = hours * 52 * rate;
  const months = yearly > 0 ? cost / (yearly / 12) : 99;
  const within = months <= 12;
  return (
    <>
      <Slider label="What the system costs" value={cost} shown={full(cost, cur)} min={48000} max={1440000} step={24000} onChange={setCost} />
      <Slider label="Hours it saves a week" value={hours} shown={`${hours} h`} min={2} max={60} step={1} onChange={setHours} />
      <Slider label="Cost of an hour of that work" value={rate} shown={full(rate, cur)} min={240} max={3600} step={120} onChange={setRate} />
      <Answer value={Math.min(months, 99)} format={(n) => `${n.toFixed(1)} months`} label="to pay for itself" tone={within ? "good" : "bad"} />
      <div className="tl-months" aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={`m${i + 1}`} className={i + 1 >= months ? "is-paid" : ""} />
        ))}
      </div>
      <p className="tl-work">
        {full(yearly, cur)} of time back a year. {within ? `Paid back in month ${Math.ceil(months)}, then it is profit.` : "Not inside a year: build something smaller first."}
      </p>
    </>
  );
}

function Discount() {
  const [m, setM] = useState(30);
  const [d, setD] = useState(10);
  const ok = d < m;
  const extra = ok ? (d / (m - d)) * 100 : 0;
  return (
    <>
      <Slider label="Your gross margin" value={m} shown={pct(m)} min={5} max={70} step={1} onChange={setM} />
      <Slider label="Discount you give" value={d} shown={pct(d)} min={1} max={40} step={1} onChange={setD} />
      {ok ? (
        <Answer value={extra} format={(n) => `+${n.toFixed(0)}%`} label="more sales needed to earn the same profit" tone={extra > 30 ? "bad" : undefined} />
      ) : (
        <Answer value={0} format={() => "Never"} label="the discount is bigger than the margin" tone="bad" />
      )}
      <div className="tl-bar2" aria-hidden="true">
        <span style={{ width: "50%" }} />
        <span className="is-extra" style={{ width: `${Math.min(50, extra / 2)}%` }} />
      </div>
      <p className="tl-work">Working: discount ÷ (margin − discount). Every sale earns less, so you need more of them.</p>
    </>
  );
}

function PriceRise() {
  const [m, setM] = useState(30);
  const [p, setP] = useState(5);
  const lose = (p / (m + p)) * 100;
  return (
    <>
      <Slider label="Your gross margin" value={m} shown={pct(m)} min={5} max={70} step={1} onChange={setM} />
      <Slider label="Price rise" value={p} shown={pct(p)} min={1} max={25} step={1} onChange={setP} />
      <Answer value={lose} format={(n) => pct(n, 1)} label="of sales you could lose and still earn the same" tone="good" />
      <div className="tl-bar2" aria-hidden="true">
        <span style={{ width: `${100 - lose}%` }} />
      </div>
      <p className="tl-work">Working: rise ÷ (margin + rise). Most owners lose far fewer customers than this.</p>
    </>
  );
}

function LatePayers({ cur }: { cur: Currency }) {
  const [sales, setSales] = useState(3600000);
  const [late, setLate] = useState(20);
  const [rate, setRate] = useState(12);
  const stuck = (sales * late) / 30;
  const cost = stuck * (rate / 100);
  return (
    <>
      <Slider label="Credit sales a month" value={sales} shown={full(sales, cur)} min={240000} max={24000000} step={240000} onChange={setSales} />
      <Slider label="Days late, on average" value={late} shown={`${late} days`} min={0} max={90} step={1} onChange={setLate} />
      <Slider label="What borrowing costs you" value={rate} shown={`${rate}% a year`} min={6} max={24} step={0.5} onChange={setRate} />
      <Answer value={cost} format={(n) => full(n, cur)} label="a year, paying for money your customers hold" tone={cost > 0 ? "bad" : undefined} />
      <p className="tl-work">
        {full(stuck, cur)} sits with customers at any moment because of the delay. That is the money a collections agent goes after
        first.
      </p>
    </>
  );
}

function CashCycle() {
  const [dso, setDso] = useState(60);
  const [dio, setDio] = useState(45);
  const [dpo, setDpo] = useState(30);
  const ccc = dso + dio - dpo;
  const total = Math.max(dso + dio, dpo, 1);
  return (
    <>
      <Slider label="Days to get paid" value={dso} shown={`${dso} days`} min={0} max={150} step={1} onChange={setDso} />
      <Slider label="Days stock sits" value={dio} shown={`${dio} days`} min={0} max={150} step={1} onChange={setDio} />
      <Slider label="Days you take to pay suppliers" value={dpo} shown={`${dpo} days`} min={0} max={150} step={1} onChange={setDpo} />
      <Answer value={ccc} format={(n) => `${Math.round(n)} days`} label="your own money is tied up in every sale" tone={ccc > 60 ? "bad" : ccc <= 0 ? "good" : undefined} />
      <div className="tl-cycle" aria-hidden="true">
        <div>
          <span className="is-stock" style={{ width: `${(dio / total) * 100}%` }} />
          <span className="is-wait" style={{ width: `${(dso / total) * 100}%` }} />
        </div>
        <div>
          <span className="is-sup" style={{ width: `${(dpo / total) * 100}%` }} />
        </div>
      </div>
      <p className="tl-work">Stock days plus collection days, minus the days your suppliers wait. Every day off this is cash back.</p>
    </>
  );
}

function StockCover() {
  const [stock, setStock] = useState(1800);
  const [daily, setDaily] = useState(60);
  const [lead, setLead] = useState(21);
  const cover = daily > 0 ? stock / daily : 999;
  const orderIn = Math.floor(cover - lead);
  return (
    <>
      <Slider label="Units in stock" value={stock} shown={int(stock)} min={0} max={10000} step={50} onChange={setStock} />
      <Slider label="Units sold a day" value={daily} shown={int(daily)} min={1} max={500} step={1} onChange={setDaily} />
      <Slider label="Supplier lead time" value={lead} shown={`${lead} days`} min={1} max={90} step={1} onChange={setLead} />
      <Answer
        value={Math.max(0, orderIn)}
        format={(n) => (orderIn <= 0 ? "Order today" : `Order in ${Math.round(n)} days`)}
        label={`${Math.round(cover)} days of cover, ${lead} days to restock`}
        tone={orderIn <= 0 ? "bad" : orderIn < 7 ? undefined : "good"}
      />
      <div className="tl-cover" aria-hidden="true">
        <span style={{ width: `${Math.min(100, (cover / Math.max(cover, lead, 1)) * 100)}%` }} />
        <i style={{ left: `${Math.min(100, (lead / Math.max(cover, lead, 1)) * 100)}%` }} />
      </div>
      <p className="tl-work">{orderIn <= 0 ? `You run out ${Math.round(lead - cover)} days before a new order can arrive.` : "The marker is the lead time. Order before the bar reaches it."}</p>
    </>
  );
}

function MissedEnquiries({ cur }: { cur: Currency }) {
  const [n, setN] = useState(300);
  const [slow, setSlow] = useState(40);
  const [fast, setFast] = useState(20);
  const [late, setLate] = useState(8);
  const [order, setOrder] = useState(24000);
  const lost = n * (slow / 100) * Math.max(0, fast - late) / 100 * order;
  return (
    <>
      <Slider label="Enquiries a month" value={n} shown={int(n)} min={10} max={3000} step={10} onChange={setN} />
      <Slider label="Answered after an hour or more" value={slow} shown={pct(slow)} min={0} max={100} step={1} onChange={setSlow} />
      <Slider label="Your win rate when you answer fast" value={fast} shown={pct(fast)} min={1} max={60} step={1} onChange={setFast} />
      <Slider label="Your win rate when you answer late" value={late} shown={pct(late)} min={0} max={60} step={1} onChange={setLate} />
      <Slider label="Average order" value={order} shown={full(order, cur)} min={2400} max={480000} step={2400} onChange={setOrder} />
      <Answer value={lost} format={(nn) => full(nn, cur)} label="of orders lost a month to slow replies" tone={lost > 0 ? "bad" : undefined} />
      <p className="tl-work">Your own two win rates, not ours. If you do not know them, that is the first thing the system measures.</p>
    </>
  );
}

const TASKS = ["Typing data between systems", "Chasing payments", "Making quotes", "Building reports"];

function ManualHours({ cur }: { cur: Currency }) {
  const [h, setH] = useState([8, 5, 6, 4]);
  const [rate, setRate] = useState(480);
  const week = h.reduce((a, b) => a + b, 0);
  const yearH = week * 52;
  return (
    <>
      {TASKS.map((t, i) => (
        <Slider
          key={t}
          label={t}
          value={h[i]}
          shown={`${h[i]} h a week`}
          min={0}
          max={40}
          step={1}
          onChange={(v) => setH(h.map((x, j) => (j === i ? v : x)))}
        />
      ))}
      <Slider label="Cost of an hour" value={rate} shown={full(rate, cur)} min={240} max={3600} step={120} onChange={setRate} />
      <Answer value={yearH * rate} format={(n) => full(n, cur)} label={`a year, ${int(yearH)} hours of repeat work`} tone="bad" />
      <div className="tl-stack" aria-hidden="true">
        {h.map((x, i) => (
          <span key={TASKS[i]} style={{ width: `${week ? (x / week) * 100 : 0}%` }} className={`is-${i}`} />
        ))}
      </div>
    </>
  );
}

function LandedCost({ cur }: { cur: Currency }) {
  const pegged = cur === "AED";
  const [price, setPrice] = useState(12);
  const [freight, setFreight] = useState(1.4);
  const [duty, setDuty] = useState(cur === "INR" ? 10 : 5);
  const [fx, setFx] = useState(86.5);
  const rateFx = pegged ? 3.6725 : fx;
  const unit = (price + freight) * rateFx * (1 + duty / 100);
  const shocked = (price + freight * 1.25) * rateFx * (1 + duty / 100);
  const two = (n: number) => n.toLocaleString(pegged ? "en-US" : "en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const local = (n: number) => (pegged ? `AED ${two(n)}` : `₹${two(n)}`);
  return (
    <>
      <Slider label="Supplier price per unit" value={price} shown={`$${price.toFixed(2)}`} min={0.5} max={100} step={0.5} onChange={setPrice} />
      <Slider label="Freight per unit" value={freight} shown={`$${freight.toFixed(2)}`} min={0} max={20} step={0.1} onChange={setFreight} />
      <Slider label="Duty" value={duty} shown={pct(duty)} min={0} max={40} step={0.5} onChange={setDuty} />
      {!pegged && <Slider label="Rupees to the dollar" value={fx} shown={`₹${fx.toFixed(2)}`} min={78} max={95} step={0.25} onChange={setFx} />}
      <Answer value={unit} format={local} label="landed, per unit" />
      <p className="tl-work">
        If freight rises a quarter: {local(shocked)} a unit, {pct(((shocked - unit) / unit) * 100, 1)} more.
        {pegged ? " The dirham is pegged, so freight and duty are what move." : " Move the rupee to see the other risk."}
      </p>
    </>
  );
}

function Runway({ cur }: { cur: Currency }) {
  const [cash, setCash] = useState(6000000);
  const [costs, setCosts] = useState(1200000);
  const [profit, setProfit] = useState(960000);
  const net = profit - costs;
  const months = net >= 0 ? Infinity : cash / -net;
  const pts = Array.from({ length: 13 }, (_, i) => cash + net * i);
  const max = Math.max(...pts, 1);
  return (
    <>
      <Slider label="Cash in the bank" value={cash} shown={full(cash, cur)} min={240000} max={48000000} step={240000} onChange={setCash} />
      <Slider label="Fixed costs a month" value={costs} shown={full(costs, cur)} min={120000} max={12000000} step={120000} onChange={setCosts} />
      <Slider label="Gross profit a month" value={profit} shown={full(profit, cur)} min={0} max={12000000} step={120000} onChange={setProfit} />
      {Number.isFinite(months) ? (
        <Answer value={months} format={(n) => `${n.toFixed(1)} months`} label={`of cash at ${full(-net, cur)} a month going out`} tone={months < 6 ? "bad" : undefined} />
      ) : (
        <Answer value={net} format={(n) => `+${full(n, cur)}`} label="a month: the business funds itself" tone="good" />
      )}
      <svg className="tl-run" viewBox="0 0 240 48" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="47" x2="240" y2="47" />
        <polyline points={pts.map((v, i) => `${(i / 12) * 240},${47 - Math.max(0, v / max) * 44}`).join(" ")} />
      </svg>
      <p className="tl-work">The next twelve months at today&rsquo;s pace. A forecaster redraws this every night from the books.</p>
    </>
  );
}

const TOOLS: Tool[] = [
  { id: "payback", title: "When does a system pay for itself?", q: "What it costs against the hours it gives back.", render: (c) => <Payback cur={c} /> },
  { id: "late", title: "What late payers cost you", q: "Money your customers hold is money you borrow.", render: (c) => <LatePayers cur={c} /> },
  { id: "discount", title: "What a discount really costs", q: "How much more you must sell to stand still.", render: () => <Discount /> },
  { id: "price", title: "How many customers can a price rise lose?", q: "Before the rise earns you less, not more.", render: () => <PriceRise /> },
  { id: "cycle", title: "How long is your money tied up?", q: "From paying for stock to being paid for it.", render: () => <CashCycle /> },
  { id: "stock", title: "When should you reorder?", q: "Stock on hand against the supplier's lead time.", render: () => <StockCover /> },
  { id: "enquiries", title: "What slow replies cost", q: "Enquiries answered late, at your own win rates.", render: (c) => <MissedEnquiries cur={c} /> },
  { id: "hours", title: "The repeat work, added up", q: "The hours a week nobody counts.", render: (c) => <ManualHours cur={c} /> },
  { id: "landed", title: "What an import really costs you", q: "Price, freight, duty and the exchange rate.", render: (c) => <LandedCost cur={c} /> },
  { id: "runway", title: "How many months of cash?", q: "Cash, fixed costs and what each month earns.", render: (c) => <Runway cur={c} /> },
];

const CSS = `
.tl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
@media (max-width: 760px) { .tl { grid-template-columns: 1fr; } }
.tl-card { border: 1px solid var(--border); border-radius: 14px; background: var(--bg-elev); padding: 20px 20px 18px; display: flex; flex-direction: column; gap: 14px; }
.tl-card h3 { font-size: 18px; font-weight: 500; letter-spacing: -0.01em; line-height: 1.25; margin: 0; }
.tl-q { font-size: 14px; color: var(--fg-muted); margin: -8px 0 2px; line-height: 1.45; }
.tl-ctl { display: flex; flex-direction: column; gap: 4px; }
.tl-ctl-head { display: flex; justify-content: space-between; gap: 12px; font-size: 13px; }
.tl-ctl-head label { color: var(--fg-muted); }
.tl-ctl-head span { font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 12px; color: var(--fg); white-space: nowrap; }
.tl-ctl input { width: 100%; accent-color: var(--accent); height: 22px; margin: 0; cursor: pointer; }
.tl-ans { display: flex; flex-direction: column; gap: 2px; padding-top: 12px; border-top: 1px solid var(--border); margin-top: 4px; }
.tl-ans-n { font-size: 30px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.05; }
.tl-ans-l { font-size: 13px; color: var(--fg-muted); }
.tl-ans.is-bad .tl-ans-n { color: #F2A3A6; }
.tl-ans.is-good .tl-ans-n { color: #7DD3C7; }
.tl-work { font-size: 12.5px; line-height: 1.5; color: var(--fg-dim); margin: 0; }
.tl-cta { margin-top: auto; padding-top: 6px; font-size: 13px; color: var(--accent); }
.tl-cta:hover { text-decoration: underline; text-underline-offset: 3px; }

.tl-months { display: grid; grid-template-columns: repeat(12, 1fr); gap: 3px; }
.tl-months i { height: 10px; border-radius: 2px; background: var(--border-strong); transition: background 300ms; }
.tl-months i.is-paid { background: #77FCBB; }
.tl-bar2 { height: 8px; border-radius: 4px; background: var(--border); display: flex; overflow: hidden; }
.tl-bar2 span { display: block; height: 100%; background: var(--fg-dim); transition: width 400ms cubic-bezier(.16,1,.3,1); }
.tl-bar2 span.is-extra { background: #E5484D; }
.tl-cycle { display: flex; flex-direction: column; gap: 4px; }
.tl-cycle > div { display: flex; height: 8px; gap: 2px; }
.tl-cycle span { display: block; height: 100%; border-radius: 2px; transition: width 400ms cubic-bezier(.16,1,.3,1); }
.tl-cycle .is-stock { background: #FF6D31; }
.tl-cycle .is-wait { background: #E5484D; }
.tl-cycle .is-sup { background: #77FCBB; }
.tl-cover { position: relative; height: 8px; border-radius: 4px; background: var(--border); }
.tl-cover span { display: block; height: 100%; border-radius: 4px; background: var(--accent); transition: width 400ms cubic-bezier(.16,1,.3,1); }
.tl-cover i { position: absolute; top: -4px; width: 2px; height: 16px; background: var(--fg); transform: translateX(-1px); transition: left 400ms cubic-bezier(.16,1,.3,1); }
.tl-stack { display: flex; height: 8px; gap: 2px; }
.tl-stack span { height: 100%; border-radius: 2px; transition: width 400ms cubic-bezier(.16,1,.3,1); }
.tl-stack .is-0 { background: #00BFFF; }
.tl-stack .is-1 { background: #E5484D; }
.tl-stack .is-2 { background: #FF6D31; }
.tl-stack .is-3 { background: #77FCBB; }
.tl-run { width: 100%; height: 48px; display: block; }
.tl-run line { stroke: var(--border-strong); stroke-width: 1; vector-effect: non-scaling-stroke; }
.tl-run polyline { fill: none; stroke: var(--accent); stroke-width: 2; vector-effect: non-scaling-stroke; }
`;
