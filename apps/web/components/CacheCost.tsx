"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

/** Cost of an agent run that re-sends a growing prompt each turn, with and without a prompt cache. */
export function CacheCost() {
  const [turns, setTurns] = useState(40)
  const [base, setBase] = useState(10)
  const [perTurn, setPerTurn] = useState(3)
  const [read, setRead] = useState(10)
  const [write, setWrite] = useState(125)
  const [hit, setHit] = useState(90)
  let plain = 0, cached = 0
  for (let t = 0; t < turns; t++) {
    const prev = t === 0 ? 0 : base + perTurn * (t - 1)
    const now = base + perTurn * t
    plain += now
    const h = t === 0 ? 0 : hit / 100
    // a hit reads the previous prefix cheaply and writes the new tail; a miss writes everything again
    cached += h * (prev * read / 100 + (now - prev) * write / 100) + (1 - h) * now * write / 100
  }
  const ratio = cached / plain
  return (
    <Figure predict={"Cached input costs a tenth of normal input. For a 40-turn agent run that re-sends its whole prompt every turn, roughly how much does caching save?"} n="8.1" title="Prompt caching pays for agents." caption="An agent re-sends almost the same prompt every turn, only longer. With a cache, everything already seen is read at a fraction of the price and only the new tail is paid for in full. The saving depends on how often the cache actually hits.">
      <Body>
        <Stage>
          <Panel title="Cost of the run" meta={`${turns} turns`}>
            <div className="grid gap-2 font-mono text-[12px]">
              <div className="grid grid-cols-[7rem_1fr] items-center gap-3"><span className="text-muted-foreground">No cache</span><div className="h-4 rounded-full" style={{ width: "100%", background: C.rose }} /></div>
              <div className="grid grid-cols-[7rem_1fr] items-center gap-3"><span className="text-muted-foreground">With cache</span><div className="h-4 rounded-full" style={{ width: `${Math.min(100, ratio * 100)}%`, background: C.green }} /></div>
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.green} label="Cost with cache" value={(ratio * 100).toFixed(0)} unit="% of uncached" tone={ratio < 0.5 ? "good" : undefined} />
          <StatCard label="Saving" value={((1 - ratio) * 100).toFixed(0)} unit="%" caption="On input tokens; output costs the same" />
          <StatCard color={C.amber} label="Break-even hit rate" value={`${Math.max(0, Math.round(((write - 100) / (write - read)) * 100))}%`} caption="Below this, writing the cache costs more than it saves" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Turns in the run" value={turns} min={1} max={100} onChange={setTurns} />
        <Knob label="Starting prompt" value={base} min={1} max={50} onChange={setBase} format={(v) => `${v}k`} />
        <Knob label="Added per turn" value={perTurn} min={0.5} max={10} step={0.5} onChange={setPerTurn} format={(v) => `${v}k`} />
        <Knob label="Cache hit rate" value={hit} min={0} max={100} step={5} onChange={setHit} format={(v) => `${v}%`} />
        <Knob label="Cached read price" value={read} min={5} max={50} step={5} onChange={setRead} format={(v) => `${v}% of input`} />
        <Knob label="Cache write price" value={write} min={100} max={200} step={5} onChange={setWrite} format={(v) => `${v}% of input`} />
      </Adjust>
    </Figure>
  )
}
