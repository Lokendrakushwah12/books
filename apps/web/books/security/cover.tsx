/** Cover plate: a pin tumbler lock, cut open. Layer 0 is the deep ink (lock body and springs), layer 1 the bright one (key and pins). */
export function SecurityArt({ layer }: { layer: 0 | 1 }) {
  const pins = [18, 30, 12, 26, 20].map((cut, i) => ({ x: 92 + i * 34, cut }))
  const shear = 218
  if (layer === 1) {
    const blade = `M 62 ${shear + 58} L 62 ${shear + 34} ${pins.map((p) => `L ${p.x - 9} ${shear + 34} L ${p.x} ${shear + p.cut} L ${p.x + 9} ${shear + 34}`).join(" ")} L 256 ${shear + 34} L 268 ${shear + 46} L 256 ${shear + 58} Z`
    return (
      <g fill="currentColor" stroke="currentColor">
        <path d={blade} stroke="none" />
        <path d={`M 66 ${shear + 46} m -46 0 a 25 25 0 1 0 50 0 a 25 25 0 1 0 -50 0 M 30 ${shear + 46} a 8 8 0 1 1 16 0 a 8 8 0 1 1 -16 0`} fillRule="evenodd" stroke="none" />
        {pins.map((p) => <rect key={p.x} x={p.x - 7} y={shear + 2} width="14" height={p.cut - 4} rx="3" stroke="none" />)}
        <text x="50" y="118" stroke="none" fontSize="37" letterSpacing="-1.5" transform="skewX(-10)" style={{ fontFamily: "var(--font-sans)", fontVariationSettings: "'wght' 250, 'opsz' 48, 'ROND' 15" }}>engineering</text>
      </g>
    )
  }
  return (
    <g fill="currentColor" stroke="currentColor">
      <text x="29" y="78" stroke="none" fontSize="60" letterSpacing="-3" style={{ fontFamily: "var(--font-sans)", fontVariationSettings: "'wght' 830, 'opsz' 48, 'ROND' 15" }}>security</text>
      <rect x="74" y="142" width="206" height="170" rx="14" fill="none" strokeWidth="3" />
      <line x1="74" x2="280" y1={shear} y2={shear} strokeWidth="1.2" strokeDasharray="4 3" />
      {pins.map((p) => (
        <g key={p.x}>
          <path d={`M ${p.x - 10} 152 V ${shear + 40} M ${p.x + 10} 152 V ${shear + 40}`} fill="none" strokeWidth="1" opacity=".7" />
          <path d={`M ${p.x} 154 ${Array.from({ length: 7 }, (_, i) => `L ${p.x + (i % 2 ? 6 : -6)} ${158 + i * 5}`).join(" ")} L ${p.x} 192`} fill="none" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x={p.x - 7} y="194" width="14" height={shear - 196} rx="2" stroke="none" />
        </g>
      ))}
      {Array.from({ length: 5 }, (_, i) => <line key={i} x1="84" x2="270" y1={286 + i * 5} y2={286 + i * 5} strokeWidth=".6" opacity=".55" />)}
      <text x="30" y="378" stroke="none" fontSize="9" letterSpacing="1.6" style={{ fontFamily: "var(--font-mono)" }}>BOOKS · VOL 03</text>
      <text x="282" y="378" stroke="none" fontSize="9" letterSpacing="1.6" textAnchor="end" style={{ fontFamily: "var(--font-mono)" }}>THINK LIKE A THIEF</text>
    </g>
  )
}
