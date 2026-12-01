// v44: retired from the homepage (Anish, 1 Dec: no software or tool names
// anywhere in the copy). Kept here, unused, with its logos in /public/logos.
import Image from "next/image";

// v15 discipline axis, max 3: DESIGN, BUILD, OPS.
// Tooling consolidated from the earlier 7-group taxonomy. BUILD now spans
// AI models + framework + data; OPS spans automation + analytics + distribution.
const GROUPS = [
  { label: "DESIGN", items: [
    { name: "Figma", logo: "/logos/figma.svg" },
    { name: "Framer", logo: "/logos/framer.svg" },
  ]},
  { label: "BUILD", items: [
    { name: "Claude", logo: "/logos/anthropic.svg" },
    { name: "ChatGPT", logo: "/logos/openai.svg" },
    { name: "Gemini", logo: "/logos/googlegemini.svg" },
    { name: "Claude Code", logo: "/logos/claude.svg" },
    { name: "Cursor", logo: "/logos/cursor.svg" },
    { name: "Next.js", logo: "/logos/nextdotjs.svg" },
    { name: "React", logo: "/logos/react.svg" },
    { name: "Vercel", logo: "/logos/vercel.svg" },
    { name: "GitHub", logo: "/logos/github.svg" },
    { name: "Supabase", logo: "/logos/supabase.svg" },
    { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
    { name: "Resend", logo: "/logos/resend.svg" },
    { name: "Cloudflare", logo: "/logos/cloudflare.svg" },
  ]},
  { label: "OPS", items: [
    { name: "n8n", logo: "/logos/n8n.svg" },
    { name: "Zapier", logo: "/logos/zapier.svg" },
    { name: "Make", logo: "/logos/make.svg" },
    { name: "PostHog", logo: "/logos/posthog.svg" },
    { name: "Linear", logo: "/logos/linear.svg" },
    { name: "Notion", logo: "/logos/notion.svg" },
    { name: "Google Analytics", logo: "/logos/googleanalytics.svg" },
    { name: "WhatsApp", logo: "/logos/whatsapp.svg" },
    { name: "Meta Ads", logo: "/logos/meta.svg" },
    { name: "Google Ads", logo: "/logos/googleads.svg" },
    { name: "LinkedIn", logo: "/logos/linkedin.svg" },
  ]},
];

export default function HomeStack() {
  return (
    <section style={{ padding: "var(--section-py) 0", background: "var(--bg-elev)" }}>
      <div className="container">
        <h2 className="sd-rise" style={{ fontSize: "var(--fs-h1)", fontWeight: 500, lineHeight: 1.1, letterSpacing: "-0.02em", marginBottom: "16px" }}>
          What we build with.
        </h2>
        <p style={{ fontSize: "17px", color: "var(--fg-muted)", marginBottom: "12px", maxWidth: "640px" }}>
          The tools change every month. The judgment does not.
        </p>
        {/* v22.1: the plain-language translation, directly above the wall. */}
        <p style={{ fontSize: "17px", color: "var(--fg-muted)", marginBottom: "64px", maxWidth: "640px" }}>
          The same tools serious software companies build on. You never have to touch any of it.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {GROUPS.map(g => (
            <div key={g.label}>
              <p className="mono" style={{ color: "var(--fg-dim)", marginBottom: "16px" }}>{g.label}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                {g.items.map(it => (
                  <div key={it.name} style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 16px", border: "1px solid var(--border)", borderRadius: "10px", background: "#FFFFFF" }}>
                    <Image src={it.logo} alt={it.name} width={20} height={20} />
                    <span style={{ fontSize: "14px", color: "#0A0A0A" }}>{it.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
