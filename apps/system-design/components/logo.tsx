export function LogoMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <rect x="2" y="2" width="7" height="7" rx="2" fill="var(--fluid-accent)" />
      <rect x="11" y="2" width="7" height="7" rx="2" fill="var(--fluid-accent)" opacity=".55" />
      <rect x="2" y="11" width="7" height="7" rx="2" fill="var(--fluid-accent)" opacity=".55" />
      <rect x="11" y="11" width="7" height="7" rx="3.5" fill="var(--fluid-accent)" />
    </svg>
  )
}
