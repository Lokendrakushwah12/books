"use client"

import { Card, CardContent, CardDescription, CardEyebrow, CardGroup, CardHeader, CardTitle } from "@/components/ui/card"
import { useWide } from "@/lib/use-wide"
import { cn } from "@/lib/utils"

/** A grid of Fluid cards that collapses to one column on narrow screens. */
export function CardGrid({ columns, children, className, hover = true }: {
  columns: number; children: React.ReactNode; className?: string; hover?: boolean
}) {
  const wide = useWide()
  return (
    <CardGroup columns={wide ? columns : 1} separated border="outlined" fluidHover={hover} className={cn("gap-2.5", className)}>
      {children}
    </CardGroup>
  )
}

/** A divided list of clickable Fluid cards, one per row. */
export function CardList({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <CardGroup orientation="inline" border="outlined" className={className}>
      {children}
    </CardGroup>
  )
}

export function LinkRow({ href, n, title }: { href: string; n: string; title: string }) {
  return (
    <Card href={href} label={`${n} ${title}`} size="compact">
      <CardHeader className="flex flex-row items-center gap-3 px-3">
        <span className="w-9 shrink-0 font-mono text-[12px] text-muted-foreground">{n}</span>
        <CardTitle className="text-[14px]">{title}</CardTitle>
      </CardHeader>
    </Card>
  )
}

export function PagerCards({ prev, next }: {
  prev?: { href: string; title: string }; next?: { href: string; title: string }
}) {
  const items = [prev && { ...prev, label: "Previous" }, next && { ...next, label: "Next" }].filter(Boolean) as
    { href: string; title: string; label: string }[]
  return (
    <CardGrid columns={2}>
      {items.map((p) => (
        <Card key={p.label} href={p.href} label={`${p.label}: ${p.title}`} className={cn(p.label === "Next" && items.length === 1 && "sm:col-start-2")}>
          <CardHeader className={cn("pb-4", p.label === "Next" && "text-right")}>
            <CardEyebrow>{p.label === "Previous" ? "← Previous" : "Next →"}</CardEyebrow>
            <CardTitle className="text-[16px]">{p.title}</CardTitle>
          </CardHeader>
        </Card>
      ))}
    </CardGrid>
  )
}

export function StatTiles({ items }: { items: { label: string; value: React.ReactNode }[] }) {
  return (
    <CardGrid columns={items.length} hover={false}>
      {items.map((s) => (
        <Card key={s.label} size="compact">
          <CardHeader className="pb-3">
            <CardDescription>{s.label}</CardDescription>
            <CardTitle className="font-mono text-[20px]">{s.value}</CardTitle>
          </CardHeader>
        </Card>
      ))}
    </CardGrid>
  )
}

export function CalloutCard({ title, tone, children }: { title: string; tone?: string; children: React.ReactNode }) {
  return (
    <CardGroup border="outlined" fluidHover={false} className="my-6 bg-muted/40">
      <Card>
        <CardHeader className="pb-0">
          <CardEyebrow className={cn("font-mono uppercase tracking-[0.08em]", tone)}>{title}</CardEyebrow>
        </CardHeader>
        <CardContent className="callout-body pb-4 text-[16px] leading-[1.65]">{children}</CardContent>
      </Card>
    </CardGroup>
  )
}

