"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats } from "./fig"

const P = 23, G = 5
export const power = (b: number, e: number) => { let r = 1; for (let i = 0; i < e; i++) r = (r * b) % P; return r }

function Row({ k, v, color, secret }: { k: string; v: string; color?: string; secret?: boolean }) {
  return (
    <p className="flex items-baseline justify-between gap-3 text-[13px]">
      <span className="text-muted-foreground">{k}{secret && <span className="ml-1.5 rounded-full border border-border px-1.5 text-[10px]">secret</span>}</span>
      <span className="font-mono text-foreground" style={{ color }}>{v}</span>
    </p>
  )
}

/** Diffie-Hellman with toy numbers. The arithmetic is real, the sizes are not. */
export function KeyExchange() {
  const [a, setA] = useState(6)
  const [b, setB] = useState(15)
  const A = power(G, a), B = power(G, b), ka = power(B, a), kb = power(A, b)
  return (
    <Figure predict={"Asha and Ben have never met. Everything they send is overheard. Can they still end up with a number that only the two of them know?"} n="7.1" title="Agreeing on a secret in public." caption="Each side keeps one number and sends another worked out from it. Combining your own secret with what you received gives both sides the same result. The listener has both public numbers and still can't combine them." note="Real systems use numbers hundreds of digits long, or curves. With numbers this small, a listener could simply try all 22 secrets.">
      <Body>
        <Stage>
          <div className="grid gap-3 md:grid-cols-3">
            <Panel title="Asha">
              <div className="grid gap-1.5">
                <Row k="Picks" v={String(a)} color={C.amber} secret />
                <Row k={`Sends 5^${a} mod 23`} v={String(A)} />
                <Row k={`Works out ${B}^${a} mod 23`} v={String(ka)} color={C.green} secret />
              </div>
            </Panel>
            <Panel title="Listener">
              <div className="grid gap-1.5">
                <Row k="Knows the rules" v="5, 23" />
                <Row k="Saw from Asha" v={String(A)} />
                <Row k="Saw from Ben" v={String(B)} />
              </div>
            </Panel>
            <Panel title="Ben">
              <div className="grid gap-1.5">
                <Row k="Picks" v={String(b)} color={C.sky} secret />
                <Row k={`Sends 5^${b} mod 23`} v={String(B)} />
                <Row k={`Works out ${A}^${b} mod 23`} v={String(kb)} color={C.green} secret />
              </div>
            </Panel>
          </div>
        </Stage>
        <Stats>
          <StatCard color={C.green} label="Shared secret" value={ka} caption="The same on both sides, never sent" tone="good" />
          <StatCard label="Secrets to try here" value={P - 1} caption="Why toy numbers are only for learning" tone="bad" />
          <StatCard label="Does it prove who is there?" value="no" caption="Someone in the middle could do this with each side" tone="bad" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Asha's secret" value={a} min={1} max={22} onChange={setA} />
        <Knob label="Ben's secret" value={b} min={1} max={22} onChange={setB} />
      </Adjust>
    </Figure>
  )
}
