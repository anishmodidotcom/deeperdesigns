import { NextResponse, after } from "next/server";
import {
  FIELD_MAX,
  LIMITS,
  checkRate,
  clientKey,
  originAllowed,
  readField,
} from "@/lib/api-guards";
import { isKnownFrom } from "@/lib/industry-slugs";
import { captureUnverified, readRegion, readSource } from "@/lib/leads";
import { cleanAttribution } from "@/lib/ad-attribution";
import { emailKey, generateCode, setCode } from "@/lib/otp-store";
import { normalizePhone } from "@/lib/phone";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  if (!originAllowed(req)) {
    return NextResponse.json(
      { ok: false, error: "Forbidden." },
      { status: 403 }
    );
  }

  const rate = await checkRate(
    `otpSend:${clientKey(req)}`,
    LIMITS.otpSend.limit,
    LIMITS.otpSend.windowMs
  );
  if (!rate.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many code requests. Try again later." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSeconds) },
      }
    );
  }

  try {
    const raw = (await req.json()) as Record<string, unknown>;
    const field = readField(raw.email, FIELD_MAX.email);
    const email = field.ok ? field.value.toLowerCase() : "";
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Enter a valid email." },
        { status: 400 }
      );
    }

    // v25.5: per-email cap on top of the per-IP cap above. Without it a
    // distributed sender could mail-bomb one inbox, 5 sends per IP.
    const emailRate = await checkRate(
      `otpSendEmail:${email}`,
      LIMITS.otpSendPerEmail.limit,
      LIMITS.otpSendPerEmail.windowMs
    );
    if (!emailRate.ok) {
      return NextResponse.json(
        { ok: false, error: "Too many code requests. Try again later." },
        {
          status: 429,
          headers: { "Retry-After": String(emailRate.retryAfterSeconds) },
        }
      );
    }

    // v43: the first Send carries the rest of the form, so a visitor who
    // leaves at the code step is still a lead. It is recorded as
    // UNVERIFIED after the response is sent, whether or not the code email
    // succeeds: a failed code email is exactly when the details matter.
    // Resend sends only the email, so it never records a second time.
    const name = readField(raw.name, FIELD_MAX.name);
    const business = readField(raw.business, FIELD_MAX.business);
    const phone = readField(raw.phone, FIELD_MAX.phone);
    if (name.ok && name.value && business.ok && business.value && phone.ok) {
      const industry = readField(raw.industry, FIELD_MAX.industry);
      const note = readField(raw.note, 500);
      const lead = {
        status: "UNVERIFIED" as const,
        source: readSource(raw.source),
        region: readRegion(raw.region),
        name: name.value,
        business: business.value,
        phone: normalizePhone(phone.value),
        email,
        industry:
          industry.ok && isKnownFrom(industry.value) ? industry.value : undefined,
        note: note.ok && note.value ? note.value : undefined,
        // v62: the ad tracking, on unfinished rows too.
        attribution: cleanAttribution(raw.attribution),
      };
      after(() => captureUnverified(lead));
    }

    const code = generateCode();
    await setCode(emailKey(email), code);

    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from:
            process.env.RESEND_FROM ??
            "Deeper Designs <no-reply@deeperdesigns.in>",
          to: [email],
          subject: "Your Deeper Designs verification code",
          text: `Your code is ${code}. Expires in 10 minutes. If you didn't request this, ignore.`,
          html: `<!doctype html><html><body style="background:#f7f8f8;padding:24px;font-family:system-ui,sans-serif;color:#111">
            <div style="max-width:480px;margin:0 auto;background:#fff;border:1px solid #e6e6ea;border-radius:12px;padding:28px;text-align:center">
              <p style="margin:0 0 14px;font:11px/1 monospace;letter-spacing:0.18em;color:#5E6AD2;text-transform:uppercase">DEEPER DESIGNS</p>
              <h1 style="margin:0 0 18px;font:300 22px/1.2 system-ui;letter-spacing:-0.02em">Your verification code</h1>
              <div style="display:inline-block;padding:14px 24px;background:#0A0A0A;color:#fff;border-radius:10px;font:600 30px/1 monospace;letter-spacing:0.4em;margin:8px 0 18px">${code}</div>
              <p style="margin:0;font:13px/1.6 system-ui;color:#666">Expires in 10 minutes. If you did not request this, ignore.</p>
            </div>
          </body></html>`,
        }),
      });
      if (!res.ok) {
        // v25 hotfix: the Resend error body used to be discarded. Log it
        // so a failing key or sending domain is visible in Vercel logs.
        const resendBody = await res.text().catch(() => "");
        console.error(
          JSON.stringify({
            route: "otp-send",
            event: "resend_failed",
            status: res.status,
            body: resendBody.slice(0, 500),
          }),
        );
        return NextResponse.json(
          { ok: false, error: "Could not send the code. Try again." },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true });
    }

    // Dev fallback: surface the code in the response so the form is
    // walkable. Gated behind NODE_ENV so production never leaks codes.
    if (process.env.NODE_ENV !== "production") {
      console.log(`[otp-send dev] ${email} -> ${code}`);
      return NextResponse.json({ ok: true, devCode: code });
    }
    console.error(
      JSON.stringify({ route: "otp-send", event: "email_not_configured" }),
    );
    return NextResponse.json(
      { ok: false, error: "Email delivery is not configured." },
      { status: 500 }
    );
  } catch (e) {
    // v25 hotfix: log the real error server-side, return a generic
    // message. Raw e.message used to go to the client.
    console.error(
      JSON.stringify({
        route: "otp-send",
        event: "unhandled_error",
        error: e instanceof Error ? `${e.name}: ${e.message}` : String(e),
      }),
    );
    return NextResponse.json(
      { ok: false, error: "Could not send the code. Try again." },
      { status: 500 }
    );
  }
}
