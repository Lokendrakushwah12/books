"use client"
import { useState } from "react"
import { Body, C, Figure, Panel, Segmented, Stage, StatCard, Stats } from "./fig"
import { cn } from "@/lib/utils"

type Store = "lists" | "keys" | "groups"
type Event = "none" | "leaves" | "private"
const PEOPLE = ["Asha", "Ben", "Chen", "Dana"], FILES = ["Handbook", "Payroll", "Source code", "Roadmap"]
const START: Record<string, string[]> = { Asha: ["Handbook", "Payroll", "Roadmap"], Ben: ["Handbook", "Source code", "Roadmap"], Chen: ["Handbook", "Source code", "Roadmap"], Dana: ["Handbook", "Payroll"] }

/** The same permissions kept three ways, and how many places you must change when something happens. */
export function AccessMatrix() {
  const [store, setStore] = useState<Store>("lists")
  const [event, setEvent] = useState<Event>("leaves")
  const had = (p: string, f: string) => START[p].includes(f)
  const lost = (p: string, f: string) => had(p, f) && ((event === "leaves" && p === "Ben") || (event === "private" && f === "Roadmap" && p !== "Asha"))
  const changed = PEOPLE.flatMap((p) => FILES.filter((f) => lost(p, f)).map((f) => [p, f] as const))
  const places = event === "none" ? 0 : store === "groups" ? 1 : new Set(changed.map(([p, f]) => (store === "lists" ? f : p))).size
  const where = { lists: "a list on each file", keys: "a key ring for each person", groups: "groups that files refer to" }[store]
  return (
    <Figure predict={"Every file keeps its own list of who may open it. Ben leaves the company. How many places do you have to change?"} n="8.1" title="Same rights, kept three ways." caption="The grid is what should be allowed, however you store it. Where it's written down decides how much work it is to take a right away.">
      <Body>
        <div className="grid justify-items-start gap-2">
          <Segmented value={store} onChange={setStore} options={[{ value: "lists", label: "Lists on files" }, { value: "keys", label: "Keys with people" }, { value: "groups", label: "Groups" }]} />
          <Segmented value={event} onChange={setEvent} options={[{ value: "none", label: "Today" }, { value: "leaves", label: "Ben leaves" }, { value: "private", label: "Roadmap goes private" }]} />
        </div>
        <Stage>
          <Panel title="Who may open what" meta={`kept as ${where}`} bodyClassName="overflow-x-auto">
            <table className="!table w-full min-w-[420px] text-[13px]">
              <thead><tr><th className="p-1.5 text-left font-normal text-muted-foreground"><span className="sr-only">Person</span></th>{FILES.map((f) => <th key={f} scope="col" className={cn("p-1.5 text-center font-normal text-muted-foreground", store === "lists" && changed.some(([, g]) => g === f) && "text-[var(--series-amber)]")}>{f}</th>)}</tr></thead>
              <tbody>
                {PEOPLE.map((p) => (
                  <tr key={p} className="border-t border-border">
                    <th scope="row" className={cn("p-1.5 text-left font-normal text-foreground", store === "keys" && changed.some(([q]) => q === p) && "text-[var(--series-amber)]")}>{p}</th>
                    {FILES.map((f) => <td key={f} className="p-1.5 text-center">{lost(p, f) ? <span style={{ color: C.rose }}>removed</span> : had(p, f) ? <span style={{ color: C.green }}>yes</span> : <span className="text-muted-foreground opacity-50">no</span>}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.amber} label="Places to change" value={places} caption={event === "none" ? "Pick something that happens" : store === "groups" ? (event === "leaves" ? "Take Ben out of his group" : "Point the file at another group") : store === "lists" ? "Every file that names them" : "Every person who holds a key"} tone={places > 1 ? "bad" : places === 1 ? "good" : undefined} />
          <StatCard label="Easy question" value={store === "lists" ? "Who can open this?" : store === "keys" ? "What can Ben open?" : "Who is in this team?"} caption="Answered by reading one place" />
          <StatCard label="Hard question" value={store === "lists" ? "What can Ben open?" : store === "keys" ? "Who can open this?" : "Why can Ben open it?"} caption={store === "groups" ? "Groups inside groups hide the reason" : "You have to search everywhere"} />
        </Stats>
      </Body>
    </Figure>
  )
}
