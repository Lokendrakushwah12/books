"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"
import { seeded } from "./rand"

const TEAM = [52, 61, 48, 75, 58, 66, 54, 90] // salaries in thousands, made up; the last one is Asha's
const ALL = TEAM.reduce((a, b) => a + b, 0), REST = ALL - TEAM[7]
const laplace = (scale: number, u: number) => (u === 0.5 ? 0 : -scale * Math.sign(u - 0.5) * Math.log(1 - 2 * Math.abs(u - 0.5)))

/** A differencing attack on two harmless totals, and what random noise does to it. */
export function SmallCounts() {
  const [noise, setNoise] = useState(0)
  const [times, setTimes] = useState(1)
  const rnd = seeded(noise * 31 + 7)
  for (let i = 0; i < 5; i++) rnd()
  let a = 0, b = 0
  for (let i = 0; i < times; i++) { a += ALL + laplace(noise, rnd()); b += REST + laplace(noise, rnd()) }
  a /= times; b /= times
  const guess = a - b, spread = (2 * noise) / Math.sqrt(times), off = Math.abs(guess - TEAM[7])
  const k = (v: number) => `${v < 0 ? "−" : ""}$${Math.abs(v).toFixed(noise ? 1 : 0)}k`
  return (
    <Figure predict={"A report tool never shows one person's salary, only totals. You ask for the total of the whole team of 8, then the total of everyone except the newest member. What have you learned?"} n="12.1" title="Two harmless totals." caption="Neither answer names anyone, but subtracting them does. Random noise in each answer hides the difference, until somebody asks the same question often enough for the noise to average out." note="Salaries are made up. Noise is drawn from a Laplace distribution, the usual choice for this.">
      <Body>
        <Stage>
          <Panel title="What the tool answered" meta={times > 1 ? `average of ${times} answers` : "asked once"}>
            <div className="grid gap-2 text-[13px]">
              <p className="flex justify-between gap-3"><span className="text-muted-foreground">Total salary, all 8 people</span><span className="font-mono text-foreground">{k(a)}</span></p>
              <p className="flex justify-between gap-3"><span className="text-muted-foreground">Total salary, everyone but the newest</span><span className="font-mono text-foreground">{k(b)}</span></p>
              <p className="flex justify-between gap-3 border-t border-border pt-2"><span className="text-foreground">The difference is Asha, the newest</span><span className="font-mono" style={{ color: C.rose }}>{k(guess)}</span></p>
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.rose} label="Attacker's guess" value={k(guess)} caption={`Asha really earns $${TEAM[7]}k`} tone={off < 3 ? "bad" : "good"} />
          <StatCard label="Typical error" value={noise ? `±$${spread.toFixed(spread < 10 ? 1 : 0)}k` : "none"} caption={times > 1 && noise ? "Shrinks as they ask again" : noise ? "Too vague to trust" : "They know it exactly"} tone={noise && spread > 5 ? "good" : "bad"} />
          <StatCard color={C.sky} label="Harm to an honest user" value={noise ? `±${((Math.SQRT2 * noise) / ALL * 100).toFixed(1)}%` : "0%"} caption="Typical error in the team total" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Noise added" value={noise} min={0} max={40} onChange={setNoise} format={(v) => (v ? `$${v}k` : "none")} />
        <Knob label="Times they ask" value={times} min={1} max={200} onChange={setTimes} />
      </Adjust>
    </Figure>
  )
}
