"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats, compact } from "./fig"

/** Runs the canary needs before a difference in failure rates is clear: two proportions, unequal groups, 95% confidence, 80% power. */
export function canaryRuns(old: number, next: number, share: number) {
  const ratio = (1 - share) / share
  const pooled = (next + ratio * old) / (1 + ratio)
  const spread = 1.96 * Math.sqrt((1 + 1 / ratio) * pooled * (1 - pooled)) + 0.84 * Math.sqrt(next * (1 - next) + (old * (1 - old)) / ratio)
  return (spread / (next - old)) ** 2
}

function Bar({ label, rate, color }: { label: string; rate: number; color: string }) {
  return (
    <div className="grid grid-cols-[7.5rem_1fr_3.5rem] items-center gap-3 text-[13px]">
      <span className="text-muted-foreground">{label}</span>
      <span className="h-3 overflow-hidden rounded-full bg-foreground/10"><span className="block h-full rounded-full" style={{ width: `${rate * 100}%`, background: color }} /></span>
      <span className="text-right font-mono text-foreground">{(rate * 100).toFixed(rate * 1000 % 10 ? 2 : 0)}%</span>
    </div>
  )
}

const span = (days: number) => days < 1 ? { v: Math.max(1, Math.round(days * 24)).toString(), u: "hours" } : { v: days.toFixed(days < 10 ? 1 : 0), u: "days" }

export function CanaryWatch() {
  const [runs, setRuns] = useState(500)
  const [share, setShare] = useState(5)
  const [old, setOld] = useState(10)
  const [next, setNext] = useState(15)
  const s = share / 100, a = old / 100, b = next / 100
  const worse = b > a
  const need = worse ? canaryRuns(a, b, s) : 0
  const days = need / (runs * s)
  const t = span(days)
  return (
    <Figure predict={"A release fails 15% of runs instead of 10%. You send it 5% of traffic. What failure rate does your overall dashboard show?"} n="17.1" title="How long a canary has to run." caption="A small canary hides in the total, so compare it with the old version directly. Large problems show in hours. Small ones need many runs, whatever share you choose." note="Assumes independent runs, 95% confidence and an 80% chance of noticing. For very large differences the answer is only a few runs, so treat it as rough.">
      <Body>
        <Stage>
          <Panel title="Share of runs that fail" meta={`${share}% on the new version`}>
            <div className="grid gap-3">
              <Bar label="Old version" rate={a} color={C.sky} />
              <Bar label="New version" rate={b} color={C.rose} />
              <Bar label="Overall total" rate={a * (1 - s) + b * s} color={C.muted} />
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.violet} label="Until a rise is likely to show" value={worse ? t.v : "–"} unit={worse ? t.u : ""} caption={worse ? `About ${Math.ceil(need).toLocaleString()} runs on the new version` : "The new version isn't worse"} />
          <StatCard color={C.rose} label="Extra failures by then" value={worse ? compact(Math.round(need * (b - a))) : "0"} caption="Runs the old version would have got right" />
          <StatCard label="If everyone had it instead" value={worse ? compact(Math.round(runs * days * (b - a))) : "0"} caption="Extra failures over the same time" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Runs a day" value={runs} min={100} max={10000} step={100} onChange={setRuns} format={(v) => v.toLocaleString()} />
        <Knob label="Share on the new version" value={share} min={1} max={50} onChange={setShare} format={(v) => `${v}%`} />
        <Knob label="Old version fails" value={old} min={1} max={40} onChange={setOld} format={(v) => `${v}%`} />
        <Knob label="New version fails" value={next} min={1} max={60} onChange={setNext} format={(v) => `${v}%`} />
      </Adjust>
    </Figure>
  )
}
