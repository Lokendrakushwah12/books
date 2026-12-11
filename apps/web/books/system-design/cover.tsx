/** Cover plate: a hash ring on blueprint paper. Layer 0 is the deep ink, layer 1 the bright one. */
export function SystemDesignArt({ layer }: { layer: 0 | 1 }) {
  const cx = 162, cy = 238, r = 92
  const at = (deg: number, rr = r) => [cx + rr * Math.cos((deg * Math.PI) / 180), cy + rr * Math.sin((deg * Math.PI) / 180)] as const
  const nodes = [-80, -20, 35, 100, 160, 215]
  if (layer === 0) {
    return (
      <g fill="currentColor" stroke="currentColor">
        {Array.from({ length: 14 }, (_, i) => <line key={`v${i}`} x1={34 + i * 19} x2={34 + i * 19} y1="132" y2="352" strokeWidth=".6" opacity=".55" />)}
        {Array.from({ length: 12 }, (_, i) => <line key={`h${i}`} x1="34" x2="281" y1={142 + i * 19} y2={142 + i * 19} strokeWidth=".6" opacity=".55" />)}
        <circle cx={cx} cy={cy} r={r} fill="none" strokeWidth="3" />
        <circle cx={cx} cy={cy} r={r - 14} fill="none" strokeWidth=".8" strokeDasharray="2 4" />
        {nodes.map((d, i) => { const [x1, y1] = at(d); const [x2, y2] = at(nodes[(i + 2) % nodes.length]); return <line key={d} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth=".9" opacity=".8" /> })}
        <text x="34" y="86" stroke="none" fontSize="58" letterSpacing="-2.5" style={{ fontFamily: "var(--font-sans)", fontVariationSettings: "'wght' 820, 'opsz' 48, 'ROND' 15" }}>SYSTEM</text>
        <text x="34" y="378" stroke="none" fontSize="9" letterSpacing="1.6" style={{ fontFamily: "var(--font-mono)" }}>BOOKS · VOL 01</text>
      </g>
    )
  }
  return (
    <g fill="currentColor" stroke="currentColor">
      <path d={`M ${at(-20).join(" ")} A ${r} ${r} 0 0 1 ${at(35).join(" ")} L ${cx} ${cy} Z`} stroke="none" opacity=".85" />
      {nodes.map((d) => { const [x, y] = at(d); return <circle key={d} cx={x} cy={y} r="8" stroke="none" /> })}
      {[12, 62, 128, 190, 250, 300].map((d) => { const [x, y] = at(d); return <circle key={d} cx={x} cy={y} r="3" stroke="none" /> })}
      <text x="62" y="132" stroke="none" fontSize="60" letterSpacing="-2" transform="skewX(-10)" style={{ fontFamily: "var(--font-sans)", fontVariationSettings: "'wght' 250, 'opsz' 48, 'ROND' 15" }}>design</text>
      <text x="282" y="378" stroke="none" fontSize="9" letterSpacing="1.6" textAnchor="end" style={{ fontFamily: "var(--font-mono)" }}>ONE TO MILLIONS</text>
    </g>
  )
}
