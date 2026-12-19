"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/agents/sections.json"

const STEPS: Step[] = [
  { slug: "when-a-task-outlives-one-run", title: "One long run", added: "A task runs for hours across many context windows, with all of its state inside one process.", fixes: [], cost: "Each new session starts with no memory, so a crash costs the whole run." },
  { slug: "checkpoint-or-start-over", title: "Checkpoints", added: "Progress is saved every few steps, so a crash loses only the steps since the last save. In the figure's setting, about 646 expected steps drop to about 211.", fixes: ["Progress kept"], cost: "That math assumes saves are free and never fail." },
  { slug: "what-to-save", title: "What to save", added: "State moves out of the process: run state keyed by thread id, the repo with a progress file, a JSON feature list, and big outputs as files behind a reference.", fixes: ["Progress kept"], cost: "Anything left only in process memory is lost at the first crash." },
  { slug: "durability-modes-and-what-a-checkpoint-costs", title: "Durability modes", added: "Nothing new is added. Saves run sync before the next step, async in the background, or only on exit, and old checkpoints get pruned.", fixes: [], cost: "Sync is slowest, async can lose the last step, and exit can lose the whole run." },
  { slug: "side-effects-and-idempotency", title: "Idempotent side effects", added: "Each side effect carries a key built from the run and step id, and the intent is recorded before the call. A repeat after resume does nothing new.", fixes: ["Safe repeats"], cost: "Checkpoints cannot undo the world, so every outside call must be guarded." },
  { slug: "retries-and-failure-handling", title: "Retry policy", added: "Transient errors retry below the model with backoff and a cap. Tool errors go back to the model, and a stuck loop stops and escalates.", fixes: ["Retries right"], cost: "More retries do not help when the model is stuck." },
  { slug: "pausing-for-a-human", title: "Pause for a human", added: "A high-risk call is written into a checkpoint and the process ends. A person approves, edits or rejects it, and a new process carries on.", fixes: ["Human pause"], cost: "Runs stall for hours, and approvers rubber-stamp when asked too often." },
  { slug: "resuming-well", title: "Resume well", added: "A fresh session reads the git log, the progress file and the feature list, runs init.sh, then an end-to-end test before new work.", fixes: [], cost: "A checkpoint restores state, not understanding. If you never tested resume, you do not have it." },
]

const CKPT: Record<number, string> = { 1: "every 10 steps", 2: "by thread id", 3: "sync, async, exit" }

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "task", x: 0, y: 180, label: "Task", sub: "hours or days", since: 0 },
    { id: "run", x: 200, y: 180, w: 130, label: "Agent run", sub: k === 0 ? "state in memory" : k === 7 ? "fresh session" : "one process", since: 0 },
  ]
  if (k >= 1) b.push({ id: "ckpt", x: 420, y: 60, w: 130, label: "Checkpoints", sub: CKPT[k] ?? "after each effect", since: 1 })
  if (k >= 2) b.push(
    { id: "state", x: 660, y: 60, w: 140, label: "Run state", sub: "plan, results, ids", since: 2 },
    { id: "blobs", x: 860, y: 60, w: 140, label: "Files", sub: "big tool outputs", since: 2 },
    { id: "repo", x: 660, y: 140, w: 140, label: "Repo", sub: "git log, progress", since: 2 },
    { id: "feats", x: 660, y: 220, w: 140, label: "Feature list", sub: "JSON, passes field", since: 2 },
  )
  if (k >= 4) b.push(
    { id: "key", x: 420, y: 340, w: 150, label: "Idempotency key", sub: "run id + step id", since: 4 },
    { id: "api", x: 640, y: 340, w: 140, label: "Payment API", sub: "refund, email", since: 4 },
  )
  if (k >= 5) b.push({ id: "retry", x: 200, y: 340, label: "Retry policy", sub: "backoff, caps", since: 5 })
  if (k >= 6) b.push({ id: "human", x: 0, y: 60, w: 150, label: "Approver", sub: "approve, edit, no", since: 6 })
  if (k >= 7) b.push({ id: "start", x: 0, y: 340, w: 130, label: "Start routine", sub: "read, init, test", since: 7 })
  return b
}

function frames(k: number): Frame[] {
  const f: Frame[] = []
  if (k >= 2) f.push({ id: "out", x: 575, y: 10, w: 370, h: 250, label: "outside the process", since: 2 })
  if (k >= 4) f.push({ id: "world", x: 560, y: 280, w: 160, h: 90, label: "outside world", since: 4 })
  return f
}

function wires(k: number): Wire[] {
  const w: Wire[] = [{ a: "task", b: "run" }]
  if (k >= 1) w.push({ a: "run", b: "ckpt" })
  if (k >= 2) w.push({ a: "ckpt", b: "state" }, { a: "state", b: "blobs" }, { a: "run", b: "bus" }, { a: "bus", b: "repo" }, { a: "bus", b: "feats" })
  if (k >= 5) w.push({ a: "run", b: "retry" }, { a: "retry", b: "key" })
  else if (k >= 4) w.push({ a: "run", b: "key" })
  if (k >= 4) w.push({ a: "key", b: "api" })
  if (k >= 6) w.push({ a: "ckpt", b: "human" })
  if (k >= 7) w.push({ a: "start", b: "run" })
  return w
}

const FOCUS: Record<number, string[]> = {
  3: ["ckpt", "run-ckpt", "ckpt-state"],
  6: ["ckpt"],
  7: ["run-bus", "bus-repo", "bus-feats", "repo", "feats"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Progress kept", "Safe repeats", "Retries right", "Human pause"],
  pressuresLabel: "What each step adds to a long run",
  section: sectionLookup("agents", "long-running", sections["long-running"]),
  boxes, frames, wires,
  bus: { bus: { x: 540, y: 180 } },
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -140, y: -20, width: 1150, height: 415 },
  navLabel: "Long-running agent steps",
  minWidth: 820,
}

export function LongRunScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
