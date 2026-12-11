"use client"
import { Slider as FluidSlider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

export function Slider({ label, value, min, max, step = 1, onChange, format = String }: {
  label: string; value: number; min: number; max: number; step?: number
  onChange: (v: number) => void; format?: (v: number) => string
}) {
  return (
    <FluidSlider
      label={label}
      value={value}
      min={min}
      max={max}
      step={step}
      showValue
      formatValue={format}
      onChange={(v) => onChange(Array.isArray(v) ? v[0] : v)}
    />
  )
}

export function Controls({ children }: { children: React.ReactNode }) {
  return <div className="mb-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">{children}</div>
}

export function Readout({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-2">{children}</div>
}

export function Stat({ label, value, tone }: { label: string; value: string; tone?: "good" | "bad" }) {
  return (
    <div className="rounded-xl bg-muted px-3 py-2">
      <small className="block text-[12px] text-muted-foreground">{label}</small>
      <b className={cn("font-mono text-[16px] font-medium", tone === "good" && "text-success", tone === "bad" && "text-destructive")}>{value}</b>
    </div>
  )
}

export function Hint({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 text-[13px] leading-5 text-muted-foreground">{children}</p>
}

export const compact = (n: number) =>
  Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n)

export const bytes = (n: number) => {
  const u = ["B", "KB", "MB", "GB", "TB", "PB", "EB"]
  let i = 0
  while (n >= 1000 && i < u.length - 1) { n /= 1000; i++ }
  return `${n.toFixed(n < 10 ? 1 : 0)} ${u[i]}`
}
