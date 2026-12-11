"use client"
import { useMemo, useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, RunButton, Stage, StatCard, Stats, compact, ms } from "./fig"
import { useClock } from "./use-clock"
import { seeded } from "./rand"

const N = 60

export function CacheSim() {
  const [hit, setHit] = useState(80)
  const [cacheMs, setCacheMs] = useState(1)
  const [dbMs, setDbMs] = useState(25)
  const [qps, setQps] = useState(2000)
  const { t, running, start } = useClock(N * 60, 1)
  const reqs = useMemo(() => {
    const r = seeded(9)
    return Array.from({ length: N }, () => {
      const isHit = r() * 100 < hit
      const jitter = 0.7 + r() * 0.6
      return { hit: isHit, lat: isHit ? cacheMs * jitter : (cacheMs + dbMs) * jitter }
    })
  }, [hit, cacheMs, dbMs])
  const shown = Math.min(N, Math.floor(t / 60) + 1)
  const avg = (hit / 100) * cacheMs + (1 - hit / 100) * (cacheMs + dbMs)
  const maxLat = (cacheMs + dbMs) * 1.3
  return (
    <Figure predict={"Cache hits take 1ms, database reads 25ms. Going from an 80% to a 99% hit ratio: how much does database load drop, 20% or 20×?"} n="1.5" title="Cache-aside under load." caption="Each bar is one request: blue bars hit the cache, amber bars missed and paid the database round trip too. Watch what the hit ratio does to both latency and database load.">
      <Body>
        <Stage>
          <Panel title="Request trace" status={running ? { label: "Streaming", color: C.sky } : { label: "Done", color: C.green }} meta={`${shown} / ${N} requests`}>
            <div className="flex h-28 items-end gap-[3px]">
              {reqs.slice(0, shown).map((q, i) => (
                <span key={i} className="flex-1 rounded-t-[3px]" style={{ height: `${Math.max(4, (q.lat / maxLat) * 100)}%`, background: q.hit ? C.sky : C.amber }} />
              ))}
              {Array.from({ length: N - shown }, (_, i) => <span key={`e${i}`} className="h-[4px] flex-1 rounded-full bg-muted" />)}
            </div>
            <div className="mt-2 flex justify-between font-mono text-[11px] text-muted-foreground"><span>0</span><span>height = latency, max {ms(maxLat)}</span></div>
          </Panel>
          <Panel title="Where a miss goes">
            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              {["App", "Cache", "Database", "Cache (fill)", "App"].map((s, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="rounded-lg border border-border px-2 py-1" style={{ color: s.startsWith("Database") ? C.amber : s.startsWith("Cache") ? C.sky : undefined }}>{s}</span>
                  {i < 4 && <span className="text-muted-foreground">→</span>}
                </span>
              ))}
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.sky} label="Average latency" value={avg.toFixed(1)} unit="ms" caption={`${ms(cacheMs)} on a hit, ${ms(cacheMs + dbMs)} on a miss`} />
          <StatCard color={C.amber} label="Database load" value={compact(qps * (1 - hit / 100))} unit="/s" caption={`of ${compact(qps)} requests/s reach the DB`} tone={qps * (1 - hit / 100) > 5000 ? "bad" : undefined} />
          <StatCard label="Hit ratio 99% vs now" value={((1 - hit / 100) / 0.01).toFixed(0)} unit="× more DB load" caption="Every extra nine of hits cuts DB load 10×" />
        </Stats>
      </Body>
      <Adjust actions={<RunButton running={running} onClick={start} />}>
        <Knob label="Hit ratio" value={hit} min={0} max={99} onChange={setHit} format={(v) => `${v}%`} />
        <Knob label="Incoming traffic" value={qps} min={100} max={50000} step={100} onChange={setQps} format={(v) => `${compact(v)}/s`} />
        <Knob label="Cache latency" value={cacheMs} min={0.2} max={5} step={0.1} onChange={setCacheMs} format={(v) => `${v}ms`} />
        <Knob label="Database latency" value={dbMs} min={2} max={200} onChange={setDbMs} format={(v) => `${v}ms`} />
      </Adjust>
    </Figure>
  )
}
