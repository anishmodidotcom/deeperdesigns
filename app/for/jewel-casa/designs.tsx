// Sample designs for the Jewel Saathi concept, drawn as fine-line design
// sheets the way a B2B catalogue shows them. Every design, code, weight
// and count is made up for the demo; none comes from Jewel Casa.

export type Kind = "jhumka" | "choker" | "haar" | "kada" | "ring" | "pendant" | "mangalsutra";
export type Stone = "ruby" | "emerald" | "pearl" | "kundan" | "diamond" | "bead";
export type Motif = "peacock" | "floral" | "temple" | "kundan" | "teardrop" | "cluster" | "plain" | "vati";
export type Finish = "antique" | "matte" | "polished" | "kundan";

export type Design = {
  code: string;
  name: string;
  kind: Kind;
  motif: Motif;
  stones: Stone[];
  finish: Finish;
  // A shape parameter: beads, petals or motifs, depending on the kind.
  n: number;
  size: 1 | 2 | 3;
  grams: string;
  purity: "22K" | "18K";
  days: number;
  reorders: number;
};

export const CATALOGUE: Design[] = [
  { code: "SD-1018", name: "Peacock jhumka, ruby and pearl", kind: "jhumka", motif: "peacock", stones: ["ruby", "pearl"], finish: "antique", n: 9, size: 2, grams: "18 to 21 g a pair", purity: "22K", days: 9, reorders: 46 },
  { code: "SD-1024", name: "Floral jhumka, pearl drops", kind: "jhumka", motif: "floral", stones: ["pearl"], finish: "matte", n: 7, size: 1, grams: "12 to 14 g a pair", purity: "22K", days: 7, reorders: 31 },
  { code: "SD-1031", name: "Temple jhumka, ruby and emerald", kind: "jhumka", motif: "temple", stones: ["ruby", "emerald"], finish: "antique", n: 11, size: 3, grams: "24 to 28 g a pair", purity: "22K", days: 11, reorders: 22 },
  { code: "SD-1033", name: "Peacock jhumka, emerald and pearl", kind: "jhumka", motif: "peacock", stones: ["emerald", "pearl"], finish: "antique", n: 9, size: 2, grams: "17 to 20 g a pair", purity: "22K", days: 9, reorders: 38 },
  { code: "SD-1107", name: "Kundan choker, ruby drops", kind: "choker", motif: "kundan", stones: ["kundan", "ruby", "pearl"], finish: "kundan", n: 13, size: 2, grams: "52 to 58 g", purity: "22K", days: 14, reorders: 27 },
  { code: "SD-1112", name: "Teardrop choker, emerald", kind: "choker", motif: "teardrop", stones: ["emerald", "pearl"], finish: "antique", n: 11, size: 2, grams: "46 to 51 g", purity: "22K", days: 12, reorders: 19 },
  { code: "SD-1120", name: "Temple haar, ruby", kind: "haar", motif: "temple", stones: ["ruby"], finish: "antique", n: 15, size: 3, grams: "86 to 94 g", purity: "22K", days: 18, reorders: 12 },
  { code: "SD-1206", name: "Floral kada, ruby", kind: "kada", motif: "floral", stones: ["ruby"], finish: "antique", n: 9, size: 2, grams: "34 to 38 g each", purity: "22K", days: 10, reorders: 41 },
  { code: "SD-1211", name: "Diamond-cut kada", kind: "kada", motif: "plain", stones: ["diamond"], finish: "polished", n: 13, size: 2, grams: "28 to 31 g each", purity: "18K", days: 8, reorders: 24 },
  { code: "SD-1219", name: "Kundan kada, emerald", kind: "kada", motif: "kundan", stones: ["kundan", "emerald"], finish: "kundan", n: 7, size: 3, grams: "38 to 42 g each", purity: "22K", days: 12, reorders: 17 },
  { code: "SD-1305", name: "Cluster ring, diamond", kind: "ring", motif: "cluster", stones: ["diamond"], finish: "polished", n: 8, size: 1, grams: "4.2 to 4.8 g", purity: "18K", days: 6, reorders: 52 },
  { code: "SD-1311", name: "Cocktail ring, ruby halo", kind: "ring", motif: "cluster", stones: ["ruby", "diamond"], finish: "polished", n: 12, size: 2, grams: "6.1 to 6.9 g", purity: "18K", days: 8, reorders: 29 },
  { code: "SD-1404", name: "Teardrop pendant, emerald", kind: "pendant", motif: "teardrop", stones: ["emerald", "diamond"], finish: "polished", n: 10, size: 1, grams: "5.4 to 6.2 g", purity: "18K", days: 7, reorders: 33 },
  { code: "SD-1409", name: "Peacock pendant, ruby and emerald", kind: "pendant", motif: "peacock", stones: ["ruby", "emerald"], finish: "antique", n: 7, size: 2, grams: "9 to 11 g", purity: "22K", days: 9, reorders: 21 },
  { code: "SD-1502", name: "Mangalsutra, diamond pendant", kind: "mangalsutra", motif: "teardrop", stones: ["bead", "diamond"], finish: "polished", n: 22, size: 1, grams: "11 to 13 g", purity: "18K", days: 7, reorders: 44 },
  { code: "SD-1507", name: "Mangalsutra, twin vati", kind: "mangalsutra", motif: "vati", stones: ["bead"], finish: "matte", n: 22, size: 2, grams: "14 to 16 g", purity: "22K", days: 8, reorders: 36 },
];

export type Query = Omit<Design, "code" | "grams" | "purity" | "days" | "reorders"> & {
  id: string;
  source: string;
  tilt: number;
};

export const QUERIES: Query[] = [
  { id: "q1", source: "Instagram screenshot", name: "Peacock jhumka", kind: "jhumka", motif: "peacock", stones: ["ruby", "pearl"], finish: "antique", n: 10, size: 2, tilt: -3 },
  { id: "q2", source: "Wedding album photo", name: "Kundan choker", kind: "choker", motif: "kundan", stones: ["kundan", "ruby", "pearl"], finish: "kundan", n: 12, size: 2, tilt: 2 },
  { id: "q3", source: "Magazine printout", name: "Floral kada", kind: "kada", motif: "floral", stones: ["ruby"], finish: "antique", n: 8, size: 2, tilt: -2 },
  { id: "q4", source: "A friend's ring, on WhatsApp", name: "Cluster ring", kind: "ring", motif: "cluster", stones: ["diamond"], finish: "polished", n: 8, size: 2, tilt: 4 },
  { id: "q5", source: "An old family piece", name: "Temple necklace", kind: "haar", motif: "temple", stones: ["ruby", "emerald"], finish: "antique", n: 13, size: 3, tilt: -1 },
];

export const KIND_LABEL: Record<Kind, string> = {
  jhumka: "Jhumka earrings",
  choker: "Choker",
  haar: "Long necklace",
  kada: "Kada",
  ring: "Ring",
  pendant: "Pendant",
  mangalsutra: "Mangalsutra",
};

export const MOTIF_LABEL: Record<Motif, string> = {
  peacock: "Peacock motif",
  floral: "Floral motif",
  temple: "Temple work",
  kundan: "Kundan setting",
  teardrop: "Teardrop motif",
  cluster: "Cluster setting",
  plain: "Diamond-cut",
  vati: "Twin vati",
};

export const STONE_LABEL: Record<Stone, string> = {
  ruby: "Ruby",
  emerald: "Emerald",
  pearl: "Pearl",
  kundan: "Polki",
  diamond: "Diamond",
  bead: "Black beads",
};

export const FINISH_LABEL: Record<Finish, string> = {
  antique: "Antique finish",
  matte: "Matte gold",
  polished: "High polish",
  kundan: "Kundan finish",
};

// Similarity, out of 100: the kind of piece matters most, then the
// motif, the stones, the finish and the size, less a little for every
// bead or petal the shapes differ by.
export function similarity(q: Query, d: Design): number {
  const kindScore = q.kind === d.kind ? 45 : (q.kind === "choker" && d.kind === "haar") || (q.kind === "haar" && d.kind === "choker") ? 22 : 0;
  const motif = q.motif === d.motif ? 25 : 0;
  const inter = q.stones.filter((s) => d.stones.includes(s)).length;
  const union = new Set([...q.stones, ...d.stones]).size;
  const stones = (inter / union) * 18;
  const finish = q.finish === d.finish ? 8 : 0;
  const size = q.size === d.size ? 4 : 0;
  const shape = Math.min(4, Math.abs(q.n - d.n) * 1.5);
  return Math.max(0, Math.round(kindScore + motif + stones + finish + size - shape));
}

// ---------- drawing ----------

// Lines take the colour of whatever holds the drawing, so the same sheet
// reads on a cream catalogue card or on a dark photo.
const GOLD = "currentColor";
const FILL: Record<Stone, string> = {
  ruby: "#B8343F",
  emerald: "#2C8A66",
  pearl: "#EAE2CF",
  kundan: "#F2E8C8",
  diamond: "#DCE6EA",
  bead: "#151214",
};

const r2 = (n: number) => Math.round(n * 100) / 100;

function stoneAt(s: Stone, x: number, y: number, r: number, key: string) {
  if (s === "diamond") {
    return (
      <g key={key}>
        <circle cx={r2(x)} cy={r2(y)} r={r} fill={FILL.diamond} stroke={GOLD} strokeWidth={0.8} />
        <path d={`M${r2(x - r * 0.6)} ${r2(y)} L${r2(x)} ${r2(y - r * 0.6)} L${r2(x + r * 0.6)} ${r2(y)} L${r2(x)} ${r2(y + r * 0.6)} Z`} fill="none" stroke="#8FA3AB" strokeWidth={0.5} />
      </g>
    );
  }
  if (s === "kundan") {
    return (
      <g key={key}>
        <circle cx={r2(x)} cy={r2(y)} r={r + 1.4} fill="none" stroke={GOLD} strokeWidth={1.1} />
        <circle cx={r2(x)} cy={r2(y)} r={r} fill={FILL.kundan} stroke="none" />
      </g>
    );
  }
  return <circle key={key} cx={r2(x)} cy={r2(y)} r={r} fill={FILL[s]} stroke={s === "bead" ? GOLD : "none"} strokeWidth={s === "bead" ? 0.5 : 0} />;
}

function Jhumka({ d }: { d: Pick<Design, "motif" | "stones" | "n" | "size"> }) {
  const w = 24 + d.size * 6;
  const top = 74;
  const rim = 112 + d.size * 4;
  const main = d.stones[0];
  const drop = d.stones.includes("pearl") ? "pearl" : d.stones[d.stones.length - 1];
  const petals = d.motif === "floral" ? 8 : 6;
  const els = [];
  // stud
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    els.push(
      <ellipse
        key={`p${i}`}
        cx={r2(100 + Math.cos(a) * 11)}
        cy={r2(40 + Math.sin(a) * 11)}
        rx={6}
        ry={3.6}
        transform={`rotate(${r2((a * 180) / Math.PI)} ${r2(100 + Math.cos(a) * 11)} ${r2(40 + Math.sin(a) * 11)})`}
        fill="none"
        stroke={GOLD}
        strokeWidth={1.1}
      />,
    );
  }
  els.push(stoneAt(main, 100, 40, 5.5, "c"));
  els.push(<path key="link" d="M100 57 L100 66" stroke={GOLD} strokeWidth={1.4} />);
  els.push(<circle key="ring" cx={100} cy={69} r={3} fill="none" stroke={GOLD} strokeWidth={1.2} />);
  // dome
  els.push(
    <path
      key="dome"
      d={`M${100 - w} ${rim} C${100 - w} ${top + 10} ${100 - w * 0.55} ${top} 100 ${top} C${100 + w * 0.55} ${top} ${100 + w} ${top + 10} ${100 + w} ${rim} Z`}
      fill="currentColor" fillOpacity={0.07}
      stroke={GOLD}
      strokeWidth={1.4}
    />,
  );
  for (const k of [0.45, 0.72]) {
    const y = top + (rim - top) * k;
    const half = w * (0.55 + k * 0.45);
    els.push(<path key={`band${k}`} d={`M${r2(100 - half)} ${r2(y)} Q100 ${r2(y + 6)} ${r2(100 + half)} ${r2(y)}`} fill="none" stroke={GOLD} strokeWidth={0.8} />);
  }
  if (d.motif === "peacock") {
    els.push(<path key="pk" d={`M100 ${top + 8} c-5 6 -5 12 0 16 c5 -4 5 -10 0 -16 Z`} fill="none" stroke={GOLD} strokeWidth={1} />);
    els.push(stoneAt(main, 100, top + 18, 2.6, "pks"));
  } else if (d.motif === "temple") {
    els.push(<path key="tm" d={`M${100 - 8} ${top + 26} L${100 - 8} ${top + 14} Q100 ${top + 4} ${100 + 8} ${top + 14} L${100 + 8} ${top + 26}`} fill="none" stroke={GOLD} strokeWidth={1} />);
    els.push(stoneAt(main, 100, top + 18, 2.4, "tms"));
  } else {
    for (let i = -1; i <= 1; i++) els.push(<circle key={`fd${i}`} cx={100 + i * 7} cy={top + 18} r={1.6} fill={GOLD} />);
  }
  // rim beads and drops
  const beads = d.n;
  for (let i = 0; i < beads; i++) {
    const x = 100 - w + (i / (beads - 1)) * 2 * w;
    els.push(<line key={`dl${i}`} x1={r2(x)} y1={rim} x2={r2(x)} y2={rim + 9 + (i % 2) * 4} stroke={GOLD} strokeWidth={0.7} />);
    els.push(stoneAt(drop, x, rim + 12 + (i % 2) * 4, 2.6, `db${i}`));
  }
  return <g>{els}</g>;
}

function Arc({ d, long }: { d: Pick<Design, "motif" | "stones" | "n" | "size">; long?: boolean }) {
  const rx = long ? 70 : 74;
  const ry = long ? 112 : 62;
  const cy = long ? 18 : 40;
  const main = d.stones[0];
  const accent = d.stones[1] ?? d.stones[0];
  const drops = d.stones.includes("pearl") ? "pearl" : accent;
  const els = [];
  els.push(<path key="chain" d={`M${100 - rx} ${cy} A${rx} ${ry} 0 0 0 ${100 + rx} ${cy}`} fill="none" stroke={GOLD} strokeWidth={1} strokeDasharray="1.5 2.5" />);
  const n = d.n;
  for (let i = 0; i < n; i++) {
    const t = 0.12 + (i / (n - 1)) * 0.76;
    const a = Math.PI * t;
    const x = 100 - Math.cos(a) * rx;
    const y = cy + Math.sin(a) * ry;
    const centre = i === (n - 1) / 2 || i === Math.floor(n / 2);
    if (centre) continue;
    if (d.motif === "teardrop") {
      els.push(<path key={`m${i}`} d={`M${r2(x)} ${r2(y - 5)} c-4 5 -4 9 0 11 c4 -2 4 -6 0 -11 Z`} fill={FILL[main]} stroke={GOLD} strokeWidth={0.9} />);
    } else if (d.motif === "temple") {
      els.push(<rect key={`m${i}`} x={r2(x - 4)} y={r2(y - 5)} width={8} height={10} rx={4} fill="none" stroke={GOLD} strokeWidth={1} />);
      els.push(stoneAt(main, x, y, 2, `ms${i}`));
    } else {
      els.push(stoneAt(d.motif === "kundan" ? "kundan" : main, x, y, 4, `m${i}`));
    }
    if (i % 2 === 0) {
      els.push(<line key={`l${i}`} x1={r2(x)} y1={r2(y + 6)} x2={r2(x)} y2={r2(y + 13)} stroke={GOLD} strokeWidth={0.7} />);
      els.push(stoneAt(i % 4 === 0 ? drops : accent, x, y + 15.5, 2.4, `dp${i}`));
    }
  }
  // the centre piece
  const px = 100;
  const py = cy + ry + 4;
  if (d.motif === "temple" || d.motif === "peacock") {
    els.push(<path key="cp" d={`M${px - 14} ${py + 20} L${px - 14} ${py} Q${px} ${py - 16} ${px + 14} ${py} L${px + 14} ${py + 20} Z`} fill="currentColor" fillOpacity={0.07} stroke={GOLD} strokeWidth={1.3} />);
    els.push(stoneAt(main, px, py + 6, 5, "cps"));
    els.push(stoneAt(accent, px, py + 16, 2.6, "cps2"));
  } else {
    els.push(<path key="cp" d={`M${px} ${py - 6} c-12 12 -12 24 0 30 c12 -6 12 -18 0 -30 Z`} fill="currentColor" fillOpacity={0.07} stroke={GOLD} strokeWidth={1.3} />);
    els.push(stoneAt(d.motif === "kundan" ? "kundan" : main, px, py + 12, 5, "cps"));
  }
  for (let i = -1; i <= 1; i++) {
    els.push(<line key={`cl${i}`} x1={px + i * 8} y1={py + 22} x2={px + i * 8} y2={py + 31} stroke={GOLD} strokeWidth={0.7} />);
    els.push(stoneAt(drops, px + i * 8, py + 34, 2.8, `cd${i}`));
  }
  return <g>{els}</g>;
}

function Kada({ d }: { d: Pick<Design, "motif" | "stones" | "n" | "size"> }) {
  const rx = 76;
  const ry = 30 + d.size * 2;
  const depth = 12 + d.size * 2;
  const els = [];
  els.push(<ellipse key="o" cx={100} cy={92} rx={rx} ry={ry} fill="none" stroke={GOLD} strokeWidth={1.4} />);
  els.push(<ellipse key="i" cx={100} cy={90} rx={rx - 10} ry={ry - 9} fill="none" stroke={GOLD} strokeWidth={0.9} />);
  els.push(<path key="side" d={`M${100 - rx} 92 L${100 - rx} ${92 + depth} A${rx} ${ry} 0 0 0 ${100 + rx} ${92 + depth} L${100 + rx} 92`} fill="currentColor" fillOpacity={0.07} stroke={GOLD} strokeWidth={1.4} />);
  const n = d.n;
  for (let i = 0; i < n; i++) {
    const t = 0.1 + (i / (n - 1)) * 0.8;
    const a = Math.PI * t;
    const x = 100 - Math.cos(a) * rx;
    const y = 92 + Math.sin(a) * ry + depth / 2;
    if (d.motif === "plain") {
      els.push(<path key={`k${i}`} d={`M${r2(x - 3)} ${r2(y)} L${r2(x)} ${r2(y - 4)} L${r2(x + 3)} ${r2(y)} L${r2(x)} ${r2(y + 4)} Z`} fill="none" stroke={GOLD} strokeWidth={0.8} />);
    } else if (d.motif === "floral") {
      for (let p = 0; p < 5; p++) {
        const b = (p / 5) * Math.PI * 2;
        els.push(<circle key={`f${i}-${p}`} cx={r2(x + Math.cos(b) * 3.2)} cy={r2(y + Math.sin(b) * 3.2)} r={1.5} fill="none" stroke={GOLD} strokeWidth={0.7} />);
      }
      els.push(stoneAt(d.stones[0], x, y, 1.6, `fs${i}`));
    } else {
      els.push(stoneAt(i % 2 === 0 ? "kundan" : (d.stones[1] ?? d.stones[0]), x, y, 3.4, `k${i}`));
    }
  }
  return <g>{els}</g>;
}

function Ring({ d }: { d: Pick<Design, "motif" | "stones" | "n" | "size"> }) {
  const els = [];
  els.push(<ellipse key="band" cx={100} cy={136} rx={40} ry={16} fill="none" stroke={GOLD} strokeWidth={1.6} />);
  els.push(<ellipse key="band2" cx={100} cy={136} rx={33} ry={11} fill="none" stroke={GOLD} strokeWidth={0.8} />);
  els.push(<path key="shoulder" d="M74 126 Q86 108 92 100 M126 126 Q114 108 108 100" fill="none" stroke={GOLD} strokeWidth={1.3} />);
  const centre = d.stones[0];
  const halo = d.stones[1] ?? d.stones[0];
  const cr = 10 + d.size * 3;
  els.push(stoneAt(centre, 100, 86, cr, "c"));
  const n = d.n;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    els.push(stoneAt(halo, 100 + Math.cos(a) * (cr + 6), 86 + Math.sin(a) * (cr + 6), 3.2, `h${i}`));
  }
  for (const a of [0.25, 0.75, 1.25, 1.75]) {
    els.push(<line key={`pr${a}`} x1={r2(100 + Math.cos(a * Math.PI) * cr * 0.7)} y1={r2(86 + Math.sin(a * Math.PI) * cr * 0.7)} x2={r2(100 + Math.cos(a * Math.PI) * (cr + 1.5))} y2={r2(86 + Math.sin(a * Math.PI) * (cr + 1.5))} stroke={GOLD} strokeWidth={1} />);
  }
  return <g>{els}</g>;
}

function Pendant({ d }: { d: Pick<Design, "motif" | "stones" | "n" | "size"> }) {
  const els = [];
  els.push(<path key="chain" d="M30 20 Q100 70 170 20" fill="none" stroke={GOLD} strokeWidth={0.9} strokeDasharray="1.5 2.5" />);
  els.push(<ellipse key="bail" cx={100} cy={52} rx={4} ry={7} fill="none" stroke={GOLD} strokeWidth={1.3} />);
  if (d.motif === "peacock") {
    for (let i = 0; i < d.n; i++) {
      const a = Math.PI * (1.15 + (i / (d.n - 1)) * 0.7);
      els.push(<line key={`f${i}`} x1={100} y1={112} x2={r2(100 + Math.cos(a) * 46)} y2={r2(112 + Math.sin(a) * 46)} stroke={GOLD} strokeWidth={0.8} />);
      els.push(stoneAt(i % 2 ? d.stones[1] ?? d.stones[0] : d.stones[0], 100 + Math.cos(a) * 46, 112 + Math.sin(a) * 46, 3, `fs${i}`));
    }
    els.push(<path key="body" d="M100 82 c-10 10 -12 26 0 40 c12 -14 10 -30 0 -40 Z" fill="currentColor" fillOpacity={0.09} stroke={GOLD} strokeWidth={1.3} />);
    els.push(stoneAt(d.stones[0], 100, 104, 4, "bs"));
  } else {
    els.push(<path key="body" d="M100 62 c-26 26 -30 58 0 76 c30 -18 26 -50 0 -76 Z" fill="currentColor" fillOpacity={0.07} stroke={GOLD} strokeWidth={1.4} />);
    els.push(<path key="inner" d="M100 72 c-18 20 -21 44 0 57 c21 -13 18 -37 0 -57 Z" fill="none" stroke={GOLD} strokeWidth={0.7} />);
    els.push(stoneAt(d.stones[0], 100, 110, 11, "cs"));
    const halo = d.stones[1] ?? d.stones[0];
    for (let i = 0; i < d.n; i++) {
      const a = (i / d.n) * Math.PI * 2;
      els.push(stoneAt(halo, 100 + Math.cos(a) * 16, 110 + Math.sin(a) * 18, 2, `h${i}`));
    }
  }
  return <g>{els}</g>;
}

function Mangalsutra({ d }: { d: Pick<Design, "motif" | "stones" | "n" | "size"> }) {
  const els = [];
  for (const off of [0, 7]) {
    for (let i = 0; i < d.n; i++) {
      const t = i / (d.n - 1);
      const x = 30 + t * 140;
      const y = 20 + off + Math.sin(Math.PI * t) * 92;
      els.push(stoneAt("bead", x, y, 2.4, `b${off}-${i}`));
    }
  }
  if (d.motif === "vati") {
    els.push(<circle key="v1" cx={88} cy={140} r={11} fill="currentColor" fillOpacity={0.09} stroke={GOLD} strokeWidth={1.3} />);
    els.push(<circle key="v2" cx={112} cy={140} r={11} fill="currentColor" fillOpacity={0.09} stroke={GOLD} strokeWidth={1.3} />);
    els.push(<path key="v1i" d="M80 140 Q88 146 96 140" fill="none" stroke={GOLD} strokeWidth={0.8} />);
    els.push(<path key="v2i" d="M104 140 Q112 146 120 140" fill="none" stroke={GOLD} strokeWidth={0.8} />);
  } else {
    els.push(<path key="p" d="M100 122 l14 16 l-14 22 l-14 -22 Z" fill="currentColor" fillOpacity={0.07} stroke={GOLD} strokeWidth={1.3} />);
    els.push(stoneAt("diamond", 100, 140, 6, "pd"));
  }
  return <g>{els}</g>;
}

// Each kind is framed to its own drawing, so every piece fills its card.
const FRAME: Record<Kind, string> = {
  jhumka: "34 14 132 136",
  choker: "16 28 168 124",
  haar: "20 8 160 170",
  kada: "14 44 172 114",
  ring: "44 48 112 112",
  pendant: "24 12 152 134",
  mangalsutra: "20 10 160 160",
};

export function Drawing({ d, title }: { d: Pick<Design, "kind" | "motif" | "stones" | "n" | "size">; title: string }) {
  return (
    <svg viewBox={FRAME[d.kind]} role="img" aria-label={title}>
      <title>{title}</title>
      {d.kind === "jhumka" && <Jhumka d={d} />}
      {d.kind === "choker" && <Arc d={d} />}
      {d.kind === "haar" && <Arc d={d} long />}
      {d.kind === "kada" && <Kada d={d} />}
      {d.kind === "ring" && <Ring d={d} />}
      {d.kind === "pendant" && <Pendant d={d} />}
      {d.kind === "mangalsutra" && <Mangalsutra d={d} />}
    </svg>
  );
}
