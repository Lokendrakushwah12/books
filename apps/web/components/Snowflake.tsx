"use client"
import { useEffect, useRef, useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, RunButton, Stage, StatCard, Stats } from "./fig"

const EPOCH = 1288834974657n
const FIELDS = [
  { name: "Sign", bits: 1, color: C.muted },
  { name: "Timestamp", bits: 41, color: C.violet },
  { name: "Datacenter", bits: 5, color: C.green },
  { name: "Machine", bits: 5, color: C.amber },
  { name: "Sequence", bits: 12, color: C.sky },
]

export function Snowflake() {
  const [rate, setRate] = useState(4)
  const [ids, setIds] = useState<bigint[]>([])
  const [running, setRunning] = useState(false)
  const seq = useRef({ ms: 0n, n: 0n })
  const make = () => {
    const now = BigInt(Date.now()) - EPOCH
    // ponytail: a real generator waits for the next millisecond when the 4,096 sequence numbers run out; moving to the next ms models that
    if (now <= seq.current.ms) { seq.current.n = (seq.current.n + 1n) & 4095n; if (seq.current.n === 0n) seq.current.ms += 1n }
    else seq.current = { ms: now, n: 0n }
    return (seq.current.ms << 22n) | (3n << 17n) | (17n << 12n) | seq.current.n
  }
  const burst = () => setIds((prev) => [...Array.from({ length: rate }, make).reverse(), ...prev].slice(0, 8)) // newest first
  useEffect(() => {
    if (!running) return
    const id = setInterval(burst, 400)
    const stop = setTimeout(() => setRunning(false), 4000)
    return () => { clearInterval(id); clearTimeout(stop) }
  })
  const latest = ids[0]
  const bits = latest === undefined ? "0".repeat(64) : latest.toString(2).padStart(64, "0")
  const starts = FIELDS.map((_, i) => FIELDS.slice(0, i).reduce((a, f) => a + f.bits, 0))
  return (
    <Figure predict={"If you sort Snowflake IDs as numbers, what order do the records come out in?"} n="7.1" title="Snowflake IDs." caption="64 bits: time first, so sorting by ID sorts by creation; machine fields make every generator unique; the sequence separates IDs made in the same millisecond.">
      <Body>
        <Stage>
          <Panel title="Latest ID" status={running ? { label: "Generating", color: C.green } : undefined} meta={latest?.toString() ?? "press Run"}>
            <div className="flex h-9 overflow-hidden rounded-lg border border-border">
              {FIELDS.map((f) => (
                <div key={f.name} className="flex items-center justify-center border-r border-border text-[10px] last:border-0" style={{ flexGrow: f.bits, background: `color-mix(in oklab, ${f.color} 22%, transparent)`, color: f.color }}>
                  {f.bits > 4 ? f.name : ""}
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-1.5">
              {FIELDS.map((f, i) => {
                if (i === 0) return null
                const slice = bits.slice(starts[i], starts[i] + f.bits)
                return (
                  <div key={f.name} className="grid grid-cols-[88px_1fr_auto] items-center gap-3 font-mono text-[12px]">
                    <span style={{ color: f.color }}>{f.name}</span>
                    <span className="truncate text-muted-foreground">{slice}</span>
                    <span className="text-foreground">{parseInt(slice, 2).toLocaleString()}</span>
                  </div>
                )
              })}
            </div>
          </Panel>
          <Panel title="Generated, newest first" meta={`${ids.length} shown`}>
            <ol className="grid gap-1 font-mono text-[12px]">
              {ids.length === 0 && <li className="text-muted-foreground">Nothing yet</li>}
              {ids.map((id, i) => (
                <li key={`${id}-${i}`} className="flex justify-between text-muted-foreground first:text-foreground">
                  <span>{id.toString()}</span>
                  <span style={{ color: C.sky }}>seq {(id & 4095n).toString()}</span>
                </li>
              ))}
            </ol>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.violet} label="Lifetime" value="69" unit="years" caption="2⁴¹ milliseconds from the epoch" />
          <StatCard color={C.sky} label="Per machine" value="4,096" unit="/ms" caption="12-bit sequence, ~4M IDs/s" />
          <StatCard color={C.amber} label="Generators" value="1,024" caption="32 datacenters × 32 machines" />
        </Stats>
      </Body>
      <Adjust actions={<RunButton running={running} onClick={() => { setIds([]); setRunning(true) }} />}>
        <Knob label="IDs per tick" value={rate} min={1} max={20} onChange={setRate} hint="Same millisecond → sequence climbs" />
      </Adjust>
    </Figure>
  )
}
