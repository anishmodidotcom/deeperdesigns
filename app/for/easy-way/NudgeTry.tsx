"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Lead demo, Easy Way: the "try it". A shopper does something on the store
// (looks and leaves, leaves at the cart, or buys). The system decides
// whether a WhatsApp message is due, drafts it, times it to her, and holds
// any offer for the founder's yes.
//
// Pack prices are the ones listed on the brand's own site on 5 Dec 2026.
// Everything else is sample data: names, days, the timing rules and the
// offer. Nothing is sent anywhere.

type Did = "cart" | "bought" | "looked";
type Packs = 1 | 2 | 3 | 5;

type Shopper = {
  name: string;
  did: Did;
  packs: Packs;
  days: number;
  orders: number;
};

const PRESETS: { label: string; s: Shopper }[] = [
  { label: "Riya left a 1-pack at the cart today", s: { name: "Riya", did: "cart", packs: 1, days: 0, orders: 0 } },
  { label: "Sneha bought a 1-pack 24 days ago, her first order", s: { name: "Sneha", did: "bought", packs: 1, days: 24, orders: 1 } },
  { label: "Aditi bought a 3-pack 75 days ago, her third order", s: { name: "Aditi", did: "bought", packs: 3, days: 75, orders: 3 } },
  { label: "Meera bought a 1-pack 90 days ago and has gone quiet", s: { name: "Meera", did: "bought", packs: 1, days: 90, orders: 1 } },
  { label: "A visitor looked at the 3-pack twice and left", s: { name: "Visitor", did: "looked", packs: 3, days: 0, orders: 0 } },
];

const DID: Record<Did, string> = {
  cart: "Left at the cart",
  bought: "Bought",
  looked: "Looked and left",
};

// Listed on the brand's site on 5 Dec 2026.
const PRICE: Record<Packs, number> = { 1: 222, 2: 400, 3: 549, 5: 799 };
// Sample rule: the day a reorder prompt goes, counted from the order.
const DUE: Record<Packs, number> = { 1: 24, 2: 49, 3: 75, 5: 125 };
// Sample rule: this many days past the prompt with no order is "quiet".
const QUIET = 60;

const pack = (p: Packs) => `${p}-pack`;
const perPack = (p: Packs) => Math.round(PRICE[p] / p);

type Route = "none" | "cart" | "planned" | "reorder" | "winback";

type Result = {
  route: Route;
  when: string;
  message: string | null;
  // The step index at which the drafted message appears on the slip.
  showAt: number;
};

function assess(s: Shopper): Result {
  if (s.did === "looked") return { route: "none", when: "No message", message: null, showAt: 99 };
  if (s.did === "cart") {
    return {
      route: "cart",
      when: s.days <= 1 ? "Within the hour" : "One reminder, today",
      message: `Hi ${s.name}, your Easy Way ${pack(s.packs)} is still in your cart. Shipping is free on prepaid orders. Finish your order here: [link]`,
      showAt: 2,
    };
  }
  const due = DUE[s.packs];
  if (s.days < due) {
    return {
      route: "planned",
      when: `In ${due - s.days} day${due - s.days === 1 ? "" : "s"}`,
      message: `Hi ${s.name}, your Easy Way ${pack(s.packs)} should be running low about now. Reorder the same in one tap: [link]`,
      showAt: 3,
    };
  }
  if (s.days >= due + QUIET) {
    return {
      route: "winback",
      when: "After your yes",
      message: `Hi ${s.name}, it has been a while since your Easy Way ${pack(s.packs)}. If you would like to try us again, here is ₹50 off your next order: [link]. Reply STOP and we will not message again.`,
      showAt: 4,
    };
  }
  const upgrade =
    s.packs === 1
      ? ` A 3-pack works out to ₹${perPack(3)} a pack instead of ₹${perPack(1)}.`
      : s.packs < 5
        ? ` A 5-pack works out to ₹${perPack(5)} a pack instead of ₹${perPack(s.packs)}.`
        : "";
  return {
    route: "reorder",
    when: "Today",
    message: `Hi ${s.name}, your Easy Way ${pack(s.packs)} should be running low about now. Reorder the same in one tap: [link].${upgrade}`,
    showAt: 3,
  };
}

const START = 10 * 60 + 5;
const clock = (min: number) => {
  const t = START + min;
  return `${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};

type Step = { key: string; title: string; body: string; at: number; kind?: "wait" | "done" | "flag" };

function stepsFor(s: Shopper, r: Result): Step[] {
  if (r.route === "none") {
    return [
      { key: "in", title: "Visit noticed", body: `Looked at the ${pack(s.packs)} twice, arrived from a creator's video, left without a number.`, at: 0 },
      { key: "no", title: "No number, no message", body: "She has not shared a number, so nothing is sent on WhatsApp.", at: 0, kind: "flag" },
      { key: "next", title: "Ready for her next visit", body: `If she comes back, the store opens on the ${pack(s.packs)} with the video she arrived from.`, at: 1 },
      { key: "done", title: "Nothing sent", body: "The visit still counts for the creator who brought her.", at: 1, kind: "done" },
    ];
  }

  if (r.route === "cart") {
    return [
      { key: "in", title: "Cart left at payment", body: `${s.name} added a ${pack(s.packs)} (₹${PRICE[s.packs]}) and gave her number at checkout, then left.`, at: 0 },
      { key: "draft", title: "Reminder drafted", body: "One short message, with her cart and the free shipping on prepaid orders.", at: 1 },
      { key: "send", title: s.days <= 1 ? "Sent within the hour" : "Sent once, today", body: "From your official number, so she knows it is the brand and not a stranger.", at: s.days <= 1 ? 40 : 2 },
      { key: "follow", title: "One follow-up, then stop", body: "No order in two days: one more message with the creator's video she came from. After that she is left alone.", at: s.days <= 1 ? 40 : 2 },
      { key: "done", title: "On the desk", body: "Two messages at most. You see whether the cart came back, without opening the store.", at: s.days <= 1 ? 41 : 3, kind: "done" },
    ];
  }

  const due = DUE[s.packs];
  const steps: Step[] = [
    { key: "in", title: "Order on file", body: `${s.name} bought a ${pack(s.packs)} ${s.days} day${s.days === 1 ? "" : "s"} ago. Order number ${s.orders} from her.`, at: 0 },
    { key: "clock", title: "Reorder clock read", body: `Sample rule: a ${pack(s.packs)} gets its reorder prompt around day ${due}. She is on day ${s.days}.`, at: 0 },
  ];

  if (r.route === "planned") {
    steps.push({ key: "plan", title: `Prompt planned for day ${due}`, body: `Nothing goes today. The reorder message is set for ${due - s.days} day${due - s.days === 1 ? "" : "s"} from now.`, at: 1 });
    steps.push({ key: "done", title: "On the desk", body: "She hears from you once, when the pack is likely to be running low, and not before.", at: 1, kind: "done" });
    return steps;
  }

  if (r.route === "winback") {
    steps.push({ key: "quiet", title: "Gone quiet", body: `No order for ${s.days - due} days past the reorder prompt. That is past the sample limit of ${QUIET} days.`, at: 1, kind: "flag" });
    steps.push({ key: "yes", title: "Waiting for your yes", body: "A win-back carries an offer (sample: ₹50 off). Offers go out only with your yes, or inside a limit you set.", at: 2, kind: "wait" });
    steps.push({ key: "send", title: "Win-back sent", body: "One message from your official number. If she does not reply, nothing more is sent.", at: 14 });
    steps.push({ key: "done", title: "On the desk", body: "One decision asked of you. The rest ran on its own.", at: 14, kind: "done" });
    return steps;
  }

  steps.push({ key: "draft", title: "Reorder prompt drafted", body: s.packs < 5 ? "Reorder the same in one tap, plus what the bigger pack saves per pack, shown at the moment she is buying again." : "Reorder the same in one tap.", at: 1 });
  steps.push({ key: "send", title: "Sent today", body: "From your official number. A reply with a question is answered from your product notes.", at: 2 });
  if (s.orders >= 3) {
    steps.push({ key: "regular", title: "Regular spotted", body: "Third order or more: she is invited to a standing order, and gets a link to send a pack to a friend.", at: 2 });
  }
  steps.push({ key: "done", title: "On the desk", body: "You see who reordered, who moved up a pack size and who went quiet, in one place.", at: 3, kind: "done" });
  return steps;
}

type Phase = "idle" | "running" | "waiting" | "done";

export default function NudgeTry() {
  const [form, setForm] = useState<Shopper>(PRESETS[1].s);
  const [shopper, setShopper] = useState<Shopper | null>(null);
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

  const result = useMemo(() => (shopper ? assess(shopper) : null), [shopper]);
  const steps = useMemo(() => (shopper && result ? stepsFor(shopper, result) : []), [shopper, result]);

  useEffect(() => {
    if (phase !== "running" || !shopper) return;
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
  }, [phase, shown, steps, shopper]);

  const run = (s: Shopper) => {
    const clean: Shopper = {
      ...s,
      name: s.name.trim().slice(0, 24) || "Customer",
      days: Math.min(400, Math.max(0, Math.round(s.days) || 0)),
      orders: s.did === "bought" ? Math.min(99, Math.max(1, Math.round(s.orders) || 1)) : 0,
    };
    window.clearTimeout(timer.current);
    setForm(clean);
    setShopper(clean);
    setShown(0);
    setPhase("running");
    setRanAt(Date.now());
  };

  const status =
    phase === "waiting"
      ? { label: "Waiting for your yes", tone: "wait" }
      : phase === "done"
        ? { label: result?.route === "none" ? "Nothing sent" : result?.route === "planned" ? "Planned" : "On the desk", tone: "ok" }
        : { label: steps[Math.max(0, shown - 1)]?.title ?? "Reading", tone: "open" };

  return (
    <div className="ql">
      <fieldset className="ql-presets">
        <legend className="ql-label">Pick a sample shopper, or change the details below and try your own.</legend>
        {PRESETS.map((p) => (
          <button key={p.label} type="button" className="ql-chip" onClick={() => run(p.s)}>
            {p.label}
          </button>
        ))}
      </fieldset>

      <form
        className="ql-form"
        onSubmit={(ev) => {
          ev.preventDefault();
          run(form);
        }}
      >
        <label>
          <span>First name</span>
          <input value={form.name} maxLength={24} onChange={(ev) => setForm({ ...form, name: ev.target.value })} autoComplete="off" />
        </label>
        <label>
          <span>What she did</span>
          <select value={form.did} onChange={(ev) => setForm({ ...form, did: ev.target.value as Did })}>
            {(Object.keys(DID) as Did[]).map((k) => (
              <option key={k} value={k}>
                {DID[k]}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Pack</span>
          <select value={form.packs} onChange={(ev) => setForm({ ...form, packs: Number(ev.target.value) as Packs })}>
            {([1, 2, 3, 5] as Packs[]).map((p) => (
              <option key={p} value={p}>
                {pack(p)}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Days ago</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={400}
            value={form.days}
            onChange={(ev) => setForm({ ...form, days: Number(ev.target.value) })}
          />
        </label>
        <label>
          <span>Orders so far</span>
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={99}
            value={form.orders}
            onChange={(ev) => setForm({ ...form, orders: Number(ev.target.value) })}
          />
        </label>
        <button type="submit" className="ql-go">
          See the message
        </button>
      </form>

      {shopper && result ? (
        <div className="ql-stage" ref={stageRef}>
          <div className={`ql-slip tone-${status.tone}`} aria-live="polite">
            <div className="ql-slip-top">
              <span>Shopper · sample</span>
              <span className="ql-slip-status">{status.label}</span>
            </div>
            <p className="ql-slip-city">{shopper.name}</p>
            <dl className="ql-slip-fields">
              <div>
                <dt>She</dt>
                <dd>{DID[shopper.did].toLowerCase()}</dd>
              </div>
              <div>
                <dt>Pack</dt>
                <dd>
                  {pack(shopper.packs)}, ₹{PRICE[shopper.packs]}
                </dd>
              </div>
              <div>
                <dt>Days ago</dt>
                <dd>{shopper.days}</dd>
              </div>
              <div>
                <dt>Orders</dt>
                <dd>{shopper.orders}</dd>
              </div>
              <div>
                <dt>Message</dt>
                <dd>{shown >= 2 ? result.when : "deciding"}</dd>
              </div>
            </dl>
            {result.message && shown >= result.showAt ? (
              <div className="ql-bubble">
                <p className="ql-bubble-h">Drafted WhatsApp message</p>
                <p className="ql-bubble-t">{result.message}</p>
              </div>
            ) : null}
            <p className="ql-slip-note">Pack prices as listed on your site on 5 Dec 2026. Timing rules and the offer are samples.</p>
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
                        Yes, send it
                      </button>
                      <span className="ql-approve-note">This is your approval point. In the real system it is one tap on WhatsApp.</span>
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
