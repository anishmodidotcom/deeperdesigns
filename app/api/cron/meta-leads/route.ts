import { NextResponse } from "next/server";
import { checkRate, clientKey } from "@/lib/api-guards";
import { CRM_SHEET_ID } from "@/lib/crm";
import { notifyRecipients } from "@/lib/notify";
import { appendValues, isSheetsConfigured, readRange, sheetTitles, writeRanges } from "@/lib/preflight-sheets";
import { nowIst } from "@/lib/track-log";

// v63 (Anish, 11 Dec 2026): email every new Meta instant-form lead.
//
// Meta writes each instant-form lead to its own tab in DD Leads CRM
// (DD_IN_Audit_Form_..., DD_AE_Audit_Form_...), but nothing told Anish.
// This route reads every such tab, and for each lead id not yet listed in
// the 'Meta lead emails' tab, emails Anish with every field, then lists
// the id there. Called every 5 minutes by .github/workflows/meta-leads.yml.
// Safe to call by anyone: it only ever emails a lead once.
//
// The first run, with 'Meta lead emails' empty, lists the leads already in
// the sheet as "existing" without emailing them.

const LOG_TAB = "Meta lead emails";
const FORM_TAB = /^DD_.*_Form_/;
const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL ?? "anish.modi@deeperdesigns.in";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const rate = await checkRate(`metaLeadsCron:${clientKey(req)}`, 30, 60 * 60 * 1000);
  if (!rate.ok) return NextResponse.json({ ok: false }, { status: 429 });
  if (!CRM_SHEET_ID || !isSheetsConfigured(CRM_SHEET_ID)) {
    return NextResponse.json({ ok: false, error: "sheets_not_configured" }, { status: 500 });
  }
  try {
    const titles = (await sheetTitles(CRM_SHEET_ID)).filter((t) => FORM_TAB.test(t));
    const logged = new Set((await readRange(CRM_SHEET_ID, `'${LOG_TAB}'!B2:B`)).map((r) => r[0]).filter(Boolean));
    const seeding = logged.size === 0;
    let emailed = 0;
    let seeded = 0;
    const failed: string[] = [];

    for (const tab of titles) {
      const rows = await readRange(CRM_SHEET_ID, `'${tab}'!A1:AZ`);
      const head = rows[0] ?? [];
      const idCol = head.indexOf("id");
      if (idCol < 0) continue;
      for (const r of rows.slice(1)) {
        const id = (r[idCol] ?? "").trim();
        if (!id || logged.has(id)) continue;
        logged.add(id);
        if (seeding) {
          await appendValues(CRM_SHEET_ID, [[nowIst(), id, tab, "existing before 11 Dec notifier, not emailed"]], `'${LOG_TAB}'!A1`);
          seeded++;
          continue;
        }
        const fields = head.map((h, i) => [h, (r[i] ?? "").toString()] as const);
        const ok = await sendLeadEmail(tab, fields);
        await appendValues(CRM_SHEET_ID, [[nowIst(), id, tab, ok ? "emailed" : "email failed"]], `'${LOG_TAB}'!A1`);
        if (ok) emailed++;
        else failed.push(id);
      }
    }
    // v64: a heartbeat, so anyone can see the check is running.
    await writeRanges(CRM_SHEET_ID, [
      { range: `'${LOG_TAB}'!F1:G1`, values: [["Last check (IST)", `${nowIst()} (${req.headers.get("user-agent")?.includes("vercel-cron") ? "Vercel cron" : "manual"})`]] },
    ]);
    return NextResponse.json({ ok: true, tabs: titles.length, emailed, seeded, failed });
  } catch (e) {
    console.error(JSON.stringify({ route: "cron-meta-leads", error: e instanceof Error ? e.message : String(e) }));
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}

function pretty(v: string): string {
  return v.replace(/^p:/, "").replace(/_/g, " ");
}

async function sendLeadEmail(tab: string, fields: readonly (readonly [string, string])[]): Promise<boolean> {
  const get = (k: string) => fields.find(([h]) => h === k)?.[1] ?? "";
  const market = /_AE_/.test(tab) ? "UAE" : /_IN_/.test(tab) ? "India" : "";
  const name = get("full_name") || "No name";
  const text = [
    `New Meta instant-form lead${market ? ` (${market})` : ""}.`,
    "",
    ...fields.filter(([, v]) => v).map(([h, v]) => `${pretty(h)}: ${h === "phone_number" ? v.replace(/^p:/, "") : v}`),
    "",
    `Sheet tab: ${tab} (DD Leads CRM)`,
  ].join("\n");
  if (!process.env.RESEND_API_KEY) {
    console.log(`[meta-leads dev] ${name}`);
    return true;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${process.env.RESEND_API_KEY}` },
      body: JSON.stringify({
        from: process.env.RESEND_FROM ?? "Deeper Designs <no-reply@deeperdesigns.in>",
        to: notifyRecipients(NOTIFY_EMAIL),
        ...(get("email") ? { reply_to: get("email") } : {}),
        subject: `New Meta form lead: ${name}${market ? ` (${market})` : ""}`,
        text,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
