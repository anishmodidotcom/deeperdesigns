import type { Metadata } from "next";
import Story from "./Story";
import "./an.css";

// Private lead page, prepared only for Master's Accounting FZE. Noindex, not
// linked from anywhere, not in the sitemap, and without the site chrome (see
// SiteChrome). Sample data only: every client, quote and message is invented.
export const metadata: Metadata = {
  title: "Quote and follow-up agent, prepared by dd/studio",
  description: "Confidential, prepared only for you.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Page() {
  return (
    <div className="an">
      <Story />
    </div>
  );
}
