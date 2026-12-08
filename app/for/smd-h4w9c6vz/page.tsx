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
          A brand lives or dies in the months after the files go out. These two tools help your clients' teams stay on the strategy you wrote, and finish the rollout you designed. Built to carry your name, and yours to show.
        </p>
        <span className="md-sample">Sample brands and numbers, invented for this demo. No client of yours appears.</span>
      </section>

      <section className="md-sec">
        <div className="md-hubs">
          <Link href={`${BASE}/alignment`} className="md-card md-hub">
            <p className="md-tag">Tool 1</p>
            <h2>Brand Alignment Tracker</h2>
            <p>
              The client's team drops any post, ad, pack, deck or menu. It is checked against your strategy, not only the visuals, and scored with reasons and fixes. Every post is tracked, and each client gets a monthly brand-health view.
            </p>
            <p className="md-go">Try it with a sample brand →</p>
          </Link>
          <Link href={`${BASE}/launch`} className="md-card md-hub">
            <p className="md-tag">Tool 2</p>
            <h2>Launch System</h2>
            <p>
              The day a brand is delivered, the client is walked step by step through the digital and physical rollout, with owners, dates and photo proof on WhatsApp, until it reads 100% deployed.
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
            { k: "Challenge", h: "The handover is the weakest point", p: "Posts drift, colours get approximated, and half the rollout stalls. Nobody is wrong; nobody is checking." },
            { k: "Solution", h: "Check every asset, chase every step", p: "Each asset is read against the strategy and the visual rules. Each rollout step has an owner, a date and a photo as proof." },
            { k: "Impact", h: "You can show the brand holding", p: "A score you can point to each month, and a percent-deployed number the client can see. Both are things you can put in front of a client the same day." },
          ]}
        />
      </section>

      <section className="md-sec">
        <div className="md-card">
          <p className="md-label">How this works with you</p>
          <p style={{ color: "var(--md-ink)", fontSize: 17 }}>
            We become your tech team, under your name. You bring the clients and the strategy. We build the tools, set them up per client, and keep them running. These pages are a gift, not a sales page, and there is a third page with three more ideas for FMCG and F&amp;B brands.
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
