"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats, compact } from "./fig"

/** Context size per turn of a long session, with and without compaction, and the input tokens that costs. */
export function ContextBudget() {
  const [base, setBase] = useState(12)
  const [perTurn, setPerTurn] = useState(4)
  const [windowK, setWindowK] = useState(200)
  const [at, setAt] = useState(80)
  const [summary, setSummary] = useState(8)
  const turns = 120
  const raw: number[] = [], comp: number[] = []
  let c = base, compactions = 0
  for (let t = 0; t < turns; t++) {
    raw.push(base + perTurn * (t + 1)) // turn t+1 holds S + (t+1)·Δ, the prose's formula
    if (c + perTurn > (windowK * at) / 100) { c = base + summary; compactions++ }
    else c += perTurn
    comp.push(c)
  }
  const fullAt = Math.ceil((windowK - base) / perTurn)
  const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0)
  const rawUsable = raw.filter((x) => x <= windowK) // without compaction the run stops at the window
  return (
    <Figure predict={"System prompt and tools take 12k tokens, each turn adds 4k, the window is 200k and nothing is compacted. When is the window full, and how does the total input re-read grow with session length?"} n="5.1" title="The context window is a budget." caption="Every turn re-sends the whole conversation, so the input you pay for grows with the square of the session length, and the window fills long before the task is done. Compaction trades detail for room: summarise, drop the raw history, keep going.">
      <Body>
        <Stage>
          <Panel title="Context per turn" meta={`${windowK}k window`}>
            <div className="relative h-36">
              <div className="absolute inset-x-0 border-t border-dashed border-foreground/30" style={{ bottom: "100%" }} />
              <div className="absolute inset-x-0 border-t border-dashed" style={{ bottom: `${at}%`, borderColor: C.amber }} />
              <div className="flex h-full items-end gap-px" aria-hidden>
                {comp.map((v, i) => (
                  <div key={i} className="relative flex-1 h-full">
                    <div className="absolute inset-x-0 bottom-0" style={{ height: `${Math.min(100, (raw[i] / windowK) * 100)}%`, background: raw[i] > windowK ? C.rose : C.muted, opacity: 0.25 }} />
                    <div className="absolute inset-x-0 bottom-0" style={{ height: `${(v / windowK) * 100}%`, background: C.violet }} />
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-2 flex justify-between font-mono text-[11px] text-muted-foreground"><span>turn 1</span><span>violet: with compaction · grey: without</span><span>turn {turns}</span></p>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.rose} label="Window full, no compaction" value={fullAt > turns ? `> ${turns}` : fullAt} unit="turns" caption="After this the agent simply can't continue" tone={fullAt < turns ? "bad" : undefined} />
          <StatCard color={C.violet} label="Compactions" value={compactions} caption={`Each one throws away detail for ${summary}k of summary`} />
          <StatCard label="Input tokens re-read" value={compact(sum(comp) * 1000)} caption={`Without compaction: ${compact(sum(rawUsable) * 1000)} before it stops`} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="System prompt + tools" value={base} min={2} max={40} onChange={setBase} format={(v) => `${v}k`} />
        <Knob label="Added per turn" value={perTurn} min={0.5} max={12} step={0.5} onChange={setPerTurn} format={(v) => `${v}k`} />
        <Knob label="Context window" value={windowK} min={32} max={1000} step={8} onChange={setWindowK} format={(v) => `${v}k`} />
        <Knob label="Compact at" value={at} min={40} max={95} step={5} onChange={setAt} format={(v) => `${v}% full`} />
        <Knob label="Summary kept" value={summary} min={1} max={30} onChange={setSummary} format={(v) => `${v}k`} />
      </Adjust>
    </Figure>
  )
}
