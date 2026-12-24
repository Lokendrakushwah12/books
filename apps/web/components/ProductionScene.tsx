"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/agents/sections.json"

const STEPS: Step[] = [
  { slug: "what-changes-after-launch", title: "It's live", added: "Real people send requests your evals never had. The agent calls a model and tools, and nobody is watching.", fixes: [], cost: "You learn about a problem when somebody complains." },
  { slug: "record-every-run", title: "Traces", added: "Every run leaves a record: each model call and tool call, with its time, tokens, result and version.", fixes: ["See it"], cost: "Traces of real people are private data." },
  { slug: "what-not-to-record", title: "Clean first", added: "A step in front of the store removes secrets and keeps the words apart from the shape of the run.", fixes: ["Private"], cost: "Some failures can't be explained without the words." },
  { slug: "replay-a-bad-run", title: "Replay", added: "A bad run starts again from just before its mistake, with recorded tool results. The cause becomes a new eval task.", fixes: ["See it"], cost: "The recording ends where the agent does something new." },
  { slug: "release-the-whole-bundle", title: "One release", added: "Model, prompt, tools, index and code ship together under one version number, and going back is one step.", fixes: ["Undo it"], cost: "Even a one-word prompt fix goes through the pipeline." },
  { slug: "let-a-few-users-go-first", title: "Canary", added: "A small share of users get the new version, and the two are compared side by side.", fixes: ["Undo it"], cost: "Moderate problems take days to show." },
  { slug: "a-few-numbers-worth-watching", title: "Five numbers", added: "Success, cost per solved task, slow runs, steps and handovers, split by release.", fixes: ["See it"], cost: "They say that something is wrong, not what." },
  { slug: "survive-a-bad-day", title: "Limits", added: "Deadlines, capped retries, fair shares and a fallback sit between the agent and everything it calls.", fixes: ["Stays up"], cost: "On a bad day some requests get a weaker answer, or a person." },
  { slug: "show-people-what-is-happening", title: "Honest progress", added: "People see each real step as it happens, and can stop the run.", fixes: ["Stays up"], cost: "Words shown before a check can't be taken back." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "user", x: 0, y: 200, label: "Users", sub: "real requests", since: 0 },
    { id: "agent", x: 380, y: 200, label: k >= 5 ? "Old version" : "Agent", sub: k >= 5 ? "most users" : "the loop", since: 0 },
    { id: "deps", x: 760, y: 200, w: 140, label: "Model and tools", sub: "other services", since: 0 },
  ]
  if (k >= 1) b.push({ id: "traces", x: 380, y: 440, label: "Traces", sub: k >= 2 ? "shape, then words" : "every step", w: 140, since: 1 })
  if (k >= 2) b.push({ id: "clean", x: 380, y: 320, label: "Cleaner", sub: "masks secrets", since: 2 })
  if (k >= 3) b.push(
    { id: "replay", x: 580, y: 440, label: "Replay", sub: "recorded results", since: 3 },
    { id: "evals", x: 760, y: 440, w: 140, label: "Eval tasks", sub: "from real failures", since: 3 },
  )
  if (k >= 4) b.push({ id: "release", x: 380, y: 0, label: "Release", sub: "one version id", since: 4 })
  if (k >= 5) b.push(
    { id: "router", x: 190, y: 200, label: "Router", sub: "5% to the new", since: 5 },
    { id: "next", x: 380, y: 100, label: "New version", sub: "a few users", since: 5 },
  )
  if (k >= 6) b.push({ id: "numbers", x: 190, y: 440, label: "Five numbers", sub: "by release", since: 6 })
  if (k >= 7) b.push({ id: "limits", x: 580, y: 200, w: 140, label: "Limits", sub: "deadline, retries", since: 7 })
  if (k >= 8) b.push({ id: "progress", x: 190, y: 320, label: "Progress", sub: "each real step", since: 8 })
  return b
}

const frames = (k: number): Frame[] => k >= 5 ? [{ id: "both", x: 306, y: 34, w: 148, h: 200, label: "traced", since: 5 }] : []

function wires(k: number): Wire[] {
  const w: Wire[] = k >= 5 ? [{ a: "user", b: "router" }, { a: "router", b: "agent" }, { a: "router", b: "next" }] : [{ a: "user", b: "agent" }]
  const to = k >= 7 ? "limits" : "deps"
  w.push({ a: "agent", b: to })
  if (k >= 5) w.push({ a: "next", b: to })
  if (k >= 7) w.push({ a: "limits", b: "deps" })
  if (k >= 2) w.push({ a: "agent", b: "clean" }, { a: "clean", b: "traces" })
  else if (k >= 1) w.push({ a: "agent", b: "traces" })
  if (k >= 3) w.push({ a: "traces", b: "replay" }, { a: "replay", b: "evals" })
  if (k >= 4) w.push({ a: "release", b: k >= 5 ? "next" : "agent" })
  if (k >= 6) w.push({ a: "traces", b: "numbers" })
  if (k >= 8) w.push({ a: "agent", b: "progress" }, { a: "progress", b: "user" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["See it", "Private", "Undo it", "Stays up"],
  pressuresLabel: "What each step gives a live agent",
  section: sectionLookup("agents", "production", sections.production),
  boxes, frames, wires,
  bounds: { x: -80, y: -50, width: 930, height: 540 },
  navLabel: "Production steps",
  minWidth: 760,
}

export function ProductionScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
