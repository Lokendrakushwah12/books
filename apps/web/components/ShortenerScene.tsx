"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "requirements-and-numbers", title: "100 M a day", added: "A client, the web servers and a database. 100 M new URLs a day is about 1,160 writes/s and 11,600 reads/s, and 36.5 TB over 10 years.", fixes: [], cost: "Read-heavy, tiny records, and an enormous count of them." },
  { slug: "api", title: "Two endpoints", added: "POST /api/v1/data/shorten returns a short URL. GET /api/v1/{shortUrl} redirects to the long URL.", fixes: [], cost: "Codes can never be updated or deleted." },
  { slug: "301-vs-302", title: "301 or 302", added: "The redirect status. The browser caches a 301; a 302 sends every click back to your server.", fixes: ["Measurable"], cost: "A 302 costs server load; a 301 loses click counts." },
  { slug: "how-long-must-the-code-be", title: "Seven characters", added: "62 characters per position, and 62⁷ is about 3.5 trillion, enough for 365 B records.", fixes: ["Short"], cost: "Six characters give about 56.8 billion, too few." },
  { slug: "two-ways-to-make-the-code", title: "Base 62 of an ID", added: "An ID generator hands out unique numbers and each becomes base 62, so 11157 becomes 2TX. Hashing plus a collision check is the other way.", fixes: ["Unique"], cost: "Codes grow with the ID and are guessable, and the ID generator must be distributed." },
  { slug: "shortening-flow-base-62", title: "Shortening flow", added: "A long URL already in the DB gets its existing code. Otherwise a new ID is turned into base 62 and (id, shortCode, longUrl) is stored.", fixes: [], cost: "Every new URL first costs a DB lookup." },
  { slug: "redirect-flow", title: "Redirect flow", added: "A load balancer and a cache join. A hit redirects at once, a miss reads the DB and fills the cache, an unknown code gets 404.", fixes: ["Fast"], cost: "A miss costs a DB read before the redirect." },
  { slug: "wrap-up", title: "Wrap-up", added: "Creation is rate-limited, the web tier is stateless, the DB is replicated and sharded by short code, and clicks go to a queue.", fixes: ["Measurable"], cost: "If a link grants access, its code must be random enough not to guess." },
]

function boxes(k: number): Box[] {
  const web = ["11,600 reads/s", "POST and GET", "302: every click", "7-char codes", "11157 → 2TX", "new ID → base 62", "redirect", "stateless"][k]
  const db = k >= 7 ? "replicas, shards" : k === 3 ? "62⁷ ≈ 3.5 trillion" : k >= 4 ? "id, code, long URL" : "365 B records"
  const b: Box[] = [
    { id: "client", x: 0, y: 200, label: "Client", sub: k === 2 ? "302 not cached" : "browser", since: 0 },
    { id: "web", x: 400, y: 200, w: 140, label: "Web servers", sub: web, since: 0 },
    { id: "db", x: 620, y: 280, w: 140, label: "Database", sub: db, since: 0 },
  ]
  if (k >= 4) b.push({ id: "id", x: 400, y: 70, label: "ID generator", sub: "unique numbers", since: 4 })
  if (k >= 6) b.push(
    { id: "lb", x: 200, y: 200, label: "Load balancer", sub: k >= 7 ? "+ rate limit" : "spreads load", since: 6 },
    { id: "cache", x: 620, y: 120, w: 140, label: "Cache", sub: "code → long URL", since: 6 },
  )
  if (k >= 7) b.push({ id: "queue", x: 400, y: 330, label: "Click queue", sub: "analytics", since: 7 })
  return b
}

const frames = (): Frame[] => []

function wires(k: number): Wire[] {
  const w: Wire[] = k >= 6 ? [{ a: "client", b: "lb" }, { a: "lb", b: "web" }, { a: "web", b: "cache" }] : [{ a: "client", b: "web" }]
  w.push({ a: "web", b: "db" })
  if (k >= 4) w.push({ a: "web", b: "id" })
  if (k >= 7) w.push({ a: "web", b: "queue" })
  return w
}

const FOCUS: Record<number, string[]> = {
  1: ["web", "client-web"],
  2: ["client", "web", "client-web"],
  3: ["db"],
  5: ["client-web", "web-id", "web-db"],
  6: ["client-lb", "lb-web", "web-cache", "web-db"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Short", "Unique", "Fast", "Measurable"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "url-shortener", sections["url-shortener"]),
  boxes, frames, wires,
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -120, y: 16, width: 870, height: 368 },
  navLabel: "URL shortener design steps",
  minWidth: 700,
}

export function ShortenerScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
