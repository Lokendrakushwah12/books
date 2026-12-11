"use client"

import { AdjustmentsHorizontalIcon } from "@heroicons/react/20/solid"
import { Button } from "@/components/ui/button"
import { Tabs, TabsItem } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardGroup, CardHeader, CardTitle } from "@/components/ui/card"
import { CardGrid } from "@/components/cards"
import { PredictGate } from "@/components/learn/predict"
import { heroIcons } from "@/lib/icons-hero"
import { Slider as FluidSlider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

export const C = {
  amber: "var(--series-amber)",
  sky: "var(--series-sky)",
  violet: "var(--fluid-accent)",
  green: "var(--series-green)",
  rose: "var(--series-rose)",
  muted: "var(--muted-foreground)",
}

export function Figure({ n, title, caption, note, predict, children }: {
  n: string; title: string; caption?: React.ReactNode; note?: string; predict?: string; children: React.ReactNode
}) {
  return (
    <figure className="figure not-prose">
      <div className="figure-card">{predict ? <PredictGate id={`fig:${n}`} question={predict}>{children}</PredictGate> : children}</div>
      <figcaption className="mt-3 max-w-[44rem] text-[14px] leading-[1.55] text-muted-foreground">
        <b className="text-foreground" style={{ fontWeight: 600 }}>Figure {n}.</b>{" "}
        <span className="text-foreground">{title}</span> {caption}
        {note && <span className="mt-1 block text-[12px]">{note}</span>}
      </figcaption>
    </figure>
  )
}

export function Body({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("grid gap-3 p-3 sm:p-4", className)}>{children}</div>
}

export function Stage({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("stage grid gap-3 rounded-2xl p-2.5 sm:p-3", className)}>{children}</div>
}

export function Panel({ title, status, meta, children, className, bodyClassName }: {
  title: React.ReactNode
  status?: { label: string; color: string }
  meta?: React.ReactNode
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <CardGroup border="outlined" fluidHover={false} className={cn("min-w-0 bg-background", className)}>
      <Card size="compact">
        <CardHeader className="flex min-h-11 flex-row items-center gap-2 border-b border-border px-3.5 py-2">
          <CardTitle className="w-auto text-[13px]">{title}</CardTitle>
          {status && <Pill color={status.color}>{status.label}</Pill>}
          {meta && <span className="ml-auto font-mono text-[12px] text-muted-foreground">{meta}</span>}
        </CardHeader>
        <CardContent className={cn("p-3.5", bodyClassName)}>{children}</CardContent>
      </Card>
    </CardGroup>
  )
}

export function Pill({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-border px-2 text-[11px] text-muted-foreground">
      <span className="size-1.5 rounded-full" style={{ background: color }} />
      {children}
    </span>
  )
}

export function Stats({ children }: { children: React.ReactNode }) {
  const n = Array.isArray(children) ? children.filter(Boolean).length : 1
  return <CardGrid columns={n} hover={false} className="[&>*]:bg-background">{children}</CardGrid>
}

export function StatCard({ label, value, unit, caption, color, tone }: {
  label: string; value: React.ReactNode; unit?: string; caption?: React.ReactNode; color?: string; tone?: "good" | "bad"
}) {
  return (
    <Card size="compact">
      <CardHeader className="gap-1 px-3.5 py-3">
        <CardDescription className="flex items-center gap-1.5 text-[12px]">
          {color && <span className="size-1.5 rounded-full" style={{ background: color }} />}
          {label}
        </CardDescription>
        <p
          className={cn("font-mono text-[22px] leading-7 text-foreground", tone === "good" && "text-[var(--series-green)]", tone === "bad" && "text-[var(--series-rose)]")}
          style={!tone && color ? { color } : undefined}
        >
          {value}
          {unit && <span className="ml-0.5 text-[13px] text-muted-foreground">{unit}</span>}
        </p>
        {caption && <p className="text-[12px] leading-[1.45] text-muted-foreground">{caption}</p>}
      </CardHeader>
    </Card>
  )
}

export function Adjust({ children, actions }: { children?: React.ReactNode; actions?: React.ReactNode }) {
  return (
    <div className="border-t border-border p-3 sm:p-4">
      <p className="mb-3 flex items-center gap-1.5 text-[12px] text-muted-foreground">
        <AdjustmentsHorizontalIcon className="size-3.5" /> Adjust
      </p>
      {children && <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">{children}</div>}
      {actions && <div className="mt-4 flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}

export function Knob({ label, value, min, max, step = 1, onChange, format = String, hint }: {
  label: string; value: number; min: number; max: number; step?: number
  onChange: (v: number) => void; format?: (v: number) => string; hint?: React.ReactNode
}) {
  return (
    <div className="knob min-w-0">
      <FluidSlider
        size="default"
        variant="scrubber"
        label={label}
        value={value}
        min={min}
        max={max}
        step={step}
        formatValue={format}
        onChange={(v) => onChange(Array.isArray(v) ? v[0] : v)}
      />
      {hint && <p className="mt-1.5 text-[12px] text-muted-foreground">{hint}</p>}
    </div>
  )
}

export function RunButton({ running, onClick, label = "Run" }: { running?: boolean; onClick: () => void; label?: string }) {
  return (
    <Button variant="primary" size="default" onClick={onClick} disabled={running} leadingIcon={running ? heroIcons.loader : heroIcons.play}>
      {running ? "Running" : label}
    </Button>
  )
}

export function Segmented<T extends string>({ value, options, onChange }: {
  value: T; options: { value: T; label: string }[]; onChange: (v: T) => void
}) {
  return (
    <Tabs selectedIndex={options.findIndex((o) => o.value === value)} onSelect={(i) => onChange(options[i].value)} size="default">
      {options.map((o, i) => <TabsItem key={o.value} index={i} label={o.label} />)}
    </Tabs>
  )
}

export const compact = (n: number) =>
  Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n)

export const bytes = (n: number) => {
  const u = ["B", "KB", "MB", "GB", "TB", "PB", "EB"]
  let i = 0
  while (n >= 1000 && i < u.length - 1) { n /= 1000; i++ }
  return `${n.toFixed(n < 10 ? 1 : 0)} ${u[i]}`
}

export const ms = (v: number) => (v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}s` : `${Math.round(v)}ms`)
