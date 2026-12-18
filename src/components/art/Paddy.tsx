/*
 * Hand-built paddy illustrations. The geometry is computed once at module scope,
 * so these stay server components and render to static SVG.
 */

type Pt = [number, number];

function bez(p: Pt[], t: number): { pt: Pt; angle: number } {
  const [a, b, c, d] = p;
  const mt = 1 - t;
  const x = mt ** 3 * a[0] + 3 * mt ** 2 * t * b[0] + 3 * mt * t ** 2 * c[0] + t ** 3 * d[0];
  const y = mt ** 3 * a[1] + 3 * mt ** 2 * t * b[1] + 3 * mt * t ** 2 * c[1] + t ** 3 * d[1];
  const dx = 3 * mt ** 2 * (b[0] - a[0]) + 6 * mt * t * (c[0] - b[0]) + 3 * t ** 2 * (d[0] - c[0]);
  const dy = 3 * mt ** 2 * (b[1] - a[1]) + 6 * mt * t * (c[1] - b[1]) + 3 * t ** 2 * (d[1] - c[1]);
  return { pt: [x, y], angle: (Math.atan2(dy, dx) * 180) / Math.PI };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

export type Stalk = {
  stem: string;
  grains: { x: number; y: number; rot: number; s: number }[];
  leaves: string[];
};

/** A ripe paddy stalk: rises from (x, y), bows over by `bend`, grains hang along the bowed head */
export function makeStalk(x: number, y: number, h: number, bend: number, count = 14, scale = 1): Stalk {
  const P: Pt[] = [
    [x, y],
    [x + bend * 0.05, y - h * 0.65],
    [x + bend * 0.55, y - h * 1.08],
    [x + bend, y - h * 0.78],
  ];
  const stem = `M${x} ${y} C${P[1].map(r2).join(" ")} ${P[2].map(r2).join(" ")} ${P[3].map(r2).join(" ")}`;
  const grains: Stalk["grains"] = [];
  for (let k = 0; k < count; k++) {
    const t = 0.46 + (k / count) * 0.54;
    const { pt, angle } = bez(P, t);
    const side = k % 2 === 0 ? 1 : -1;
    const nx = Math.cos(((angle + 90) * Math.PI) / 180) * 4.2 * side * scale;
    const ny = Math.sin(((angle + 90) * Math.PI) / 180) * 4.2 * side * scale;
    grains.push({ x: r2(pt[0] + nx), y: r2(pt[1] + ny), rot: r2(angle + side * 32), s: scale * (0.85 + 0.15 * Math.sin(k)) });
  }
  const tip = bez(P, 1);
  grains.push({ x: r2(tip.pt[0]), y: r2(tip.pt[1]), rot: r2(tip.angle), s: scale * 0.9 });

  const dir = bend >= 0 ? -1 : 1;
  const leaves = [
    `M${x} ${y} Q${r2(x + dir * 14)} ${r2(y - h * 0.38)} ${r2(x + dir * 58)} ${r2(y - h * 0.62)} Q${r2(x + dir * 12)} ${r2(y - h * 0.3)} ${r2(x + 2)} ${y} Z`,
    `M${x} ${y} Q${r2(x - dir * 6)} ${r2(y - h * 0.3)} ${r2(x - dir * 40)} ${r2(y - h * 0.44)} Q${r2(x - dir * 4)} ${r2(y - h * 0.22)} ${r2(x + 1)} ${y} Z`,
  ];
  return { stem, grains, leaves };
}

export function StalkSvg({
  stalk,
  grainColor,
  stemColor,
  leafColor,
  sway = false,
}: {
  stalk: Stalk;
  grainColor: string;
  stemColor: string;
  leafColor: string;
  sway?: boolean;
}) {
  return (
    <g className={sway ? "animate-sway" : undefined}>
      {stalk.leaves.map((d) => (
        <path key={d} d={d} fill={leafColor} />
      ))}
      <path d={stalk.stem} fill="none" stroke={stemColor} strokeWidth="2.2" strokeLinecap="round" />
      {stalk.grains.map((g, i) => (
        <ellipse
          key={i}
          cx={g.x}
          cy={g.y}
          rx={6.4 * g.s}
          ry={2.6 * g.s}
          fill={grainColor}
          transform={`rotate(${g.rot} ${g.x} ${g.y})`}
        />
      ))}
    </g>
  );
}

/* ---------- Small decorative stalk for page heroes ---------- */

const sideStalks = [makeStalk(40, 330, 300, 120, 15, 1.1), makeStalk(110, 330, 240, 85, 12, 0.95)];

export function StalkPair({ className = "", tone = "gold" }: { className?: string; tone?: "gold" | "green" }) {
  const c =
    tone === "gold"
      ? { grain: "#d3a24e", stem: "#b8862b", leaf: "#c6d4c5" }
      : { grain: "#2a5039", stem: "#1f3d2b", leaf: "#c6d4c5" };
  return (
    <svg viewBox="0 0 220 340" className={className} aria-hidden>
      {sideStalks.map((s, i) => (
        <StalkSvg key={i} stalk={s} sway={i === 0} grainColor={c.grain} stemColor={c.stem} leafColor={c.leaf} />
      ))}
    </svg>
  );
}

/* ---------- A single rice grain, drawn to scale for the product tags ---------- */

export function Grain({
  length,
  width,
  rotate = 0,
  x = 0,
  y = 0,
  fill = "#fbf3df",
  stroke = "#b8862b",
}: {
  length: number;
  width: number;
  rotate?: number;
  x?: number;
  y?: number;
  fill?: string;
  stroke?: string;
}) {
  const L = length * 2.4;
  const W = width * 2.4;
  // Rounded-end grain with a slightly blunt base, plus the faint centre groove
  const d = `M${-L / 2} 0 C${-L / 2} ${-W * 0.62} ${-L * 0.18} ${-W / 2} 0 ${-W / 2} C${L * 0.3} ${-W / 2} ${L / 2} ${-W * 0.36} ${L / 2} 0 C${L / 2} ${W * 0.36} ${L * 0.3} ${W / 2} 0 ${W / 2} C${-L * 0.18} ${W / 2} ${-L / 2} ${W * 0.62} ${-L / 2} 0 Z`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d={d} fill={fill} stroke={stroke} strokeWidth="1.1" />
      <path d={`M${-L * 0.36} ${W * 0.04} Q0 ${-W * 0.1} ${L * 0.38} ${W * 0.02}`} fill="none" stroke={stroke} strokeOpacity="0.35" strokeWidth="0.9" />
    </g>
  );
}
