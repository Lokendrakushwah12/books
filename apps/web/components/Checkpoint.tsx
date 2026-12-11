"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

/** Expected steps executed to finish n steps when each step can crash with probability f, restarting from the last checkpoint. */
function expected(n: number, f: number, every: number) {
  const q = 1 - f
  const seg = (m: number) => (f === 0 ? m : (1 - q ** m) / (f * q ** m))
  const full = Math.floor(n / every), rest = n % every
  return full * seg(every) + (rest ? seg(rest) : 0)
}

export function Checkpoint() {
  const [n, setN] = useState(200)
  const [f, setF] = useState(1)
  const [every, setEvery] = useState(10)
  const fr = f / 100
  const none = expected(n, fr, n)
  const ck = expected(n, fr, every)
  return (
    <Figure predict={"A 200-step agent job has a 1% chance of crashing at each step, and a crash restarts it from scratch. Roughly how many steps does it run, on average, to finish once?"} n="11.1" title="Checkpoint or start over." caption="Without saved progress, a long job must survive every step in one go, so expected work explodes with length. Saving state every few steps turns one long gamble into many short ones; the only waste is the steps since the last checkpoint.">
      <Body>
        <Stage>
          <Panel title="Work done to finish once" meta={`${n} useful steps`}>
            <div className="grid gap-2 font-mono text-[12px]">
              {[{ l: "Restart from scratch", v: none, c: C.rose }, { l: `Checkpoint every ${every}`, v: ck, c: C.green }].map((r) => (
                <div key={r.l} className="grid grid-cols-[10rem_1fr_5rem] items-center gap-3">
                  <span className="text-muted-foreground">{r.l}</span>
                  <div className="h-4 rounded-full" style={{ width: `${Math.max(2, Math.min(100, (r.v / Math.max(none, ck)) * 100))}%`, background: r.c }} />
                  <span className="text-right tabular-nums">{r.v > 1e6 ? "> 1M" : Math.round(r.v).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.rose} label="Without checkpoints" value={none > 1e6 ? "> 1M" : Math.round(none).toLocaleString()} unit="steps" caption={`${(none / n).toFixed(1)}× the useful work`} tone={none / n > 2 ? "bad" : undefined} />
          <StatCard color={C.green} label="With checkpoints" value={Math.round(ck).toLocaleString()} unit="steps" caption={`${(ck / n).toFixed(2)}× the useful work`} tone="good" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Steps in the job" value={n} min={10} max={1000} step={10} onChange={setN} />
        <Knob label="Crash chance per step" value={f} min={0} max={5} step={0.1} onChange={setF} format={(v) => `${v.toFixed(1)}%`} />
        <Knob label="Checkpoint every" value={every} min={1} max={100} onChange={setEvery} format={(v) => `${v} steps`} />
      </Adjust>
    </Figure>
  )
}
