"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats, compact } from "./fig"

/** Defence in depth with a shared weakness: s + (1 − s)·pⁿ. */
export const getThrough = (n: number, p: number, s: number) => s + (1 - s) * p ** n
const odds = (p: number) => (p <= 0 ? "never" : p >= 0.1 ? `${(p * 100).toFixed(0)}%` : `1 in ${Math.round(1 / p) < 1e6 ? Math.round(1 / p).toLocaleString() : compact(1 / p)}`)

export function Layers() {
  const [n, setN] = useState(3)
  const [p, setP] = useState(10)
  const [s, setS] = useState(2)
  const each = p / 100, shared = s / 100, now = getThrough(n, each, shared), ideal = each ** n
  return (
    <Figure predict={"Three defences each miss 1 attack in 10. All three are managed from one admin account, which gets stolen in 2 cases out of 100. How often does an attack get through?"} n="15.1" title="Layers, and what they share." caption="Independent layers multiply: each one catches most of what the last one missed. Anything they share, such as an admin account, a vendor or a tired person, lets an attacker past all of them at once.">
      <Body>
        <Stage>
          <Panel title="Attacks still going" meta="out of 1,000">
            <ol className="grid gap-2">
              {Array.from({ length: n + 1 }, (_, i) => {
                const left = 1000 * (shared + (1 - shared) * each ** i)
                return (
                  <li key={i} className="grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-3 text-[13px]">
                    <span className="text-muted-foreground">{i === 0 ? "At the start" : `After layer ${i}`}</span>
                    <span className="flex h-3 overflow-hidden rounded-full bg-foreground/10">
                      <span className="block h-full" style={{ width: `${shared * 100}%`, background: C.rose }} />
                      <span className="block h-full transition-[width] duration-150" style={{ width: `${Math.max(left > 0 ? 0.4 : 0, left / 10 - shared * 100)}%`, background: C.amber }} />
                    </span>
                    <span className="text-right font-mono text-foreground">{left >= 10 ? Math.round(left) : left.toFixed(left >= 1 ? 1 : 2)}</span>
                  </li>
                )
              })}
            </ol>
            <p className="mt-3 flex flex-wrap gap-x-4 text-[12px] text-muted-foreground"><span className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: C.amber }} />has to beat each layer</span><span className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: C.rose }} />came through what they share</span></p>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.rose} label="Gets through" value={odds(now)} caption={`${n} layer${n > 1 ? "s" : ""}, as they really are`} />
          <StatCard label="If nothing were shared" value={odds(ideal)} caption="Each layer multiplied by the next" tone="good" />
          <StatCard label="Worse than it looks" value={now / ideal >= 1.05 ? compact(Math.round((now / ideal) * 10) / 10) : "1"} unit="×" caption="Because of the shared weakness" tone={now / ideal > 2 ? "bad" : undefined} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Layers" value={n} min={1} max={6} onChange={setN} />
        <Knob label="Each one misses" value={p} min={1} max={50} onChange={setP} format={(v) => `${v}%`} />
        <Knob label="Shared weakness gets used" value={s} min={0} max={20} onChange={setS} format={(v) => (v ? `${v}%` : "never")} />
      </Adjust>
    </Figure>
  )
}
