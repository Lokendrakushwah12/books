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
