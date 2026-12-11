"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// v65: six steps, one idea each. Next and Back buttons, arrow keys, swipe.
// Sample data only: every name below is invented.

const STEPS = 6;

type Item = { name: string; line: string; action: string; done: string };
const PRIORITY: Item[] = [
  { name: "Birch Stay", line: "Quiet since the new price.", action: "Call today", done: "Added to Riya's calls" },
  { name: "Ludhiana Fleece", line: "No reply in 3 days. Backup vendor ready.", action: "Approve", done: "Backup vendor asked to quote" },
  { name: "Surat Looms", line: "Photos in. Spacing looks uneven.", action: "Check photos", done: "Photos opened" },
];

const THREAD = [
  { ch: "WhatsApp", when: "Mon 10:00", who: "Agent", text: "Can you confirm the sample date for the 200 polos?" },
  { ch: "Email", when: "Mon 17:00", who: "Agent", text: "Same question, logo file attached." },
  { ch: "Call", when: "Tue 09:30", who: "Agent", text: "Rang twice. No answer." },
  { ch: "WhatsApp", when: "Tue 16:20", who: "Panipat Knits", text: "Ready tomorrow." },
];

const VENDORS = [
  { name: "Kolkata Jute Works", score: "Good", line: "Replies within the hour. Always passes checks." },
  { name: "Surat Looms", score: "Watch", line: "Replies next morning. Mostly passes." },
  { name: "Panipat Knits", score: "Watch", line: "Slow when demand is high." },
  { name: "Ludhiana Fleece", score: "Slow", line: "Often no reply. Give fewer orders." },
] as const;

function Wordmark() {
  return (
    <span className="g-wm" aria-label="dd/studio">
      dd<i>/</i>studio
    </span>
  );
}

function DayBar({ after }: { after?: boolean }) {
  return (
    <div className={`g-day ${after ? "is-after" : ""}`}>
      <div className="g-day-track" aria-hidden="true">
        <span className="g-day-chase" />
        <span className="g-day-rest" />
      </div>
      <div className="g-day-legend">
        <span>
          <b className="dot chase" />
          {after ? "Short daily review" : "Chasing buyers and vendors: 6 to 7 hours"}
        </span>
        <span>
          <b className="dot rest" />
          {after ? "Selling, growing, family" : "Everything else"}
        </span>
      </div>
      <div className="g-day-hours" aria-hidden="true">
        <span>9 am</span>
        <span>1 pm</span>
        <span>7 pm</span>
      </div>
    </div>
  );
}

function Priority() {
  const [done, setDone] = useState<Record<number, boolean>>({});
  return (
    <ol className="g-list">
      {PRIORITY.map((p, i) => (
        <li key={p.name} className={done[i] ? "is-done" : ""}>
          <span className="g-rank">{i + 1}</span>
          <div className="g-li-main">
            <b>{p.name}</b>
            <span>{done[i] ? p.done : p.line}</span>
          </div>
          <button type="button" className="g-act" disabled={done[i]} onClick={() => setDone((d) => ({ ...d, [i]: true }))}>
            {done[i] ? "Done" : p.action}
          </button>
        </li>
      ))}
    </ol>
  );
}

function Thread() {
  const [sent, setSent] = useState(false);
  return (
    <div className="g-thread">
      <div className="g-thread-head">
        <b>Panipat Knits</b>
        <span>200 embroidered polos</span>
      </div>
      <ul className="g-tl">
        {THREAD.map((m) => (
          <li key={m.when} className={m.who === "Agent" ? "" : "is-them"}>
            <span className={`g-ch ch-${m.ch.toLowerCase()}`}>{m.ch}</span>
            <span className="g-tl-text">{m.text}</span>
            <span className="g-tl-when">{m.when}</span>
          </li>
        ))}
        {sent && (
          <li className="is-new">
            <span className="g-ch ch-whatsapp">WhatsApp</span>
            <span className="g-tl-text">Good morning. Is the sample ready? Please send a photo.</span>
            <span className="g-tl-when">Sent just now</span>
          </li>
        )}
      </ul>
      {!sent ? (
        <div className="g-draft">
          <span className="g-draft-label">Next step, drafted</span>
          <p>Good morning. Is the sample ready? Please send a photo.</p>
          <button type="button" className="g-act" onClick={() => setSent(true)}>
            Approve and send
          </button>
        </div>
      ) : (
        <div className="g-draft is-sent">
          <span className="g-draft-label">Sent on WhatsApp</span>
          <p>The agent checks again at 2 pm if there is no photo.</p>
        </div>
      )}
      <p className="g-hold">Price talks wait for you.</p>
    </div>
  );
}

function Vendors() {
  return (
    <ul className="g-vendors">
      {VENDORS.map((v) => (
        <li key={v.name}>
          <span className={`g-score s-${v.score.toLowerCase()}`}>{v.score}</span>
          <div>
            <b>{v.name}</b>
            <span>{v.line}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

function Summary() {
  const [open, setOpen] = useState(false);
  return (
    <div className="g-sum">
      <div className="g-sum-top">
        <span className="g-sum-from">Your agent</span>
        <span className="g-sum-time">7:00 pm</span>
      </div>
      <div className="g-sum-row">
        <b className="n ok">4</b>
        <span>replied today</span>
      </div>
      <div className="g-sum-row">
        <b className="n late">2</b>
        <span>late: Ludhiana Fleece, Panipat Knits</span>
      </div>
      <button type="button" className={`g-sum-row g-sum-need ${open ? "is-open" : ""}`} onClick={() => setOpen((o) => !o)}>
        <b className="n need">1</b>
        <span>needs you: Birch Stay, the new price</span>
      </button>
      {open && <p className="g-sum-more">Riya calls them this afternoon. Notes from the thread are attached.</p>}
    </div>
  );
}

function Close({ onRestart }: { onRestart: () => void }) {
  return (
    <div className="g-close">
      <div className="g-compare">
        <div>
          <span className="g-compare-k">Today</span>
          <DayBar />
        </div>
        <div>
          <span className="g-compare-k">With the agent</span>
          <DayBar after />
        </div>
      </div>
      <p className="g-close-line">Whenever the timing is right, the first step is a 1-week working demo on your real data.</p>
      <button type="button" className="g-restart" onClick={onRestart}>
        Start again
      </button>
    </div>
  );
}

const COPY: { h: string; s: string }[] = [
  { h: "Most of the day goes to chasing.", s: "6 to 7 hours a day on follow-ups with buyers and vendors." },
  { h: "Your morning: three things.", s: "The agent already chased the rest. You act on what is left." },
  { h: "One order, one thread.", s: "Email, WhatsApp and calls together. The agent drafts the next step." },
  { h: "Vendors you can rely on.", s: "Every vendor scored on replies and quality." },
  { h: "One message every evening.", s: "Who replied, who is late, what needs you." },
  { h: "Hours of chasing become a short review.", s: "" },
];

export default function Guided() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((n: number) => {
    setStep((s) => {
      const next = Math.max(0, Math.min(STEPS - 1, n));
      setDir(next >= s ? 1 : -1);
      return next;
    });
  }, []);

  // Progress for the visit log: the furthest step reached, as a percent.
  useEffect(() => {
    const el = document.documentElement;
    const prev = Number(el.dataset.demoProgress ?? 0);
    const now = Math.round(((step + 1) / STEPS) * 100);
    if (now > prev) el.dataset.demoProgress = String(now);
  }, [step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(step + 1);
      if (e.key === "ArrowLeft") go(step - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, go]);

  const onTouchStart = (e: React.TouchEvent) => {
    touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(step + (dx < 0 ? 1 : -1));
  };

  const panel = [
    <DayBar key="p0" />,
    <Priority key="p1" />,
    <Thread key="p2" />,
    <Vendors key="p3" />,
    <Summary key="p4" />,
    <Close key="p5" onRestart={() => go(0)} />,
  ][step];

  return (
    <main className="g" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <header className="g-top">
        <Wordmark />
        <p className="g-conf">Prepared for Voidra Innovations. Confidential. Sample data.</p>
      </header>

      <section key={step} className={`g-step ${dir > 0 ? "from-right" : "from-left"}`} aria-live="polite">
        <div className="g-copy">
          <h1>{COPY[step].h}</h1>
          {COPY[step].s && <p className="g-sub">{COPY[step].s}</p>}
        </div>
        <div className="g-panel">{panel}</div>
      </section>

      <nav className="g-nav" aria-label="Steps">
        <button type="button" className="g-back" onClick={() => go(step - 1)} disabled={step === 0}>
          Back
        </button>
        <div className="g-count">
          <span className="g-dots" aria-hidden="true">
            {Array.from({ length: STEPS }, (_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed list of step dots
              <i key={i} className={i === step ? "on" : i < step ? "past" : ""} />
            ))}
          </span>
          <span>
            {step + 1} / {STEPS}
          </span>
        </div>
        <button type="button" className="g-next" onClick={() => go(step + 1)} disabled={step === STEPS - 1}>
          Next
        </button>
      </nav>
    </main>
  );
}
