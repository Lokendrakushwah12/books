"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "requirements", title: "The job", added: "People publish posts and read posts from friends, newest first. Up to 5,000 friends each, 10 M daily users.", fixes: [], cost: "Every feed is a join of posts with who follows whom." },
  { slug: "apis", title: "Two endpoints", added: "Web servers take POST /v1/me/feed to publish and GET /v1/me/feed to read, each with an auth token.", fixes: [], cost: "Nothing behind them decides when the join happens." },
  { slug: "two-flows", title: "Two flows", added: "Publishing writes the post to cache and DB, then fans out its ID to friends' feeds. Reading fetches the IDs and hydrates them into posts.", fixes: ["Fast reads"], cost: "Two paths that must agree on what a feed holds." },
  { slug: "fan-out-the-central-decision", title: "Push or pull", added: "Push post IDs at write time for most users. Celebrity posts are pulled at read time and merged in.", fixes: ["Celebrities"], cost: "A celebrity's key still lands on one server, so it needs its own cache." },
  { slug: "fan-out-service-step-by-step", title: "Fan-out service", added: "The graph DB gives friend IDs, muted friends are filtered out, and a queue feeds workers that append IDs to each friend's feed cache.", fixes: ["Decoupled", "Small cache"], cost: "The cache keeps only the latest N IDs, so old entries come from the DB." },
  { slug: "reading-the-feed", title: "Reading the feed", added: "A load balancer, then the feed service gets IDs and hydrates them from post and user caches. Media comes from the CDN.", fixes: ["Fast reads"], cost: "One feed load touches several caches." },
  { slug: "cache-layers", title: "Cache layers", added: "Separate caches for feeds, content, the social graph, actions and counters, with hot posts in their own cache.", fixes: ["Small cache"], cost: "Five caches, each with its own eviction and invalidation." },
  { slug: "wrap-up", title: "Wrap-up", added: "Stateless web tier, queues between parts, and monitoring of QPS and feed-refresh latency.", fixes: ["Decoupled"], cost: "The database still has to scale with replicas and sharding." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "poster", x: 0, y: 150, label: "Poster", sub: "publishes", since: 0 },
    { id: "reader", x: 0, y: 370, label: "Reader", sub: "opens feed", since: 0 },
  ]
  if (k >= 1) b.push({ id: "web", x: 360, y: 260, w: 130, label: "Web servers", sub: k >= 7 ? "stateless" : "POST, GET /feed", since: 1 })
  if (k >= 2) b.push(
    { id: "posts", x: 540, y: 260, label: "Posts", sub: k >= 6 ? "+ hot cache" : "cache + DB", since: 2 },
    { id: "fanout", x: 540, y: 150, w: 140, label: "Fan-out service", sub: k === 3 ? "push, pull stars" : k >= 4 ? "drops muted" : "push post IDs", since: 2 },
    { id: "feedsvc", x: 540, y: 370, w: 140, label: "Feed service", sub: "IDs, then hydrate", since: 2 },
    { id: "feed", x: 900, y: 280, w: 140, label: "News feed cache", sub: k >= 4 ? "IDs only, last N" : "post IDs", since: 2 },
  )
  if (k >= 4) b.push(
    { id: "graph", x: 540, y: 40, label: "Graph DB", sub: "friend IDs", since: 4 },
    { id: "queue", x: 720, y: 150, w: 130, label: "Message queue", sub: "friends + post ID", since: 4 },
    { id: "workers", x: 900, y: 150, w: 140, label: "Fan-out workers", sub: "append IDs", since: 4 },
  )
  if (k >= 5) b.push(
    { id: "lb", x: 180, y: 260, label: "Load balancer", sub: "spreads requests", since: 5 },
    { id: "user", x: 900, y: 370, label: "User cache", sub: "names, avatars", since: 5 },
    { id: "cdn", x: 0, y: 480, label: "CDN", sub: "images, video", since: 5 },
  )
  if (k >= 6) b.push(
    { id: "action", x: 900, y: 460, label: "Action cache", sub: "liked, replied", since: 6 },
    { id: "counters", x: 900, y: 550, label: "Counters", sub: "likes, replies", since: 6 },
  )
  if (k >= 7) b.push({ id: "monitor", x: 540, y: -30, w: 440, pill: true, label: "Monitor QPS and feed-refresh latency", since: 7 })
  return b
}

const frames = (): Frame[] => []

function wires(k: number): Wire[] {
  if (k === 0) return []
  const w: Wire[] = k >= 5
    ? [{ a: "poster", b: "lb" }, { a: "reader", b: "lb" }, { a: "lb", b: "web" }, { a: "reader", b: "cdn" }]
    : [{ a: "poster", b: "web" }, { a: "reader", b: "web" }]
  if (k < 2) return w
  w.push(
    { a: "web", b: "posts" }, { a: "web", b: "fanout" }, { a: "web", b: "feedsvc" },
    { a: "feedsvc", b: "posts" }, { a: "feedsvc", b: "bus2" }, { a: "bus2", b: "bus1" }, { a: "bus1", b: "feed" },
  )
  if (k < 4) w.push({ a: "fanout", b: "feed" })
  else w.push({ a: "fanout", b: "graph" }, { a: "fanout", b: "queue" }, { a: "queue", b: "workers" }, { a: "workers", b: "feed" })
  if (k >= 5) w.push({ a: "bus2", b: "user" })
  if (k >= 6) w.push({ a: "bus2", b: "bus3" }, { a: "bus3", b: "action" }, { a: "bus3", b: "bus4" }, { a: "bus4", b: "counters" })
  return w
}

const FOCUS: Record<number, string[]> = {
  2: ["poster-web", "reader-web"],
  3: ["fanout", "fanout-feed", "posts", "feedsvc-posts"],
  5: ["reader-lb", "lb-web", "web-feedsvc", "feedsvc", "feedsvc-bus2", "bus2-bus1", "bus1-feed", "feedsvc-posts"],
  6: ["feed", "posts", "user", "graph"],
  7: ["web", "queue"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Fast reads", "Celebrities", "Decoupled", "Small cache"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "news-feed", sections["news-feed"]),
  boxes, frames, wires,
  bus: { bus1: { x: 800, y: 280 }, bus2: { x: 800, y: 370 }, bus3: { x: 800, y: 460 }, bus4: { x: 800, y: 550 } },
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -120, y: -76, width: 1150, height: 680 },
  navLabel: "News feed design steps",
  minWidth: 820,
}

export function FeedScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
