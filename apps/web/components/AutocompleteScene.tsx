"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "requirements-and-numbers", title: "The job", added: "Show the top 5 past queries that start with what the user typed, in about 100 ms. About 24,000 requests a second, 48,000 at peak.", fixes: [], cost: "One request for every character typed." },
  { slug: "two-services", title: "Two services", added: "A query service returns the top 5 for a prefix. Data gathering counts queries and can run offline. A first try is a SQL LIKE query.", fixes: ["Offline build"], cost: "The SQL table is far too slow at scale." },
  { slug: "the-trie", title: "The trie", added: "A prefix tree replaces the table. Prefixes are capped near 50 characters and every node keeps its own top 5, so a lookup is O(1).", fixes: ["Fast lookup"], cost: "Much more memory, and a frequency change ripples up to the root." },
  { slug: "data-gathering-done-offline", title: "Build it offline", added: "Analytics logs, aggregators and workers build a fresh trie on a schedule. It lives in a trie DB and loads into an in-memory trie cache.", fixes: ["Offline build"], cost: "Suggestions are only as fresh as the last build." },
  { slug: "query-service", title: "Query service", added: "A load balancer and API servers read the trie cache, filling it from the trie DB on a miss. Browsers cache each prefix for an hour.", fixes: ["Fast lookup"], cost: "Logging only 1 in N queries saves work but loses detail." },
  { slug: "trie-operations", title: "Trie operations", added: "The whole trie is replaced weekly. A filter in front of the cache removes hateful, violent or dangerous suggestions at once.", fixes: ["Clean results"], cost: "Filtered entries stay in the trie until the next rebuild." },
  { slug: "scaling-storage", title: "Shard the trie", added: "A shard map manager splits the trie into ranges of roughly equal size, from past query data.", fixes: ["Scales out"], cost: "Splitting by first letter would be uneven, so the map needs upkeep." },
  { slug: "wrap-up", title: "Wrap-up", added: "Per-country tries from local CDNs, and stream processing to catch trending queries.", fixes: ["Scales out"], cost: "A weekly rebuild alone misses breaking news." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [{ id: "user", x: 0, y: 200, label: "User", sub: k >= 4 ? "AJAX, 1 h cache" : "types a prefix", since: 0 }]
  if (k >= 1) b.push(
    { id: "qs", x: 360, y: 120, label: k >= 4 ? "API servers" : "Query service", sub: "prefix → top 5", since: 1 },
    { id: "dg", x: 360, y: 340, w: 130, label: k >= 3 ? "Aggregators" : "Data gathering", sub: k >= 3 ? "per time window" : "counts queries", since: 1 },
    { id: "trie", x: 720, y: 120, label: k >= 3 ? "Trie cache" : k === 2 ? "Trie" : "SQL table", sub: k >= 3 ? "in memory" : k === 2 ? "top 5 per node" : "LIKE 'prefix%'", since: k >= 2 ? 2 : 1 },
  )
  if (k >= 3) b.push(
    { id: "logs", x: 180, y: 340, w: 130, label: "Analytics logs", sub: k >= 4 ? "1 in N queries" : "every query", since: 3 },
    { id: "workers", x: 540, y: 340, label: "Workers", sub: k >= 5 ? "weekly rebuild" : "build the trie", since: 3 },
    { id: "triedb", x: 720, y: 230, label: "Trie DB", sub: k >= 6 ? "sharded ranges" : "snapshot or KV", since: 3 },
  )
  if (k >= 4) b.push({ id: "lb", x: 180, y: 120, label: "Load balancer", since: 4 })
  if (k >= 5) b.push({ id: "filter", x: 540, y: 120, label: "Filter", sub: "drops bad ones", since: 5 })
  if (k >= 6) b.push({ id: "shards", x: 900, y: 230, label: "Shard map", sub: "balanced ranges", since: 6 })
  if (k >= 7) b.push(
    { id: "cdn", x: 0, y: 70, label: "CDN", sub: "per-country tries", w: 130, since: 7 },
    { id: "stream", x: 360, y: 450, label: "Streaming", sub: "Kafka, Flink", since: 7 },
  )
  return b
}

function frames(k: number): Frame[] {
  return k < 3 ? [] : [{ id: "offline", x: 100, y: 284, w: 530, h: 90, label: "offline", since: 3 }]
}

function wires(k: number): Wire[] {
  if (k === 0) return []
  const w: Wire[] = []
  if (k < 3) return [{ a: "user", b: "qs" }, { a: "user", b: "dg" }, { a: "qs", b: "trie" }, { a: "dg", b: "trie" }]
  w.push({ a: "user", b: "logs" }, { a: "logs", b: "dg" }, { a: "dg", b: "workers" }, { a: "workers", b: "triedb" }, { a: "triedb", b: "trie" })
  if (k < 4) w.push({ a: "user", b: "qs" })
  else w.push({ a: "user", b: "lb" }, { a: "lb", b: "qs" })
  if (k < 5) w.push({ a: "qs", b: "trie" })
  else w.push({ a: "qs", b: "filter" }, { a: "filter", b: "trie" })
  if (k >= 6) w.push({ a: "shards", b: "triedb" })
  if (k >= 7) w.push({ a: "user", b: "cdn" }, { a: "logs", b: "stream" }, { a: "stream", b: "workers" })
  return w
}

const FOCUS: Record<number, string[]> = {
  4: ["user-lb", "lb-qs", "qs-trie", "trie", "triedb-trie"],
  5: ["workers", "trie"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Fast lookup", "Offline build", "Clean results", "Scales out"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "autocomplete", sections.autocomplete),
  boxes, frames, wires,
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -125, y: 16, width: 1145, height: 488 },
  navLabel: "Autocomplete design steps",
  minWidth: 820,
}

export function AutocompleteScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
