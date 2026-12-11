"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

/** How many eval tasks you need before a pass rate, or a difference between two agents, means anything. */
export function EvalCI() {
  const [p, setP] = useState(70)
  const [n, setN] = useState(50)
  const [delta, setDelta] = useState(5)
  const q = p / 100
  const half = 1.96 * Math.sqrt((q * (1 - q)) / n)
  // smallest difference detectable at 95% confidence with 80% power, two independent runs of n tasks
  const mdd = 2.8 * Math.sqrt((2 * q * (1 - q)) / n)
  const need = Math.ceil((2 * q * (1 - q) * (2.8 / (delta / 100)) ** 2))
  const lo = Math.max(0, q - half), hi = Math.min(1, q + half)
  return (
    <Figure predict={"Your agent passes 35 of 50 eval tasks (70%). After a prompt change it passes 37 of 50 (74%). Is that evidence the change helped?"} n="15.1" title="Small evals can't see small changes." caption="A pass rate from n tasks is a noisy estimate whose error shrinks only with the square root of n. Tens of tasks are enough to catch a broken agent, not to tell whether a tweak helped by a few points.">
      <Body>
        <Stage>
          <Panel title="Measured pass rate with its 95% interval" meta={`${n} tasks`}>
            <div className="relative h-10">
              <div className="absolute inset-x-0 top-1/2 h-px bg-foreground/15" />
              <div className="absolute top-1/2 h-3 -translate-y-1/2 rounded-full" style={{ left: `${lo * 100}%`, width: `${(hi - lo) * 100}%`, background: C.violet, opacity: 0.3 }} />
              <div className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: `${q * 100}%`, background: C.violet }} />
              <div className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2" style={{ left: `${Math.min(100, q * 100 + delta)}%`, borderColor: C.green }} />
            </div>
            <p className="flex justify-between font-mono text-[11px] text-muted-foreground"><span>0%</span><span>green ring: the agent if it were {delta} points better</span><span>100%</span></p>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.violet} label="95% interval" value={`±${(half * 100).toFixed(1)}`} unit="pts" caption={`Somewhere in ${(lo * 100).toFixed(0)}–${(hi * 100).toFixed(0)}%`} />
          <StatCard label="Smallest real change you can detect" value={(mdd * 100).toFixed(1)} unit="pts" caption="Two runs of n tasks, 80% power" tone={mdd * 100 > delta ? "bad" : "good"} />
          <StatCard color={C.green} label={`Tasks to detect ${delta} pts`} value={need.toLocaleString()} caption="Per agent version" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="True pass rate" value={p} min={5} max={95} onChange={setP} format={(v) => `${v}%`} />
        <Knob label="Tasks in the eval" value={n} min={10} max={2000} step={10} onChange={setN} />
        <Knob label="Improvement you care about" value={delta} min={1} max={20} onChange={setDelta} format={(v) => `${v} pts`} />
      </Adjust>
    </Figure>
  )
}
