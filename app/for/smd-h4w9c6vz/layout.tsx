import type { Metadata } from "next";
import { Archivo_Black, DM_Sans, Fraunces } from "next/font/google";
import "./msd.css";
import Nav from "./Nav";

// Private page prepared only for Manasi Doshi, Studio Manasi Doshi, Mumbai.
// Branded as hers, "built with DD Studio". Noindex, not linked from anywhere,
// not in the sitemap, and without the Deeper Designs site chrome (see
// SiteChrome). The slug carries a random token so it cannot be guessed.
//
// Every brand, outlet, person, review and number is invented for the demo and
// no client of hers is named. Scoring and matching are scripted on sample
// brands. This static route sits beside /for/[slug] and takes precedence.
const display = Fraunces({ subsets: ["latin"], weight: ["400", "600", "700"], style: ["normal", "italic"], variable: "--md-display", display: "swap" });
const black = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--md-black", display: "swap" });
const sans = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--md-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Studio Manasi Doshi, built with DD Studio",
  description: "Confidential, prepared only for Manasi Doshi.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`md ${display.variable} ${sans.variable} ${black.variable}`}>
      <div className="md-conf">Confidential, prepared only for Manasi</div>
      <header className="md-head">
        <div className="md-wrap md-head-in">
          <div className="md-brand">
            <span className="md-wordmark">Studio Manasi Doshi</span>
            <span className="md-built">built with DD Studio</span>
          </div>
          <Nav />
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="md-foot">
        <div className="md-wrap">
          <p>
            <b>Studio Manasi Doshi</b>, built with DD Studio. Your tech team, under your name.
          </p>
          <p className="md-foot-dd">
            DD Studio finds what is really holding a business back, then builds the AI systems that get it to the goal. Delhi and Dubai.
          </p>
          <p className="md-foot-dd">There is no pitch on these pages. If a client of yours would use something here, message Anish on WhatsApp.</p>
        </div>
      </footer>
    </div>
  );
}
