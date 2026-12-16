"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

/** Success of an n-step task when each step succeeds with p, and a checker can catch and redo a failed step. */
export function Compounding() {
  const [p, setP] = useState(95)
  const [n, setN] = useState(20)
  const [catchRate, setCatch] = useState(0)
  const [retries, setRetries] = useState(1)
  const fail = 1 - p / 100
  // A failed step is caught with probability c and redone (up to `retries` times); an uncaught or exhausted failure sinks the task.
  const stepOk = 1 - fail * (1 - catchRate / 100 * (1 - fail ** retries))
  const raw = (p / 100) ** n
  const fixed = stepOk ** n
  const steps = Array.from({ length: 40 }, (_, i) => i + 1)
  return (
    <Figure predict={"Each step of an agent's task succeeds 95% of the time and nothing checks the steps. Roughly how often does a 20-step task finish with no mistakes?"} n="3.1" title="Errors compound." caption="A task succeeds only if every step does, so per-step reliability gets raised to the power of the number of steps. Checking each step and redoing the ones that fail is what bends the curve back up.">
      <Body>
        <Stage>
          <Panel title="Task success by length" meta={`p = ${p}% per step`}>
            <div className="flex h-36 items-end gap-[3px]" aria-hidden>
              {steps.map((k) => {
                const a = (p / 100) ** k, b = stepOk ** k
                return (
                  <div key={k} className="relative flex-1" style={{ height: "100%" }}>
                    <div className="absolute inset-x-0 bottom-0 rounded-t-sm opacity-35" style={{ height: `${b * 100}%`, background: C.green }} />
                    <div className="absolute inset-x-0 bottom-0 rounded-t-sm" style={{ height: `${a * 100}%`, background: k === n ? C.rose : C.violet, opacity: k === n ? 1 : 0.75 }} />
                  </div>
                )
              })}
            </div>
            <p className="mt-2 flex justify-between font-mono text-[11px] text-muted-foreground"><span>1 step</span><span>40 steps</span></p>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.rose} label={`${n}-step task, no checking`} value={(raw * 100).toFixed(1)} unit="%" caption="p to the power n" tone={raw < 0.5 ? "bad" : undefined} />
          <StatCard color={C.green} label="With checking and redo" value={(fixed * 100).toFixed(1)} unit="%" caption={`Each step now ${(stepOk * 100).toFixed(2)}% reliable`} tone={fixed >= 0.9 ? "good" : undefined} />
          <StatCard label="Longest task at 50%, no checking" value={Math.floor(Math.log(0.5) / Math.log(p / 100))} unit="steps" caption="Where a coin flip beats the agent" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Per-step success" value={p} min={80} max={99.9} step={0.1} onChange={setP} format={(v) => `${v.toFixed(1)}%`} />
        <Knob label="Steps in the task" value={n} min={1} max={40} onChange={setN} />
        <Knob label="Failures a checker catches" value={catchRate} min={0} max={100} step={5} onChange={setCatch} format={(v) => `${v}%`} />
        <Knob label="Redo attempts per caught failure" value={retries} min={1} max={3} onChange={setRetries} />
      </Adjust>
    </Figure>
  )
}
