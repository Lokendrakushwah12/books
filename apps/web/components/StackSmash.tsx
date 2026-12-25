"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Segmented, Stage, StatCard, Stats } from "./fig"

type Guard = "none" | "canary" | "check"
const ROOM = 8

/** A buffer, what sits beside it, and what long input overwrites. Conceptual: one square is one byte. */
export function StackSmash() {
  const [len, setLen] = useState(12)
  const [guard, setGuard] = useState<Guard>("none")
  const layout = [...Array(ROOM).fill("name"), ...(guard === "canary" ? Array(4).fill("canary") : []), ...Array(4).fill("return")] as string[]
  const written = guard === "check" && len > ROOM ? 0 : Math.min(len, layout.length)
  const hit = (k: string) => layout.some((c, i) => c === k && i < written)
  const state = guard === "check" && len > ROOM ? { t: "Refused", c: C.green, d: "Too long, so it was rejected before writing" }
    : hit("return") && guard !== "canary" ? { t: "Hijacked", c: C.rose, d: "The input now decides where the program goes next" }
    : hit("canary") ? { t: "Stopped", c: C.amber, d: "The marker changed, so the program quits instead of returning" }
    : { t: "Normal", c: C.green, d: "The input fits" }
  const COLOR: Record<string, string> = { name: C.sky, canary: C.amber, return: C.violet }
  return (
    <Figure predict={"A program sets aside 8 bytes for a name and copies in whatever arrives without checking. Someone sends 12. Where do the extra 4 go?"} n="9.1" title="Input that spills over." caption="Memory next to the buffer holds the address the program will go back to. Input that is too long writes over it. A marker in between lets the program notice. Checking the length first means nothing spills at all.">
      <Body>
        <Segmented value={guard} onChange={setGuard} options={[{ value: "none", label: "No protection" }, { value: "canary", label: "Marker in between" }, { value: "check", label: "Length checked" }]} />
        <Stage>
          <Panel title="Memory" status={{ label: state.t, color: state.c }} meta={`${len} bytes sent`}>
            <div className="flex flex-wrap gap-1.5" role="img" aria-label={`${written} bytes written. ${state.d}.`}>
              {layout.map((k, i) => (
                <span key={i} className="grid size-9 place-items-center rounded-lg border font-mono text-[12px]" style={{ borderColor: COLOR[k], background: i < written ? `color-mix(in oklab, ${k === "name" ? COLOR[k] : C.rose} 34%, transparent)` : undefined }}>{i < written ? "A" : "·"}</span>
              ))}
            </div>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted-foreground">
              {[["name", "room for the name"], ...(guard === "canary" ? [["canary", "marker"]] : []), ["return", "where to go next"]].map(([k, t]) => <span key={k} className="flex items-center gap-1.5"><span className="size-2 rounded-full" style={{ background: COLOR[k] }} />{t}</span>)}
            </p>
          </Panel>
        </Stage>
        <Stats>
          <StatCard label="What happens" value={state.t} caption={state.d} tone={state.t === "Hijacked" ? "bad" : state.t === "Stopped" ? undefined : "good"} />
          <StatCard label="Bytes past the end" value={guard === "check" ? 0 : Math.max(0, len - ROOM)} caption="Written where they don't belong" tone={written > ROOM ? "bad" : "good"} />
        </Stats>
      </Body>
      <Adjust><Knob label="Length of the input" value={len} min={1} max={16} onChange={setLen} format={(v) => `${v} bytes`} /></Adjust>
    </Figure>
  )
}
