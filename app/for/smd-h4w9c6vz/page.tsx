import Link from "next/link";
import { Story } from "./ui";

const BASE = "/for/smd-h4w9c6vz";

export default function Home() {
  return (
    <div className="md-wrap">
      <section className="md-hero">
        <p className="md-kicker">For Manasi, from the team behind your tech</p>
        <h1>
          Your brands are delivered. <em>Two tools to keep them true after the handover.</em>
        </h1>
        <p className="md-lead">
          Great brand work has one weak moment: the day after handover. These two tools cover it, and they carry your name.
        </p>
        <span className="md-sample">Sample brands and numbers, invented for this demo. No client of yours appears.</span>
      </section>

      <section className="md-sec">
        <div className="md-hubs">
          <Link href={`${BASE}/alignment`} className="md-card md-hub">
            <p className="md-tag">Tool 1</p>
            <h2>Brand Alignment Tracker</h2>
            <p>
              Drop in a post, ad, pack, deck or menu. It is scored against your strategy first, then the visuals, with reasons and fixes. Every post is logged, and each client gets a monthly health view.
            </p>
            <p className="md-go">Try it with a sample brand →</p>
          </Link>
          <Link href={`${BASE}/launch`} className="md-card md-hub">
            <p className="md-tag">Tool 2</p>
            <h2>Launch System</h2>
            <p>
              From delivery day, the client is walked through every digital and physical rollout step, with owners, dates and WhatsApp photo proof, until it reads 100% deployed.
            </p>
            <p className="md-go">Roll out a sample brand →</p>
          </Link>
        </div>
      </section>

      <section className="md-sec">
        <h2>The gap these two close</h2>
        <p className="md-sub">The strategy and the identity are strong when you hand them over. Then they meet a team that was not in the room.</p>
        <Story
          items={[
            { k: "Challenge", h: "The handover is the weakest point", p: "Posts drift, colours get approximated, half the rollout stalls. Nobody is wrong. Nobody is checking." },
            { k: "Solution", h: "Check every asset, chase every step", p: "Each asset is read against the strategy and the visual rules. Each rollout step has an owner, a date and a photo as proof." },
            { k: "Impact", h: "You can show the brand holding", p: "A monthly score you can point to, and a percent-deployed number the client can see." },
          ]}
        />
      </section>

      <section className="md-sec">
        <div className="md-card">
          <p className="md-label">How this works with you</p>
          <p style={{ color: "var(--md-ink)", fontSize: 17 }}>
            We become your tech team, under your name. You bring the clients and the strategy, we build and run the tools for each client. These pages are our gift to you. A third page has three more ideas for FMCG and F&amp;B.
          </p>
          <p style={{ marginTop: 14 }}>
            <Link className="md-btn md-btn-ac" href={`${BASE}/alignment`}>Start with the tracker</Link>{" "}
            <Link className="md-btn md-btn-ghost" href={`${BASE}/ideas`}>Skip to the three ideas</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
