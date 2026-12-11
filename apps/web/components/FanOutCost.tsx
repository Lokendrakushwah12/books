"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats, compact } from "./fig"

/**
 * One agent doing k subtasks in sequence (its context keeps growing) against an orchestrator that
 * briefs k subagents in parallel (each starts fresh, and returns a short summary).
 */
export function FanOutCost() {
  const [k, setK] = useState(5)
  const [work, setWork] = useState(40)
  const [turns, setTurns] = useState(10)
  const [brief, setBrief] = useState(3)
  const [minutes, setMinutes] = useState(6)
  const [breadth, setBreadth] = useState(3)
  const perTurn = work / turns
  // every turn re-reads its prefix from cache at 10% (chapter 8) and pays full price for the new tokens
  const turnCost = (prior: number, fresh: number) => 0.1 * prior + fresh
  // single agent: subtask i starts with the i earlier subtasks' context still loaded
  let single = 0
  for (let i = 0; i < k; i++) for (let t = 1; t <= turns; t++) single += turnCost(i * work + (t - 1) * perTurn, perTurn)
  // a subagent starts from its brief but explores `breadth`× more than its slice strictly needs
  let sub = 0
  for (let t = 1; t <= turns; t++) sub += turnCost(brief + (t - 1) * perTurn * breadth, perTurn * breadth)
  // the orchestrator writes k briefs and reads k ~2k summaries, about two turns each
  const multi = k * sub + k * (brief + 2) * 2
  return (
    <Figure predict={"An orchestrator splits a research task across 5 subagents running in parallel. Compared with one agent doing the 5 parts in sequence, does it finish faster, use fewer tokens, or both?"} n="13.1" title="Fan-out buys time and focus, not thrift." caption="Parallel subagents finish in roughly the time of the slowest one, and each works in a clean context instead of wading through everyone else's notes. The price is coordination: briefs, summaries and duplicated setup. Subagents also search wider than a single agent would, which is where most of the extra tokens go. Re-reads are priced as cache hits.">
      <Body>
        <Stage>
          <Panel title="One agent vs orchestrator + subagents" meta={`${k} subtasks`}>
            <div className="grid gap-2 font-mono text-[12px]">
              {[{ l: "One agent, in sequence", tok: single, min: k * minutes, c: C.rose }, { l: `${k} subagents, parallel`, tok: multi, min: minutes + 2, c: C.green }].map((r) => (
                <div key={r.l} className="grid grid-cols-[11rem_1fr] items-center gap-3">
                  <span className="text-muted-foreground">{r.l}</span>
                  <div className="grid gap-1">
                    <div className="h-2.5 rounded-full" style={{ width: `${(r.tok / Math.max(single, multi)) * 100}%`, background: r.c }} />
                    <div className="h-2.5 rounded-full opacity-50" style={{ width: `${(r.min / (k * minutes)) * 100}%`, background: r.c }} />
                  </div>
                </div>
              ))}
              <p className="text-[11px] text-muted-foreground">Top bar: input cost in full-price tokens. Bottom bar: wall-clock time.</p>
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.green} label="Wall clock" value={(k * minutes / (minutes + 2)).toFixed(1)} unit="× faster" caption={`${minutes + 2} min vs ${k * minutes} min`} />
          <StatCard label="Tokens, subagents vs single" value={(multi / single).toFixed(2)} unit="×" caption={`${compact(multi * 1000)} vs ${compact(single * 1000)}`} tone={multi > single ? "bad" : "good"} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Subtasks" value={k} min={1} max={12} onChange={setK} />
        <Knob label="Context each subtask builds" value={work} min={5} max={150} step={5} onChange={setWork} format={(v) => `${v}k`} />
        <Knob label="Subagent breadth" value={breadth} min={1} max={6} onChange={setBreadth} format={(v) => `${v}×`} />
        <Knob label="Turns per subtask" value={turns} min={2} max={40} onChange={setTurns} />
        <Knob label="Brief to each subagent" value={brief} min={1} max={20} onChange={setBrief} format={(v) => `${v}k`} />
        <Knob label="Minutes per subtask" value={minutes} min={1} max={30} onChange={setMinutes} />
      </Adjust>
    </Figure>
  )
}
