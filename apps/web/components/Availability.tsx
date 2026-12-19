"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

const NINES = [99, 99.5, 99.9, 99.95, 99.99, 99.999]
const YEAR_MIN = 365.25 * 24 * 60

function pct(x: number) {
  const d = Math.max(3, Math.ceil(-Math.log10(1 - x)) - 1)
  return d > 8 ? "> 99.99999999" : (x * 100).toFixed(d)
}

function dur(min: number) {
  const s = min * 60
  if (s < 0.001) return { v: "< 1", u: "ms" }
  if (s < 1) return { v: (s * 1000).toFixed(0), u: "ms" }
  if (min < 1) return { v: s.toFixed(0), u: "s" }
  if (min < 120) return { v: min.toFixed(0), u: "min" }
  if (min < 60 * 48) return { v: (min / 60).toFixed(1), u: "h" }
  return { v: (min / 1440).toFixed(1), u: "days" }
}

export function Availability() {
  const [ni, setNi] = useState(2)
  const [chain, setChain] = useState(3)
  const [copies, setCopies] = useState(1)
  const a = NINES[ni] / 100
  const one = 1 - (1 - a) ** copies
  const total = one ** chain
  const down = dur((1 - total) * YEAR_MIN)
  const downOne = dur((1 - a) * YEAR_MIN)
  return (
    <Figure predict={"Three services, each 99.9% available, sit in a chain and a request needs all three. How available is the whole path?"} n="2.3" title="How availability composes." caption="Dependencies in a chain multiply: the whole is less available than any part. Redundant copies in parallel only fail together, which is how you claw the nines back.">
      <Body>
        <Stage>
          <Panel title="Request path" meta={`${chain} hops × ${copies} cop${copies > 1 ? "ies" : "y"}`}>
            <div className="flex flex-wrap items-center gap-2">
              {Array.from({ length: chain }, (_, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span className="grid gap-1">
                    {Array.from({ length: copies }, (_, j) => (
                      <span key={j} className="rounded-lg border border-border px-2.5 py-1 font-mono text-[11px]" style={{ color: C.violet }}>{NINES[ni]}%</span>
                    ))}
                  </span>
                  {i < chain - 1 && <span className="text-muted-foreground">→</span>}
                </span>
              ))}
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard label="Whole system" value={pct(total)} unit="%" tone={total > a ? "good" : total < a ? "bad" : undefined} caption={total > a ? "Better than one component" : total < a ? "Worse than any one component" : "Same as one component"} />
          <StatCard color={C.rose} label="Downtime per year" value={down.v} unit={down.u} caption={`One component alone: ${downOne.v} ${downOne.u}`} />
          <StatCard color={C.violet} label="Each hop with copies" value={pct(one)} unit="%" caption="1 − (1 − a)^copies" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Each component" value={ni} min={0} max={NINES.length - 1} onChange={setNi} format={(i) => `${NINES[i]}%`} />
        <Knob label="Hard dependencies in a row" value={chain} min={1} max={10} onChange={setChain} />
        <Knob label="Redundant copies per hop" value={copies} min={1} max={3} onChange={setCopies} />
      </Adjust>
    </Figure>
  )
}
