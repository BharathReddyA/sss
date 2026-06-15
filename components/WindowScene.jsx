/**
 * Refined SVG "view through the window" used behind the blind reveal.
 * Muted, desaturated, editorial — soft light, faint mullions, gentle grain.
 * No cartoon suns. Works offline, crisp at any size.
 */
const PALETTES = {
  // [top light, mid, base, bloom]
  bone: ["#efe6d6", "#ddccb2", "#b39d7e", "#fff6e4"],
  rose: ["#ecdcd2", "#d4b3a6", "#9c7d72", "#fbeee6"],
  sage: ["#dde3d3", "#b3c0a0", "#7d8a6c", "#f1f4e6"],
  slate: ["#dfe2e6", "#b0b8c2", "#79828f", "#eef1f4"],
  dusk: ["#e7d6cf", "#bfa090", "#7c6357", "#f6e7dc"],
  amber: ["#f0e2c8", "#d8bd8e", "#a8854f", "#fff4dd"],
};

export default function WindowScene({ variant = "bone" }) {
  const c = PALETTES[variant] || PALETTES.bone;
  const id = `ws-${variant}`;
  return (
    <svg
      className="ws-svg"
      viewBox="0 0 800 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0%" stopColor={c[0]} />
          <stop offset="48%" stopColor={c[1]} />
          <stop offset="100%" stopColor={c[2]} />
        </linearGradient>
        <radialGradient id={`${id}-bloom`} cx="68%" cy="30%" r="58%">
          <stop offset="0%" stopColor={c[3]} stopOpacity="0.9" />
          <stop offset="60%" stopColor={c[3]} stopOpacity="0.15" />
          <stop offset="100%" stopColor={c[3]} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-shaft`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="800" height="600" fill={`url(#${id}-bg)`} />
      <rect x="0" y="0" width="800" height="600" fill={`url(#${id}-bloom)`} />

      {/* soft light shafts */}
      <g opacity="0.5">
        <polygon points="430,0 520,0 360,600 300,600" fill={`url(#${id}-shaft)`} />
        <polygon points="560,0 610,0 500,600 460,600" fill={`url(#${id}-shaft)`} opacity="0.6" />
      </g>

      {/* faint horizon + foreground plane suggestion */}
      <rect x="0" y="430" width="800" height="170" fill="#000" opacity="0.05" />
      <line x1="0" y1="430" x2="800" y2="430" stroke="#000" strokeOpacity="0.06" />
    </svg>
  );
}
