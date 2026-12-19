"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/agents/sections.json"

const STEPS: Step[] = [
  { slug: "what-a-harness-is", title: "Just a model", added: "A model call turns text into text. Nothing runs and nothing is saved.", fixes: [], cost: "It can describe an action but cannot take one." },
  { slug: "what-a-harness-is", title: "Wrap it in a loop", added: "Code around the model calls it, runs what it asks for and calls it again. That code is the harness.", fixes: [], cost: "The harness is product code now: version it, test it, evaluate it." },
  { slug: "the-loop-and-its-exits", title: "Exits and a log", added: "Four ways to stop: a final-output tool, a reply with no tool calls, an error, or the turn limit. Every call goes in a log.", fixes: ["Stops right"], cost: "Leave one exit out and it stops early, loops forever or burns budget." },
  { slug: "the-tool-registry", title: "A tool registry", added: "Tools the model can call, with results capped in size and errors returned as results.", fixes: ["Acts"], cost: "Every definition costs tokens each turn, and changing the set can break the cache." },
  { slug: "permissions-and-the-sandbox", title: "Permissions and a sandbox", added: "Each call is checked before it runs, and the OS boundary holds even when the check is wrong.", fixes: ["Contained"], cost: "The sandbox breaks some honest tools, and remote side effects sit outside it." },
  { slug: "hooks-making-things-happen-every-time", title: "Hooks", added: "Your code runs before and after tools and when the agent tries to stop, so the tests must pass first.", fixes: ["Stops right", "Contained"], cost: "A buggy hook can trap the agent, so give it an escape." },
  { slug: "context-sessions-and-checkpoints", title: "Context, sessions, checkpoints", added: "The harness decides what the model sees, compacts near the limit and snapshots edited files.", fixes: ["Keeps context"], cost: "Compaction drops detail, and remote side effects cannot be rolled back." },
  { slug: "subagents", title: "Subagents", added: "A side task runs in its own fresh context and returns only a summary.", fixes: ["Keeps context"], cost: "Mostly tokens, and the parent sees only the summary." },
  { slug: "building-your-own-harness", title: "Your own harness", added: "Each part is a few hundred lines you can read and test.", fixes: [], cost: "Build it in this order: loop, tools, boundaries, hooks, context, sessions, subagents." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "user", x: -60, y: 280, label: "You", sub: "the task", since: 0 },
    { id: "model", x: 300, y: 40, label: "Model", sub: "text in, text out", since: 0 },
  ]
  if (k >= 1) b.push({ id: "loop", x: 300, y: 280, label: "Loop", sub: "call, act, repeat", since: 1 })
  if (k >= 2) b.push(
    { id: "exits", x: 300, y: 400, label: "Exits", sub: "4 ways to stop", since: 2 },
    { id: "log", x: 160, y: 400, label: k >= 6 ? "Session log" : "Event log", sub: k >= 6 ? "resume, replay" : "every call", since: 2 },
  )
  if (k >= 3) b.push({ id: "tools", x: 700, y: 280, label: "Tools", sub: "results capped", since: 3 })
  if (k >= 4) b.push({ id: "perms", x: 500, y: 280, label: "Permissions", sub: "ask, allow, deny", since: 4 })
  if (k >= 5) b.push(
    { id: "hooks", x: 500, y: 400, w: 150, label: "Hooks", sub: "before, after, on stop", since: 5 },
    { id: "tests", x: 700, y: 400, w: 140, label: "Tests", sub: "run by the stop hook", since: 5 },
  )
  if (k >= 6) b.push(
    { id: "context", x: 300, y: 160, label: "Context", sub: "rules, compaction", since: 6 },
    { id: "checkpoints", x: 700, y: 160, label: "Checkpoints", sub: "local files only", since: 6 },
  )
  if (k >= 7) b.push(
    { id: "sub", x: 880, y: 280, label: "Subagent", sub: "fresh context", since: 7 },
    { id: "model2", x: 880, y: 40, label: "Model", sub: "its own run", since: 7 },
  )
  return b
}

function frames(k: number): Frame[] {
  const f: Frame[] = []
  if (k >= 1) f.push({ id: "harness", x: 70, y: 104, w: 900, h: 346, label: "harness", since: 1 })
  if (k >= 4) f.push({ id: "sandbox", x: 628, y: 226, w: 144, h: 108, label: "sandbox", since: 4 })
  return f
}

function wires(k: number): Wire[] {
  if (k === 0) return [{ a: "user", b: "model" }]
  const w: Wire[] = [{ a: "user", b: "loop" }]
  if (k >= 6) w.push({ a: "loop", b: "context" }, { a: "context", b: "model" }, { a: "tools", b: "checkpoints" })
  else w.push({ a: "loop", b: "model" })
  if (k >= 2) w.push({ a: "loop", b: "exits" }, { a: "loop", b: "log" })
  if (k >= 4) w.push({ a: "loop", b: "perms" }, { a: "perms", b: "tools" })
  else if (k >= 3) w.push({ a: "loop", b: "tools" })
  if (k >= 5) w.push({ a: "loop", b: "hooks" }, { a: "hooks", b: "tests" })
  if (k >= 7) w.push({ a: "tools", b: "sub" }, { a: "sub", b: "model2" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Acts", "Stops right", "Contained", "Keeps context"],
  pressuresLabel: "What the harness gives the model",
  section: sectionLookup("agents", "harness", sections.harness),
  boxes, frames, wires,
  bounds: { x: -140, y: -10, width: 1130, height: 480 },
  navLabel: "Harness steps",
}

export function HarnessScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
