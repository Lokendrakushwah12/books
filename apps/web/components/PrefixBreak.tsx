"use client"
import { useState } from "react"
import { Body, C, Figure, Panel, Segmented, Stage, StatCard, Stats } from "./fig"

const SEGS = [
  { k: "tools", label: "Tool definitions", t: 8 },
  { k: "sys", label: "System prompt", t: 3 },
  { k: "docs", label: "Project notes", t: 6 },
  { k: "h1", label: "Turns 1–10", t: 30 },
  { k: "h2", label: "Turns 11–20", t: 30 },
  { k: "new", label: "New message", t: 2 },
]
const CHANGES = [
  { value: "append", label: "Append only", at: 5 },
  { value: "edit", label: "Edit old turn", at: 3 },
  { value: "clock", label: "Timestamp in system", at: 1 },
  { value: "tools", label: "Swap a tool", at: 0 },
] as const

/** A prompt cache matches a prefix: the first changed token invalidates everything after it. */
export function PrefixBreak() {
  const [change, setChange] = useState<(typeof CHANGES)[number]["value"]>("append")
  const at = CHANGES.find((c) => c.value === change)!.at
  const total = SEGS.reduce((a, s) => a + s.t, 0)
  const reused = SEGS.slice(0, at).reduce((a, s) => a + s.t, 0)
  return (
    <Figure predict={"A 79k-token prompt is cached as tools, then system prompt, then messages. If you put the current time at the top of the system prompt, how much of it can be served from cache on the next turn?"} n="8.2" title="Caches match prefixes." caption="The cache key is the prompt up to the first changed token. Anything that varies, like a timestamp, a reordered tool list or an edited old turn, throws away every token after it. Keep the stable parts first and only ever append.">
      <Body>
        <Stage>
          <Panel title="The prompt, top to bottom" meta={`${total}k tokens`}>
            <div className="grid gap-1">
              {SEGS.map((s, i) => (
                <div key={s.k} className="flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-[13px]" style={{ background: `color-mix(in oklab, ${i < at ? C.green : C.rose} 14%, transparent)` }}>
                  <span className="size-2 rounded-full" style={{ background: i < at ? C.green : C.rose }} />
                  <span className="flex-1">{s.label}{i === at && change !== "append" && <span className="ml-2 text-muted-foreground">← changed here</span>}</span>
                  <span className="font-mono text-[11px] tabular-nums text-muted-foreground">{s.t}k · {i < at ? "cached" : "recomputed"}</span>
                </div>
              ))}
            </div>
          </Panel>
          <Segmented value={change} options={CHANGES.map(({ value, label }) => ({ value, label }))} onChange={setChange} />
        </Stage>
        <Stats>
          <StatCard color={C.green} label="Served from cache" value={Math.round((reused / total) * 100)} unit="%" tone={reused / total > 0.8 ? "good" : "bad"} />
          <StatCard color={C.rose} label="Paid in full" value={total - reused} unit="k tokens" caption="Also slower: these must be processed again" />
        </Stats>
      </Body>
    </Figure>
  )
}
