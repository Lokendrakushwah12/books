"use client"
import { useState } from "react"
import { Body, C, Figure, Panel, Segmented, Stage } from "./fig"

const OPS: [string, number, string][] = [
  ["L1 cache reference", 0.5, "cpu"],
  ["Branch mispredict", 5, "cpu"],
  ["L2 cache reference", 7, "cpu"],
  ["Mutex lock/unlock", 100, "cpu"],
  ["Main memory reference", 100, "mem"],
  ["Compress 1 KB", 10_000, "cpu"],
  ["Send 2 KB over 1 Gbps", 20_000, "net"],
  ["Read 1 MB from memory", 250_000, "mem"],
  ["Round trip in a datacenter", 500_000, "net"],
  ["Disk seek", 10_000_000, "disk"],
  ["Read 1 MB from network", 10_000_000, "net"],
  ["Read 1 MB from disk", 30_000_000, "disk"],
  ["Round trip CA → Netherlands → CA", 150_000_000, "net"],
]
const COLOR: Record<string, string> = { cpu: C.violet, mem: C.sky, net: C.amber, disk: C.rose }

function real(ns: number) {
  if (ns < 1000) return `${ns} ns`
  if (ns < 1e6) return `${ns / 1000} µs`
  return `${ns / 1e6} ms`
}
function human(ns: number) {
  const s = ns
  if (s < 60) return `${s} s`
  if (s < 3600) return `${(s / 60).toFixed(1)} min`
  if (s < 86400) return `${(s / 3600).toFixed(1)} hours`
  if (s < 86400 * 365) return `${(s / 86400).toFixed(1)} days`
  return `${(s / 86400 / 365).toFixed(1)} years`
}

export function LatencyLadder() {
  const [scale, setScale] = useState<"real" | "human">("real")
  const max = Math.log10(150_000_000 / 0.5)
  return (
    <Figure predict={"Which order runs from fastest to slowest: an L2 cache read, reading 1 MB from memory, a datacenter round trip, a disk seek?"} n="2.2" title="Latency numbers, to scale." caption="Bars are on a log scale. Switch to human scale to feel the gaps: if a nanosecond took one second, an L1 read took one second, a cross-continent round trip would take almost five years.">
      <Body>
        <Segmented value={scale} onChange={setScale} options={[{ value: "real", label: "Real time" }, { value: "human", label: "If 1 ns were 1 second" }]} />
        <Stage>
          <Panel title="Operation" meta={scale === "real" ? "nanoseconds → milliseconds" : "seconds → years"}>
            <div className="grid gap-1.5">
              {OPS.map(([name, ns, kind]) => (
                <div key={name} className="grid grid-cols-[minmax(0,190px)_1fr_92px] items-center gap-3 text-[12px]">
                  <span className="truncate text-muted-foreground">{name}</span>
                  <div className="h-2.5 rounded-full bg-muted">
                    <div className="h-full rounded-full" style={{ width: `${Math.max(1.5, (Math.log10(ns / 0.5) / max) * 100)}%`, background: COLOR[kind] }} />
                  </div>
                  <span className="text-right font-mono text-foreground">{scale === "real" ? real(ns) : human(ns)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-muted-foreground">
              {Object.entries({ CPU: C.violet, Memory: C.sky, Network: C.amber, Disk: C.rose }).map(([k, c]) => (
                <span key={k} className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: c }} />{k}</span>
              ))}
            </div>
          </Panel>
        </Stage>
      </Body>
    </Figure>
  )
}
