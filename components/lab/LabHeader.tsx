import Link from "next/link";
import type { ReactNode } from "react";
import { renderSerif } from "@/components/industry/text";
import { LAB_DEMO_NOTE } from "@/lib/lab";

// v41: the top of every Lab system page: the crumb back to the hub, the
// headline, the owner's-eye paragraph and the demo note. Also carries the
// page-level type styles the systems share, so each page only adds its own.

export default function LabHeader({ name, title, children }: { name: string; title: string; children: ReactNode }) {
  return (
    <section style={{ padding: "40px 0 0" }}>
      <div className="container">
        <div className="lab-crumb">
          <Link href="/lab">Systems Lab</Link>
          <span aria-hidden="true">/</span>
          <span>{name}</span>
        </div>
        <h1 className="lab-title">{renderSerif(title)}</h1>
        <div className="lab-lead">
          {children}
          <p className="lab-demo-note">{LAB_DEMO_NOTE}</p>
        </div>
      </div>
      <style>{`
        .lab-crumb {
          display: flex;
          gap: 10px;
          align-items: center;
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 11px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--fg-dim);
          margin-bottom: 28px;
        }
        .lab-crumb a { color: var(--fg-muted); }
        .lab-crumb a:hover { color: var(--fg); }
        .lab-title {
          font-size: var(--fs-display);
          font-weight: 500;
          line-height: 1.02;
          letter-spacing: -0.025em;
          max-width: 980px;
          margin: 0 0 28px;
        }
        .lab-lead { max-width: 720px; }
        .lab-lead p { font-size: 18px; line-height: 1.6; color: var(--fg-muted); margin: 0 0 14px; }
        .lab-demo-note {
          font-family: var(--font-geist-mono), ui-monospace, monospace;
          font-size: 11px !important;
          letter-spacing: 0.08em;
          color: var(--fg-dim) !important;
          border-left: 2px solid #FF6D31;
          padding-left: 10px;
        }
        .lab-h2 { font-size: var(--fs-h2); font-weight: 500; letter-spacing: -0.02em; line-height: 1.15; margin: 0 0 14px; max-width: 760px; }
        .lab-sub { font-size: 17px; line-height: 1.6; color: var(--fg-muted); margin: 0 0 36px; max-width: 640px; }
      `}</style>
    </section>
  );
}
