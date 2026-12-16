"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

/** Route easy requests to a small model and hard ones to a big one; a router that misjudges costs quality. */
export function RouterCost() {
  const [easy, setEasy] = useState(70)
  const [price, setPrice] = useState(10)
  const [smallHard, setSmallHard] = useState(30)
  const [acc, setAcc] = useState(90)
  const e = easy / 100, a = acc / 100, sp = price / 100
  // The big model solves everything (cost 1); the small one solves every easy request and `smallHard` of hard ones (cost sp).
  const smallShare = e * a + (1 - e) * (1 - a)
  const cost = smallShare * sp + (1 - smallShare) * 1
  const quality = 1 - (1 - e) * (1 - a) * (1 - smallHard / 100)
  return (
    <Figure predict={"70% of requests are easy. A small model costs a tenth as much, solves every easy request and 30% of hard ones. With a router that's right 90% of the time, roughly what share of the big-model-only cost do you pay?"} n="8.3" title="Routing trades a little quality for a lot of cost." caption="Most traffic is easy. Sending it to a smaller, cheaper model cuts cost almost in proportion; what you pay for is the router's mistakes, mainly hard requests it sends to the small model.">
      <Body>
        <Stage>
          <Panel title="Where requests go" meta={`router ${acc}% right`}>
            <div className="flex h-6 overflow-hidden rounded-full font-mono text-[11px] text-white">
              <div className="grid place-items-center" style={{ width: `${smallShare * 100}%`, background: C.green }}>{smallShare > 0.12 && `small ${Math.round(smallShare * 100)}%`}</div>
              <div className="grid flex-1 place-items-center" style={{ background: C.violet }}>{smallShare < 0.88 && `big ${Math.round((1 - smallShare) * 100)}%`}</div>
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.green} label="Cost vs big model only" value={(cost * 100).toFixed(0)} unit="%" tone={cost < 0.5 ? "good" : undefined} />
          <StatCard color={C.violet} label="Requests solved" value={(quality * 100).toFixed(1)} unit="%" caption="Big model only: 100% of what it can solve" tone={quality < 0.95 ? "bad" : undefined} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Easy requests" value={easy} min={0} max={100} step={5} onChange={setEasy} format={(v) => `${v}%`} />
        <Knob label="Small model price" value={price} min={2} max={60} onChange={setPrice} format={(v) => `${v}% of big`} />
        <Knob label="Small model on hard ones" value={smallHard} min={0} max={90} step={5} onChange={setSmallHard} format={(v) => `${v}% solved`} />
        <Knob label="Router accuracy" value={acc} min={50} max={100} onChange={setAcc} format={(v) => `${v}%`} />
      </Adjust>
    </Figure>
  )
}
