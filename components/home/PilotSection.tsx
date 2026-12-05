import Link from "next/link";
import { renderSerif } from "@/components/industry/text";
import { ByRegion } from "@/components/Region";
import { HomeAuditButton, HomeWhatsAppLink } from "@/components/home/HomeLinks";
import { PILOT_DAYS, PILOT_PRICE_AE, PILOT_PRICE_IN, REFUND_LINE } from "@/lib/offer";

// v52 (Anish, 4 Dec 2026): the paid pilot, AED 1,500 in the UAE. A small
// sales page in one section, in the six steps: the outcome, the problem,
// the cost of waiting, why our way, proof, one next step.
//
// No rupee price is set, so an India visitor sees none: the line there is
// the standing one, a fixed price agreed in writing. Nothing here is a
// promise the rest of the site does not already make: one agent or
// workflow on the client's own data in as little as seven days is the
// working prototype, and the measured number is how every project starts.
// v53 (Anish, 5 Dec 2026): the pilot, final terms. One agent on one
// task, on the client's accounts, working in 3 working days, with one
// number we measure. AED 1,500 or ₹30,000, credited against the build.
// A refund if we cannot deliver what we promised. The old "working
// prototype" tier is this offer; there is no second price for it.
const GETS = [
  "One task, chosen in your free AI strategy audit: enquiries answered, quotes sent, payments followed up, or one like them.",
  `The first part of your system: one agent, on your own accounts, working in ${PILOT_DAYS}.`,
  "One number we measure, written down before we start.",
  "The fee comes off the price if you go on to a build.",
  REFUND_LINE,
];

export default function PilotSection() {
  return (
    <section id="pilot" className="pilot" aria-labelledby="pilot-h">
      <div className="container">
        <div className="pilot-grid">
          <div>
            <p className="dd-label" style={{ margin: "0 0 20px" }}>
              Paid pilot
            </p>
            <h2 id="pilot-h" className="pilot-h">
              {renderSerif("One job off your plate, {serif}proven on your own data.{/serif}")}
            </h2>
            <p className="pilot-p">
              A full system is a big decision to make on a promise. The pilot lets you see one thing work in your
              own business first.
            </p>
            <p className="pilot-p">
              While a task stays manual, someone on your team does it by hand and you check it. The pilot takes that
              one task over, and shows you in your own numbers whether the rest is worth building. We show your team
              how to run it, and what we build is yours.
            </p>
            <p className="pilot-p pilot-proof">
              Want to see one working before you spend anything? Five systems are open in the{" "}
              <Link href="/lab" className="pilot-link">
                Systems Lab
              </Link>
              , on sample data.
            </p>
          </div>
          <div className="dd-tile dd-glass pilot-card">
            <p className="dd-label-sm" style={{ margin: "0 0 8px" }}>
              Fixed price
            </p>
            <p className="pilot-price">
              <ByRegion india={PILOT_PRICE_IN} uae={PILOT_PRICE_AE} />
            </p>
            <p className="pilot-credit">Credited against the build.</p>
            <ul className="pilot-list">
              {GETS.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
            <div className="pilot-actions">
              <HomeAuditButton label="Start with the paid pilot" href="/audit?q=pilot" source="pilot" />
              <HomeWhatsAppLink source="pilot" />
            </div>
            <p className="pilot-fine">
              It starts with the free AI strategy audit, so we both know the job is worth doing.
            </p>
          </div>
        </div>
      </div>
      <style>{`
        .pilot { padding: var(--section-py) 0; scroll-margin-top: 80px; }
        .pilot-grid { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr); gap: 48px; align-items: start; }
        .pilot-h { font-size: var(--fs-h1); line-height: 1.02; letter-spacing: -0.04em; margin: 0 0 24px; max-width: 700px; text-wrap: balance; }
        .pilot-p { font-size: 18px; line-height: 1.65; color: var(--fg-muted); margin: 0 0 16px; max-width: 620px; }
        .pilot-proof { color: var(--fg); }
        .pilot-link { color: var(--accent); text-decoration: underline; text-underline-offset: 3px; }
        .pilot-card { padding: clamp(24px, 2.6vw, 40px); }
        .pilot-price { font-size: clamp(30px, 3.2vw, 44px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.05; margin: 0 0 24px; color: var(--paper); }
        .pilot-price { margin-bottom: 6px; }
        .pilot-credit { font-size: 15px; color: var(--fg-muted); margin: 0 0 24px; }
        .pilot-list { list-style: none; margin: 0 0 28px; padding: 0; display: grid; gap: 12px; }
        .pilot-list li { position: relative; padding-left: 20px; font-size: 16px; line-height: 1.55; color: var(--fg); }
        .pilot-list li::before { content: ""; position: absolute; left: 0; top: 0.65em; width: 8px; height: 2px; background: var(--lime); }
        .pilot-actions { display: flex; align-items: center; gap: 18px; flex-wrap: wrap; }
        .pilot-actions .uae-text-link { color: var(--accent); font-size: 15px; }
        .pilot-fine { font-size: 14px; line-height: 1.6; color: var(--fg-dim); margin: 18px 0 0; }
        @media (max-width: 899px) { .pilot-grid { grid-template-columns: 1fr; gap: 32px; } }
      `}</style>
    </section>
  );
}
