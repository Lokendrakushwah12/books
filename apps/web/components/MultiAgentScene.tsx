"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/agents/sections.json"

const STEPS: Step[] = [
  { slug: "when-one-agent-is-not-enough", title: "One agent", added: "One agent does every subtask in one window. By subtask five it reasons over the leftovers of one to four.", fixes: [], cost: "Quality drops before the limit, and five subtasks in a row take five times as long." },
  { slug: "what-the-evidence-says-it-buys", title: "Lead and subagents", added: "A lead splits the task and hands each piece to a subagent with its own fresh window. Total reading grows with the number of workers.", fixes: ["Speed"], cost: "The evidence is one internal eval on read-heavy research." },
  { slug: "what-it-costs-tokens-and-time", title: "Tokens and time", added: "Nothing new is added. Workers run side by side from short briefs, so the clock follows the slowest one: 8 minutes instead of 30 at the figure's defaults.", fixes: ["Speed"], cost: "Subagents search more because they can, so it is spending, not saving." },
  { slug: "context-isolation-is-the-real-product", title: "Context isolation", added: "Each subagent's messy reading stays in its own window. It returns a summary of about 1,000 to 2,000 tokens and writes large outputs to storage.", fixes: ["Clean context"], cost: "Isolation is two-way: a subagent never sees the lead's history." },
  { slug: "the-case-against-conflicting-decisions", title: "Conflicting decisions", added: "Nothing new is added. Two workers make choices nobody wrote down, like a background and a bird that do not match.", fixes: ["Coherent"], cost: "Read in parallel, write in one place: pieces of one design stay in one agent." },
  { slug: "topologies-manager-handoff-debate", title: "Three topologies", added: "A manager calls agents as tools and keeps control. A handoff passes the conversation on through a history filter. In a debate, agents revise each other's answers over rounds.", fixes: [], cost: "A handoff gives up control, and debate costs about agents times rounds." },
  { slug: "briefs-effort-and-the-lead-s-job", title: "Briefs and effort", added: "Each brief reads like a ticket: objective, output format, tools, boundaries and a stop rule. An effort table in the lead's prompt sizes the team.", fixes: ["Right-sized"], cost: "Left alone, early versions spawned 50 subagents for simple queries." },
  { slug: "running-it-in-production", title: "In production", added: "The lead saves its plan outside its window, failed runs resume from checkpoints, and the whole tree is traced as one.", fixes: [], cost: "The lead waits on its slowest worker and cannot redirect one that went off track." },
]

const LEAD: Record<number, string> = { 0: "does it all", 4: "must reconcile", 6: "plans, sizes" }
const SUB: Record<number, [string, string, string]> = {
  4: ["background", "bird", "own window"],
  6: ["brief, stop rule", "brief, stop rule", "brief, stop rule"],
  7: ["brief, stop rule", "brief, stop rule", "brief, stop rule"],
}

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "task", x: 0, y: 200, label: "Task", sub: "broad, many parts", since: 0 },
    { id: "lead", x: 220, y: 200, w: 140, label: k === 0 ? "Agent" : "Lead", sub: LEAD[k] ?? "strong model", since: 0 },
    { id: "ctx", x: 220, y: 320, w: 140, label: k === 0 ? "Its window" : "Lead's window", sub: k === 0 ? "every dead end" : k >= 3 ? "summaries only" : "briefs, results", since: 0 },
  ]
  if (k >= 1) {
    const s = SUB[k] ?? ["own window", "own window", "own window"]
    b.push(
      { id: "s1", x: 520, y: 80, w: 140, label: "Subagent", sub: s[0], since: 1 },
      { id: "s2", x: 520, y: 200, w: 140, label: "Subagent", sub: s[1], since: 1 },
      { id: "s3", x: 520, y: 320, w: 140, label: "Subagent", sub: s[2], since: 1 },
    )
  }
  if (k >= 3) b.push({ id: "store", x: 830, y: 200, w: 130, label: "Storage", sub: "full outputs", since: 3 })
  if (k === 5) b.push(
    { id: "triage", x: 0, y: 470, label: "Triage agent", sub: "spots a refund", since: 5 },
    { id: "refund", x: 220, y: 470, w: 140, label: "Refund agent", sub: "filtered history", since: 5 },
    { id: "da", x: 500, y: 450, w: 100, label: "Agent A", since: 5, pill: true },
    { id: "db", x: 500, y: 510, w: 100, label: "Agent B", since: 5, pill: true },
    { id: "answer", x: 700, y: 480, w: 130, label: "Answer", sub: "after rounds", since: 5 },
  )
  if (k >= 6) b.push({ id: "effort", x: 220, y: 80, w: 150, label: "Effort table", sub: "sized to question", since: 6 })
  if (k >= 7) b.push({ id: "mem", x: 220, y: 440, w: 150, label: "External memory", sub: "plan, checkpoints", since: 7 })
  return b
}

function frames(k: number): Frame[] {
  if (k === 5) return [
    { id: "tree", x: 130, y: 15, w: 480, h: 345, label: "manager", since: 5 },
    { id: "hand", x: -80, y: 420, w: 380, h: 90, label: "handoff", since: 5 },
    { id: "debate", x: 420, y: 405, w: 370, h: 135, label: "debate", since: 5 },
  ]
  if (k >= 7) return [{ id: "tree", x: 130, y: 15, w: 480, h: 345, label: "traced as one tree", since: 7 }]
  return []
}

function wires(k: number): Wire[] {
  const w: Wire[] = [{ a: "task", b: "lead" }, { a: "lead", b: "ctx" }]
  if (k >= 1) w.push({ a: "lead", b: "bus" }, { a: "bus", b: "s1" }, { a: "bus", b: "s2" }, { a: "bus", b: "s3" })
  if (k >= 3) w.push({ a: "s1", b: "bus2" }, { a: "s2", b: "bus2" }, { a: "s3", b: "bus2" }, { a: "bus2", b: "store" })
  if (k === 5) w.push({ a: "triage", b: "refund" }, { a: "da", b: "answer" }, { a: "db", b: "answer" })
  if (k >= 6) w.push({ a: "effort", b: "lead" })
  if (k >= 7) w.push({ a: "ctx", b: "mem" })
  return w
}

const FOCUS: Record<number, string[]> = {
  2: ["lead-bus", "bus-s1", "bus-s2", "bus-s3", "s1", "s2", "s3"],
  4: ["lead", "s1", "s2"],
  6: ["s1", "s2", "s3"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Clean context", "Speed", "Coherent", "Right-sized"],
  pressuresLabel: "What each step adds to a multi-agent system",
  section: sectionLookup("agents", "multi-agent", sections["multi-agent"]),
  boxes, frames, wires,
  bus: { bus: { x: 360, y: 200 }, bus2: { x: 680, y: 200 } },
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -140, y: -15, width: 1095, height: 585 },
  navLabel: "Multi-agent steps",
  minWidth: 800,
}

export function MultiAgentScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
