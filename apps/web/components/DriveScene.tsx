"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "requirements-and-numbers", title: "The job", added: "Files up to 10 GB, kept in sync across a user's devices. 50 M users with 10 GB each is 500 PB allocated.", fixes: [], cost: "Losing or corrupting a file is not acceptable." },
  { slug: "start-from-one-server", title: "Split the one server", added: "Files move to cloud storage copied across regions, a load balancer fronts several API servers, and metadata gets its own database.", fixes: ["Durable"], cost: "Several systems to run where there was one box." },
  { slug: "sync-conflicts", title: "Sync conflicts", added: "When two devices edit the same file, the first version processed wins and the other is kept as a conflict copy.", fixes: ["Consistent"], cost: "The user has to merge or pick." },
  { slug: "high-level-design", title: "High-level design", added: "Block servers, a metadata cache, cold storage, a notification service and an offline queue join.", fixes: ["Syncs"], cost: "Many more kinds of server to run and keep healthy." },
  { slug: "save-bandwidth-blocks-delta-sync", title: "Blocks and delta sync", added: "Files split into about 4 MB blocks, each compressed and encrypted, and only changed blocks travel. A one-line edit to a 1 GB file uploads about 4 MB.", fixes: ["Cheap"], cost: "Clients must track which blocks changed." },
  { slug: "strong-consistency-for-metadata", title: "Consistent metadata", added: "A relational database with ACID transactions, and the cache invalidated on every write.", fixes: ["Consistent"], cost: "Writes pay for consistency; the cache only speeds reads." },
  { slug: "upload-flow", title: "Upload flow", added: "Metadata (status pending) and the block upload run in parallel. The storage callback marks the file uploaded and other clients are told.", fixes: ["Syncs"], cost: "Two paths must agree before a file counts as uploaded." },
  { slug: "download-flow", title: "Download flow", added: "Client B hears the file changed, fetches new metadata and downloads only the changed blocks.", fixes: ["Syncs"], cost: "B rebuilds the file locally from blocks." },
  { slug: "notification-service", title: "Notification service", added: "Clients hold a long poll open and ask again on a change or a timeout. Changes for offline clients wait in a queue.", fixes: ["Syncs"], cost: "Many open connections, and a failover means a reconnect storm." },
  { slug: "save-storage", title: "Save storage", added: "Identical blocks are stored once, old versions are capped, and inactive blocks move to cold storage.", fixes: ["Cheap"], cost: "Cold data is slow and costly to read back." },
  { slug: "failure-handling", title: "Failure handling", added: "Every part has a fallback: a standby load balancer, storage replicated across regions, a replica promoted for the metadata database.", fixes: ["Durable"], cost: "Notification failover is slow, since every client reconnects at once." },
  { slug: "alternatives-worth-naming", title: "Alternatives", added: "Clients could upload straight to cloud storage, and presence could move to its own service.", fixes: [], cost: "Direct upload puts chunking and encryption in every client, and clients are less trusted." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "a", x: 0, y: 170, label: "Client A", sub: "laptop", since: 0 },
    { id: "b", x: 0, y: 350, label: "Client B", sub: "phone", since: 0 },
  ]
  if (k >= 1) b.push(
    { id: "lb", x: 190, y: 260, label: "Load balancer", sub: k >= 10 ? "pair, heartbeats" : "public IP", since: 1 },
    { id: "api", x: 380, y: 260, label: "API servers", sub: k === 2 ? "first write wins" : "auth, metadata", since: 1 },
    { id: "storage", x: 780, y: 90, w: 140, label: "Cloud storage", sub: k >= 9 ? "dedupe by hash" : "S3, cross-region", since: 1 },
    { id: "db", x: 780, y: 260, w: 140, label: "Metadata DB", sub: k >= 10 ? "replica promotes" : k >= 5 ? "relational, ACID" : "replicated, sharded", since: 1 },
  )
  if (k >= 3) b.push(
    { id: "block", x: 380, y: 90, w: 150, label: "Block servers", sub: k >= 4 ? "changed blocks only" : "chunk, compress", since: 3 },
    { id: "cache", x: 580, y: 260, w: 140, label: "Metadata cache", sub: k >= 5 ? "cleared on write" : "hot metadata", since: 3 },
    { id: "cold", x: 980, y: 90, label: "Cold storage", sub: "rarely read", since: 3 },
    { id: "notif", x: 380, y: 430, label: "Notifications", sub: "long polling", since: 3 },
    { id: "offline", x: 580, y: 430, w: 140, label: "Offline queue", sub: "for offline clients", since: 3 },
  )
  if (k >= 11) b.push({ id: "presence", x: 580, y: 540, label: "Presence", sub: "own service", since: 11 })
  return b
}

const frames = (): Frame[] => []

function wires(k: number): Wire[] {
  if (k === 0) return []
  const w: Wire[] = [{ a: "a", b: "lb" }, { a: "b", b: "lb" }, { a: "lb", b: "api" }]
  if (k < 3) return [...w, { a: "api", b: "db" }, { a: "api", b: "storage" }]
  w.push(
    { a: "api", b: "cache" }, { a: "cache", b: "db" },
    { a: "a", b: "block" }, { a: "block", b: "storage" }, { a: "storage", b: "cold" },
    { a: "api", b: "notif" }, { a: "notif", b: "b" }, { a: "notif", b: "offline" },
  )
  if (k >= 11) w.push({ a: "a", b: "storage" }, { a: "notif", b: "presence" })
  return w
}

const FOCUS: Record<number, string[]> = {
  2: ["api", "a-lb", "b-lb", "lb-api"],
  6: ["a-lb", "lb-api", "api-cache", "cache-db", "a-block", "block-storage", "api-notif", "notif-b"],
  7: ["notif-b", "b-lb", "lb-api", "block", "b"],
  8: ["notif-b", "notif-offline"],
  9: ["storage", "storage-cold"],
  10: ["lb", "storage", "db", "notif"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Durable", "Syncs", "Consistent", "Cheap"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "google-drive", sections["google-drive"]),
  boxes, frames, wires,
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -70, y: 30, width: 1130, height: 550 },
  navLabel: "Google Drive design steps",
  minWidth: 820,
}

export function DriveScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
