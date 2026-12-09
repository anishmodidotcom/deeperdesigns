"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const BASE = "/for/smd-h4w9c6vz";
const ITEMS = [
  { href: BASE, label: "Start" },
  { href: `${BASE}/alignment`, label: "Brand Alignment Tracker" },
  { href: `${BASE}/launch`, label: "Launch System" },
  { href: `${BASE}/ideas`, label: "Three more ideas" },
];

export default function Nav() {
  const path = usePathname() ?? "";
  return (
    <nav className="md-nav" aria-label="Pages">
      {ITEMS.map((it) => {
        const on = it.href === BASE ? path === BASE : path.startsWith(it.href);
        return (
          <Link key={it.href} href={it.href} className={on ? "on" : ""} aria-current={on ? "page" : undefined}>
            {it.label}
          </Link>
        );
      })}
    </nav>
  );
}
