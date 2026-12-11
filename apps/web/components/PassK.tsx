"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

/** pass@k (at least one of k tries works) against pass^k (all k tries work), for a per-try success rate p. */
export function PassK() {
  const [p, setP] = useState(70)
  const [k, setK] = useState(8)
  const at = (j: number) => 1 - (1 - p / 100) ** j
  const all = (j: number) => (p / 100) ** j
  const ks = Array.from({ length: 16 }, (_, i) => i + 1)
  return (
    <Figure predict={"An agent solves a task on 70% of tries. Run it 8 times: how likely is it that every one of the 8 runs succeeds?"} n="3.2" title="pass@k and pass^k pull apart." caption="pass@k asks whether any of k tries works, which is what a human picking the best output sees. pass^k asks whether all k work, which is what a customer running the agent k times sees. The same agent looks great on one and unusable on the other.">
      <Body>
        <Stage>
          <Panel title="As you add tries" meta={`p = ${p}%`}>
            <div className="grid gap-1.5">
              {ks.map((j) => (
                <div key={j} className="grid grid-cols-[2.5rem_1fr_1fr] items-center gap-2 font-mono text-[11px] tabular-nums">
                  <span className={j === k ? "text-foreground" : "text-muted-foreground"}>k={j}</span>
                  <div className="h-2.5 rounded-full bg-foreground/8"><div className="h-full rounded-full" style={{ width: `${at(j) * 100}%`, background: C.green, opacity: j === k ? 1 : 0.5 }} /></div>
                  <div className="h-2.5 rounded-full bg-foreground/8"><div className="h-full rounded-full" style={{ width: `${all(j) * 100}%`, background: C.rose, opacity: j === k ? 1 : 0.5 }} /></div>
                </div>
              ))}
              <div className="grid grid-cols-[2.5rem_1fr_1fr] gap-2 text-[11px] text-muted-foreground"><span /><span>pass@k: any one works</span><span>pass^k: every one works</span></div>
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.green} label={`pass@${k}`} value={(at(k) * 100).toFixed(1)} unit="%" caption="1 − (1 − p)^k" />
          <StatCard color={C.rose} label={`pass^${k}`} value={(all(k) * 100).toFixed(1)} unit="%" caption="p^k" />
          <StatCard label="Gap" value={((at(k) - all(k)) * 100).toFixed(0)} unit="pts" caption="Same agent, two very different stories" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Success per try" value={p} min={10} max={99} onChange={setP} format={(v) => `${v}%`} />
        <Knob label="Tries (k)" value={k} min={1} max={16} onChange={setK} />
      </Adjust>
    </Figure>
  )
}
