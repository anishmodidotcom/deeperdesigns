// Small drawn ornaments for the Taozone page: a lotus, a Đông Sơn drum
// face, and an eight-pointed star for the Gulf side. All plain SVG.

export function Lotus({ size = 40, className }: { size?: number; className?: string }) {
  const petal = "M32 8 C39 18 39 30 32 41 C25 30 25 18 32 8Z";
  return (
    <svg className={className} width={size} height={(size * 48) / 64} viewBox="0 0 64 48" fill="none" aria-hidden="true">
      <g stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d={petal} fill="currentColor" fillOpacity="0.18" />
        <path d={petal} transform="rotate(-32 32 41)" fill="currentColor" fillOpacity="0.1" />
        <path d={petal} transform="rotate(32 32 41)" fill="currentColor" fillOpacity="0.1" />
        <path d={petal} transform="rotate(-62 32 41)" fill="currentColor" fillOpacity="0.05" />
        <path d={petal} transform="rotate(62 32 41)" fill="currentColor" fillOpacity="0.05" />
        <path d="M10 43 Q32 47 54 43" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function starPoints(rays: number, outer: number, inner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < rays * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / rays - Math.PI / 2;
    pts.push(`${(r * Math.cos(a)).toFixed(2)},${(r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
}

function ringTriangles(count: number, radius: number, size: number): string[] {
  const out: string[] = [];
  for (let i = 0; i < count; i++) {
    const a = (360 / count) * i;
    out.push(`M0 ${-radius} l${size / 2} ${size} h${-size}z@${a.toFixed(2)}`);
  }
  return out;
}

export function DrumFace({ className }: { className?: string }) {
  const tri = ringTriangles(36, 74, 6);
  const chevrons = Array.from({ length: 18 }, (_, i) => (360 / 18) * i);
  return (
    <svg className={className} viewBox="-100 -100 200 200" fill="none" stroke="currentColor" strokeWidth="0.8" aria-hidden="true">
      <polygon points={starPoints(14, 36, 17)} />
      <circle r="9" />
      <circle r="42" />
      <circle r="47" strokeDasharray="1.2 3.4" strokeWidth="4" />
      <circle r="53" />
      <circle r="58" strokeDasharray="5 2.5" />
      <circle r="63" />
      {tri.map((t) => {
        const [d, a] = t.split("@");
        return <path key={a} d={d} transform={`rotate(${a})`} />;
      })}
      <circle r="84" />
      {chevrons.map((a) => (
        <path key={a} d="M-4 -90 L0 -95 L4 -90" transform={`rotate(${a})`} />
      ))}
      <circle r="98" />
    </svg>
  );
}

export function Star8({ size = 22, className }: { size?: number; className?: string }) {
  return (
    <svg className={className} width={size} height={size} viewBox="-12 -12 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
      <rect x="-7" y="-7" width="14" height="14" />
      <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" />
      <circle r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

// A repeating tile of concentric drum rings, used as a faint background.
const TILE = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='-60 -60 120 120' fill='none' stroke='#D4AF5A' stroke-opacity='0.085' stroke-width='0.7'><circle r='6'/><circle r='14'/><circle r='22' stroke-dasharray='1.2 3'/><circle r='30'/><circle r='38' stroke-dasharray='4 2'/><circle r='46'/><circle r='58' stroke-dasharray='1 5'/></svg>`;
export const DRUM_TILE = `url("data:image/svg+xml,${encodeURIComponent(TILE)}")`;
