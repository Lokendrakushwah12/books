"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Segmented, Stage, StatCard, Stats } from "./fig"

type Where = "online" | "offline"

/** Ransomware arrives, waits, then strikes on day 0. Which backup is clean, and what does going back to it lose? */
export function RestorePoint() {
  const [every, setEvery] = useState(1)
  const [keep, setKeep] = useState(14)
  const [hidden, setHidden] = useState(10)
  const [where, setWhere] = useState<Where>("offline")
  const copies = Array.from({ length: Math.floor(keep / every) + 1 }, (_, i) => i * every).filter((d) => d > 0 || every <= 1)
  const clean = where === "offline" ? copies.filter((d) => d > hidden) : []
  const best = clean.length ? Math.min(...clean) : null
  const SPAN = 60, x = (d: number) => 100 - (d / SPAN) * 100
  return (
    <Figure predict={"Attackers got in 10 days before they locked your files. You back up every night and keep 14 days. Your backups can't be reached from the network. How much work do you lose?"} n="16.1" title="Which backup can you trust?" caption="Backups taken after the attacker got in may bring the attacker back with them. The one you want is the newest from before that day, and it has to still exist somewhere the attacker couldn't reach." note="Restoring data alone from a newer copy can recover more, once someone has checked that it is clean.">
      <Body>
        <Segmented value={where} onChange={setWhere} options={[{ value: "offline", label: "Kept out of reach" }, { value: "online", label: "On the same network" }]} />
        <Stage>
          <Panel title="The last 60 days" status={best === null ? { label: "Nothing clean left", color: C.rose } : { label: "A clean copy exists", color: C.green }}>
            <div className="relative h-14" role="img" aria-label={best === null ? "No clean backup remains" : `Newest clean backup is ${best} days old`}>
              <span className="absolute inset-y-0 rounded-lg" style={{ left: `${x(hidden)}%`, right: 0, background: `color-mix(in oklab, ${C.rose} 14%, transparent)` }} />
              <span className="absolute inset-x-0 top-1/2 h-px bg-foreground/20" />
              {copies.map((d) => <span key={d} className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: `${x(d)}%`, background: where === "online" ? C.muted : d === best ? C.green : d > hidden ? C.sky : C.rose, opacity: where === "online" ? 0.35 : 1, scale: d === best ? "1.6" : "1" }} />)}
              <span className="absolute inset-y-0 w-0.5" style={{ left: `${x(hidden)}%`, background: C.rose }} />
            </div>
            <p className="mt-1 flex justify-between font-mono text-[11px] text-muted-foreground"><span>60 days ago</span><span>files locked today</span></p>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted-foreground">{[[C.rose, "attacker inside"], [C.sky, "clean copy"], [C.green, "the one to use"]].map(([c, t]) => <span key={t} className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: c }} />{t}</span>)}</p>
          </Panel>
        </Stage>
        <Stats>
          <StatCard label="Work lost" value={best === null ? "all" : best} unit={best === null ? "" : best === 1 ? "day" : "days"} caption={best === null ? (where === "online" ? "The attacker deleted the copies too" : "Every copy is from after the break-in") : "Back to the newest clean copy"} tone={best === null ? "bad" : "good"} />
          <StatCard color={C.sky} label="Clean copies left" value={clean.length} caption={`Of ${copies.length} kept`} />
          <StatCard label="Keep at least" value={hidden + every} unit="days" caption="To have one from before the break-in" tone={keep >= hidden + every ? "good" : "bad"} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Attacker hides for" value={hidden} min={0} max={50} onChange={setHidden} format={(v) => `${v} days`} />
        <Knob label="Keep backups for" value={keep} min={1} max={60} onChange={setKeep} format={(v) => `${v} days`} />
        <Knob label="Back up every" value={every} min={1} max={14} onChange={setEvery} format={(v) => (v === 1 ? "day" : `${v} days`)} />
      </Adjust>
    </Figure>
  )
}
