import { CalloutCard } from "@/components/cards"
import { PredictGate } from "@/components/learn/predict"

export function Note({ title = "First principle", children }: { title?: string; children: React.ReactNode }) {
  return <CalloutCard title={title} tone="text-[var(--fluid-accent)]">{children}</CalloutCard>
}

export function Work({ children }: { children: React.ReactNode }) {
  return <CalloutCard title="At work" tone="text-warning">{children}</CalloutCard>
}

export function Tradeoff({ title, gain, cost }: { title: string; gain: string[]; cost: string[] }) {
  return (
    <CalloutCard title={`Tradeoff · ${title}`}>
      <div className="-mx-4 -mt-1">
      <PredictGate id={`tradeoff:${title}`} question={`${title}: what do you gain, and what do you pay?`}>
      <div className="grid gap-4 px-4 pt-2 sm:grid-cols-2">
        <div><p className="label text-success">You get</p><ul>{gain.map((g) => <li key={g}>{g}</li>)}</ul></div>
        <div><p className="label text-destructive">You pay</p><ul>{cost.map((c) => <li key={c}>{c}</li>)}</ul></div>
      </div>
      </PredictGate>
      </div>
    </CalloutCard>
  )
}
