import { renderSerif } from "@/components/industry/text";
import AgentShelf from "@/components/system/AgentShelf";
import SystemMap, { type MapNode, type MapRoute } from "@/components/system/SystemMap";
import { AGENT_GROUPS_IN } from "@/lib/agents";
import { Blob, Ghost } from "@/components/brand/Surfaces";

// v40: "one system, many agents" on the India home. The map shows work
// moving from the tools an owner already runs, through named agents in
// one system, to the person who needs it; the shelf names the agents we
// build. Placed directly under the question band, so the answer to "what
// do you want to improve" is a picture of the thing we build.

const TOOLS: MapNode[] = [
  { id: "wa", label: "WhatsApp", sub: "enquiries, orders" },
  { id: "crm", label: "CRM", sub: "leads, customers" },
  { id: "xls", label: "Excel", sub: "price lists, stock" },
  { id: "tally", label: "Books", sub: "invoices, ledgers" },
  { id: "bank", label: "Bank", sub: "payments in" },
];

const AGENTS: MapNode[] = [
  { id: "frontdesk", label: "WhatsApp Front Desk" },
  { id: "score", label: "Lead Scorer" },
  { id: "follow", label: "Follow-up Closer" },
  { id: "quote", label: "Quote Builder" },
  { id: "approve", label: "Approval Desk" },
  { id: "collect", label: "Collections Chaser" },
  { id: "match", label: "Invoice Matcher" },
  { id: "brief", label: "Owner's Morning Brief" },
];

const PEOPLE: MapNode[] = [
  { id: "sales", label: "Sales team", sub: "warm leads only" },
  { id: "owner", label: "Owner", sub: "one morning brief" },
  { id: "accounts", label: "Accounts", sub: "exceptions only" },
];

const ROUTES: MapRoute[] = [
  { from: "wa", via: ["frontdesk"], to: "sales", status: "done", action: "Answered a new enquiry after hours and passed it to sales." },
  { from: "crm", via: ["score"], to: "sales", status: "done", action: "Put a repeat buyer at the top of today's call list." },
  { from: "xls", via: ["quote", "approve"], to: "owner", status: "waiting", action: "Holding a quote below your discount floor until you approve it." },
  { from: "tally", via: ["collect"], to: "accounts", status: "flagged", action: "Sent reminders on overdue invoices and flagged one dispute for accounts." },
  { from: "bank", via: ["match"], to: "accounts", status: "done", action: "Matched a payment to its invoice and closed it in the books." },
  { from: "crm", via: ["follow"], to: "sales", status: "done", action: "Followed up a buyer who went quiet after a quote." },
  { from: "tally", via: ["brief"], to: "owner", status: "done", action: "Sent the morning brief: cash, orders and what needs you today." },
];

const CONTROL = [
  { lead: "Your data stays in your accounts.", body: "Your books, your bank, your WhatsApp. The system reads them where they live." },
  { lead: "Any AI provider can be switched.", body: "A provider change is a configuration, not a rebuild." },
  { lead: "Fixed price. You own it.", body: "No meter running. The code and the data are yours, documented." },
];

export default function HomeSystem() {
  return (
    <section className="hsys" aria-labelledby="hsys-h">
      {/* v45: the business os ghost word and a cool blob behind the map. */}
      <Blob tone="cool" style={{ width: 480, height: 480, left: -180, top: 360 }} />
      <Ghost text="business os" size="clamp(140px, 21vw, 300px)" style={{ top: 40 }} />
      <div className="container" style={{ position: "relative" }}>
        <p className="dd-label" style={{ marginBottom: 20 }}>dd/os</p>
        <h2 id="hsys-h" className="hsys-h sd-rise">
          {renderSerif("One system that does the daily work. {serif}Built around how your business already runs.{/serif}")}
        </h2>
        <div className="hsys-intro sd-rise">
          <p className="hsys-lead">
            Inside it, each agent does one real job: answers enquiries, builds quotes, chases payments. They share the
            same data, hand work to each other and stop wherever you want a say. We train your team to run them, change them and trust
            them.
          </p>
          <p className="hsys-pull">Rent an agent and it waits to be fed. Build a system and it runs.</p>
        </div>

        <div className="hsys-map sd-settle">
          <SystemMap
            tools={TOOLS}
            agents={AGENTS}
            people={PEOPLE}
            routes={ROUTES}
            title="Work moves from WhatsApp, the CRM, Excel, the books and the bank, through named agents in one system, to the sales team, the owner and accounts. A quote below the discount floor waits for the owner."
            towerNote="A demo. The activity is simulated and no real business is shown."
          />
        </div>

        <ul className="hsys-control">
          {CONTROL.map((c) => (
            <li key={c.lead} className="dd-tile dd-glass dd-pop">
              <p className="hsys-control-lead">{c.lead}</p>
              <p className="hsys-control-body">{c.body}</p>
            </li>
          ))}
        </ul>

        <div className="hsys-shelf">
          <h3 className="hsys-h3">Inside the system: the agents, named for the work they do.</h3>
          <p className="hsys-shelf-lead">
            Some carry the names you have already heard. Some are ours. All of them work inside one system, on your
            data, under your rules.
          </p>
          <AgentShelf groups={AGENT_GROUPS_IN} />
        </div>
      </div>

      <style>{`
        .hsys { padding: var(--section-py) 0; position: relative; overflow: hidden; }
        .hsys-h { font-size: var(--fs-h1); margin: 0 0 24px; max-width: 1000px; }
        .hsys-intro { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 24px 64px; align-items: end; margin-bottom: 56px; }
        .hsys-lead { font-size: 19px; line-height: 1.6; color: var(--fg-muted); margin: 0; max-width: 620px; }
        .hsys-pull { font-size: clamp(22px, 2vw, 28px); font-weight: 600 !important; letter-spacing: -0.03em; line-height: 1.25; color: var(--fg); margin: 0; max-width: 460px; }
        .hsys-control { list-style: none; margin: 40px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        
        .hsys-control-lead { font-size: 22px; font-weight: 700; letter-spacing: -0.03em; color: var(--fg); margin: 0 0 8px; }
        .hsys-control-body { font-size: 14.5px; line-height: 1.55; color: var(--fg-muted); margin: 0; }
        .hsys-shelf { margin-top: clamp(64px, 8vw, 104px); }
        .hsys-h3 { font-size: clamp(26px, 2.6vw, 40px); margin: 0 0 10px; }
        .hsys-shelf-lead { font-size: 16px; line-height: 1.6; color: var(--fg-muted); margin: 0 0 28px; max-width: 640px; }
        @media (max-width: 899px) {
          .hsys-intro { grid-template-columns: 1fr; margin-bottom: 40px; }
          .hsys-control { grid-template-columns: 1fr; gap: 16px; }
        }
      `}</style>
    </section>
  );
}
