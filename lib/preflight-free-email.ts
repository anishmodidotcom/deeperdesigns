// v48: the two Preflight Free emails. One to the person who signed up,
// with the file attached and linked; one to Anish, so a warm lead never
// waits for someone to open a sheet. Both go through Resend, as every
// other site email does, and neither ever throws.

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { WHATSAPP_HREF } from "@/lib/contact";
import {
  buttonRow,
  esc,
  eyebrowRow,
  footerRows,
  headingRow,
  paragraph,
  rule,
  shell,
  smallHeading,
  tickRows,
  wordmarkRow,
} from "@/lib/email-shell";
import type { FreeFile } from "@/lib/preflight-free";

const FROM = () => process.env.RESEND_FROM ?? "Deeper Designs <no-reply@deeperdesigns.in>";
const NOTIFY = () => process.env.NOTIFY_EMAIL ?? "anish.modi@deeperdesigns.in";

export type FreeSignup = {
  name: string;
  role: string;
  business: string;
  wantsHelp: boolean;
  phone: string; // digits, country code first
  email: string;
  region: string;
  pick: string;
  files: FreeFile[];
  origin: string;
  selfWhatsApp: string;
};

async function send(payload: Record<string, unknown>, event: string): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[preflight-free dev] ${event}: ${String(payload.subject)}`);
      return true;
    }
    console.error(JSON.stringify({ route: "preflight-free", event: "email_not_configured" }));
    return false;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      },
      body: JSON.stringify({ from: FROM(), ...payload }),
    });
    if (!res.ok) {
      console.error(
        JSON.stringify({
          route: "preflight-free",
          event: `${event}_failed`,
          status: res.status,
          body: (await res.text().catch(() => "")).slice(0, 300),
        }),
      );
      return false;
    }
    return true;
  } catch (e) {
    console.error(JSON.stringify({ route: "preflight-free", event: `${event}_error`, error: String(e) }));
    return false;
  }
}

// The attachment is read from the deployed public folder rather than
// fetched by URL, so it also works on a protected preview. The folder is
// a static path segment, which keeps the file trace to these six files.
async function attachment(f: FreeFile): Promise<{ filename: string; content: string } | null> {
  try {
    const buf = await readFile(join(process.cwd(), "public", "preflight-free", "4af0f223d0", f.name));
    return { filename: f.name, content: buf.toString("base64") };
  } catch (e) {
    console.error(JSON.stringify({ route: "preflight-free", event: "attachment_read_failed", file: f.name, error: String(e) }));
    return null;
  }
}

export async function sendFreeFile(s: FreeSignup): Promise<boolean> {
  const first = s.name.split(/\s+/)[0] || s.name;
  const links = s.files.map((f) => `${s.origin}${f.path}`);
  const subject = "Your Preflight Free file";
  const rows =
    wordmarkRow() +
    eyebrowRow("Preflight Free") +
    headingRow(`${first}, your free layers are attached`) +
    paragraph(
      "Paste the file into your coding agent (Claude Code, Cursor agent mode, Codex or similar), give it the inputs it asks for, and point it at your live product. It returns a score for each layer and a gap list.",
      15,
    ) +
    smallHeading("In this email") +
    tickRows(s.files.map((f) => f.label)) +
    s.files
      .map(
        (f, i) =>
          `<tr><td style="padding:0 0 10px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:14px;line-height:1.5;"><a href="${esc(links[i])}" style="color:#0A0A0B;">Download ${esc(f.name)}</a></td></tr>`,
      )
      .join("") +
    `<tr><td style="padding:4px 0 20px 0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;font-size:14px;line-height:1.5;"><a href="${esc(s.selfWhatsApp)}" style="color:#0A0A0B;">Send it to my WhatsApp</a></td></tr>` +
    rule() +
    smallHeading("Full access") +
    paragraph(
      "The full Preflight has every layer of all five protocols, the launch blockers and hard gates, the operator guide, the checklists, the field notes and twelve months of refreshes.",
      15,
    ) +
    buttonRow(`${s.origin}/preflight#get-preflight`, "Get full access") +
    rule() +
    footerRows([
      s.wantsHelp
        ? "You asked for help with this. We will message you on WhatsApp."
        : "Want help running it? Reply to this email or message us on WhatsApp.",
      `WhatsApp: ${WHATSAPP_HREF.split("?")[0]}`,
      "Deeper Designs Private Limited, Delhi and Dubai.",
    ]);
  const text = [
    `${first}, your Preflight Free file is attached.`,
    "",
    "Paste it into your coding agent, give it the inputs it asks for, and point it at your live product. It returns a score for each layer and a gap list.",
    "",
    ...s.files.map((f, i) => `${f.label}: ${links[i]}`),
    `Send it to my WhatsApp: ${s.selfWhatsApp}`,
    "",
    `Full access: ${s.origin}/preflight#get-preflight`,
    "",
    s.wantsHelp ? "You asked for help with this. We will message you on WhatsApp." : "Want help running it? Reply to this email.",
  ].join("\n");
  return send(
    {
      to: [s.email],
      reply_to: NOTIFY(),
      subject,
      html: shell({ title: subject, preheader: "Layer 1 of the Preflight protocols, ready to paste into your coding agent.", rows }),
      text,
      attachments: (await Promise.all(s.files.map(attachment))).filter(Boolean),
    },
    "file_email",
  );
}

export async function notifyFreeSignup(s: FreeSignup, leadWhatsApp: string): Promise<void> {
  const subject = `WARM LEAD · PREFLIGHT FREE (${s.region}) from ${s.name}${s.wantsHelp ? " · wants help" : ""}`;
  const lines: [string, string][] = [
    ["Name", s.name],
    ["Who they are", s.role],
    ["Business", s.business],
    ["Wants help", s.wantsHelp ? "Yes" : "No"],
    ["WhatsApp", `+${s.phone}`],
    ["Email", s.email],
    ["Region", s.region],
    ["Picked", s.pick],
  ];
  const text = [
    subject,
    "",
    ...lines.map(([k, v]) => `${k}: ${v}`),
    "",
    `Send them the file on WhatsApp (one tap): ${leadWhatsApp}`,
    "Logged in the DD leads sheet as WARM, source preflight-free, for DD Lead Pipeline.",
  ].join("\n");
  const html = `<!doctype html><html><body style="background:#f7f8f8;margin:0;padding:24px;font-family:system-ui,sans-serif">
    <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #e6e6ea;border-left:4px solid #B1EF4A;border-radius:12px;padding:28px">
      <p style="margin:0 0 14px;font:11px/1 monospace;letter-spacing:0.18em;color:#6B7076;text-transform:uppercase">WARM LEAD · PREFLIGHT FREE · ${esc(s.region)}</p>
      <h1 style="margin:0 0 18px;font:300 24px/1.2 system-ui;letter-spacing:-0.02em;color:#111">${esc(s.name)} · ${esc(s.business)}</h1>
      <table style="width:100%;border-collapse:collapse;border-top:1px solid #eee">
        ${lines.map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#888;font:13px/1.5 system-ui">${esc(k)}</td><td style="padding:6px 0;color:#111;font:13px/1.5 system-ui">${esc(v)}</td></tr>`).join("")}
      </table>
      <p style="margin:20px 0 0;font:14px/1.6 system-ui"><a href="${esc(leadWhatsApp)}">Send them the file on WhatsApp</a></p>
      <p style="margin:8px 0 0;font:12px/1.6 system-ui;color:#888">Logged in the DD leads sheet as WARM, source preflight-free, for DD Lead Pipeline.</p>
    </div></body></html>`;
  await send({ to: [NOTIFY()], reply_to: s.email, subject, text, html }, "notify_email");
}
