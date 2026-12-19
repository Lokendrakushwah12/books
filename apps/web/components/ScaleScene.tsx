"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "split-the-database-out", title: "One box", added: "Web app, database and cache share one server.", fixes: [], cost: "If that server dies, everything is down." },
  { slug: "split-the-database-out", title: "Split the database out", added: "The database moves to its own machine.", fixes: ["Load"], cost: "Every query now crosses the network." },
  { slug: "vertical-vs-horizontal-scaling", title: "Scale out", added: "A second web server joins the first.", fixes: ["Load"], cost: "Nothing sends traffic to it yet." },
  { slug: "load-balancer", title: "Load balancer", added: "A load balancer holds the one public IP and spreads requests.", fixes: ["Load", "Availability"], cost: "The balancer itself must run as a pair." },
  { slug: "database-replication", title: "Read replicas", added: "The database becomes one primary for writes and two replicas for reads.", fixes: ["Load", "Availability"], cost: "A read right after a write can be stale." },
  { slug: "cache", title: "Cache", added: "A cache answers hot reads before they reach the database.", fixes: ["Latency", "Load"], cost: "Cache and database can disagree for a while." },
  { slug: "cdn", title: "CDN", added: "A CDN serves static files from near the user.", fixes: ["Latency"], cost: "You pay per byte, and files need versioned names." },
  { slug: "stateless-web-tier", title: "Stateless web tier", added: "Sessions move to a shared store, so any server can take any request.", fixes: ["Load"], cost: "One more store that has to stay up." },
  { slug: "multiple-data-centers", title: "Multiple data centres", added: "GeoDNS sends users to the nearest of two data centres.", fixes: ["Availability", "Latency"], cost: "Regions sync late and can briefly disagree." },
  { slug: "message-queue", title: "Message queue", added: "Slow jobs go on a queue, and workers pick them up.", fixes: ["Load"], cost: "Work turns async, so you need retries and idempotency." },
  { slug: "logging-metrics-automation", title: "Logs, metrics, automation", added: "Logs, metrics and CI cover every tier.", fixes: [], cost: "More tooling, but you can see what broke." },
  { slug: "sharding-the-database", title: "Shard the database", added: "The data splits across four shards, each with its own replicas.", fixes: ["Data size"], cost: "Resharding, hot keys, and no cheap cross-shard joins." },
  { slug: "the-checklist", title: "Millions of users", added: "Every tier is redundant, and state lives in a few stores.", fixes: [], cost: "Each box is one more thing to run." },
]
function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "user", x: 0, y: 200, label: "Users", sub: "browser, app", since: 0 },
    { id: "dns", x: 0, y: 90, label: k >= 8 ? "GeoDNS" : "DNS", sub: "name → IP", since: k >= 8 ? 8 : 0 },
  ]
  if (k >= 10) b.push({ id: "logs", x: 488, y: -28, w: 520, pill: true, label: "Logs, metrics and CI, across every box", since: 10 })
  if (k === 0) return [...b, { id: "box", x: 380, y: 200, label: "One server", sub: "web, db, cache", since: 0 }]
  if (k >= 6) b.push({ id: "cdn", x: 0, y: 310, label: "CDN", sub: "static files", since: 6 })
  if (k >= 3) b.push({ id: "lb", x: 190, y: 200, label: "Load balancer", sub: "public IP", since: 3 })
  const webs = k >= 7 ? 3 : k >= 2 ? 2 : 1
  for (let i = 0; i < webs; i++) b.push({ id: `web${i}`, x: 380, y: 200 + (i - (webs - 1) / 2) * 72, label: `Web ${i + 1}`, sub: k >= 7 ? "stateless" : "app", since: [1, 2, 7][i] })
  if (k >= 5) b.push({ id: "cache", x: 580, y: 40, label: "Cache", sub: "hot reads", since: 5 })
  if (k >= 7) b.push({ id: "session", x: 580, y: 360, label: "Sessions", sub: "shared store", since: 7 })
  if (k >= 9) {
    b.push({ id: "queue", x: 380, y: 440, label: "Queue", sub: "slow jobs", since: 9 })
    b.push({ id: "workers", x: 580, y: 440, label: "Workers", sub: "resize, email", since: 9 })
  }
  if (k >= 11) for (let i = 0; i < 4; i++) b.push({ id: `shard${i}`, x: 780, y: 104 + i * 64, label: `Shard ${i}`, sub: "+ replicas", since: 11 })
  else if (k >= 4) b.push(
    { id: "db", x: 780, y: 120, label: "Primary", sub: "all writes", since: 4 },
    { id: "rep0", x: 780, y: 200, label: "Replica", sub: "reads", since: 4 },
    { id: "rep1", x: 780, y: 280, label: "Replica", sub: "reads", since: 4 },
  )
  else b.push({ id: "db", x: 780, y: 200, label: "Database", sub: "own machine", since: 1 })
  return b
}

function frames(k: number): Frame[] {
  return k < 8 ? [] : [
    { id: "dc2", x: 128, y: -2, w: 740, h: 484, since: 8, dim: true },
    { id: "dc", x: 118, y: -12, w: 740, h: 484, since: 8, label: "us-east, with eu-west behind it" },
  ]
}

function wires(k: number, ids: Set<string>): Wire[] {
  const w: Wire[] = [{ a: "user", b: "dns" }]
  if (k === 0) return [...w, { a: "user", b: "box" }]
  const webs = [...ids].filter((id) => id.startsWith("web"))
  if (ids.has("lb")) {
    w.push({ a: "user", b: "lb" })
    for (const web of webs) w.push({ a: "lb", b: web })
  } else w.push({ a: "user", b: "web0" })
  if (ids.has("cdn")) w.push({ a: "user", b: "cdn" })
  const from = webs.length > 1 ? "bus" : "web0"
  if (from === "bus") for (const web of webs) w.push({ a: web, b: "bus" })
  for (const id of ids) if (["db", "cache", "session", "queue"].includes(id) || /^(rep|shard)/.test(id)) w.push({ a: from, b: id })
  if (ids.has("workers")) w.push({ a: "queue", b: "workers" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Load", "Availability", "Latency", "Data size"],
  pressuresLabel: "The four pressures",
  section: sectionLookup("system-design", "scale", sections.scale),
  boxes, frames, wires,
  bus: { bus: { x: 490, y: 200 } },
  bounds: { x: -70, y: -50, width: 940, height: 530 },
  navLabel: "Scaling steps",
}

export function ScaleScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
