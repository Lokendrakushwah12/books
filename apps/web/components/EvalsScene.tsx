"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/agents/sections.json"

const STEPS: Step[] = [
  { slug: "why-agents-need-evals", title: "Guessing by hand", added: "A prompt change goes into an agent whose outcome differs from run to run. A few tries by hand tell you almost nothing.", fixes: [], cost: "Every change is a guess, and every regression is found by a user." },
  { slug: "building-the-task-suite", title: "A task suite", added: "A harness runs a few dozen real tasks, each with a success check. Capability tasks start low; regression tasks sit near 100%.", fixes: ["Real tasks"], cost: "Real tasks can be broken, so check the task before blaming the agent." },
  { slug: "graders-code-model-human", title: "Three graders", added: "Code, a model and people score each outcome. Use code wherever it can check success, and grade the end state, not the path.", fixes: ["Fair grading"], cost: "Code graders are brittle with free-form output, and model graders cost more and need calibration." },
  { slug: "llm-as-judge", title: "LLM as judge", added: "The model grader scores against a rubric, and a person labels 25 to 50 examples to calibrate it.", fixes: ["Fair grading"], cost: "Judges favour one position, longer answers and their own model family." },
  { slug: "read-the-transcripts", title: "Read the transcripts", added: "A person reads 30 to 50 failed transcripts, notes where each first went wrong, counts the categories and fixes the biggest.", fixes: ["Fair grading"], cost: "It takes reading time every week, and graders only find failures you thought to check." },
  { slug: "how-many-tasks-you-need", title: "Enough tasks", added: "A report puts a 95% interval next to each pass rate. At 70% on 50 tasks that is about 13 points either side.", fixes: ["Real signal"], cost: "Detecting a 5-point gain between two separate runs takes over 1,300 tasks per version." },
  { slug: "variance-trials-and-consistency", title: "Trials and variance", added: "Each task runs several times, and the report adds pass^k and counts clusters, not variants.", fixes: ["Real signal"], cost: "More trials multiply the run cost per task." },
  { slug: "evals-in-the-development-loop", title: "Wired into CI", added: "Every pull request runs the regression suite with code graders and blocks on any failure. The capability suite and judge run nightly.", fixes: ["Runs itself"], cost: "Each level catches more than the one below, at a higher cost, so the costly ones run less often." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "change", x: 360, y: 80, label: "Change", sub: "one prompt line", since: 0 },
    { id: "agent", x: 360, y: 200, label: "Agent", sub: "model + harness", since: 0 },
    { id: "outcome", x: 540, y: 200, label: "Outcome", sub: k === 0 ? "differs each run" : "end state", since: 0 },
  ]
  if (k >= 1) b.push(
    { id: "cap", x: 0, y: 150, label: "Capability", sub: "mostly fails", since: 1 },
    { id: "reg", x: 0, y: 250, label: "Regression", sub: "near 100%", since: 1 },
    { id: "harness", x: 180, y: 200, label: "Eval harness", sub: k >= 6 ? "k trials per task" : "runs trials", since: 1 },
  )
  if (k >= 2) b.push(
    { id: "code", x: 720, y: 100, w: 140, label: "Code", sub: "tests, end state", since: 2 },
    { id: "judge", x: 720, y: 200, w: 140, label: "Model", sub: k >= 3 ? "rubric, calibrated" : "open-ended output", since: 2 },
    { id: "human", x: 720, y: 300, w: 140, label: "Human", sub: k >= 4 ? "reads failures" : "reference", since: 2 },
  )
  if (k >= 4) b.push({ id: "transcripts", x: 540, y: 320, label: "Transcripts", sub: "every trial", since: 4 })
  if (k >= 5) b.push({ id: "report", x: 900, y: 200, w: 130, label: "Report", sub: k >= 6 ? "pass^k, clusters" : "rate ± interval", since: 5 })
  if (k >= 7) b.push({ id: "ci", x: 900, y: 320, w: 150, label: "CI gate", sub: "regressions, per PR", since: 7 })
  return b
}

function frames(k: number): Frame[] {
  const f: Frame[] = []
  if (k >= 1) f.push({ id: "suite", x: -80, y: 90, w: 160, h: 200, label: "task suite", since: 1 })
  if (k >= 2) f.push({ id: "graders", x: 640, y: 40, w: 160, h: 290, label: "graders", since: 2 })
  return f
}

function wires(k: number): Wire[] {
  const w: Wire[] = [{ a: "change", b: "agent" }, { a: "agent", b: "outcome" }]
  if (k >= 1) w.push({ a: "cap", b: "harness" }, { a: "reg", b: "harness" }, { a: "harness", b: "agent" })
  if (k >= 2) w.push({ a: "outcome", b: "bus" }, { a: "bus", b: "code" }, { a: "bus", b: "judge" }, { a: "bus", b: "human" })
  if (k >= 3) w.push({ a: "human", b: "judge" })
  if (k >= 4) w.push({ a: "agent", b: "transcripts" }, { a: "transcripts", b: "human" })
  if (k >= 5) w.push({ a: "code", b: "bus2" }, { a: "judge", b: "bus2" }, { a: "human", b: "bus2" }, { a: "bus2", b: "report" })
  if (k >= 7) w.push({ a: "report", b: "ci" })
  return w
}

const FOCUS: Record<number, string[]> = {
  3: ["judge", "human-judge"],
  6: ["harness", "harness-agent", "report"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Real tasks", "Fair grading", "Real signal", "Runs itself"],
  pressuresLabel: "What each step gives the eval",
  section: sectionLookup("agents", "evals", sections.evals),
  boxes, frames, wires,
  bus: { bus: { x: 630, y: 200 }, bus2: { x: 810, y: 200 } },
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -140, y: 10, width: 1180, height: 380 },
  navLabel: "Evals steps",
  minWidth: 880,
}

export function EvalsScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
