"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/security/sections.json"

const STEPS: Step[] = [
  { slug: "requirements", title: "A laptop and production", added: "40 engineers, 30 deploys a day. Whoever controls the path between them controls production.", fixes: [], cost: "If the safe path is slow, people will build an unsafe one." },
  { slug: "who-can-change-the-code", title: "One other person", added: "The main branch accepts a change only with approval from someone who didn't write it.", fixes: ["Stolen laptop"], cost: "Minutes of waiting, and two people on call at night." },
  { slug: "secrets-the-build-needs", title: "No keys to steal", added: "Tests run without secrets. Only the release job gets a pass, for one job and 15 minutes.", fixes: ["Leaked secret"], cost: "An outside service that only takes fixed keys still needs a secrets store." },
  { slug: "what-you-pull-in", title: "900 strangers", added: "A lockfile pins exact versions, a mirror holds what you accepted, and new versions wait 7 days.", fixes: ["Poisoned package"], cost: "Waiting doesn't catch a patient attacker, and security fixes have to skip it." },
  { slug: "prove-what-you-shipped", title: "Signed and stored", added: "The build platform signs where a package came from. The store never overwrites one.", fixes: ["Swapped file"], cost: "A signature says who built it, not that the source is good." },
  { slug: "deploy-and-roll-back", title: "Only the gate deploys", added: "Production checks the signature and approval itself, then lets 2% of traffic try it first.", fixes: ["Stolen laptop", "Swapped file"], cost: "If the gate breaks, nothing ships." },
  { slug: "what-i-d-build-first", title: "Close the widest doors", added: "Protect the main branch and remove long-lived keys first. Proof comes after.", fixes: [], cost: "Two people who agree to cheat, and the build platform itself, remain." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "laptop", x: 0, y: 160, label: "Laptop", sub: "not trusted", since: 0 },
    { id: "prod", x: 1050, y: 160, label: "Production", sub: "2 million users", since: 0 },
  ]
  if (k >= 1) b.push(
    { id: "repo", x: 175, y: 160, label: "Repository", sub: "protected main", since: 1 },
    { id: "reviewer", x: 175, y: 40, label: "Reviewer", sub: "not the author", since: 1 },
  )
  if (k >= 2) b.push(
    { id: "release", x: 350, y: 160, label: "Release job", sub: "main branch only", since: 2 },
    { id: "issuer", x: 350, y: 40, label: "Pass issuer", sub: "good for 15 min", since: 2 },
    { id: "test", x: 350, y: 280, label: "Test job", sub: "no secrets", since: 2 },
  )
  if (k >= 3) b.push(
    { id: "lock", x: 175, y: 280, label: "Lockfile", sub: "exact versions", since: 3 },
    { id: "mirror", x: 350, y: 390, label: "Package mirror", sub: "waits 7 days", since: 3 },
    { id: "inventory", x: 525, y: 390, label: "Inventory", sub: "do we use it?", since: 3 },
  )
  if (k >= 4) b.push(
    { id: "store", x: 525, y: 160, label: "Package store", sub: "never overwrites", since: 4 },
    { id: "signer", x: 525, y: 40, label: "Signer", sub: "where it's from", since: 4 },
  )
  if (k >= 5) b.push(
    { id: "gate", x: 700, y: 160, label: "Deploy gate", sub: "checks, then pulls", w: 130, since: 5 },
    { id: "canary", x: 880, y: 160, label: "Canary", sub: "2% for 10 min", since: 5 },
    { id: "log", x: 700, y: 280, label: "Deploy log", sub: "can't be edited", since: 5 },
  )
  return b
}

function frames(_k: number): Frame[] {
  return []
}

function wires(k: number): Wire[] {
  const path = ["laptop", ...(k >= 1 ? ["repo"] : []), ...(k >= 2 ? ["release"] : []), ...(k >= 4 ? ["store"] : []), ...(k >= 5 ? ["gate", "canary"] : []), "prod"]
  const w: Wire[] = path.slice(1).map((b, i) => ({ a: path[i], b }))
  if (k >= 1) w.push({ a: "reviewer", b: "repo" })
  if (k >= 2) w.push({ a: "issuer", b: "release" }, { a: "repo", b: "test" })
  if (k >= 3) w.push({ a: "repo", b: "lock" }, { a: "mirror", b: "test" }, { a: "mirror", b: "inventory" })
  if (k >= 4) w.push({ a: "signer", b: "store" })
  if (k >= 5) w.push({ a: "gate", b: "log" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Stolen laptop", "Leaked secret", "Poisoned package", "Swapped file"],
  pressuresLabel: "What the pipeline stops",
  section: sectionLookup("security", "design-pipeline", sections["design-pipeline"]),
  boxes, frames, wires,
  bounds: { x: -80, y: 0, width: 1210, height: 430 },
  navLabel: "Pipeline steps",
  minWidth: 860,
  focus: (k) => (k === 6 ? ["repo", "reviewer", "release", "issuer"] : []),
}

export function PipelineScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
