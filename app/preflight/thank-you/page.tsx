import type { Metadata } from "next";
import Link from "next/link";
import "../preflight.css";
import PurchaseEcho from "./PurchaseEcho";
import { SUPPORT_EMAIL, WHATSAPP_HREF } from "@/lib/contact";
import { formatInr } from "@/lib/preflight";
import { PRODUCTS, gstBreakdown } from "@/lib/products";
import { hasBilling } from "@/lib/gstin";
import { lookupBilling } from "@/lib/checkout/receipt";

export const metadata: Metadata = {
  title: "Payment received · Preflight",
  description: "Your Preflight order is confirmed.",
  robots: { index: false, follow: false },
};

const MONO = "var(--font-geist-mono), monospace";

function receiptId(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  // Razorpay ids are short ASCII tokens. Anything else is not one, and is
  // not going into the page or an analytics event.
  if (!trimmed || trimmed.length > 64 || !/^[A-Za-z0-9_-]+$/.test(trimmed)) {
    return null;
  }
  return trimmed;
}

export default async function ThankYouPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const paymentId = receiptId(params.pid);
  const product = PRODUCTS.preflight;
  const gst = gstBreakdown(product);
  // v33: present only when this buyer asked for a GST invoice. Fails
  // closed, so the page is unchanged for everyone who did not.
  const billing = await lookupBilling(paymentId);

  const receiptLines: [string, string][] = [
    ["Base", `₹${formatInr(gst.base)}`],
    [`GST at ${gst.rate}%`, `₹${formatInr(gst.gst)}`],
    ["Payment id", paymentId ?? "Not recorded"],
  ];

  return (
    <main id="main" className="pf-root">
      <PurchaseEcho
        paymentId={paymentId}
        product={{
          slug: product.slug,
          name: product.name,
          priceInr: product.priceInr,
        }}
      />

      <section
        style={{
          minHeight: "100svh",
          display: "flex",
          alignItems: "center",
          padding: "clamp(64px,10vh,120px) clamp(20px,4vw,48px)",
        }}
      >
        <div style={{ maxWidth: 720, margin: "0 auto", width: "100%" }}>
          <p
            style={{
              margin: "0 0 28px",
              fontFamily: MONO,
              fontSize: 12,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#B1EF4A",
            }}
          >
            Preflight · Launch audit suite for AI-built products
          </p>

          <h1
            style={{
              margin: "0 0 20px",
              fontSize: "clamp(34px,4.6vw,58px)",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              fontWeight: 500,
            }}
          >
            Payment received.
          </h1>

          <p
            style={{
              margin: "0 0 36px",
              maxWidth: 560,
              fontSize: "clamp(17px,1.1vw + 9px,21px)",
              lineHeight: 1.6,
              color: "#BCBCCA",
              textWrap: "pretty",
            }}
          >
            Your download link is emailed when the payment goes through. If it has
            not arrived within 24 hours, WhatsApp us.
          </p>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener"
            className="pf-btn-primary"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "16px 30px",
              borderRadius: 999,
              background: "#25D366",
              color: "#0B0A10",
              fontSize: 16,
              fontWeight: 500,
            }}
          >
            WhatsApp us <span aria-hidden="true">→</span>
          </a>

          <div
            style={{
              marginTop: "clamp(40px,5vw,56px)",
              padding: "clamp(22px,2.4vw,30px)",
              borderRadius: 16,
              border: "1px solid rgba(255,255,255,0.16)",
              background: "#15151F",
            }}
          >
            <p
              style={{
                margin: "0 0 18px",
                fontFamily: MONO,
                fontSize: 10,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#BCBCCA",
              }}
            >
              Receipt
            </p>
            <p
              style={{
                margin: "0 0 18px",
                fontSize: "clamp(16px,1.2vw + 8px,18px)",
                lineHeight: 1.5,
                color: "#F1F1F8",
              }}
            >
              {`${product.name} · ₹${formatInr(product.priceInr)} including GST · SAC ${gst.sac}`}
            </p>
            {hasBilling(billing) ? (
              <div style={{ margin: "0 0 18px" }}>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#BCBCCA" }}>
                  {billing.companyName}
                </p>
                <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "#BCBCCA" }}>
                  {`GSTIN ${billing.gstin}`}
                </p>
                <p style={{ margin: "8px 0 0", fontSize: 15, lineHeight: 1.6, color: "#F1F1F8" }}>
                  A GST invoice will be emailed to you.
                </p>
              </div>
            ) : null}
            <dl style={{ margin: 0, display: "grid", gap: 10 }}>
              {receiptLines.map(([label, value]) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "4px 16px",
                    justifyContent: "space-between",
                    fontFamily: MONO,
                    fontSize: 12,
                    lineHeight: 1.5,
                  }}
                >
                  <dt style={{ margin: 0, color: "#7F7F8C" }}>{label}</dt>
                  <dd
                    style={{
                      margin: 0,
                      color: "#BCBCCA",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <p
            style={{
              margin: "28px 0 0",
              fontSize: 16,
              lineHeight: 1.6,
              color: "#BCBCCA",
            }}
          >
            {/* v30.2: the way back to the rest of the site, first in the
                footer's link row. */}
            <Link href="/" className="pf-link-underline">
              Back to Deeper Designs
            </Link>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="pf-link-underline"
            >
              {SUPPORT_EMAIL}
            </a>
          </p>

          <p
            style={{
              margin: "36px 0 0",
              display: "flex",
              flexWrap: "wrap",
              gap: "12px 24px",
              fontSize: 16,
            }}
          >
            <Link href="/preflight" className="pf-link-underline">
              Back to Preflight
            </Link>
            <Link href={product.termsPath} className="pf-link-underline">
              Terms
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
