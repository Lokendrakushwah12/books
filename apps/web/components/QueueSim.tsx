"use client"
import { useMemo, useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, RunButton, Stage, StatCard, Stats, compact } from "./fig"
import { useClock } from "./use-clock"

const SECONDS = 60

export function QueueSim() {
  const [base, setBase] = useState(800)
  const [spike, setSpike] = useState(3)
  const [workers, setWorkers] = useState(4)
  const [perWorker, setPerWorker] = useState(250)
  const { t, running, start } = useClock(SECONDS * 100, 1)
  const series = useMemo(() => {
    const cap = workers * perWorker
    let depth = 0, peak = 0
    return Array.from({ length: SECONDS }, (_, s) => {
      const inRate = s >= 15 && s < 30 ? base * spike : base
      depth = Math.max(0, depth + inRate - cap)
      peak = Math.max(peak, depth)
      return { s, inRate, depth, peak }
    })
  }, [base, spike, workers, perWorker])
  const shown = series.slice(0, Math.min(SECONDS, Math.floor(t / 100) + 1))
  const cap = workers * perWorker
  const maxDepth = Math.max(1, ...series.map((p) => p.depth))
  const maxIn = Math.max(cap, ...series.map((p) => p.inRate))
  const last = shown.at(-1)!
  const peakDepth = series.at(-1)!.peak
  const drain = series.findIndex((p, i) => i >= 30 && p.depth === 0) // first empty second after the spike ends at 30 s
  return (
    <Figure predict={"Traffic triples from 800/s to 2,400/s for 15 seconds; workers handle 1,000/s. With a queue in front, what happens to the extra requests?"} n="1.9" title="A queue absorbs a spike." caption="Traffic triples for 15 seconds. Without a queue, everything above worker capacity is dropped; with one, it waits and drains after the spike, as fast as the spare capacity allows." note="Simulated over 60 seconds">
      <Body>
        <Stage>
          <Panel title="Incoming vs capacity" status={running ? { label: "Running", color: C.sky } : { label: "Done", color: C.green }} meta={`${last.s + 1}s / ${SECONDS}s`}>
            <div className="relative flex h-20 items-end gap-[2px]">
              <span className="absolute inset-x-0 border-t border-dashed border-foreground/50" style={{ bottom: `${(cap / maxIn) * 100}%` }}>
                <span className="absolute -top-4 right-0 font-mono text-[10px] text-muted-foreground">workers {compact(cap)}/s</span>
              </span>
              {series.map((p, i) => (
                <span key={i} className="flex-1 rounded-t-[2px]" style={{ height: `${(p.inRate / maxIn) * 100}%`, background: p.inRate > cap ? C.amber : C.sky, opacity: i < shown.length ? 1 : 0.15 }} />
              ))}
            </div>
          </Panel>
          <Panel title="Queue depth" meta={`${compact(last.depth)} waiting`}>
            <div className="flex h-16 items-end gap-[2px]">
              {series.map((p, i) => (
                <span key={i} className="flex-1 rounded-t-[2px]" style={{ height: `${Math.max(2, (p.depth / maxDepth) * 100)}%`, background: C.violet, opacity: i < shown.length ? 1 : 0.15 }} />
              ))}
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.violet} label="Peak backlog" value={compact(series.at(-1)!.peak)} unit="msgs" caption="Messages waiting at the worst moment" />
          <StatCard label="Back to empty" value={peakDepth === 0 ? "0" : drain < 0 ? "> 30" : drain - 29} unit="s after spike" caption={peakDepth === 0 ? "Workers kept up: nothing queued" : drain < 0 ? "Still draining when the run ends" : "Add workers to drain faster"} tone={drain < 0 ? "bad" : "good"} />
          <StatCard color={C.amber} label="Dropped without a queue" value={compact(series.reduce((a, p) => a + Math.max(0, p.inRate - cap), 0))} unit="reqs" caption="What a synchronous design would shed" />
        </Stats>
      </Body>
      <Adjust actions={<RunButton running={running} onClick={start} />}>
        <Knob label="Base traffic" value={base} min={100} max={3000} step={100} onChange={setBase} format={(v) => `${compact(v)}/s`} />
        <Knob label="Spike multiplier" value={spike} min={1} max={6} step={0.5} onChange={setSpike} format={(v) => `${v}×`} />
        <Knob label="Workers" value={workers} min={1} max={16} onChange={setWorkers} />
        <Knob label="Messages per worker" value={perWorker} min={50} max={1000} step={50} onChange={setPerWorker} format={(v) => `${v}/s`} />
      </Adjust>
    </Figure>
  )
}
