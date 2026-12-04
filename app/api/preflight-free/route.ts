// v48: Preflight Free sign-up. Validates the form, logs a WARM lead in
// the leads sheet for DD Lead Pipeline, emails the file (attached and
// linked) and tells Anish. The visitor gets the links back at once, so a
// slow inbox never stands between them and the file.

import { NextResponse } from "next/server";
import { checkRate, clientKey, FIELD_MAX, originAllowed, readField } from "@/lib/api-guards";
import { appendLead, REGION_NAME } from "@/lib/leads";
import { appendCrmSignup } from "@/lib/preflight-free-crm";
import { notifyFreeSignup, sendFreeFile } from "@/lib/preflight-free-email";
import { ALL_FIVE, FREE_PROTOCOLS, filesFor, pickLabel, ROLES, selfWhatsAppHref } from "@/lib/preflight-free";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function bad(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(req: Request) {
  if (!originAllowed(req)) return bad("origin", 403);

  const rate = await checkRate(`preflightFree:${clientKey(req)}`, 6, 60 * 60 * 1000);
  if (!rate.ok) return bad("rate", 429);

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return bad("json");
  }

  // Honeypot: a field people never see. Bots fill it; we answer as if all
  // went well and do nothing.
  if (typeof body.website === "string" && body.website.trim()) {
    return NextResponse.json({ ok: true, files: [] });
  }

  const name = readField(body.name, FIELD_MAX.name);
  const business = readField(body.business, FIELD_MAX.business);
  const email = readField(body.email, FIELD_MAX.email);
  const phoneRaw = readField(body.whatsapp, FIELD_MAX.phone);
  const role = typeof body.role === "string" && (ROLES as readonly string[]).includes(body.role) ? body.role : "";
  if (!name.ok || !name.value) return bad("name");
  if (!business.ok || !business.value) return bad("business");
  if (!email.ok || !EMAIL_RE.test(email.value)) return bad("email");
  if (!role) return bad("role");

  // The form asks for the number with its country code. Accept "+", "00"
  // or bare digits; keep digits only, country code first.
  if (!phoneRaw.ok) return bad("whatsapp");
  const digits = phoneRaw.value.replace(/^\s*00/, "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) return bad("whatsapp");

  const pickedIn = Array.isArray(body.protocols) ? body.protocols.filter((v): v is string => typeof v === "string") : [];
  const valid = new Set([ALL_FIVE, ...FREE_PROTOCOLS.map((p) => p.slug)]);
  const picked = pickedIn.filter((v) => valid.has(v));
  const wantsHelp = body.help === true;

  const perEmail = await checkRate(`preflightFreeEmail:${email.value.toLowerCase()}`, 3, 24 * 60 * 60 * 1000);
  if (!perEmail.ok) return bad("rate", 429);

  const origin = new URL(req.url).origin;
  const files = filesFor(picked);
  const pick = pickLabel(picked);
  const region = digits.startsWith("971") ? "ae" : "in";
  const selfWhatsApp = selfWhatsAppHref(digits, origin, files);
  const first = name.value.split(/\s+/)[0] || name.value;
  const leadWhatsApp = `https://wa.me/${digits}?text=${encodeURIComponent(
    [
      `Hi ${first}, Anish from Deeper Designs. Here is your Preflight Free file:`,
      ...files.map((f) => `${origin}${f.path}`),
      wantsHelp ? "You asked for help running it. When suits you for a working session?" : "Shout if you want help running it.",
    ].join("\n"),
  )}`;

  const signup = {
    name: name.value,
    role,
    business: business.value,
    wantsHelp,
    phone: digits,
    email: email.value,
    region: REGION_NAME[region],
    pick,
    files,
    origin,
    selfWhatsApp,
  };

  const [sent] = await Promise.all([
    sendFreeFile(signup),
    appendLead({
      status: "WARM",
      source: "preflight-free",
      region,
      name: name.value,
      business: business.value,
      phone: digits,
      email: email.value,
      note: `Role: ${role}; wants help: ${wantsHelp ? "Yes" : "No"}; picked: ${pick}`,
    }),
    // v48: and a warm lead in DD Leads CRM for the Lead Pipeline.
    appendCrmSignup({
      name: name.value,
      role,
      business: business.value,
      wantsHelp,
      phone: digits,
      email: email.value,
      region: REGION_NAME[region],
      pick,
    }),
    notifyFreeSignup(signup, leadWhatsApp),
  ]);

  return NextResponse.json({
    ok: true,
    emailed: sent,
    files: files.map((f) => ({ label: f.label, name: f.name, url: f.path })),
    whatsapp: selfWhatsApp,
  });
}
