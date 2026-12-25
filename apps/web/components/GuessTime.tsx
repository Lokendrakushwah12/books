"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Segmented, Stage, StatCard, Stats } from "./fig"

type Kind = "common" | "eight" | "words" | "fifteen"
const KINDS: Record<Kind, { label: string; choices: number; how: string }> = {
  common: { label: "Common password", choices: 1e7, how: "on a list of 10 million leaked ones" },
  eight: { label: "8 random characters", choices: 95 ** 8, how: "95 choices for each of 8 characters" },
  words: { label: "4 random words", choices: 7776 ** 4, how: "7,776 choices for each of 4 words" },
  fifteen: { label: "15 random characters", choices: 95 ** 15, how: "95 choices for each of 15 characters" },
}
const YEAR = 365.25 * 86400
/** Two significant figures, in words: 10,500 → "11 thousand". */
export function words(n: number) {
  const units: [number, string][] = [[1e18, "quintillion"], [1e15, "quadrillion"], [1e12, "trillion"], [1e9, "billion"], [1e6, "million"], [1e3, "thousand"]]
  if (n > 1e21) return `10^${Math.floor(Math.log10(n))}`
  const u = units.find(([v]) => n >= v)
  return u ? `${+(n / u[0]).toPrecision(2)} ${u[1]}` : Math.round(n).toString()
}
export function howLong(s: number) {
  if (s < 1) return "under a second"
  const units: [number, string][] = [[YEAR, "year"], [86400, "day"], [3600, "hour"], [60, "minute"], [1, "second"]]
  const [size, name] = units.find(([u]) => s >= u)!
  const n = s / size
  if (n >= 1e9) return "over a billion years"
  const r = words(n)
  return `${r} ${name}${r === "1" ? "" : "s"}`
}

/** Average time to guess a password after a leak: half the possibilities at the attacker's speed. */
export function GuessTime() {
  const [kind, setKind] = useState<Kind>("eight")
  const [machines, setMachines] = useState(10)
  const tries = KINDS[kind].choices / 2
  const rows = [
    { name: "Fast hash", rate: 2e10 * machines, color: C.rose, note: "20 billion guesses a second per machine" },
    { name: "Slow hash", rate: 1e3 * machines, color: C.green, note: "1,000 guesses a second per machine" },
  ].map((r) => ({ ...r, secs: tries / r.rate }))
  const width = (s: number) => Math.min(100, Math.max(2, ((Math.log10(Math.max(s, 1e-3)) + 3) / 21) * 100))
  return (
    <Figure predict={"A site leaks its password file. The same 8 random characters were stored two ways: with a fast hash, and with a slow one built for passwords. How much longer does the slow one take to guess?"} n="4.1" title="What a leaked password file is worth." caption="The bars show the average time to find one password, on a scale where each step is ten times longer. Change how the password was chosen and how many machines the attacker has." note="Speeds are round example figures, not measurements. What matters is the ratio between them.">
      <Body>
        <Segmented value={kind} onChange={setKind} options={(Object.keys(KINDS) as Kind[]).map((value) => ({ value, label: KINDS[value].label }))} />
        <Stage>
          <Panel title="Average time to guess it" meta={KINDS[kind].how}>
            <div className="grid gap-4">
              {rows.map((r) => (
                <div key={r.name} className="grid gap-1.5">
                  <p className="flex flex-wrap justify-between gap-x-3 text-[13px]"><span className="text-foreground">{r.name}</span><span className="text-muted-foreground">{r.note}</span></p>
                  <span className="h-3 overflow-hidden rounded-full bg-foreground/10"><span className="block h-full rounded-full transition-[width] duration-150" style={{ width: `${width(r.secs)}%`, background: r.color }} /></span>
                </div>
              ))}
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.rose} label="With a fast hash" value={howLong(rows[0].secs)} caption="Average, after a leak" />
          <StatCard color={C.green} label="With a slow hash" value={howLong(rows[1].secs)} caption="Same password, same attacker" />
          <StatCard label="Possible passwords" value={words(KINDS[kind].choices)} caption={KINDS[kind].how} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Attacker's machines" value={machines} min={1} max={1000} onChange={setMachines} format={(v) => v.toLocaleString()} />
      </Adjust>
    </Figure>
  )
}
