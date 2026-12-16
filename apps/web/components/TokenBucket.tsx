"use client"
import { useMemo, useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, RunButton, Segmented, Stage, StatCard, Stats } from "./fig"
import { useClock } from "./use-clock"

const DURATION = 10_000
type Pattern = "steady" | "bursty"

function arrivals(rate: number, pattern: Pattern) {
  const out: number[] = []
  if (pattern === "steady") {
    for (let t = 0; t < DURATION; t += 1000 / rate) out.push(t)
  } else {
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    for (let b = 0; b < DURATION; b += 2000) {
      const n = Math.round(rate * 2)
      for (let i = 0; i < n; i++) out.push(b + rnd() * 250)
    }
  }
  return out.sort((a, b) => a - b)
}

function simulate(times: number[], capacity: number, refill: number) {
  let tokens = capacity, last = 0
  return times.map((t) => {
    tokens = Math.min(capacity, tokens + ((t - last) / 1000) * refill)
    last = t
    if (tokens >= 1) { tokens -= 1; return { t, ok: true, tokens } }
    return { t, ok: false, tokens }
  })
}

export function TokenBucket() {
  const [capacity, setCapacity] = useState(5)
  const [refill, setRefill] = useState(2)
  const [rate, setRate] = useState(4)
  const [pattern, setPattern] = useState<Pattern>("bursty")
  const { t, running, start } = useClock(DURATION, 1)
  const events = useMemo(() => simulate(arrivals(rate, pattern), capacity, refill), [rate, pattern, capacity, refill])
  const seen = events.filter((e) => e.t <= t)
  const ok = seen.filter((e) => e.ok).length
  const lastEvent = seen.at(-1)
  const tokensNow = lastEvent ? Math.min(capacity, lastEvent.tokens + ((t - lastEvent.t) / 1000) * refill) : capacity
  return (
    <Figure predict={"A bucket of 5 tokens refills at 2 per second and gets bursts of 8 requests every 2 seconds. Roughly what share of requests is rejected?"} n="4.1" title="Token bucket under load." caption="Requests arrive on the trace; each takes a token or is rejected with a 429. Bursty traffic shows what the bucket size forgives." note="Simulated over 10 seconds">
      <Body>
        <Segmented value={pattern} onChange={setPattern} options={[{ value: "steady", label: "Steady traffic" }, { value: "bursty", label: "Bursty traffic" }]} />
        <Stage>
          <Panel title="Bucket" status={running ? { label: "Running", color: C.sky } : { label: "Idle", color: C.muted }} meta={`${tokensNow.toFixed(1)} / ${capacity} tokens`}>
            <div className="flex flex-wrap gap-1.5">
              {Array.from({ length: capacity }, (_, i) => {
                const fill = Math.max(0, Math.min(1, tokensNow - i))
                return (
                  <span key={i} className="relative size-6 overflow-hidden rounded-md border border-border bg-muted">
                    <span className="absolute inset-x-0 bottom-0 transition-[height] duration-100" style={{ height: `${fill * 100}%`, background: C.violet }} />
                  </span>
                )
              })}
            </div>
          </Panel>
          <Panel title="Request trace" meta={`${(t / 1000).toFixed(1)}s / 10s`}>
            <div className="relative h-14">
              {[0.25, 0.5, 0.75].map((x) => <span key={x} className="absolute inset-y-0 border-l border-dashed border-border" style={{ left: `${x * 100}%` }} />)}
              {seen.map((e, i) => (
                <span key={i} className="absolute top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-full" style={{ left: `${(e.t / DURATION) * 100}%`, background: e.ok ? C.green : C.rose, opacity: e.ok ? 1 : 0.9 }} />
              ))}
              <span className="absolute inset-y-0 w-px bg-foreground/60" style={{ left: `${(t / DURATION) * 100}%` }} />
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.green} label="Allowed" value={ok} caption="Took a token" />
          <StatCard color={C.rose} label="Rejected" value={seen.length - ok} caption="HTTP 429 Too Many Requests" />
          <StatCard label="Long-run limit" value={refill} unit="/s" caption={`Bursts of up to ${capacity} forgiven`} />
        </Stats>
      </Body>
      <Adjust actions={<RunButton running={running} onClick={start} />}>
        <Knob label="Bucket size" value={capacity} min={1} max={20} onChange={setCapacity} format={(v) => `${v}`} hint="Max burst allowed at once" />
        <Knob label="Refill rate" value={refill} min={0.5} max={10} step={0.5} onChange={setRefill} format={(v) => `${v}/s`} hint="Sustained requests per second" />
        <Knob label="Incoming traffic" value={rate} min={1} max={12} onChange={setRate} format={(v) => `${v}/s`} />
      </Adjust>
    </Figure>
  )
}
