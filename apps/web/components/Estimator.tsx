"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats, bytes, compact } from "./fig"

const ONE_DB = 5_000

export function Estimator() {
  const [dauExp, setDauExp] = useState(16)
  const [writes, setWrites] = useState(2)
  const [ratio, setRatio] = useState(10)
  const [size, setSize] = useState(1000)
  const [years, setYears] = useState(5)
  const [replicas, setReplicas] = useState(3)
  const dau = 10 ** (dauExp / 2)
  const wq = (dau * writes) / 86_400
  const rq = wq * ratio
  const perDay = dau * writes * size
  const total = perDay * 365 * years * replicas
  const rows = [
    { label: "Writes (avg)", v: wq, color: C.amber },
    { label: "Writes (peak 2×)", v: wq * 2, color: C.amber },
    { label: "Reads (avg)", v: rq, color: C.sky },
    { label: "Reads (peak 2×)", v: rq * 2, color: C.sky },
  ]
  const max = Math.log10(Math.max(1e6, rq * 2)) 
  const pos = (v: number) => `${Math.max(1, (Math.log10(Math.max(1, v)) / max) * 100)}%`
  return (
    <Figure predict={"A service has 10 million daily users who each write twice a day. Roughly how many writes per second is that on average: 20, 200, 2,000 or 20,000?"} n="2.1" title="Back-of-the-envelope estimate." caption="Each row is requests per second on a log scale. The dashed line is what one well-indexed database comfortably serves." note="Illustrative numbers">
      <Body>
        <Stage>
          <Panel title="Load" meta={`${compact(dau)} DAU`}>
            <div className="relative grid gap-2.5">
              <div className="pointer-events-none absolute inset-y-0 border-l border-dashed border-foreground/40" style={{ left: `calc(112px + (100% - 112px) * ${Math.log10(ONE_DB) / max})` }}>
                <span className="absolute -top-1 left-1 font-mono text-[10px] text-muted-foreground">1 DB</span>
              </div>
              {rows.map((r) => (
                <div key={r.label} className="grid grid-cols-[100px_1fr] items-center gap-3">
                  <span className="text-[12px] text-muted-foreground">{r.label}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-3 rounded-full transition-[width] duration-300" style={{ width: pos(r.v), background: r.color }} />
                    <span className="font-mono text-[12px] text-foreground">{compact(r.v)}/s</span>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.amber} label="Write QPS" value={compact(wq)} unit="/s" caption={`Peak ≈ ${compact(wq * 2)}/s`} />
          <StatCard color={C.sky} label="Read QPS" value={compact(rq)} unit="/s" caption={`≈ ${Math.max(1, Math.ceil((rq * 2) / ONE_DB))} database${rq * 2 > ONE_DB ? "s or a cache" : ""} at peak`} />
          <StatCard label="Storage" value={bytes(total)} caption={`${bytes(perDay)}/day × ${years}y × ${replicas} replicas`} tone={total > 1e15 ? "bad" : undefined} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Daily active users" value={dauExp} min={8} max={19} onChange={setDauExp} format={() => compact(dau)} />
        <Knob label="Writes per user per day" value={writes} min={1} max={50} onChange={setWrites} />
        <Knob label="Reads per write" value={ratio} min={1} max={1000} onChange={setRatio} />
        <Knob label="Bytes per record" value={size} min={100} max={1_000_000} step={100} onChange={setSize} format={bytes} />
        <Knob label="Retention" value={years} min={1} max={10} onChange={setYears} format={(v) => `${v} yr`} />
        <Knob label="Replicas" value={replicas} min={1} max={5} onChange={setReplicas} format={(v) => `${v}×`} />
      </Adjust>
    </Figure>
  )
}
