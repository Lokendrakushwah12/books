"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "requirements-and-numbers", title: "A billion pages", added: "Seed URLs feed a crawler that downloads pages and stores them. 1 B pages a month is about 400 pages/s, and 30 PB over 5 years.", fixes: [], cost: "The web is huge, hostile, easy to overload and always changing." },
  { slug: "the-components", title: "The crawl loop", added: "Eleven parts form a loop: frontier, downloader with DNS, parser, content seen, extractor, URL filter and URL seen back to the frontier.", fixes: ["No repeats"], cost: "DNS is often a bottleneck, and about 30% of the web is duplicate pages." },
  { slug: "bfs-not-dfs", title: "BFS, not DFS", added: "The frontier is a FIFO queue, so the crawl goes wide instead of absurdly deep into one site.", fixes: [], cost: "Most links point to the same host, so plain BFS hammers it, and nothing gets priority." },
  { slug: "url-frontier", title: "A smarter frontier", added: "A prioritizer fills front queues by PageRank and traffic, and back queues hold one host each, downloaded one page at a time with a delay.", fixes: ["Polite"], cost: "Hundreds of millions of URLs won't fit in memory, so most sit on slow disk behind buffers." },
  { slug: "downloader", title: "Downloader", added: "robots.txt is fetched and cached per host, DNS gets a local cache refreshed by cron, and timeouts stay short.", fixes: ["Polite", "Scalable"], cost: "Many servers and threads must each own a part of the URL space." },
  { slug: "robustness", title: "Robustness", added: "Consistent hashing spreads load across downloaders, crawl state is saved, and one bad page never crashes the process.", fixes: ["Scalable", "Robust"], cost: "Every step has to validate its data." },
  { slug: "problematic-content", title: "Problem content", added: "Hashes catch redundant pages, the URL filter caps URL length and blacklists known spider traps, and ads and spam are filtered out.", fixes: ["Robust", "No repeats"], cost: "The trap blacklist is kept by hand." },
  { slug: "wrap-up-extras", title: "Extras", added: "A renderer runs JavaScript on the server so script-made links get crawled, and the stores are replicated and sharded.", fixes: [], cost: "Each extra is one more system to run." },
]

function boxes(k: number): Box[] {
  const dl = k === 0 ? "~400 pages/s" : k >= 5 ? "consistent hashing" : k >= 4 ? "short timeouts" : "fetches pages"
  const front = k === 2 ? "FIFO queue, BFS" : k >= 3 ? "queue per host" : "to download"
  const store = k >= 7 ? "replicas, shards" : k === 0 ? "30 PB, 5 years" : "memory and disk"
  const b: Box[] = [
    { id: "seeds", x: 0, y: 80, label: "Seed URLs", sub: "by topic, country", since: 0 },
    { id: "dl", x: 400, y: 80, w: 140, label: k === 0 ? "Crawler" : k >= 5 ? "Downloaders" : "Downloader", sub: dl, since: 0 },
    { id: "cstore", x: 1000, y: 80, label: "Content store", sub: store, since: 0 },
  ]
  if (k >= 1) b.push(
    { id: "front", x: 200, y: 80, label: "URL frontier", sub: front, since: 1 },
    { id: "dns", x: 400, y: -40, label: "DNS resolver", sub: k >= 4 ? "local cache, cron" : "URL → IP", since: 1 },
    { id: "parser", x: 600, y: 80, label: "Parser", sub: k === 5 ? "bad page, no crash" : k >= 6 ? "drops ads, spam" : "skips bad HTML", w: 130, since: 1 },
    { id: "cseen", x: 800, y: 80, label: "Content seen?", sub: k >= 6 ? "hash checks" : "compare hashes", since: 1 },
    { id: "extract", x: 800, y: 320, label: "URL extractor", sub: "links, absolute", since: 1 },
    { id: "filter", x: 600, y: 320, label: "URL filter", sub: k >= 6 ? "length cap, traps" : "drops bad links", since: 1 },
    { id: "useen", x: 400, y: 320, label: "URL seen?", sub: "Bloom filter", since: 1 },
    { id: "ustore", x: 200, y: 320, label: "URL store", sub: k >= 7 ? "replicas, shards" : "visited URLs", since: 1 },
  )
  if (k >= 3) b.push({ id: "prio", x: 200, y: -40, label: "Prioritizer", sub: "PageRank, traffic", since: 3 })
  if (k >= 4) b.push({ id: "robots", x: 600, y: -40, label: "robots.txt", sub: "cached per host", since: 4 })
  if (k >= 7) b.push({ id: "render", x: 600, y: 200, label: "Renderer", sub: "runs JavaScript", since: 7 })
  return b
}

const frames = (): Frame[] => []

function wires(k: number): Wire[] {
  if (k === 0) return [{ a: "seeds", b: "dl" }, { a: "dl", b: "cstore" }]
  const w: Wire[] = [
    { a: "seeds", b: "front" }, { a: "front", b: "dl" }, { a: "dl", b: "dns" }, { a: "dl", b: "parser" },
    { a: "parser", b: "cseen" }, { a: "cseen", b: "cstore" }, { a: "cseen", b: "extract" },
    { a: "extract", b: "filter" }, { a: "filter", b: "useen" }, { a: "useen", b: "ustore" }, { a: "useen", b: "front" },
  ]
  if (k >= 3) w.push({ a: "prio", b: "front" })
  if (k >= 4) w.push({ a: "dl", b: "robots" })
  if (k >= 7) w.push({ a: "parser", b: "render" }, { a: "render", b: "extract" })
  return w
}

const FOCUS: Record<number, string[]> = {
  2: ["front", "seeds-front", "front-dl", "useen-front"],
  5: ["dl", "parser", "front-dl"],
  6: ["cseen", "filter", "parser"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Scalable", "Polite", "Robust", "No repeats"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "web-crawler", sections["web-crawler"]),
  boxes, frames, wires,
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -120, y: -94, width: 1240, height: 468 },
  navLabel: "Web crawler design steps",
  minWidth: 880,
}

export function CrawlerScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
