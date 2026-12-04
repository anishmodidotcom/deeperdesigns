// v52: DD Leads CRM, the Google Sheet the DD Lead Pipeline works from.
// Every sign-up on the site now lands here (Anish, 4 Dec 2026):
//   "Website leads"   audit requests and the other lead-form sign-ups
//   "Preflight Free"  Preflight Free sign-ups (lib/preflight-free-crm.ts)
// Written by the site's service account, which has Editor on the sheet.
// A sheet ID is not a secret; CRM_SHEET_ID can override it.

export const CRM_SHEET_ID = process.env.CRM_SHEET_ID ?? "1F7XpFUTj8CwGJGwFTiUGtCSYbDH5YF_SHdUUSzF2e_U";

// "2026-12-03 00:12", in India time, like the sheet's other tabs.
export function ist(at: Date): string {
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
