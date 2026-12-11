/** A closed hardback with its ribbon out: the mark. Two inks overprint like the covers. */
export function LogoMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <rect x="3" y="1.5" width="13" height="15" rx="2.5" fill="var(--fluid-accent)" />
      <rect x="3" y="1.5" width="2.6" height="15" rx="1.3" fill="black" opacity=".18" />
      <path d="M11 13h3.2v5.6l-1.6-1.3-1.6 1.3z" fill="#ff4f9a" style={{ mixBlendMode: "multiply" }} />
    </svg>
  )
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-1.5 text-[17px] tracking-[-0.02em] text-foreground" style={{ fontVariationSettings: "'wght' 720, 'opsz' 20, 'ROND' 15" }}>
      <LogoMark className="size-[22px]" />
      books
    </span>
  )
}

/** The bookmark ribbon as a glyph: marks margin notes and sub-brands. */
export function RibbonGlyph({ color = "currentColor", className = "h-[0.9em] w-[0.5em]" }: { color?: string; className?: string }) {
  return (
    <svg viewBox="0 0 8 14" className={className} aria-hidden="true">
      <path d="M0 0h8v14L4 10.6 0 14z" fill={color} />
    </svg>
  )
}

/**
 * Two-ink overprint for display type, like the covers: the same words printed twice, a hair out of
 * register, multiplied on paper (light) or screened on dark.
 */
export function Overprint({ children, inks = ["#2a4c9c", "#ff4f9a"] }: { children: string; inks?: [string, string] }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="text-[var(--op-a)] dark:text-[var(--op-a-dark)]" style={{ "--op-a": inks[0], "--op-a-dark": `color-mix(in oklab, ${inks[0]} 70%, white)` } as React.CSSProperties}>{children}</span>
      <span aria-hidden className="pointer-events-none absolute left-[0.03em] top-[-0.02em] whitespace-nowrap mix-blend-multiply dark:mix-blend-screen" style={{ color: inks[1] }}>{children}</span>
    </span>
  )
}
