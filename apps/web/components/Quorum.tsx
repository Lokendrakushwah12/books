"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"
import { cn } from "@/lib/utils"

export function Quorum() {
  const [n, setN] = useState(3)
  const [w, setW] = useState(2)
  const [r, setR] = useState(2)
  const [down, setDown] = useState(0)
  const W = Math.min(w, n), R = Math.min(r, n), D = Math.min(down, n), up = n - D
  const writeOk = up >= W, readOk = up >= R
  const wrote = (i: number) => writeOk && i < W
  const readSet = Array.from({ length: n }, (_, i) => i).filter((i) => i < up).slice(-R)
  const overlap = readOk && writeOk && readSet.some((i) => wrote(i)) // a blocked read sees nothing
  return (
    <Figure predict={"Three replicas, writes wait for 2 acks, reads ask 2 replicas. Can a read miss the latest write, and what happens if one replica dies?"} n="6.1" title="Quorum reads and writes." caption="A write waits for W acks (amber), a read asks R replicas (blue). The read sees the latest write only if the two sets overlap, which W + R > N guarantees." note={undefined}>
      <Body>
        <Stage>
          <Panel title="Replicas" status={overlap ? { label: "Read sees latest write", color: C.green } : { label: readOk && writeOk ? "Read may be stale" : !readOk && !writeOk ? "Unavailable" : !readOk ? "Reads blocked" : "Writes blocked", color: C.rose }} meta={`N=${n} W=${W} R=${R}`}>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: n }, (_, i) => {
                const isUp = i < up
                const inRead = readSet.includes(i) && readOk
                return (
                  <div key={i} className={cn("flex w-[72px] flex-col items-center gap-1.5 rounded-xl border p-2", isUp ? "border-border" : "border-dashed border-border opacity-50")}>
                    <span className="font-mono text-[11px] text-muted-foreground">node {i + 1}</span>
                    <div className="flex gap-1">
                      <span className="size-3 rounded-sm" style={{ background: wrote(i) ? C.amber : "var(--muted)" }} title="acked the write" />
                      <span className="size-3 rounded-sm" style={{ background: inRead ? C.sky : "var(--muted)" }} title="answered the read" />
                    </div>
                    <span className="text-[11px]" style={{ color: isUp ? "var(--muted-foreground)" : C.rose }}>{isUp ? (wrote(i) && inRead ? "overlap" : "up") : "down"}</span>
                  </div>
                )
              })}
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard label="W + R > N" value={W + R > n ? "yes" : "no"} caption={W + R > n ? "Strong: every read overlaps every write" : "Eventual: reads can miss the latest write"} tone={W + R > n ? "good" : "bad"} />
          <StatCard color={C.amber} label="Writes" value={writeOk ? "available" : "blocked"} caption={`Tolerates ${Math.max(0, n - W)} down`} tone={writeOk ? undefined : "bad"} />
          <StatCard color={C.sky} label="Reads" value={readOk ? "available" : "blocked"} caption={`Tolerates ${Math.max(0, n - R)} down`} tone={readOk ? undefined : "bad"} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Replicas (N)" value={n} min={1} max={7} onChange={setN} />
        <Knob label="Replicas down" value={D} min={0} max={n} onChange={setDown} />
        <Knob label="Write acks (W)" value={W} min={1} max={n} onChange={setW} hint="Lower = faster writes" />
        <Knob label="Read replies (R)" value={R} min={1} max={n} onChange={setR} hint="Lower = faster reads" />
      </Adjust>
    </Figure>
  )
}
