// v63 (Anish, 11 Dec 2026): every lead notification also goes to
// Anish's own Gmail, whatever NOTIFY_EMAIL is set to.
export const ANISH_GMAIL = "modianish11@gmail.com";

export function notifyRecipients(primary: string | undefined): string[] {
  const list = [primary, ANISH_GMAIL].filter((x): x is string => Boolean(x?.trim())).map((x) => x.trim());
  return [...new Set(list.map((x) => x.toLowerCase()))];
}
