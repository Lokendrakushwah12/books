"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

/** Expected loss after spending z: L·v / (1 + z/h), where h is the spend that halves the risk. The best z minimises loss + z. */
export const bestSpend = (expected: number, half: number) => Math.max(0, Math.sqrt(expected * half) - half)
const money = (v: number) => (v >= 1000 ? `$${(v / 1000).toFixed(v >= 10000 ? 0 : 1)}M` : `$${Math.round(v)}k`)

export function SecuritySpend() {
  const [loss, setLoss] = useState(2000)
  const [chance, setChance] = useState(20)
  const [half, setHalf] = useState(25)
  const [spend, setSpend] = useState(20)
  const expected = (loss * chance) / 100
  const left = (z: number) => expected / (1 + z / half)
  const best = bestSpend(expected, half), total = left(spend) + spend
  const max = Math.max(expected, 200), W = 200, H = 70
  const x = (z: number) => (z / 200) * W, y = (v: number) => H - (Math.min(v, max) / max) * (H - 6)
  const path = (f: (z: number) => number) => Array.from({ length: 101 }, (_, i) => `${x(i * 2).toFixed(1)},${y(f(i * 2)).toFixed(1)}`).join(" ")
  return (
    <Figure predict={"A breach would cost $2 million and has a 20% chance this year, so you expect to lose $400,000. How much is it worth spending to prevent it?"} n="14.1" title="How much is enough." caption="Spending lowers the loss you should expect, but each extra dollar helps less than the one before. The total is lowest somewhere in the middle, well below the expected loss itself." note="A simple model: a fixed amount of spending halves the risk, and halving it again costs twice as much more. Real risks are never known this exactly.">
      <Body>
        <Stage>
          <Panel title="Yearly cost" meta="in thousands of dollars spent">
            <svg viewBox={`0 0 ${W} ${H + 8}`} className="block h-auto w-full" role="img" aria-label={`Lowest total at about ${money(best)}`}>
              <line x1="0" x2={W} y1={H} y2={H} stroke="var(--border)" strokeWidth=".5" />
              <polyline points={path(left)} fill="none" stroke={C.rose} strokeWidth="1.2" />
              <polyline points={path((z) => z)} fill="none" stroke={C.sky} strokeWidth="1.2" />
              <polyline points={path((z) => left(z) + z)} fill="none" stroke={C.violet} strokeWidth="1.8" />
              {best <= 200 && <line x1={x(best)} x2={x(best)} y1="4" y2={H} stroke={C.green} strokeWidth=".7" strokeDasharray="2 2" />}
              <circle cx={x(spend)} cy={y(total)} r="2.2" fill={C.violet} />
              {[0, 50, 100, 150, 200].map((t) => <text key={t} x={x(t)} y={H + 7} fontSize="5" textAnchor={t === 0 ? "start" : t === 200 ? "end" : "middle"} fill={C.muted}>{t}</text>)}
            </svg>
            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted-foreground">{[[C.rose, "loss still expected"], [C.sky, "spending"], [C.violet, "both together"], [C.green, "lowest total"]].map(([c, t]) => <span key={t} className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: c }} />{t}</span>)}</p>
          </Panel>
        </Stage>
        <Stats>
          <StatCard label="Expected loss, doing nothing" value={money(expected)} caption={`${chance}% of ${money(loss)}`} />
          <StatCard color={C.violet} label="Total at your spend" value={money(total)} caption={`${money(spend)} spent, ${money(left(spend))} still expected`} />
          <StatCard color={C.green} label="Best spend" value={money(best)} caption={expected ? `${Math.round((best / expected) * 100)}% of the expected loss` : ""} tone="good" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="You spend" value={spend} min={0} max={200} step={5} onChange={setSpend} format={money} />
        <Knob label="Spending that halves the risk" value={half} min={5} max={200} step={5} onChange={setHalf} format={money} />
        <Knob label="Cost of a breach" value={loss} min={100} max={5000} step={100} onChange={setLoss} format={money} />
        <Knob label="Chance this year" value={chance} min={1} max={60} onChange={setChance} format={(v) => `${v}%`} />
      </Adjust>
    </Figure>
  )
}
