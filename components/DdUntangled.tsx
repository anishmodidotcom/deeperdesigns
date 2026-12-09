// dd/studio illustration system v1 (DD Brain, 9 Dec 2026): the "after" frame.
// One system in the middle, lime lines to calm people. Static, decorative.
// Line weight 4.5 at full size, round ends and joins, scaled with the figure.
const INK = "#0B0A10";
const TILE = "#15151F";
const PAPER = "#F1F1F8";
const LIME = "#B1EF4A";

const line = {
  fill: "none",
  stroke: PAPER,
  strokeWidth: 4.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export default function DdUntangled({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 520 300"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="dd-untangled-grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.07 0" />
        </filter>
      </defs>
      <rect width="520" height="300" rx="16" fill={INK} />
      <path d="M72,127 L260,150" stroke={LIME} strokeWidth="3" strokeLinecap="round" />
      <circle cx="72" cy="127" r="4.5" fill={LIME} />
      <path d="M460,127 L260,150" stroke={LIME} strokeWidth="3" strokeLinecap="round" />
      <circle cx="460" cy="127" r="4.5" fill={LIME} />

      {/* Presenting: a chart that moves the right way */}
      <g transform="translate(30,50) scale(0.7)">
        <rect x="124" y="8" width="96" height="74" rx="10" fill={INK} stroke={PAPER} strokeWidth="3" />
        <path d="M136,66 l18,-14 l16,8 l22,-26" fill="none" stroke={LIME} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="192" cy="34" r="4.5" fill={LIME} />
        <polyline points="58,152 50,196 46,240" {...line} />
        <polyline points="58,152 66,196 70,240" {...line} />
        <line x1="58" y1="66" x2="58" y2="152" stroke={PAPER} strokeWidth="40" strokeLinecap="round" />
        <line x1="58" y1="66" x2="58" y2="152" stroke={TILE} strokeWidth="31" strokeLinecap="round" />
        <polyline points="58,76 88,86 114,66" {...line} />
        <polyline points="58,76 36,104 28,128" {...line} />
        <g transform="translate(56,42)">
          <circle r="21" fill={TILE} stroke={PAPER} strokeWidth="4.5" />
          <path d="M-17,-9 Q-12,-22 2,-20 Q12,-19 17,-9" fill="none" stroke={PAPER} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="-3" cy="-1" r="2.3" fill={PAPER} />
          <circle cx="9" cy="-1" r="2.3" fill={PAPER} />
          <path d="M-7,-10 L-1,-11 M7,-11 L13,-10" fill="none" stroke={PAPER} strokeWidth="2" strokeLinecap="round" />
          <path d="M-3,6 Q3,12 9,6" fill="none" stroke={PAPER} strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>

      {/* High five: the order found its person */}
      <g transform="translate(420,50) scale(0.7)">
        <polyline points="58,152 50,196 44,240" {...line} />
        <polyline points="58,152 68,196 74,240" {...line} />
        <line x1="58" y1="68" x2="58" y2="152" stroke={PAPER} strokeWidth="40" strokeLinecap="round" />
        <line x1="58" y1="68" x2="58" y2="152" stroke={TILE} strokeWidth="31" strokeLinecap="round" />
        <polyline points="58,78 86,56 100,22" {...line} />
        <polyline points="58,78 40,114 42,146" {...line} />
        <g transform="translate(56,44)">
          <circle r="21" fill={TILE} stroke={PAPER} strokeWidth="4.5" />
          <path d="M-6,0 q3,-4 6,0 M6,0 q3,-4 6,0" fill="none" stroke={PAPER} strokeWidth="2" strokeLinecap="round" />
          <path d="M-3,6 Q3,12 9,6" fill="none" stroke={PAPER} strokeWidth="2" strokeLinecap="round" />
        </g>
      </g>

      {/* The one system in the middle */}
      <g transform="translate(260,150) scale(0.6)">
        <circle r="74" fill="none" stroke={LIME} strokeWidth="1.6" opacity="0.35" />
        <rect x="-46" y="-46" width="92" height="92" rx="20" fill={INK} stroke={LIME} strokeWidth="4" />
        <path d="M10,-26 L-10,26" stroke={LIME} strokeWidth="11" strokeLinecap="round" />
      </g>
      <rect width="520" height="300" rx="16" filter="url(#dd-untangled-grain)" pointerEvents="none" />
    </svg>
  );
}
