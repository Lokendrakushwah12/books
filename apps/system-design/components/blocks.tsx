import { cn } from "@/lib/utils"

function Box({ title, tone, children }: { title: string; tone: string; children: React.ReactNode }) {
  return (
    <aside className={cn("box", tone)}>
      <p className="box-title">{title}</p>
      {children}
    </aside>
  )
}

export function Note({ title = "First principle", children }: { title?: string; children: React.ReactNode }) {
  return <Box title={title} tone="box-note">{children}</Box>
}

export function Work({ children }: { children: React.ReactNode }) {
  return <Box title="At work" tone="box-work">{children}</Box>
}

export function Tradeoff({ title, gain, cost }: { title: string; gain: string[]; cost: string[] }) {
  return (
    <Box title={`Tradeoff · ${title}`} tone="box-trade">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><p className="label text-success">You get</p><ul>{gain.map((g) => <li key={g}>{g}</li>)}</ul></div>
        <div><p className="label text-destructive">You pay</p><ul>{cost.map((c) => <li key={c}>{c}</li>)}</ul></div>
      </div>
    </Box>
  )
}

export function Fig({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <figure className="not-prose my-8 rounded-2xl border border-border p-4">
      <figcaption className="mb-4 text-[13px] text-muted-foreground">
        <span className="mr-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--fluid-accent)]">Figure {n}</span>
        {title}
      </figcaption>
      {children}
    </figure>
  )
}
