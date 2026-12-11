// v43: every lead is kept, not only emailed.
//
// Until v43 a lead existed only as the notification email, and only once
// the visitor had entered the code. Someone who filled the form, pressed
// Send and then left at the code step was lost entirely: the name,
// business and phone never left their browser. Now:
//
//   1. Send code  -> an UNVERIFIED notice email (its own subject) and an
//                    UNVERIFIED row in the leads sheet.
//   2. Code entered and submitted -> the usual notification email (now with
//                    the region) and a VERIFIED row in the same sheet.
//
// A person with an UNVERIFIED row and no VERIFIED row after it dropped off
// at the code step. Rows are only ever appended, never edited, so a slow
// or failed sheet write can never lose or corrupt an earlier row.
//
// The sheet is LEADS_SHEET_ID, written with the same service account as
// the Preflight queue (GOOGLE_SERVICE_ACCOUNT_JSON). Without the id, rows
// are skipped and logged; the emails still go out. Nothing here ever
// throws: a lead capture failure must never block the form.

import { checkRate } from "@/lib/api-guards";
import { notifyRecipients } from "@/lib/notify";
import { CRM_SHEET_ID, ist } from "@/lib/crm";
import { appendValues, isSheetsConfigured } from "@/lib/preflight-sheets";
import { type Attribution, attributionLine } from "@/lib/ad-attribution";
import type { Region } from "@/lib/region";

export type LeadSource = "lead" | "community" | "audit" | "partner" | "preflight-free";
// v48: WARM is a Preflight Free sign-up: no code step (the file goes to the
// email they typed), and a warm lead for DD Lead Pipeline.
export type LeadStatus = "UNVERIFIED" | "VERIFIED" | "WARM";

export const REGION_NAME: Record<Region, string> = { ae: "UAE", in: "India" };

export function readRegion(value: unknown): Region {
  return value === "ae" ? "ae" : "in";
}

export function readSource(value: unknown): LeadSource {
  return value === "community" || value === "audit" || value === "partner"
    ? value
    : "lead";
}

// The label each source carries in an UNVERIFIED subject. The verified
// labels live with the notification email in the start-your-study route.
const SOURCE_LABEL: Record<LeadSource, string> = {
  lead: "POSSIBILITY REQUEST",
  community: "COMMUNITY SIGNUP",
  audit: "AUDIT REQUEST",
  partner: "PARTNER ENQUIRY",
  "preflight-free": "PREFLIGHT FREE",
};

export type Lead = {
  status: LeadStatus;
  source: LeadSource;
  region: Region;
  name: string;
  business: string;
  // Digits only, country code first, as normalizePhone returns it.
  phone: string;
  email: string;
  industry?: string;
  note?: string;
  // v61: utm_* and fbclid from the ad click, if any.
  attribution?: Attribution;
};

// The sheet's fixed column order. Never reorder, never insert in the
// middle; add new columns at the end only.
//
//   timestamp | status | source | region | name | business | phone |
//   email | industry | note | attribution (v61)
function toRow(lead: Lead, at: Date): string[] {
  return [
    at.toISOString(),
    lead.status,
    lead.source,
    REGION_NAME[lead.region],
    lead.name,
    lead.business,
    lead.phone ? `+${lead.phone}` : "",
    lead.email,
    lead.industry ?? "",
    lead.note ?? "",
    attributionLine(lead.attribution),
  ];
}

// v52 (Anish, 4 Dec 2026): sign-ups go to DD Leads CRM, tab "Website
// leads", which the DD Lead Pipeline works from. Same columns as before,
// with the time in IST, plus two the pipeline fills in by hand:
//
//   Captured on (IST) | Status | Source | Region | Full name | Business |
//   Phone | Email | Industry | What they wrote | Moved to pipeline (Y/N) |
//   Notes
//
// Preflight Free sign-ups are not written here: they have their own tab
// in the same sheet (lib/preflight-free-crm.ts), and one sign-up should
// not appear twice.
//
// The old "DD leads" sheet (LEADS_SHEET_ID) still gets every row as a
// backup, so nothing is lost if either write fails. Each write is tried
// on its own and neither ever throws.
const CRM_LEADS_RANGE = "'Website leads'!A1";

function toCrmRow(lead: Lead, at: Date): string[] {
  // v61: attribution goes after the two hand-filled columns, so nothing
  // the Lead Pipeline relies on moves: ... | Moved to pipeline | Notes |
  // Attribution.
  const row = toRow(lead, at);
  row[0] = ist(at);
  const attribution = row.pop() ?? "";
  return [...row, "", "", attribution];
}

async function tryAppend(target: "crm" | "dd-leads", lead: Lead, run: () => Promise<void>): Promise<void> {
  try {
    await run();
  } catch (e) {
    console.error(
      JSON.stringify({
        route: "leads",
        event: "leads_sheet_append_failed",
        target,
        status: lead.status,
        error: e instanceof Error ? `${e.name}: ${e.message}` : String(e),
      }),
    );
  }
}

export async function appendLead(lead: Lead): Promise<void> {
  const at = new Date();
  const backupId = process.env.LEADS_SHEET_ID;
  const writes: Promise<void>[] = [];
  if (lead.source !== "preflight-free" && isSheetsConfigured(CRM_SHEET_ID)) {
    writes.push(tryAppend("crm", lead, () => appendValues(CRM_SHEET_ID, [toCrmRow(lead, at)], CRM_LEADS_RANGE)));
  }
  if (isSheetsConfigured(backupId)) {
    writes.push(tryAppend("dd-leads", lead, () => appendValues(backupId, [toRow(lead, at)])));
  }
  if (writes.length === 0) {
    console.error(
      JSON.stringify({
        route: "leads",
        event: "leads_sheet_not_configured",
        status: lead.status,
        source: lead.source,
      }),
    );
    return;
  }
  await Promise.all(writes);
}

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL ?? "anish.modi@deeperdesigns.in";

// One UNVERIFIED notice per address per half hour. Pressing Send again,
// or coming back to the form a minute later, does not mail Anish twice.
const UNVERIFIED_WINDOW_MS = 30 * 60 * 1000;

export function unverifiedSubject(lead: Lead): string {
  return `UNVERIFIED ${SOURCE_LABEL[lead.source]} (${REGION_NAME[lead.region]}) from ${lead.name}`;
}

// Called from /api/otp-send, after the response has gone back to the
// visitor, so the code email is never slowed down by it.
export async function captureUnverified(lead: Lead): Promise<void> {
  try {
    const once = await checkRate(
      `unverifiedLead:${lead.email.toLowerCase()}`,
      1,
      UNVERIFIED_WINDOW_MS,
    );
    if (!once.ok) return;
    await Promise.all([sendUnverifiedNotice(lead), appendLead(lead)]);
  } catch (e) {
    console.error(
      JSON.stringify({
        route: "leads",
        event: "unverified_capture_error",
        error: e instanceof Error ? `${e.name}: ${e.message}` : String(e),
      }),
    );
  }
}

const UNVERIFIED_NOTE =
  "Filled the form and asked for a code, but has not entered it yet. If a verified email for the same person follows, use that one.";

async function sendUnverifiedNotice(lead: Lead): Promise<void> {
  const subject = unverifiedSubject(lead);
  const phone = lead.phone ? `+${lead.phone}` : "";
  const text = [
    `UNVERIFIED ${SOURCE_LABEL[lead.source]}`,
    UNVERIFIED_NOTE,
    "",
    `Region: ${REGION_NAME[lead.region]}`,
    `Name: ${lead.name}`,
    `Business: ${lead.business}`,
    `Email (not verified): ${lead.email}`,
    `Phone: ${phone}`,
    ...(lead.industry ? [`From industry page: ${lead.industry}`] : []),
    ...(lead.note ? ["", "What they want to improve:", lead.note] : []),
    ...(attributionLine(lead.attribution) ? ["", `Ad tracking: ${attributionLine(lead.attribution)}`] : []),
  ].join("\n");

  const row = (k: string, v: string) =>
    `<tr><td style="padding:6px 14px 6px 0;color:#888;font:13px/1.5 system-ui">${k}</td><td style="padding:6px 0;color:#111;font:13px/1.5 system-ui">${escapeHtml(v)}</td></tr>`;
  const html = `<!doctype html><html><body style="background:#f7f8f8;margin:0;padding:24px;font-family:system-ui,sans-serif">
    <div style="max-width:560px;margin:0 auto;background:#fff;border:1px solid #e6e6ea;border-left:4px solid #9AA0A6;border-radius:12px;padding:28px">
      <p style="margin:0 0 14px;font:11px/1 monospace;letter-spacing:0.18em;color:#6B7076;text-transform:uppercase">UNVERIFIED ${SOURCE_LABEL[lead.source]} · ${REGION_NAME[lead.region]}</p>
      <h1 style="margin:0 0 10px;font:300 24px/1.2 system-ui;letter-spacing:-0.02em;color:#111">${escapeHtml(lead.name)} · ${escapeHtml(lead.business)}</h1>
      <p style="margin:0 0 22px;font:14px/1.6 system-ui;color:#555">${UNVERIFIED_NOTE}</p>
      <table style="width:100%;border-collapse:collapse;border-top:1px solid #eee">
        ${row("Region", REGION_NAME[lead.region])}
        ${row("Name", lead.name)}
        ${row("Business", lead.business)}
        ${lead.note ? row("Wants to improve", lead.note) : ""}
        ${row("Email (not verified)", lead.email)}
        ${row("Phone", phone)}
        ${lead.industry ? row("From industry page", lead.industry) : ""}
        ${attributionLine(lead.attribution) ? row("Ad tracking", attributionLine(lead.attribution)) : ""}
      </table>
    </div>
  </body></html>`;

  if (!process.env.RESEND_API_KEY) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[leads dev] ${subject}\n${text}`);
      return;
    }
    console.error(JSON.stringify({ route: "leads", event: "email_not_configured" }));
    return;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${process.env.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM ?? "Deeper Designs <no-reply@deeperdesigns.in>",
      to: notifyRecipients(NOTIFY_EMAIL),
      reply_to: lead.email,
      subject,
      text,
      html,
    }),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    console.error(
      JSON.stringify({
        route: "leads",
        event: "unverified_notice_failed",
        status: res.status,
        body: body.slice(0, 500),
      }),
    );
  }
}

function escapeHtml(s: string): string {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c] ?? c,
  );
}
