"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats, compact } from "./fig"

/** Base rates: why a good fraud detector still flags mostly honest people. */
export function FalseAlarms() {
  const [fraud, setFraud] = useState(10)
  const [caught, setCaught] = useState(99)
  const [wrong, setWrong] = useState(1)
  const total = 100000
  const bad = (total * fraud) / 10000, honest = total - bad
  const hits = (bad * caught) / 100, alarms = (honest * wrong) / 100
  const right = hits / (hits + alarms || 1)
  const dots = 200, red = right > 0 ? Math.max(1, Math.round(right * dots)) : 0
  return (
    <Figure predict={"A fraud detector catches 99% of fraud and wrongly flags only 1% of honest payments. One payment in 1,000 is fraud. It flags a payment. How likely is it to be fraud?"} n="13.1" title="Mostly honest people." caption="Each dot is an equal share of the flagged payments. When fraud is rare, even a small mistake rate among the huge honest crowd buries the few real cases.">
      <Body>
        <Stage>
          <Panel title="Everything that was flagged" meta={`${compact(Math.round(hits + alarms))} of ${compact(total)} payments`}>
            <div className="flex flex-wrap gap-1" role="img" aria-label={`${(right * 100).toFixed(0)} percent of flagged payments are fraud`}>
              {Array.from({ length: dots }, (_, i) => <span key={i} className="size-2 rounded-full" style={{ background: i < red ? C.rose : C.sky, opacity: i < red ? 1 : 0.45 }} />)}
            </div>
            <p className="mt-3 flex gap-4 text-[12px] text-muted-foreground"><span className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: C.rose }} />fraud</span><span className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: C.sky, opacity: 0.45 }} />honest</span></p>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.rose} label="A flagged payment is fraud" value={(right * 100).toFixed(right < 0.1 ? 1 : 0)} unit="%" caption="The number that matters to whoever reviews them" tone={right > 0.5 ? "good" : "bad"} />
          <StatCard color={C.sky} label="Honest people stopped" value={Math.round(alarms).toLocaleString()} caption={`For every ${compact(total)} payments`} />
          <StatCard label="Fraud missed" value={Math.round(bad - hits).toLocaleString()} caption={`Of ${Math.round(bad).toLocaleString()} real cases`} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Fraud in 10,000 payments" value={fraud} min={1} max={1000} onChange={setFraud} />
        <Knob label="Fraud it catches" value={caught} min={50} max={100} onChange={setCaught} format={(v) => `${v}%`} />
        <Knob label="Honest payments wrongly flagged" value={wrong} min={0.1} max={10} step={0.1} onChange={(v) => setWrong(Math.round(v * 10) / 10)} format={(v) => `${v.toFixed(1)}%`} />
      </Adjust>
    </Figure>
  )
}
