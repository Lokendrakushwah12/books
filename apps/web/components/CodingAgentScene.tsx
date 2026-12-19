"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/agents/sections.json"

const STEPS: Step[] = [
  { slug: "requirements-and-the-numbers", title: "Issue in, diff out", added: "A developer hands over an issue and a repo. The agent must return a diff that passes the project's checks, including a test that fails without the fix.", fixes: [], cost: "Issue text is often vague, and hour-scale tasks succeed only about half the time." },
  { slug: "the-loop-and-the-tools", title: "Loop and four tools", added: "A loop gathers context, acts and verifies. Four tools search, read a slice, replace one exact snippet and run commands.", fixes: ["Edits code"], cost: "One thread is slower on big changes, and one window has to hold the whole task." },
  { slug: "context-and-memory", title: "Context and repo state", added: "A short instructions file loads first, code is fetched by search, and the window compacts when full. Git, a progress file and a JSON task list carry state across sessions.", fixes: ["Remembers"], cost: "Every line of the file is paid for on every task, and compaction can drop early instructions." },
  { slug: "deep-dive-making-it-check-its-own-work", title: "A stop gate", added: "A stop hook sends the agent back to work until typecheck, tests and a new failing test all pass.", fixes: ["Proves done"], cost: "Slow suites stretch every task, and a narrow suite lets a wrong fix through as green." },
  { slug: "deep-dive-long-tasks-across-sessions", title: "One feature per session", added: "An initializer runs once and writes the setup, progress file and a list of over 200 failing features. Each later session does one feature, tests it and commits.", fixes: ["Remembers"], cost: "Every session starts by rereading the files and running a test before new work." },
  { slug: "evals-and-safety", title: "Sandbox and evals", added: "Tools run in a sandbox that can only write the workspace, remote effects need permission, and an eval reruns 20 to 50 closed issues against hidden tests.", fixes: ["Contained"], cost: "With 20 tasks the interval is wide, so only large regressions show up." },
  { slug: "what-i-d-build-first", title: "Build order", added: "Sandbox first, then four tools, the plain loop, the instructions file, the stop gate and a nightly eval of 20 past issues.", fixes: [], cost: "Subagents, the multi-session harness and cheaper models wait until transcripts show the need." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "dev", x: 0, y: 240, label: "Developer", sub: "issue + repo", since: 0 },
    { id: "model", x: 220, y: 40, label: "Model", since: 0 },
    { id: "diff", x: 620, y: 360, label: "Diff", sub: "passes checks", since: 0 },
  ]
  if (k >= 1) b.push(
    { id: "loop", x: 220, y: 240, w: 150, label: "Loop", sub: k >= 4 ? "one feature a run" : "gather, act, verify", since: 1 },
    { id: "tools", x: 420, y: 240, label: "Tools", sub: "search, edit, run", since: 1 },
    { id: "repo", x: 620, y: 240, label: "Repo", sub: "checked out", since: 1 },
  )
  if (k >= 2) b.push(
    { id: "instr", x: 0, y: 140, w: 140, label: "Instructions", sub: "CLAUDE.md", since: 2 },
    { id: "context", x: 220, y: 140, w: 150, label: "Context", sub: "compacts when full", since: 2 },
    { id: "progress", x: 820, y: 140, w: 140, label: "Progress file", sub: "updated per session", since: 2 },
    { id: "features", x: 820, y: 240, w: 140, label: "Task list", sub: "JSON, pass flags", since: 2 },
    { id: "git", x: 820, y: 340, w: 140, label: "Git history", sub: "what and why", since: 2 },
  )
  if (k >= 3) b.push(
    { id: "hook", x: 220, y: 360, w: 150, label: "Stop hook", sub: "blocks until green", since: 3 },
    { id: "checks", x: 420, y: 360, label: "Checks", sub: "types, tests, e2e", since: 3 },
  )
  if (k >= 4) b.push({ id: "init", x: 820, y: 40, label: "Initializer", sub: "runs once", since: 4 })
  if (k >= 5) b.push(
    { id: "perms", x: 420, y: 140, label: "Permissions", sub: "remote effects", since: 5 },
    { id: "remote", x: 420, y: 40, w: 140, label: "Remote", sub: "db, API, deploy", since: 5 },
    { id: "eval", x: 620, y: 460, label: "Eval", sub: "closed issues", since: 5 },
  )
  return b
}

function frames(k: number): Frame[] {
  const f: Frame[] = []
  if (k >= 2) f.push({ id: "state", x: 740, y: 80, w: 160, h: 298, label: "in the repo", since: 2 })
  if (k >= 5) f.push({ id: "sandbox", x: 340, y: 186, w: 360, h: 104, label: "sandbox", since: 5 })
  return f
}

function wires(k: number): Wire[] {
  if (k === 0) return [{ a: "dev", b: "model" }, { a: "model", b: "diff" }]
  const w: Wire[] = [{ a: "dev", b: "loop" }, { a: "loop", b: "tools" }, { a: "tools", b: "repo" }, { a: "repo", b: "diff" }]
  if (k >= 2) w.push({ a: "loop", b: "context" }, { a: "context", b: "model" }, { a: "instr", b: "context" }, { a: "repo", b: "features" })
  else w.push({ a: "loop", b: "model" })
  if (k >= 3) w.push({ a: "loop", b: "hook" }, { a: "hook", b: "checks" }, { a: "checks", b: "diff" })
  if (k >= 4) w.push({ a: "init", b: "progress" })
  if (k >= 5) w.push({ a: "tools", b: "perms" }, { a: "perms", b: "remote" }, { a: "diff", b: "eval" })
  return w
}

const FOCUS: Record<number, string[]> = {
  4: ["loop", "progress", "features", "git"],
  6: ["tools", "loop", "instr", "hook", "checks", "eval"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Edits code", "Remembers", "Proves done", "Contained"],
  pressuresLabel: "What each step gives the coding agent",
  section: sectionLookup("agents", "coding-agent", sections["coding-agent"]),
  boxes, frames, wires,
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -130, y: -20, width: 1100, height: 540 },
  navLabel: "Coding agent steps",
  minWidth: 800,
}

export function CodingAgentScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
