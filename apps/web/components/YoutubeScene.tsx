"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "requirements-and-numbers", title: "The job", added: "Upload and watch on phone, web and TV. 5 M daily users, 150 TB of new video a day.", fixes: [], cost: "Serving it all from a CDN costs about $150,000 a day." },
  { slug: "high-level-lean-on-the-cloud", title: "Rent the hard parts", added: "A rented CDN stores and streams video. API servers handle everything else: feeds, upload URLs, metadata, auth.", fixes: [], cost: "The CDN bill is now the main enemy." },
  { slug: "upload-flow", title: "Upload flow", added: "The client uploads to original storage with a pre-signed URL. Transcoders encode it, and a completion queue and handler update the metadata.", fixes: ["Fast upload"], cost: "Many stages, and the API and upload paths run in parallel." },
  { slug: "streaming-flow", title: "Streaming flow", added: "The player streams small chunks over a protocol like MPEG-DASH or HLS, from the nearest CDN edge.", fixes: ["Plays anywhere"], cost: "Every resolution must exist for quality to switch mid-stream." },
  { slug: "transcoding", title: "Transcoding", added: "A preprocessor splits video into GOPs and builds a DAG of tasks. A scheduler and resource manager hand tasks to workers.", fixes: ["Plays anywhere"], cost: "Many parts, plus temporary storage that must be freed." },
  { slug: "optimizations", title: "Optimizations", added: "Parallel chunked uploads, queues between stages, and the long tail served from your own storage instead of the CDN.", fixes: ["Fast upload", "CDN cost"], cost: "Rare videos start slower, and traffic routing gets more complex." },
  { slug: "error-handling", title: "Error handling", added: "A failed transcode step retries a few times, a malformed video stops. API servers are stateless and a DB replica can be promoted.", fixes: ["Recovers"], cost: "Each component needs its own recovery rule." },
  { slug: "wrap-up-extras", title: "Wrap-up", added: "Scale the stateless API tier, and the database with replication and sharding.", fixes: [], cost: "Live streaming needs tighter latency, smaller chunks and other protocols." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [{ id: "client", x: 0, y: 420, label: "Client", sub: "phone, web, TV", since: 0 }]
  if (k >= 1) b.push(
    { id: "api", x: 180, y: 280, label: "API servers", sub: k >= 7 ? "scaled out" : k >= 6 ? "stateless" : k >= 2 ? "pre-signed URLs" : "metadata, auth", since: 1 },
    { id: "cdn", x: 940, y: 420, label: "CDN", sub: k >= 5 ? "popular videos" : k >= 3 ? "nearest edge" : "stores, streams", since: 1 },
  )
  if (k >= 2) {
    b.push(
      { id: "orig", x: 0, y: 100, w: 140, label: "Original storage", sub: k >= 5 ? "chunked, parallel" : "blob store, S3", since: 2 },
      { id: "out", x: 940, y: 100, w: 150, label: "Transcoded storage", sub: "encoded files", since: 2 },
      { id: "cq", x: 720, y: 280, w: 140, label: "Completion queue", since: 2 },
      { id: "handler", x: 540, y: 280, label: "Handler", sub: "on completion", since: 2 },
      { id: "meta", x: 360, y: 280, label: "Metadata", sub: k >= 7 ? "replicas, shards" : k >= 6 ? "replica promotes" : "DB + cache", since: 2 },
    )
    if (k < 4) b.push({ id: "tc", x: 560, y: 100, w: 130, label: "Transcoding", sub: "encode servers", since: 2 })
  }
  if (k >= 4) b.push(
    { id: "pre", x: 380, y: 70, label: "Preprocessor", sub: "GOPs, DAG", since: 4 },
    { id: "dag", x: 560, y: 70, label: "DAG scheduler", sub: k >= 5 ? "queues between" : "stages to queue", since: 4 },
    { id: "rm", x: 740, y: 70, w: 140, label: "Resource manager", sub: "task to worker", since: 4 },
    { id: "workers", x: 740, y: 160, w: 140, label: "Task workers", sub: k >= 6 ? "retry, then error" : "encode", since: 4 },
    { id: "temp", x: 560, y: 160, label: "Temp storage", sub: "freed when done", since: 4 },
  )
  if (k >= 5) b.push({ id: "tail", x: 180, y: 540, w: 130, label: "Own storage", sub: "long-tail videos", since: 5 })
  return b
}

function frames(k: number): Frame[] {
  return k < 4 ? [] : [{ id: "dagf", x: 300, y: 10, w: 560, h: 190, label: "a DAG of tasks", since: 4 }]
}

function wires(k: number): Wire[] {
  if (k === 0) return []
  const w: Wire[] = [{ a: "client", b: "api" }, { a: "cdn", b: "client" }]
  if (k < 2) return w
  w.push({ a: "client", b: "orig" }, { a: "out", b: "cdn" }, { a: "cq", b: "handler" }, { a: "handler", b: "meta" }, { a: "api", b: "meta" })
  if (k < 4) w.push({ a: "orig", b: "tc" }, { a: "tc", b: "out" }, { a: "tc", b: "cq" })
  else w.push(
    { a: "orig", b: "pre" }, { a: "pre", b: "dag" }, { a: "dag", b: "rm" }, { a: "rm", b: "workers" }, { a: "pre", b: "temp" },
    { a: "workers", b: "out" }, { a: "workers", b: "cq" },
  )
  if (k >= 5) w.push({ a: "tail", b: "client" })
  return w
}

const FOCUS: Record<number, string[]> = {
  2: ["client-api", "api-meta"],
  3: ["cdn", "client", "cdn-client", "out-cdn"],
  5: ["orig", "dag", "cdn"],
  6: ["workers", "api", "meta", "orig"],
  7: ["api", "meta", "client-api", "api-meta"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Fast upload", "Plays anywhere", "CDN cost", "Recovers"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "youtube", sections.youtube),
  boxes, frames, wires,
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -130, y: -20, width: 1205, height: 614 },
  navLabel: "Video platform design steps",
  minWidth: 860,
}

export function YoutubeScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
