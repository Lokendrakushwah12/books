"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats, compact } from "./fig"

/** Chance that any two of k random n-bit fingerprints match: 1 − e^(−k(k−1) / 2N). */
export const collision = (bits: number, k: number) => -Math.expm1((-k * (k - 1)) / 2 / 2 ** bits)
const pct = (p: number) => (p >= 0.9995 ? "~100%" : p >= 0.001 ? `${(p * 100).toFixed(1)}%` : p > 1e-9 ? `1 in ${compact(1 / p)}` : "almost none")

export function Birthday() {
  const [bits, setBits] = useState(32)
  const [exp, setExp] = useState(4.9)
  const items = Math.round(10 ** exp)
  const p = collision(bits, items)
  const half = 1.1774 * 2 ** (bits / 2)
  const W = 100, pts = Array.from({ length: 101 }, (_, i) => { const e = 1 + (i / 100) * 19; return `${(i / 100) * W},${40 - 38 * collision(bits, 10 ** e)}` }).join(" ")
  return (
    <Figure predict={"A 32-bit fingerprint has about 4.3 billion possible values. Roughly how many files can you fingerprint before two of them probably match?"} n="6.2" title="Matches come sooner than you think." caption="The curve is the chance that any two fingerprints match. It takes off near the square root of the number of possible values, so a fingerprint is only half as strong against matches as its length suggests.">
      <Body>
        <Stage>
          <Panel title="Chance that two match" meta={`${bits}-bit fingerprint`}>
            <svg viewBox="0 0 100 46" className="block h-auto w-full" role="img" aria-label={`With ${compact(items)} items the chance of a match is ${pct(p)}`}>
              <line x1="0" x2="100" y1="40" y2="40" stroke="var(--border)" strokeWidth=".4" />
              <polyline points={pts} fill="none" stroke={C.violet} strokeWidth="1" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
              <circle cx={((exp - 1) / 19) * W} cy={40 - 38 * p} r="1.4" fill={C.rose} />
              {[["10", 0, "start"], ["100 thousand", 21, "middle"], ["1 billion", 42, "middle"], ["10 quadrillion", 79, "middle"]].map(([t, x, a]) => <text key={String(t)} x={Number(x)} y="45" fontSize="2.6" textAnchor={a as "start"} fill={C.muted}>{t}</text>)}
            </svg>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.rose} label="Chance of a match" value={pct(p)} caption={`Among ${compact(items)} items`} tone={p > 0.01 ? "bad" : "good"} />
          <StatCard color={C.violet} label="Even chance at" value={compact(half)} unit="items" caption="About the square root of all values" />
          <StatCard label="Possible values" value={compact(2 ** bits)} caption={`2 to the power ${bits}`} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Fingerprint length" value={bits} min={16} max={128} step={8} onChange={setBits} format={(v) => `${v} bits`} />
        <Knob label="Things fingerprinted" value={exp} min={1} max={20} step={0.1} onChange={setExp} format={(v) => compact(Math.round(10 ** v))} />
      </Adjust>
    </Figure>
  )
}
