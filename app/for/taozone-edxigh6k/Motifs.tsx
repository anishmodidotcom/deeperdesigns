"use client";

import { nm, usePublic } from "./brand";
import type { Bi } from "./data";

// Shared marks for the Taozone prototype: the lotus, a Dong Son drum
// pattern drawn from rings, and a small icon set. All inline SVG, no
// image files.

export function Lotus({ size = 28, className }: { size?: number; className?: string }) {
  const petal = "M0,-42 C13,-26 13,-8 0,0 C-13,-8 -13,-26 0,-42 Z";
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="-50 -50 100 70"
      aria-hidden="true"
      focusable="false"
    >
      <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round">
        <path d={petal} transform="rotate(-62) scale(0.86)" />
        <path d={petal} transform="rotate(62) scale(0.86)" />
        <path d={petal} transform="rotate(-32) scale(0.95)" />
        <path d={petal} transform="rotate(32) scale(0.95)" />
        <path d={petal} fill="currentColor" fillOpacity="0.18" />
        <path d="M-40,10 C-20,16 20,16 40,10" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function ring(count: number, r: number, draw: (i: number) => React.ReactNode) {
  return Array.from({ length: count }, (_, i) => (
    <g key={`${r}-${i}`} transform={`rotate(${(360 / count) * i}) translate(0 ${-r})`}>
      {draw(i)}
    </g>
  ));
}

// A drum face in the Dong Son manner: a many pointed star at the centre,
// then bands of ticks, sawtooth triangles and linked circles. Kept as line
// work at very low opacity so it reads as texture, never as illustration.
export function Drum({ className }: { className?: string }) {
  const star = Array.from({ length: 28 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 28 - Math.PI / 2;
    const r = i % 2 === 0 ? 92 : 38;
    return `${(Math.cos(a) * r).toFixed(2)},${(Math.sin(a) * r).toFixed(2)}`;
  }).join(" ");
  return (
    <svg className={className} viewBox="-500 -500 1000 1000" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points={star} />
        <circle r="22" />
        {[104, 118, 168, 182, 250, 264, 330, 344, 410, 424, 480, 494].map((r) => (
          <circle key={r} r={r} />
        ))}
        {ring(48, 143, () => (
          <path d="M0,-18 L0,18" />
        ))}
        {ring(40, 216, () => (
          <path d="M-14,26 L0,-26 L14,26" />
        ))}
        {ring(36, 297, () => (
          <>
            <circle r="17" />
            <circle r="4" fill="currentColor" />
          </>
        ))}
        {ring(64, 377, () => (
          <path d="M-12,24 L0,-24 L12,24" />
        ))}
        {ring(96, 452, () => (
          <path d="M0,-20 L0,20" />
        ))}
      </g>
    </svg>
  );
}

const ICONS: Record<string, React.ReactNode> = {
  factory: <path d="M3 20V10l6 4V10l6 4V5h4v15H3Zm4-3h2m3 0h2" />,
  cart: <path d="M3 5h3l2.2 10h9.3L20 8H7.2M9.5 19.5h.01M16.5 19.5h.01" />,
  ship: <path d="M4 15l1.5 4h13L20 15l-8-3-8 3Zm3-1.2V8h10v5.8M12 8V4M3 21c2 1 4 1 6 0s4-1 6 0 4 1 6 0" />,
  crane: <path d="M5 21V4h3l10 4H8m0-4v17M4 21h8M16 8v5m-1.5 0h3v3h-3v-3Z" />,
  stamp: <path d="M9 4h6l-1 7h3v4H7v-4h3L9 4ZM5 19h14" />,
  flask: <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4A2 2 0 0 0 19 18l-5-9V3M7.5 15h9" />,
  bank: <path d="M3 9l9-5 9 5H3Zm2 2v7m4.5-7v7m5-7v7M19 11v7M3 20h18" />,
  pillar: <path d="M4 20h16M6 20V9m4 11V9m4 11V9m4 11V9M4 9h16M12 3l8 4H4l8-4Z" />,
  shield: <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6l8-3Zm-3.5 9 2.5 2.5 4.5-5" />,
  check: <path d="M5 12.5 10 17l9-10" />,
  doc: <path d="M7 3h7l4 4v14H7V3Zm7 0v4h4M10 12h5m-5 4h5" />,
  play: <path d="M8 5l11 7-11 7V5Z" />,
  pause: <path d="M8 5v14M16 5v14" />,
  restart: <path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5" />,
  arrow: <path d="M5 12h14m-5-5 5 5-5 5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  globe: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.6 2.6 3.8 5.6 3.8 9S14.6 18.4 12 21c-2.6-2.6-3.8-5.6-3.8-9S9.400 5.6 12 3Z" />,
  // Category glyphs
  coffee: <path d="M12 3c-4 2-6 5.500-6 9s2 7 6 9c4-2 6-5.500 6-9s-2-7-6-9Zm0 0c-2 3 2 6 0 9s2 6 0 9" />,
  cashew: <path d="M17 4c3 3 3 9-1 12.500S7 20 5 16c3 1 6 0 7.500-2S13 8 17 4Z" />,
  rice: <path d="M12 21V8m0 0c-1-2-1-3.500 0-5 1 1.500 1 3 0 5Zm0 4c-2-.5-3.500-2-4-4 2 .2 3.500 1.500 4 4Zm0 0c2-.5 3.500-2 4-4-2 .2-3.500 1.500-4 4Zm0 5c-2-.5-3.500-2-4-4 2 .2 3.500 1.500 4 4Zm0 0c2-.5 3.500-2 4-4-2 .2-3.500 1.500-4 4Z" />,
  seafood: <path d="M3 12c3-4 7-6 11-5 2 .5 4 2 5 5-1 3-3 4.500-5 5-4 1-8-1-11-5Zm0 0-1.500-3m1.500 3-1.500 3M16 11h.01" />,
  pepper: <path d="M8 9a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Zm8 0a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Zm-4 6a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Zm0-11a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Z" />,
  furniture: <path d="M7 4v9h10V4M5 13h14v3H5v-3Zm1 3v5m12-5v5" />,
  garments: <path d="M9 3 4 6l2 4 2-1v12h8V9l2 1 2-4-5-3c-.5 1.500-1.500 2.200-3 2.200S9.500 4.500 9 3Z" />,
  dragonfruit: <path d="M12 5c4 0 7 3.500 7 8s-3 8-7 8-7-3.500-7-8 3-8 7-8Zm0 0c-1-1-1-2 0-3 1 1 1 2 0 3Zm-3 1L7 4m8 2 2-2m-7 8h.01M14 12h.01M12 15h.01M10 17h.01M14 17h.01" />,
};

export function Icon({ name, size = 18 }: { name: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name] ?? ICONS.doc}
    </svg>
  );
}

// English with its Vietnamese next to it, the way the concept deck sets
// every label.
export function B({ t, stack = false, className }: { t: Bi; stack?: boolean; className?: string }) {
  const pub = usePublic();
  return (
    <span className={`tz-b${stack ? " tz-b-stack" : ""}${className ? ` ${className}` : ""}`}>
      <span className="tz-en">{nm(t.en, pub, "en")}</span>
      <span className="tz-vi" lang="vi">
        {nm(t.vi, pub, "vi")}
      </span>
    </span>
  );
}

export function SectionHead({
  n,
  id,
  title,
  ar,
  children,
}: {
  n: string;
  id: string;
  title: Bi;
  ar?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="tz-head">
      <p className="tz-kicker">
        <span className="tz-kicker-n">{n}</span>
        <Lotus size={18} />
      </p>
      <h2 className="tz-h2" id={`${id}-title`}>
        {title.en}
        {ar ? (
          <span className="tz-h2-ar" lang="ar" dir="rtl">
            {ar}
          </span>
        ) : null}
      </h2>
      <p className="tz-h2-vi" lang="vi">
        {title.vi}
      </p>
      {children ? <div className="tz-head-body">{children}</div> : null}
    </header>
  );
}
