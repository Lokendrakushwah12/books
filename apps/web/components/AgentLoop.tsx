"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { heroIcons } from "@/lib/icons-hero"
import { Adjust, Body, C, Figure, Panel, Stage, StatCard, Stats } from "./fig"

type Step = { who: "user" | "model" | "tool"; text: string; tokens: number; call?: string }
const TRACE: Step[] = [
  { who: "user", text: "The checkout test started failing after yesterday's merge. Fix it.", tokens: 40 },
  { who: "model", text: "I'll run the test to see the actual failure first.", call: "run_tests(path=\"tests/checkout\")", tokens: 60 },
  { who: "tool", text: "1 failed: expected total 108.00, got 100.00 (tax missing)", tokens: 900 },
  { who: "model", text: "Tax is missing. Let me look at where the total is computed.", call: "search(\"def order_total\")", tokens: 50 },
  { who: "tool", text: "src/cart.py:41  def order_total(items, region): ...", tokens: 300 },
  { who: "model", text: "Reading the function.", call: "read_file(\"src/cart.py\", lines=30-70)", tokens: 40 },
  { who: "tool", text: "…tax = rates.get(region.lower()) … region codes were changed to upper case in the merge…", tokens: 1400 },
  { who: "model", text: "The lookup lower-cases region codes, but the merge made the rates table upper-case. Normalise both sides.", call: "edit_file(\"src/cart.py\", …)", tokens: 120 },
  { who: "tool", text: "Edited 1 line.", tokens: 20 },
  { who: "model", text: "Re-running the test to check.", call: "run_tests(path=\"tests/checkout\")", tokens: 40 },
  { who: "tool", text: "All 14 passed.", tokens: 200 },
  { who: "model", text: "Fixed: the rate lookup now matches region codes case-insensitively. The checkout tests pass. No tool call, so the loop ends.", tokens: 90 },
]

/** The agent loop, one step at a time: the model calls a tool, the result goes back into context, repeat until it answers without a call. */
export function AgentLoop() {
  const [i, setI] = useState(1)
  const shown = TRACE.slice(0, i)
  const ctx = 2500 + shown.reduce((a, s) => a + s.tokens, 0)
  const calls = shown.filter((s) => s.call).length
  const done = i === TRACE.length
  return (
    <Figure predict={"In this trace, an agent fixes a failing checkout test. What ends the loop?"} n="2.1" title="The loop." caption="An agent is a model called in a loop. Each turn it either asks for a tool call, whose result is appended to the conversation, or answers without one, which ends the loop. Everything else, planning included, happens inside that.">
      <Body>
        <Stage>
          <Panel title="Trace" status={done ? { label: "finished", color: C.green } : { label: "running", color: C.amber }} meta={`turn ${shown.filter((s) => s.who === "model").length}`}>
            <ol className="grid max-h-[340px] gap-1.5 overflow-auto">
              {shown.map((s, k) => (
                <li key={k} className="grid grid-cols-[3.25rem_1fr] gap-2 text-[13px] leading-[1.45]">
                  <span className="font-mono text-[11px] uppercase tracking-wide" style={{ color: s.who === "model" ? C.violet : s.who === "tool" ? C.amber : C.muted }}>{s.who}</span>
                  <span>
                    {s.text}
                    {s.call && <code className="mt-1 block w-fit rounded-md bg-foreground/6 px-1.5 py-0.5 font-mono text-[11.5px]">{s.call}</code>}
                  </span>
                </li>
              ))}
            </ol>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.amber} label="Tool calls" value={calls} />
          <StatCard color={C.violet} label="Context now" value={(ctx / 1000).toFixed(1)} unit="k tokens" caption="Grows every turn; tool output dominates" />
        </Stats>
      </Body>
      <Adjust actions={<>
        <Button variant="primary" disabled={done} onClick={() => setI((v) => Math.min(TRACE.length, v + (TRACE[v]?.who === "model" && TRACE[v + 1]?.who === "tool" ? 2 : 1)))} trailingIcon={heroIcons["arrow-right"]}>Next step</Button>
        <Button variant="ghost" onClick={() => setI(1)} leadingIcon={heroIcons["rotate-ccw"]}>Restart</Button>
      </>} />
    </Figure>
  )
}
