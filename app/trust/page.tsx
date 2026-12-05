import type { Metadata } from "next";
import OngoingRelationship from "@/components/OngoingRelationship";
import { StructuredData } from "@/components/StructuredData";
import StandardCTA from "@/components/StandardCTA";
import { renderSerif } from "@/components/industry/text";
import { Blob, Ghost } from "@/components/brand/Surfaces";

// v28 Part 5: the trust, security and reliability page. Answers the three
// real objections to custom software from a founder-led team: is it secure,
// does it hold up, and what happens if you disappear.
//
// Deliberately contains NO response time, resolution time or uptime
// percentage. Those numbers are pending confirmation and inventing one here
// would be exactly the kind of claim the rest of the site refuses to make.
// A follow-up pass adds the real commitments.

const DESCRIPTION =
  "How we build, secure and support the software we make: access control, encrypted and backed up data, real cloud infrastructure, and code and data you own and can take with you.";

const SECTIONS = [
  {
    label: "How we build it",
    body: "Every system we build has its own login and access control, so people see only what their role allows. No shared logins. Data is encrypted, backed up regularly, and stays yours. We do not train anything on your business data, and we do not sell it.",
  },
  {
    label: "What it runs on",
    body: "Your software runs on the same cloud infrastructure large companies use, so it scales when your traffic does. We monitor it, and we know when something is wrong before you call us. Model-agnostic by design, so a provider change is a configuration, not a rebuild.",
  },
  {
    label: "When something breaks",
    body: "Things break. What matters is what happens next. We maintain what we build, and you can reach us on WhatsApp, not a ticket portal that answers in three days.",
  },
  {
    label: "If you ever want to leave",
    body: "You own the code and the data, and we hand over both, documented, whenever you ask. You are never locked to us. That is the point of owning your software instead of renting it. We build on standard, widely used technology, not anything exotic, so any competent development team can pick it up and carry on.",
  },
  // v35 part 3.2: the protocol block. It sits after the block about
  // leaving with what you own, because it is the other half of that
  // answer: what your team inherits, in writing.
  {
    label: "A written protocol for every block",
    body: "Every system ships with its protocol: how it runs, what it must never do, what it does when a provider fails, and who decides. It is how we stand behind what we build, and it is what your team inherits if you ever move on.",
  },
  {
    label: "We run our own on it",
    body: "Outpost, Oviya Studio and Deeper Content are our own products, live, running on the same stack we build yours on. If it were fragile, we would be the first to know.",
  },
];

export const metadata: Metadata = {
  title: "Trust, Security and Support · Deeper Designs",
  description: DESCRIPTION,
  alternates: { canonical: "https://www.deeperdesigns.in/trust" },
  openGraph: {
    title: "Trust, Security and Support · Deeper Designs",
    description: DESCRIPTION,
    url: "https://www.deeperdesigns.in/trust",
    siteName: "Deeper Designs",
    images: [
      {
        url: "/brand/og-deeperdesigns.png",
        width: 1200,
        height: 630,
        alt: "Trust, Security and Support · Deeper Designs",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trust, Security and Support · Deeper Designs",
    description: DESCRIPTION,
    images: ["/brand/og-deeperdesigns.png"],
  },
};

const TRUST_LD = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Software you can actually rely on, and keep",
  description: DESCRIPTION,
  url: "https://www.deeperdesigns.in/trust",
  isPartOf: {
    "@type": "Organization",
    name: "Deeper Designs",
    url: "https://www.deeperdesigns.in",
  },
};

export default function Trust() {
  return (
    <main id="main" style={{ paddingTop: "120px", position: "relative", overflow: "hidden" }}>
      {/* v45: dd/studio atmosphere behind the page hero. */}
      <Blob tone="cool" style={{ width: 520, height: 520, left: -180, top: -120 }} />
      <Ghost text="business os" size="clamp(120px, 20vw, 300px)" style={{ top: 150 }} />
      <StructuredData data={TRUST_LD} />

      <section style={{ padding: "60px 0 var(--section-py)" }}>
        <div className="container" style={{ maxWidth: "880px" }}>
          <h1
            style={{
              fontSize: "var(--fs-display)",
              fontWeight: 500,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              marginBottom: "32px",
            }}
          >
            {renderSerif(
              "Software you can actually rely on, {serif}and keep.{/serif}",
            )}
          </h1>
          <p
            style={{
              fontSize: "21px",
              color: "var(--fg-muted)",
              lineHeight: 1.6,
              maxWidth: "760px",
            }}
          >
            The honest worry with custom software is not whether it works on
            day one. It is whether it is secure, whether it holds up, and what
            happens to you if the people who built it disappear. Here are the
            answers.
          </p>
        </div>
      </section>

      {SECTIONS.map((s) => (
        <section key={s.label} style={{ paddingBottom: "var(--section-py)" }}>
          <div className="container" style={{ maxWidth: "880px" }}>
            <h2
              className="mono"
              style={{
                fontSize: "11px",
                fontWeight: 500,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "var(--dd-eyebrow-on-dark)",
                margin: "0 0 18px",
              }}
            >
              {s.label}
            </h2>
            <p
              style={{
                fontSize: "19px",
                lineHeight: 1.65,
                color: "var(--fg)",
                margin: 0,
              }}
            >
              {s.body}
            </p>
          </div>
        </section>
      ))}

      {/* v30 part 7: what happens after a system is live. The same
          section renders on /about; it answers the same question on both
          pages. */}
      <OngoingRelationship />

      <StandardCTA />
    </main>
  );
}
