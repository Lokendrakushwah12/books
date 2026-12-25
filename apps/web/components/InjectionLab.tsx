"use client"
import { useState } from "react"
import { Body, C, Figure, Panel, Segmented, Stage, StatCard, Stats } from "./fig"

type Input = "normal" | "quote" | "attack"
type Way = "glued" | "param"
const INPUT: Record<Input, { label: string; text: string }> = {
  normal: { label: "An email", text: "asha@example.com" },
  quote: { label: "A name with a quote", text: "o'brien@example.com" },
  attack: { label: "A trick", text: "' OR '1'='1" },
}
const ROWS = ["asha@example.com", "ben@example.com", "o'brien@example.com", "zoe@example.com"]

/** One query built two ways. The four rows and their emails are made up. */
export function InjectionLab() {
  const [input, setInput] = useState<Input>("attack")
  const [way, setWay] = useState<Way>("glued")
  const v = INPUT[input].text
  const broken = way === "glued" && input === "quote"
  const rows = broken ? [] : way === "glued" && input === "attack" ? ROWS : ROWS.filter((r) => r === v)
  const verdict = broken ? { t: "Error", c: C.amber } : rows.length > 1 ? { t: "Everything leaked", c: C.rose } : { t: rows.length ? "Correct" : "No match, correct", c: C.green }
  return (
    <Figure predict={"A login page glues what the user typed into its database query. Someone types a quote mark followed by a condition that is always true. What comes back?"} n="10.1" title="When text becomes part of the command." caption="Coloured text came from the user. Glued in, it can end the quotes and carry on as part of the command. Sent as a parameter, it stays a value whatever it contains.">
      <Body>
        <div className="grid justify-items-start gap-2">
          <Segmented value={input} onChange={setInput} options={(Object.keys(INPUT) as Input[]).map((value) => ({ value, label: INPUT[value].label }))} />
          <Segmented value={way} onChange={setWay} options={[{ value: "glued", label: "Glued together" }, { value: "param", label: "As a parameter" }]} />
        </div>
        <Stage>
          <Panel title="What the database receives" status={{ label: verdict.t, color: verdict.c }}>
            <p className="font-mono text-[13px] leading-6 text-foreground [overflow-wrap:anywhere]">
              SELECT * FROM users WHERE email = {way === "glued" ? <>'<span style={{ color: C.rose }}>{v}</span>'</> : "$1"}
            </p>
            {way === "param" && <p className="mt-1 font-mono text-[13px] leading-6 text-muted-foreground [overflow-wrap:anywhere]">$1 = <span style={{ color: C.rose }}>{v}</span></p>}
          </Panel>
          <Panel title="Rows returned" meta={broken ? "none" : `${rows.length} of ${ROWS.length}`}>
            {broken ? <p className="text-[13px] text-muted-foreground">The extra quote mark broke the query. A real customer can't log in, and an attacker has just learned that this field is worth trying.</p>
              : rows.length ? <ul className="grid gap-1 font-mono text-[13px] text-foreground">{rows.map((r) => <li key={r}>{r}</li>)}</ul>
              : <p className="text-[13px] text-muted-foreground">Nobody has that odd text as an email address, which is the right answer.</p>}
          </Panel>
        </Stage>
        <Stats>
          <StatCard label="Rows returned" value={rows.length} caption={rows.length > 1 ? "Every user in the table" : broken ? "The query failed" : "Only what was asked for"} tone={rows.length > 1 ? "bad" : broken ? undefined : "good"} />
          <StatCard label="Who writes the command?" value={way === "glued" ? "you and the user" : "only you"} tone={way === "glued" ? "bad" : "good"} caption="The real difference between the two" />
        </Stats>
      </Body>
    </Figure>
  )
}
