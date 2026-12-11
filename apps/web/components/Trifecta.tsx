"use client"
import { useState } from "react"
import { CheckboxGroup, CheckboxItem } from "@/components/ui/checkbox-group"
import { Body, C, Figure, Panel, Stage, StatCard, Stats } from "./fig"

const LEGS = [
  { t: "Reads private data", eg: "your inbox, a repo with secrets, a customer database" },
  { t: "Sees untrusted content", eg: "web pages, incoming email, issue comments, uploaded files" },
  { t: "Can send data out", eg: "HTTP requests, sending email, rendering an image URL, opening a PR" },
]

/** Prompt injection turns into data theft only when all three capabilities meet in one agent. */
export function Trifecta() {
  const [on, setOn] = useState<Set<number>>(new Set([0, 1]))
  const all = on.size === 3
  return (
    <Figure predict={"An agent can read your email and summarise web pages you paste into it, but has no tool that makes requests or sends anything. If a web page contains injected instructions, can it steal your email?"} n="10.1" title="The lethal trifecta." caption="Text the agent reads can steer it, and no filter catches all of it. Injection becomes theft only when one agent can read private data, read attacker-controlled text and send data somewhere. Remove any one leg and the attack has nowhere to go.">
      <Body>
        <Stage>
          <Panel title="Capabilities of this agent" status={all ? { label: "exploitable", color: C.rose } : { label: "contained", color: C.green }}>
            <CheckboxGroup checkedIndices={on} className="w-full">
              {LEGS.map((l, i) => (
                <CheckboxItem key={l.t} index={i} label={`${l.t}: ${l.eg}`} checked={on.has(i)} onToggle={() => setOn((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n })} />
              ))}
            </CheckboxGroup>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={all ? C.rose : C.green} label="Can injected text exfiltrate data?" value={all ? "Yes" : "No"} tone={all ? "bad" : "good"} caption={all ? "Any page or email it reads can tell it to send your data out" : "Injection can still waste its time or mislead it, but not leak data"} />
        </Stats>
      </Body>
    </Figure>
  )
}
