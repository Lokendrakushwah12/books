/** Cover plate: the agent loop as an orbit, tools hanging off it like satellites. Layer 0 deep ink, layer 1 bright. */
export function AgentsArt({ layer }: { layer: 0 | 1 }) {
  const cx = 160, cy = 168, r = 78
  const at = (deg: number, rr = r) => [cx + rr * Math.cos((deg * Math.PI) / 180), cy + rr * Math.sin((deg * Math.PI) / 180)] as const
  const tools = [-150, -105, -60, -15, 30, 75, 120, 165, 210]
  if (layer === 1) {
    const [ax, ay] = at(-28)
    return (
      <g fill="currentColor" stroke="currentColor">
        <path d={`M ${at(-200).join(" ")} A ${r} ${r} 0 1 1 ${at(-32).join(" ")}`} fill="none" strokeWidth="13" strokeLinecap="round" />
        <path d={`M ${ax + 14} ${ay - 18} L ${ax + 4} ${ay + 10} L ${ax - 22} ${ay - 2} Z`} stroke="none" transform={`rotate(8 ${ax} ${ay})`} />
        {[-110, 10, 130].map((d) => { const [x, y] = at(d); return <circle key={d} cx={x} cy={y} r="11" stroke="none" /> })}
        <text x="41" y="58" stroke="none" fontSize="34" letterSpacing="-1.5" transform="skewX(-10)" style={{ fontFamily: "var(--font-sans)", fontVariationSettings: "'wght' 250, 'opsz' 48, 'ROND' 15" }}>&amp; harnesses</text>
      </g>
    )
  }
  return (
    <g fill="currentColor" stroke="currentColor">
      {tools.map((d) => {
        const [x1, y1] = at(d, r + 18), [x2, y2] = at(d, r + 52)
        return (
          <g key={d}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="1.2" strokeDasharray="3 3" />
            <rect x={x2 - 7} y={y2 - 7} width="14" height="14" rx="3" fill="none" strokeWidth="2" transform={`rotate(${d} ${x2} ${y2})`} />
          </g>
        )
      })}
      <circle cx={cx} cy={cy} r={r - 26} fill="none" strokeWidth="1" strokeDasharray="1.5 4" />
      <circle cx={cx} cy={cy} r="9" stroke="none" />
      {[["think", -110], ["act", 10], ["observe", 130]].map(([t, d]) => { const [x, y] = at(Number(d), r - 38); return <text key={t} x={x} y={y + 3} textAnchor="middle" stroke="none" fontSize="9" letterSpacing="1" style={{ fontFamily: "var(--font-mono)" }}>{String(t).toUpperCase()}</text> })}
      <text x="30" y="352" stroke="none" fontSize="76" letterSpacing="-4" style={{ fontFamily: "var(--font-sans)", fontVariationSettings: "'wght' 830, 'opsz' 48, 'ROND' 15" }}>agents</text>
      <text x="30" y="380" stroke="none" fontSize="9" letterSpacing="1.6" style={{ fontFamily: "var(--font-mono)" }}>BOOKS · VOL 02</text>
      <text x="282" y="380" stroke="none" fontSize="9" letterSpacing="1.6" textAnchor="end" style={{ fontFamily: "var(--font-mono)" }}>LOOP · TOOLS · EVALS</text>
    </g>
  )
}
