"use client";

import { useId, useState } from "react";
import { trackPreflightFreeLead } from "@/lib/meta-events";
import { ALL_FIVE, FREE_PROTOCOLS, ROLES } from "@/lib/preflight-free";

// v48: the Preflight Free form. No code step: the file goes to the email
// they type, so a wrong address only costs them the file. The server
// answers with the links, which show here at once.

type Done = { files: { label: string; name: string; url: string }[]; whatsapp: string; emailed: boolean; email: string };

const ERRORS: Record<string, string> = {
  name: "Add your name.",
  business: "Add your business name.",
  role: "Pick who you are.",
  email: "That email does not look right.",
  whatsapp: "Add your WhatsApp number with the country code, for example +91 98765 43210.",
  rate: "Too many tries from here. Wait a few minutes and try again.",
};
const FALLBACK = "Something went wrong and nothing was sent. Try again, or message us on WhatsApp.";

export default function FreeForm() {
  const id = useId();
  const [picked, setPicked] = useState<string[]>([ALL_FIVE]);
  const [role, setRole] = useState("");
  const [help, setHelp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<Done | null>(null);

  function toggle(slug: string) {
    if (slug === ALL_FIVE) return setPicked([ALL_FIVE]);
    setPicked((cur) => {
      const rest = cur.filter((s) => s !== ALL_FIVE);
      const next = rest.includes(slug) ? rest.filter((s) => s !== slug) : [...rest, slug];
      return next.length === 0 || next.length === FREE_PROTOCOLS.length ? [ALL_FIVE] : next;
    });
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const payload = {
      name: String(f.get("name") ?? ""),
      business: String(f.get("business") ?? ""),
      email: String(f.get("email") ?? ""),
      whatsapp: String(f.get("whatsapp") ?? ""),
      website: String(f.get("website") ?? ""),
      role,
      help,
      protocols: picked,
    };
    if (!role) return setError(ERRORS.role);
    setBusy(true);
    try {
      const res = await fetch("/api/preflight-free", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string } & Partial<Done>;
      if (!res.ok || !json.ok) {
        setError(ERRORS[json.error ?? ""] ?? FALLBACK);
        return;
      }
      trackPreflightFreeLead({
        email: payload.email,
        phone: payload.whatsapp.replace(/\D/g, ""),
        region: document.documentElement.dataset.region === "ae" ? "ae" : "in",
      });
      setDone({ files: json.files ?? [], whatsapp: json.whatsapp ?? "", emailed: json.emailed !== false, email: payload.email });
    } catch {
      setError(FALLBACK);
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="pff-card" aria-live="polite">
        <p className="pff-eyebrow">Sent</p>
        <h2 className="pff-h2">Your free layers are ready.</h2>
        <p className="pff-p">
          {done.emailed
            ? `We emailed the file to ${done.email}. You can also download it now.`
            : "Download it now. The email did not go out this time, so keep this page open."}
        </p>
        <ul className="pff-files">
          {done.files.map((file) => (
            <li key={file.name}>
              <a href={file.url} download={file.name} className="pff-btn">
                Download {file.label}
              </a>
            </li>
          ))}
        </ul>
        {done.whatsapp ? (
          <a href={done.whatsapp} target="_blank" rel="noopener noreferrer" className="pff-link">
            Send it to my WhatsApp
          </a>
        ) : null}
        <div className="pff-rule" />
        <p className="pff-p">
          Paste the file into your coding agent, give it the inputs it asks for, and point it at your live product.
        </p>
        <a href="/preflight#get-preflight" className="pff-link">
          Get full access: every layer, the launch blockers, twelve months of refreshes
        </a>
      </div>
    );
  }

  return (
    <form className="pff-card" onSubmit={submit} noValidate>
      <p className="pff-eyebrow">Get the free layers</p>

      <fieldset className="pff-fieldset">
        <legend className="pff-label">Which protocols</legend>
        <div className="pff-chips">
          <label className="pff-chip">
            <input type="checkbox" checked={picked.includes(ALL_FIVE)} onChange={() => toggle(ALL_FIVE)} />
            <span>All five (bundle)</span>
          </label>
          {FREE_PROTOCOLS.map((p) => (
            <label key={p.slug} className="pff-chip">
              <input type="checkbox" checked={picked.includes(p.slug)} onChange={() => toggle(p.slug)} />
              <span>{p.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="pff-label" htmlFor={`${id}-name`}>
        Name
      </label>
      <input className="pff-input" id={`${id}-name`} name="name" autoComplete="name" required maxLength={120} />

      <fieldset className="pff-fieldset">
        <legend className="pff-label">Who you are</legend>
        <div className="pff-chips">
          {ROLES.map((r) => (
            <label key={r} className="pff-chip">
              <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} />
              <span>{r}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="pff-label" htmlFor={`${id}-business`}>
        Business name
      </label>
      <input className="pff-input" id={`${id}-business`} name="business" autoComplete="organization" required maxLength={160} />

      <label className="pff-label" htmlFor={`${id}-whatsapp`}>
        WhatsApp number, with country code
      </label>
      <input
        className="pff-input"
        id={`${id}-whatsapp`}
        name="whatsapp"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="+91 98765 43210"
        required
        maxLength={32}
      />

      <label className="pff-label" htmlFor={`${id}-email`}>
        Email
      </label>
      <input className="pff-input" id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={254} />

      <label className="pff-check">
        <input type="checkbox" checked={help} onChange={(e) => setHelp(e.target.checked)} />
        <span>Would you like help with this?</span>
      </label>

      <div aria-hidden="true" className="pff-hp">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {error ? (
        <p className="pff-error" role="alert">
          {error}
        </p>
      ) : null}

      <button type="submit" className="pff-btn pff-submit" disabled={busy}>
        {busy ? "Sending" : "Send me the free layers"}
      </button>
      <p className="pff-fine">
        We email you the file and log your details so we can follow up. Tick help and we will message you on WhatsApp.
      </p>
    </form>
  );
}
