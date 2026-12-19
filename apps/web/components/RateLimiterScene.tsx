"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "requirements-to-pin-down", title: "Cap each client", added: "A client and the API. Over the limit, a request should get HTTP 429.", fixes: [], cost: "Without a cap, abuse, cost and one noisy client can starve the others." },
  { slug: "where-to-put-it", title: "Middleware in front", added: "A rate limiter sits in front of the API as middleware or in the API gateway, the usual answer.", fixes: ["Protected"], cost: "It runs on every request, so it must be fast." },
  { slug: "the-algorithms", title: "Pick an algorithm", added: "The limiter runs a token bucket: capacity sets the burst, refill rate sets the long-run average. It is the default for APIs.", fixes: ["Accurate"], cost: "No algorithm wins on burst, memory and accuracy at once. A fixed window lets 2x through at its edges." },
  { slug: "high-level-design", title: "Counters and rules", added: "Counters live in Redis with INCR and an expiry, workers load rules into a cache, and a rejected request gets 429 plus rate-limit headers.", fixes: ["Fast", "Clear errors"], cost: "A rejected request is dropped unless you queue it." },
  { slug: "distributed-problems", title: "Shared counters", added: "Several limiters share one central Redis and update counters atomically. Monitoring watches the 429 rate.", fixes: ["Accurate"], cost: "An extra network hop on every request, and Redis becomes critical: fail open if it is down." },
  { slug: "beyond-http", title: "Beyond HTTP", added: "Clients cache responses, avoid bursts, and retry a 429 with exponential backoff and jitter.", fixes: ["Protected"], cost: "A soft limit lets brief overruns through; only a hard limit never exceeds." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "client", x: 0, y: 200, label: "Client", sub: k >= 5 ? "backoff, jitter" : "sends requests", since: 0 },
    { id: "api", x: 460, y: 200, label: "API servers", sub: "the service", since: 0 },
  ]
  if (k >= 1) b.push({ id: "lim", x: 230, y: 200, label: k >= 4 ? "Rate limiters" : "Rate limiter", sub: k === 2 ? "token bucket" : k >= 4 ? "several, shared" : "middleware", since: 1 })
  if (k >= 3) b.push(
    { id: "rules", x: 230, y: 70, label: "Rules cache", sub: "5 logins/min/user", since: 3 },
    { id: "workers", x: 460, y: 70, label: "Workers", sub: "load rule files", since: 3 },
    { id: "redis", x: 230, y: 330, label: "Redis", sub: k >= 4 ? "central, atomic" : "INCR, EXPIRE", since: 3 },
    { id: "rej", x: 460, y: 330, w: 140, label: "Rejected", sub: "429, drop or queue", since: 3 },
  )
  if (k >= 4) b.push({ id: "mon", x: 460, y: 440, label: "Monitoring", sub: "429 rate", since: 4 })
  return b
}

const frames = (): Frame[] => []

function wires(k: number): Wire[] {
  if (k === 0) return [{ a: "client", b: "api" }]
  const w: Wire[] = [{ a: "client", b: "lim" }, { a: "lim", b: "api" }]
  if (k >= 3) w.push({ a: "workers", b: "rules" }, { a: "rules", b: "lim" }, { a: "lim", b: "redis" }, { a: "lim", b: "rej" })
  if (k >= 4) w.push({ a: "rej", b: "mon" })
  return w
}

const FOCUS: Record<number, string[]> = {
  2: ["lim"],
  4: ["lim", "redis", "lim-redis"],
  5: ["client", "client-lim", "lim-rej"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Protected", "Accurate", "Fast", "Clear errors"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "rate-limiter", sections["rate-limiter"]),
  boxes, frames, wires,
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -120, y: 16, width: 710, height: 478 },
  navLabel: "Rate limiter design steps",
  minWidth: 680,
}

export function RateLimiterScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
