import type { Cut } from "@/lib/catalog";

// Crisp top-down facet diagram used in grids, where 12 live WebGL canvases would be wasteful.
// Facets are shaded by angle to fake light falling from the upper left.
const SHAPE: Record<Cut, { n: number; sx: number; sy: number; rot: number }> = {
  round: { n: 16, sx: 1, sy: 1, rot: 0 },
  oval: { n: 16, sx: 0.82, sy: 1, rot: 0 },
  emerald: { n: 8, sx: 0.74, sy: 1, rot: Math.PI / 8 },
  cushion: { n: 8, sx: 1, sy: 1, rot: Math.PI / 8 },
  pear: { n: 16, sx: 0.8, sy: 1, rot: 0 },
};

export function GemIllustration({ cut, color, tint, title }: { cut: Cut; color: string; tint: string; title?: string }) {
  const { n, sx, sy, rot } = SHAPE[cut];
  const R = 44;
  const T = cut === "emerald" ? 26 : 22;
  const pt = (r: number, i: number, k = 1) => {
    const a = rot + (i / n) * Math.PI * 2 - Math.PI / 2;
    let x = Math.cos(a) * r * sx;
    let y = Math.sin(a) * r * sy;
    if (cut === "pear" && y < 0) x *= 1 + y / (r * 1.25); // taper toward the point
    return [50 + x * k, 50 + y * k] as const;
  };
  const facets: { d: string; shade: number }[] = [];
  for (let i = 0; i < n; i++) {
    const o1 = pt(R, i), o2 = pt(R, i + 1), t1 = pt(T, i), t2 = pt(T, i + 1);
    const mid = rot + ((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2;
    const shade = 0.5 + 0.5 * Math.cos(mid + Math.PI * 0.75);
    facets.push({ d: `M${o1}L${o2}L${t2}L${t1}Z`, shade });
    facets.push({ d: `M${t1}L${t2}L50,50Z`, shade: 1 - shade * 0.6 });
  }
  const id = `g${cut}${color.slice(1)}`;
  return (
    <svg viewBox="0 0 100 100" className="gem-illustration" role={title ? "img" : undefined} aria-label={title} aria-hidden={!title}>
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor={tint} />
          <stop offset="55%" stopColor={color} />
          <stop offset="100%" stopColor="#05040a" />
        </radialGradient>
      </defs>
      <g>
        {facets.map((f, i) => (
          <path key={i} d={f.d} fill={`url(#${id})`} stroke={tint} strokeOpacity={0.35} strokeWidth={0.35} />
        ))}
        {facets.map((f, i) => (
          <path key={`s${i}`} d={f.d} fill="#fff" opacity={f.shade * 0.22} />
        ))}
      </g>
    </svg>
  );
}
