"use client"
import { useMemo, useState } from "react"
import { Adjust, Body, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

const KEYS = 20_000
const hash = (s: string) => {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13
  return (h >>> 0) / 2 ** 32
}
const KEY_HASHES = Array.from({ length: KEYS }, (_, i) => hash(`key-${i}`))

function ring(servers: number, vnodes: number) {
  const points: { at: number; s: number }[] = []
  for (let s = 0; s < servers; s++) for (let v = 0; v < vnodes; v++) points.push({ at: hash(`server-${s}#${v}`), s })
  return points.sort((a, b) => a.at - b.at)
}
function owner(points: { at: number; s: number }[], k: number) {
  let lo = 0, hi = points.length
  while (lo < hi) { const m = (lo + hi) >> 1; if (points[m].at < k) lo = m + 1; else hi = m }
  return points[lo % points.length].s
}

const COLORS = ["var(--series-violet-2)", "var(--series-amber)", "var(--series-sky)", "var(--series-green)", "var(--series-rose)", "#b07cf7", "#e3c15a", "#55c4c4", "#e88a5a", "#8fa1b3"]

export function HashRing({ n = "5.1" }: { n?: string }) {
  const [servers, setServers] = useState(4)
  const [vnodes, setVnodes] = useState(1)
  const r = useMemo(() => {
    const a = ring(servers, vnodes), b = ring(servers + 1, vnodes)
    const load = new Array(servers).fill(0)
    let movedRing = 0, movedMod = 0
    KEY_HASHES.forEach((k, i) => {
      const o = owner(a, k)
      load[o]++
      if (o !== owner(b, k)) movedRing++
      if (i % servers !== i % (servers + 1)) movedMod++
    })
    const mean = KEYS / servers
    const sd = Math.sqrt(load.reduce((s, l) => s + (l - mean) ** 2, 0) / servers)
    return { points: a, load, mean, sd: (sd / mean) * 100, max: Math.max(...load) / mean, movedRing: movedRing / KEYS, movedMod: movedMod / KEYS }
  }, [servers, vnodes])
  const maxLoad = Math.max(...r.load)
  return (
    <Figure predict={"With 4 servers and one point each on the ring, how uneven do you expect the load to be? And when you add a 5th server, what share of keys move?"} n={n} title="Consistent hashing with virtual nodes." caption="Each dot is a position a server owns on the ring; a key belongs to the next dot clockwise. More dots per server evens the load." note="20,000 keys, real hashes">
      <Body>
        <Stage className="sm:grid-cols-[minmax(0,240px)_1fr]">
          <Panel title="Hash ring" meta={`${r.points.length} points`} bodyClassName="flex items-center justify-center">
            <svg viewBox="-110 -110 220 220" className="w-full max-w-[200px]" role="img" aria-label={`Hash ring with ${servers} servers and ${vnodes} virtual nodes each`}>
              <circle r="90" fill="none" stroke="var(--border)" strokeWidth="10" />
              {r.points.map((p, i) => {
                const t = p.at * 2 * Math.PI - Math.PI / 2
                return <circle key={i} cx={90 * Math.cos(t)} cy={90 * Math.sin(t)} r={vnodes > 40 ? 2.2 : 5} fill={COLORS[p.s]} />
              })}
            </svg>
          </Panel>
          <Panel title="Keys per server" meta={`mean ${Math.round(r.mean).toLocaleString()}`}>
            <div className="grid gap-2">
              {r.load.map((l, s) => (
                <div key={s} className="grid grid-cols-[28px_1fr_52px] items-center gap-2 font-mono text-[12px]">
                  <span style={{ color: COLORS[s] }}>s{s}</span>
                  <div className="relative h-3 rounded-full bg-muted">
                    <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${(l / maxLoad) * 100}%`, background: COLORS[s] }} />
                    <span className="absolute inset-y-[-3px] border-l border-dashed border-foreground/50" style={{ left: `${(r.mean / maxLoad) * 100}%` }} />
                  </div>
                  <span className="text-right text-muted-foreground">{l.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard label="Load spread" value={r.sd.toFixed(0)} unit="% σ" caption="Std dev of keys per server" tone={r.sd > 25 ? "bad" : "good"} />
          <StatCard label="Hottest server" value={r.max.toFixed(2)} unit="× mean" caption="What you must provision for" tone={r.max > 1.3 ? "bad" : "good"} />
          <StatCard label="Add one server" value={(r.movedRing * 100).toFixed(0)} unit="% moved" caption={`hash % N would move ${(r.movedMod * 100).toFixed(0)}%`} tone="good" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Servers" value={servers} min={2} max={10} onChange={setServers} />
        <Knob label="Virtual nodes per server" value={vnodes} min={1} max={200} onChange={setVnodes} />
      </Adjust>
    </Figure>
  )
}
