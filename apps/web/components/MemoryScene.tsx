"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/agents/sections.json"

const STEPS: Step[] = [
  { slug: "why-agents-forget", title: "The window forgets", added: "The context window is the agent's only working memory. It is finite, and it is wiped when the session ends.", fixes: [], cost: "On a long task the next session does not know what was done or what is left." },
  { slug: "scratchpads-and-todo-lists", title: "A todo list", added: "A todo list in the window holds the plan and progress, rewritten as items finish.", fixes: ["In session"], cost: "A list that grows without bound becomes the noise it was meant to replace." },
  { slug: "compaction", title: "Compaction", added: "When the window fills, a summary replaces most of the history and the work goes on.", fixes: ["In session"], cost: "Early instructions and nuance can vanish, and the cache breaks so the next turn pays full price." },
  { slug: "notes-files-and-external-state", title: "Notes and git", added: "The agent writes progress notes, a feature list and commits outside the window, and each session reads them first.", fixes: ["Across sessions"], cost: "A fresh session is only as good as the notes the last one left." },
  { slug: "instruction-memory", title: "Instruction file", added: "A short file of project facts loads at the start of every session. Rules that must always hold go in the harness instead.", fixes: ["Always known"], cost: "The model usually follows the file, but nothing guarantees it." },
  { slug: "long-term-stores-and-retrieval", title: "Store and search", added: "A long-term store holds facts and past conversations, and the agent fetches what it needs through a search tool.", fixes: ["Scales up"], cost: "The agent must think to search, and it can miss a relevant memory without noticing." },
  { slug: "when-memory-goes-wrong", title: "When memory fails", added: "Memories can go stale, carry a mistake forward, or keep instructions planted by untrusted input. Date them and decide who can read and write them.", fixes: [], cost: "These failures are quiet and carry across sessions." },
  { slug: "whose-memory-is-it", title: "One owner each", added: "An owner filter sits between the search tool and the store. Your code sets it from the signed-in session, so the model can't ask for someone else's memory.", fixes: ["Stays private"], cost: "A lesson learned from one customer no longer reaches the next by itself." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "model", x: 0, y: 190, label: "Model", sub: "sees the window", since: 0 },
    { id: "history", x: 230, y: 140, w: 150, label: "History", sub: k >= 2 ? "summary + recent" : "every tool call", since: 0 },
  ]
  if (k >= 1) b.push({ id: "todo", x: 230, y: 240, w: 150, label: "Todo list", sub: "plan and progress", since: 1 })
  if (k >= 2) b.push({ id: "compact", x: 230, y: 30, w: 150, label: "Compaction", sub: "summarise, go on", since: 2 })
  if (k >= 3) b.push(
    { id: "notes", x: 480, y: 140, w: 140, label: "Notes file", sub: "progress, features", since: 3 },
    { id: "git", x: 480, y: 240, w: 140, label: "Git log", sub: "history, rollback", since: 3 },
  )
  if (k >= 4) b.push(
    { id: "instr", x: 480, y: 30, w: 140, label: "Instruction file", sub: "loaded at start", since: 4 },
    { id: "harness", x: 0, y: 40, label: "Harness", sub: "hooks, deny rules", since: 4 },
  )
  if (k >= 5) b.push(
    { id: "search", x: 0, y: 310, label: "Search tool", sub: "on demand", since: 5 },
    { id: "store", x: 0, y: 490, w: 140, label: "Long-term store", sub: k >= 7 ? "expires, limited" : k >= 6 ? "dated, scoped" : "facts, past chats", since: 5 },
  )
  if (k >= 6) b.push({ id: "untrusted", x: -200, y: 190, w: 140, label: "Untrusted input", sub: "page, email, ticket", since: 6 })
  if (k >= 7) b.push({ id: "owner", x: 0, y: 400, w: 140, label: "Owner filter", sub: "set by your code", since: 7 })
  return b
}

const frames = (): Frame[] => [{ id: "window", x: 140, y: 80, w: 180, h: 220, label: "context window", since: 0 }]

function wires(k: number): Wire[] {
  const w: Wire[] = [{ a: "history", b: "model" }]
  if (k >= 1) w.push({ a: "todo", b: "model" })
  if (k >= 2) w.push({ a: "history", b: "compact" })
  if (k >= 3) w.push({ a: "notes", b: "bus" }, { a: "git", b: "bus" }, { a: "bus", b: "history" })
  if (k >= 4) w.push({ a: "instr", b: "bus" }, { a: "harness", b: "model" })
  if (k >= 5) w.push({ a: "model", b: "search" }, k >= 7 ? { a: "search", b: "owner" } : { a: "search", b: "store" })
  if (k >= 6) w.push({ a: "untrusted", b: "model" })
  if (k >= 7) w.push({ a: "owner", b: "store" })
  return w
}

const FOCUS: Record<number, string[]> = {
  6: ["store", "notes", "model-search", "search-store"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["In session", "Across sessions", "Always known", "Scales up", "Stays private"],
  pressuresLabel: "What each step gives the agent's memory",
  section: sectionLookup("agents", "memory", sections.memory),
  boxes, frames, wires,
  bus: { bus: { x: 375, y: 140 } },
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -340, y: -30, width: 960, height: 580 },
  navLabel: "Memory steps",
  minWidth: 720,
}

export function MemoryScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
