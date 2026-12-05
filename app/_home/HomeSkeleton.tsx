import "../uae/uae-home.css";
import { renderSerif } from "@/components/industry/text";
import { AUDIT_NAME } from "@/lib/offer";
import { INDIA, SRC_VI } from "@/lib/research";

// v52 (Anish, 4 Dec 2026): the India home on the UAE home's skeleton.
// Three sections the UAE home has and the India home did not: the four
// ways in, the dated numbers, and the comparison table. India hooks
// throughout.
//
// Every figure is from lib/research.ts, which carries only rows marked
// Opened in the research base. The Vi Business study states no sample
// size for these figures, so the copy never gives a respondent count.

const DOORS = [
  {
    title: "You have tried the AI tools. The business still runs on you.",
    body: `A 2026 Vi Business study found that ${INDIA.seeAiAsGrowth.toLowerCase()} of the small and medium businesses it surveyed see AI as a core growth tool, and ${INDIA.aiInOperations} have it working inside operations. The gap is not interest. It is that nobody connected the tool to the enquiries, the quotes and the collections.`,
    source: SRC_VI,
  },
  {
    title: "Running on Excel, WhatsApp and memory? Start with one job.",
    body: `Follow-ups, quotations, collections, stock. The free ${AUDIT_NAME} finds the first job worth handing over, and tells you if there is none yet.`,
  },
  {
    title: "In manufacturing, logistics or professional services? A working system is still rare.",
    body: `The same study names ${INDIA.laggingSectors} among the sectors that lag on digital maturity. In those trades a system that answers, quotes and chases is still unusual. That is the advantage.`,
    source: SRC_VI,
  },
  {
    title: "Half your team in Delhi, half in Dubai? One system for both.",
    body: "We work from Delhi and Dubai. One system for both offices, both currencies and both sets of suppliers.",
  },
];

/** Step two, the problem: wherever the owner is with AI, a door in. */
export function HomeDoors() {
  return (
    <section className="uae-section">
      <div className="container">
        <h2 className="uae-h2 sd-rise">
          {renderSerif("Wherever you are with AI, {serif}there is a first system worth building.{/serif}")}
        </h2>
        <ul className="uae-doors">
          {DOORS.map((d) => (
            <li key={d.title}>
              <h3>{d.title}</h3>
              <p>{d.body}</p>
              {d.source ? (
                <a className="uae-source" href={d.source.href} target="_blank" rel="noopener noreferrer">
                  Source: {d.source.label}
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const WHY_NOW = [
  {
    date: "2023",
    text: `Indian small and medium businesses scored ${INDIA.maturity2023} on the Digital Maturity Index.`,
  },
  {
    date: "2026",
    text: `The score reached ${INDIA.maturity2026}. ${INDIA.seeAiAsGrowth} of the businesses surveyed now see AI as a core growth tool. ${INDIA.topStates} lead on adoption and intent.`,
  },
  {
    date: "The gap",
    text: `${INDIA.aiInOperations} have AI working inside their operations. More than half want it. A quarter have it.`,
  },
];

/** Step three, the cost of waiting: dated third-party numbers. */
export function HomeWhyNow() {
  return (
    <section className="uae-section">
      <div className="container">
        <h2 className="uae-h2 sd-rise">{renderSerif("The intent is everywhere. {serif}The systems are not.{/serif}")}</h2>
        <ol className="uae-dates">
          {WHY_NOW.map((w) => (
            <li key={w.date}>
              <p className="uae-date">{w.date}</p>
              <p className="uae-date-text">{w.text}</p>
              <a className="uae-source" href={SRC_VI.href} target="_blank" rel="noopener noreferrer">
                Source: {SRC_VI.label}
              </a>
            </li>
          ))}
        </ol>
        <p className="uae-pull">
          One in four of the businesses surveyed already has it running. Every month they learn what works, and you do
          not.
        </p>
      </div>
    </section>
  );
}

const COMPARE = [
  { row: "How it fits", theirs: "A template you bend your business around", ours: "Built around how your business already runs" },
  { row: "Where the work happens", theirs: "In separate apps your team copies between", ours: "In one system, connected to your WhatsApp, CRM and accounts" },
  { row: "Whose rules", theirs: "The product's defaults", ours: "Your rules, your approvals, your price list" },
  { row: "Your data", theirs: "Spread across each vendor's servers", ours: "In your own accounts. Every system can switch AI providers" },
  { row: "Who runs it", theirs: "Whoever remembers to open it", ours: "Your team, trained to run it and change it" },
  { row: "When something breaks", theirs: "A support queue", ours: "A written protocol for every block, and a person who answers" },
  { row: "What it costs", theirs: "A per-seat meter that grows with the team", ours: "One fixed price, agreed in writing before we start" },
];

/** Step four, why our way: subscriptions against one system. */
export function HomeCompare() {
  return (
    <section className="uae-section">
      <div className="container">
        <h2 className="uae-h2 sd-rise">
          {renderSerif("Plenty of businesses buy tools. {serif}Few connect them to the work.{/serif}")}
        </h2>
        <p className="uae-body">
          A tool does one thing when someone opens it. A system takes the enquiry, writes the quote, waits for your
          approval and chases the payment, and your team can see every step.
        </p>
        <h3 className="uae-h3">
          {renderSerif("Keep the tools that work. {serif}Bring us the work that makes you money.{/serif}")}
        </h3>
        <div className="uae-table-wrap">
          <table className="uae-table">
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Question</span>
                </th>
                <th scope="col">A stack of subscriptions that almost fit</th>
                <th scope="col">The system we build</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE.map((c) => (
                <tr key={c.row}>
                  <th scope="row">{c.row}</th>
                  <td data-label="A stack of subscriptions that almost fit">{c.theirs}</td>
                  <td data-label="The system we build">{c.ours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
