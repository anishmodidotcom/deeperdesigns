// v48: every Preflight Free sign-up also lands in DD Leads CRM, the sheet
// the DD Lead Pipeline works from, on its own "Preflight Free" tab, as a
// warm lead (Anish, 2 Dec 2026). The site's own capture log (LEADS_SHEET_ID,
// lib/leads.ts) still gets its row as well; this is the second write.
//
// The service account needs Editor on DD Leads CRM. Until that is shared
// the append fails with a 403, which is logged and nothing else: the
// visitor still gets the file, the DD leads row is still written and the
// WARM LEAD email still goes to Anish.
//
// Fixed column order, matching the tab's header row. Never reorder; add
// new columns at the end only. The last two are for the Lead Pipeline to
// fill and are written blank.
//   Captured on (IST) | Status | Source | Region | Full name |
//   Who they are | Business | Wants help (Y/N) | Protocols picked |
//   WhatsApp | Email | Moved to pipeline (Y/N) | Notes

import { appendValues, isSheetsConfigured } from "@/lib/preflight-sheets";

// DD Leads CRM. A sheet ID is not a secret; CRM_SHEET_ID can override it.
const CRM_SHEET_ID = process.env.CRM_SHEET_ID ?? "1F7XpFUTj8CwGJGwFTiUGtCSYbDH5YF_SHdUUSzF2e_U";
const CRM_RANGE = "'Preflight Free'!A1";

export type CrmSignup = {
  name: string;
  role: string;
  business: string;
  wantsHelp: boolean;
  phone: string; // digits with country code, no plus
  email: string;
  region: string; // "UAE" | "India"
  pick: string;
};

function ist(at: Date): string {
  // "2026-12-03 00:12", in India time, like the Meta Leads tab.
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(at);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")} ${get("hour")}:${get("minute")}`;
}

export function crmRow(s: CrmSignup, at: Date): string[] {
  return [
    ist(at),
    "WARM",
    "Preflight Free",
    s.region,
    s.name,
    s.role,
    s.business,
    s.wantsHelp ? "Y" : "N",
    s.pick,
    s.phone ? `+${s.phone}` : "",
    s.email,
    "",
    "",
  ];
}

export async function appendCrmSignup(s: CrmSignup): Promise<void> {
  if (!isSheetsConfigured(CRM_SHEET_ID)) return;
  try {
    await appendValues(CRM_SHEET_ID, [crmRow(s, new Date())], CRM_RANGE);
  } catch (e) {
    console.error(
      JSON.stringify({
        route: "preflight-free",
        event: "crm_append_failed",
        error: e instanceof Error ? `${e.name}: ${e.message}` : String(e),
      }),
    );
  }
}
