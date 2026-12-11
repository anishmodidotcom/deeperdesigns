"use client";

import { useState } from "react";

type Door = "whatsapp" | "website" | "referral";

const DOORS: { id: Door; label: string; first: string; tag: string }[] = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    first: "Hi, I run a small trading company in Dubai. I need accounting and VAT done. What do you charge?",
    tag: "WhatsApp",
  },
  {
    id: "website",
    label: "Website form",
    first: "Name: Sample Client. Message: Looking for an accountant for my free zone company. Please send a quote.",
    tag: "Website form",
  },
  {
    id: "referral",
    label: "Referral",
    first: "Hello, a friend suggested I contact you about corporate tax for my company. Can you help?",
    tag: "Referral",
  },
];

const STEPS = [
  { id: 1, short: "Enquiry", title: "An enquiry gets an instant reply" },
  { id: 2, short: "Quote", title: "The quote is drafted, you approve in one tap" },
  { id: 3, short: "Follow-up", title: "Follow-ups run until a yes or a no" },
  { id: 4, short: "Onboarding", title: "Onboarding and document chasing before deadlines" },
  { id: 5, short: "Website", title: "Your website joins in" },
] as const;

const SCOPING = [
  "Company type: LLC, FZE or sole establishment?",
  "Free zone or mainland?",
  "Annual turnover band?",
  "VAT registered? Corporate tax registered?",
  "Roughly how many transactions a month?",
];

const LOGGED: [string, string][] = [
  ["Company type", "FZE"],
  ["Location", "Free zone"],
  ["Turnover band", "Under AED 3m"],
  ["VAT", "Registered"],
  ["Corporate tax", "Not yet registered"],
  ["Transactions", "About 80 a month"],
];

const QUOTE_LINES: [string, string][] = [
  ["Monthly bookkeeping", "Fee rule: up to 100 transactions"],
  ["Quarterly VAT returns", "Fee rule: registered, standard filing"],
  ["Corporate tax registration", "Fee rule: free zone, one-time"],
  ["Annual corporate tax return", "Fee rule: turnover band 1"],
];

const NUDGES = [
  { day: "Day 0", text: "Quote sent on WhatsApp and email.", state: "done" },
  { day: "Day 2", text: "Short nudge: any questions on the quote?", state: "done" },
  { day: "Day 5", text: "A useful note for their situation, such as the corporate tax registration step.", state: "next" },
  { day: "Day 9", text: "Last message: shall I close this for now?", state: "later" },
] as const;

const DOCS: [string, string][] = [
  ["Signed engagement letter", "Received"],
  ["Trade licence copy", "Received"],
  ["Passport and Emirates ID of the owner", "Reminder sent"],
  ["Bank statements, last quarter", "Waiting"],
  ["Sales and purchase invoices", "Waiting"],
];

const REMINDERS = [
  ["30 days before", "Corporate tax return: list of missing documents goes out"],
  ["15 days before", "Second reminder, with only what is still missing"],
  ["7 days before", "Final reminder, and you are told who has not replied"],
];

function Bubble({ who, children }: { who: "in" | "out"; children: React.ReactNode }) {
  return <div className={`an-b an-b-${who}`}>{children}</div>;
}

function Phone({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="an-phone" role="group" aria-label={label}>
      <div className="an-phone-bar">
        <span className="an-dot" aria-hidden="true" />
        <span>{label}</span>
        <span className="an-samp">Sample data</span>
      </div>
      <div className="an-chat">{children}</div>
    </div>
  );
}

function StepOne({ door, setDoor }: { door: Door; setDoor: (d: Door) => void }) {
  const d = DOORS.find((x) => x.id === door) ?? DOORS[0];
  return (
    <div className="an-pane">
      <div className="an-copy">
        <p className="an-lab">How the enquiry arrives</p>
        <div className="an-chips">
          {DOORS.map((x) => (
            <button key={x.id} type="button" className={`an-chip ${x.id === door ? "is-on" : ""}`} onClick={() => setDoor(x.id)} aria-pressed={x.id === door}>
              {x.label}
            </button>
          ))}
        </div>
        <p className="an-p">Whichever door it comes through, the reply is the same: instant, polite, and it asks only what you need to price the work.</p>
        <p className="an-lab an-gap">What lands in your list</p>
        <dl className="an-log">
          <div>
            <dt>Source</dt>
            <dd>{d.tag}</dd>
          </div>
          {LOGGED.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <Phone label="Master's Accounting">
        <Bubble who="in">{d.first}</Bubble>
        <Bubble who="out">
          Hello, thanks for writing to Master&apos;s Accounting. I can get you a quote today. A few quick questions so it is accurate:
          <ol className="an-q">
            {SCOPING.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
        </Bubble>
        <Bubble who="in">FZE, free zone, under 3 million, VAT yes, corporate tax not yet, about 80 a month.</Bubble>
        <Bubble who="out">Thank you. Your quote will be with you shortly.</Bubble>
      </Phone>
    </div>
  );
}

function StepTwo() {
  const [sent, setSent] = useState(false);
  return (
    <div className="an-pane">
      <div className="an-copy">
        <p className="an-lab">Drafted from your fee rules</p>
        <p className="an-p">The agent reads the answers, applies your own fee rules, and writes the quote in your voice. You see it before anyone else does.</p>
        <div className="an-ctl">
          <button type="button" className="an-btn" onClick={() => setSent(true)} disabled={sent}>
            {sent ? "Approved and sent" : "Approve and send"}
          </button>
          {sent ? (
            <button type="button" className="an-btn an-btn-2" onClick={() => setSent(false)}>
              Reset the demo
            </button>
          ) : (
            <button type="button" className="an-btn an-btn-2">
              Edit first
            </button>
          )}
        </div>
        <p className={`an-state ${sent ? "is-ok" : ""}`} aria-live="polite">
          {sent ? "Sent on WhatsApp and email. Follow-ups are scheduled." : "Waiting for your approval. Nothing has gone out."}
        </p>
      </div>
      <div className="an-card">
        <div className="an-card-top">
          <p className="an-card-t">Quote draft</p>
          <span className="an-samp">Sample data</span>
        </div>
        <p className="an-card-s">For: Sample Client FZE. Free zone, VAT registered.</p>
        <ul className="an-lines">
          {QUOTE_LINES.map(([k, v]) => (
            <li key={k}>
              <span className="an-l-k">{k}</span>
              <span className="an-l-v">{v}</span>
            </li>
          ))}
        </ul>
        <p className="an-card-n">Amounts come from your fee sheet. They are left blank in this demo.</p>
      </div>
    </div>
  );
}

function StepThree() {
  const [paused, setPaused] = useState(false);
  const [outcome, setOutcome] = useState<"" | "yes" | "no">("");
  return (
    <div className="an-pane">
      <div className="an-copy">
        <p className="an-lab">Nobody goes quiet by accident</p>
        <p className="an-p">If the prospect has not replied, the agent follows up on a schedule you set, in a tone that is polite and short. You can pause any of it, or take the conversation over, at any time.</p>
        <div className="an-ctl">
          <button type="button" className="an-btn an-btn-2" onClick={() => setPaused((v) => !v)} aria-pressed={paused}>
            {paused ? "Paused. Resume" : "Pause follow-ups"}
          </button>
        </div>
        <p className="an-lab an-gap">When they answer</p>
        <div className="an-ctl">
          <button type="button" className="an-btn an-btn-2" onClick={() => setOutcome("yes")} aria-pressed={outcome === "yes"}>
            They say yes
          </button>
          <button type="button" className="an-btn an-btn-2" onClick={() => setOutcome("no")} aria-pressed={outcome === "no"}>
            They say no
          </button>
        </div>
        <p className={`an-state ${outcome === "yes" ? "is-ok" : ""}`} aria-live="polite">
          {outcome === "yes" && "Follow-ups stop. Onboarding starts (next step)."}
          {outcome === "no" && "Follow-ups stop. The reason is noted, and the agent checks back in 90 days."}
          {outcome === "" && (paused ? "Follow-ups are paused until you resume." : "Follow-ups are running.")}
        </p>
      </div>
      <div className="an-card">
        <div className="an-card-top">
          <p className="an-card-t">Follow-up schedule</p>
          <span className="an-samp">Sample data</span>
        </div>
        <ol className="an-tl">
          {NUDGES.map((n) => {
            const stopped = outcome !== "" && n.state !== "done";
            const cls = stopped ? "is-stop" : paused && n.state !== "done" ? "is-paused" : `is-${n.state}`;
            return (
              <li key={n.day} className={cls}>
                <span className="an-tl-d">{n.day}</span>
                <span className="an-tl-t">{n.text}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function StepFour() {
  return (
    <div className="an-pane">
      <div className="an-copy">
        <p className="an-lab">After the yes</p>
        <p className="an-p">The agent sends the engagement letter, asks for the documents in plain words, and chases the missing ones. Before a VAT or corporate tax deadline, it reminds the client on a fixed rhythm and tells you who is still outstanding.</p>
        <p className="an-lab an-gap">Reminder rhythm before a deadline</p>
        <ul className="an-rem">
          {REMINDERS.map(([k, v]) => (
            <li key={k}>
              <span className="an-rem-k">{k}</span>
              <span>{v}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="an-card">
        <div className="an-card-top">
          <p className="an-card-t">Sample Client FZE</p>
          <span className="an-samp">Sample data</span>
        </div>
        <p className="an-card-s">Documents for the corporate tax return</p>
        <ul className="an-docs">
          {DOCS.map(([k, v]) => (
            <li key={k} className={v === "Received" ? "is-got" : v === "Waiting" ? "is-wait" : "is-rem"}>
              <span>{k}</span>
              <span className="an-doc-s">{v}</span>
            </li>
          ))}
        </ul>
        <p className="an-card-n">3 of 5 still to come. Next reminder goes out tomorrow morning.</p>
      </div>
    </div>
  );
}

function StepFive() {
  return (
    <div className="an-pane an-pane-2">
      <div className="an-card an-card-before">
        <p className="an-card-t">Your website today</p>
        <ul className="an-plain">
          <li>A contact form that promises a reply in 1 to 2 business days.</li>
          <li>Phone numbers and an email, no WhatsApp button.</li>
          <li>No way to book a slot.</li>
          <li>No record of which door an enquiry came through.</li>
        </ul>
      </div>
      <div className="an-card an-card-after">
        <p className="an-card-t an-lime">With the agent behind it</p>
        <ul className="an-plain">
          <li>The same form, but the reply arrives in a minute with the scoping questions.</li>
          <li>A WhatsApp button on every page, answered by the same agent.</li>
          <li>A booking slot for a working session with you.</li>
          <li>Every enquiry tagged with its source, so you see which door brings clients.</li>
        </ul>
      </div>
    </div>
  );
}

export default function Story() {
  const [step, setStep] = useState(1);
  const [door, setDoor] = useState<Door>("whatsapp");
  const cur = STEPS.find((s) => s.id === step) ?? STEPS[0];

  return (
    <main className="an-page">
      <p className="an-conf">Confidential, prepared only for you. Sample data: every client, quote and message here is invented.</p>

      <header className="an-head">
        <p className="an-lab">dd/studio for Master&apos;s Accounting FZE</p>
        <h1 className="an-h1">Every enquiry answered in a minute. Every quote out the same day.</h1>
        <p className="an-sub">A quote and follow-up agent for your firm, in five steps.</p>
      </header>

      <section className="an-sec" aria-labelledby="an-ch">
        <p className="an-lab" id="an-ch">
          The challenge
        </p>
        <div className="an-tiles">
          <div className="an-tile">
            <h2 className="an-h3">Three doors, one inbox</h2>
            <p className="an-p">Enquiries arrive on WhatsApp, through the website and from referrals. Each is answered by hand, when someone is free.</p>
          </div>
          <div className="an-tile">
            <h2 className="an-h3">Quotes take time</h2>
            <p className="an-p">Every quote is written from scratch, after a few rounds of questions. That time comes out of client work.</p>
          </div>
          <div className="an-tile">
            <h2 className="an-h3">Follow-ups depend on memory</h2>
            <p className="an-p">A prospect who waits a couple of days has often asked another firm by then. Deadlines mean chasing documents one client at a time.</p>
          </div>
        </div>
      </section>

      <section className="an-sec" aria-labelledby="an-sol">
        <p className="an-lab" id="an-sol">
          The solution
        </p>
        <nav className="an-steps" aria-label="Steps">
          {STEPS.map((s) => (
            <button key={s.id} type="button" className={`an-step ${s.id === step ? "is-on" : ""}`} onClick={() => setStep(s.id)} aria-current={s.id === step ? "step" : undefined}>
              <span className="an-step-n">{s.id}</span>
              <span className="an-step-t">{s.short}</span>
            </button>
          ))}
        </nav>
        <h2 className="an-h2">{cur.title}</h2>
        {step === 1 && <StepOne door={door} setDoor={setDoor} />}
        {step === 2 && <StepTwo />}
        {step === 3 && <StepThree />}
        {step === 4 && <StepFour />}
        {step === 5 && <StepFive />}
        <div className="an-nav">
          <button type="button" className="an-btn an-btn-2" onClick={() => setStep((s) => Math.max(1, s - 1))} disabled={step === 1}>
            Back
          </button>
          <button type="button" className="an-btn" onClick={() => setStep((s) => Math.min(5, s + 1))} disabled={step === 5}>
            Next step
          </button>
        </div>
      </section>

      <section className="an-sec" aria-labelledby="an-im">
        <p className="an-lab" id="an-im">
          The impact
        </p>
        <div className="an-tiles">
          <div className="an-tile">
            <p className="an-k">Today</p>
            <p className="an-p">You write each reply, each quote and each reminder.</p>
          </div>
          <div className="an-tile an-tile-lime">
            <p className="an-k">With the agent</p>
            <p className="an-p">You approve quotes in one tap and step in on the conversations that need you.</p>
          </div>
          <div className="an-tile">
            <p className="an-k">What it protects</p>
            <p className="an-p">The enquiry that would have waited, and the document that would have been chased too late.</p>
          </div>
        </div>
      </section>

      <section className="an-close" aria-labelledby="an-cl">
        <p className="an-lab an-ink">The first step</p>
        <h2 className="an-h2 an-ink" id="an-cl">
          A working session on your own fee rules and real enquiries.
        </h2>
        <p className="an-p an-ink">We bring the agent. You bring a few real enquiries and your fee sheet. By the end you see it answer them.</p>
      </section>

      <footer className="an-foot">
        <span>dd/studio</span>
        <span>Prepared only for Master&apos;s Accounting FZE</span>
      </footer>
    </main>
  );
}
