import Link from "next/link";

// v52 (Anish, 4 Dec 2026): the "we run our own products on the same
// systems we sell" section is gone from the home. The five products stay
// as one small strip of links: same names, same pages.
const PRODUCTS = [
  { name: "Outpost", tag: "Live", href: "/work/outpost" },
  { name: "Oviya Studio", tag: "Live", href: "/work/oviya-studio" },
  { name: "Deeper Content", tag: "Live", href: "/work/deeper-content" },
  { name: "Maple Lens", tag: "Client build", href: "/work/maplelens" },
  { name: "Preflight", tag: "Download", href: "/preflight" },
];

export default function ProductsStrip() {
  return (
    <section className="pstrip" aria-label="Products built in this studio">
      <div className="container">
        <div className="pstrip-row">
          <p className="dd-label-sm pstrip-label">Also built in this studio</p>
          <ul className="pstrip-list">
            {PRODUCTS.map((p) => (
              <li key={p.name}>
                <Link href={p.href} className="pstrip-link dd-tap-inline">
                  <span className="pstrip-name">{p.name}</span>
                  <span className="pstrip-tag">{p.tag}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style>{`
        .pstrip { padding: calc(var(--section-py) * 0.35) 0; }
        .pstrip-row { display: flex; align-items: center; gap: 16px 32px; flex-wrap: wrap; padding: 20px 24px; border: 1px solid var(--line); border-radius: var(--radius-tile); background: var(--tile-75); }
        .pstrip-label { margin: 0; color: var(--muted-75); white-space: nowrap; }
        .pstrip-list { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px 28px; }
        .pstrip-link { display: inline-flex; align-items: baseline; gap: 8px; text-decoration: none; }
        .pstrip-name { font-size: 16px; font-weight: 600; letter-spacing: -0.02em; color: var(--fg); text-decoration: underline; text-decoration-color: var(--line-glass); text-underline-offset: 4px; }
        .pstrip-link:hover .pstrip-name { text-decoration-color: var(--lime); }
        .pstrip-tag { font-size: 12px; color: var(--fg-dim); }
      `}</style>
    </section>
  );
}
