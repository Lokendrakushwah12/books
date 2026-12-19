"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "requirements", title: "The job", added: "1-on-1 and group chat up to 100 people, 50 M daily users, many devices per account, history kept forever.", fixes: [], cost: "The server must push to the client, and HTTP only lets the client ask." },
  { slug: "getting-messages-to-the-receiver", title: "WebSocket", added: "A chat server holds one WebSocket per client, open both ways, for sending and receiving.", fixes: ["Real-time"], cost: "The server is now stateful: each user is pinned to it." },
  { slug: "architecture", title: "Three kinds of service", added: "Stateless APIs behind a load balancer, many chat servers picked by service discovery, and push for offline users.", fixes: ["50 M users"], cost: "50 M connections at about 10 KB each is about 500 GB of memory." },
  { slug: "storage", title: "Storage", added: "A relational DB for users and friends. A key-value store for chat history, with IDs that are unique and sorted by time.", fixes: ["History kept"], cost: "Two stores to run, and IDs must be ordered within each conversation." },
  { slug: "flows", title: "Flows", added: "A message goes chat server 1, ID generator, sync queue, store, then chat server 2 if B is online or a push if not.", fixes: ["Real-time"], cost: "Copying into each member's inbox only works for small groups." },
  { slug: "online-presence", title: "Online presence", added: "Clients ping every 5 s. No ping for 30 s means offline. Friends hear by publish and subscribe.", fixes: ["Presence"], cost: "Big groups must fetch presence on demand instead." },
  { slug: "wrap-up-extras", title: "Wrap-up", added: "Cloud storage for photos and video. If a chat server dies, service discovery gives clients a new one.", fixes: [], cost: "Clients need reconnect logic and message resend with retry." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "a", x: 0, y: 200, label: "User A", sub: "sender", since: 0 },
    { id: "b", x: 900, y: 200, label: "User B", sub: "receiver", since: 0 },
  ]
  if (k >= 1) b.push({ id: "chat1", x: 180, y: 200, w: 130, label: k === 1 ? "Chat server" : "Chat server 1", sub: "WebSocket", since: 1 })
  if (k >= 2) b.push(
    { id: "chat2", x: 720, y: 200, w: 130, label: "Chat server 2", sub: "WebSocket", since: 2 },
    { id: "lb", x: 180, y: 330, label: "Load balancer", sub: "stateless tier", since: 2 },
    { id: "api", x: 360, y: 330, label: "API servers", sub: "login, profile", since: 2 },
    { id: "disc", x: 360, y: 440, w: 150, label: "Service discovery", sub: k >= 6 ? "reassigns on fail" : "picks a server", since: 2 },
    { id: "push", x: 720, y: 80, w: 130, label: "Push service", sub: "offline users", since: 2 },
  )
  if (k >= 3) b.push(
    { id: "idgen", x: 360, y: 80, label: "ID generator", sub: "unique, by time", since: 3 },
    { id: "kv", x: 540, y: 310, w: 140, label: "Chat history", sub: "key-value store", since: 3 },
    { id: "userdb", x: 540, y: 440, label: "User DB", sub: "relational", since: 3 },
  )
  if (k >= 4) b.push({ id: "queue", x: 540, y: 200, label: "Sync queue", sub: "per-user inbox", since: 4 })
  if (k >= 5) b.push({ id: "presence", x: 720, y: 330, label: "Presence", sub: "5 s heartbeat", since: 5 })
  if (k >= 6) b.push({ id: "media", x: 180, y: 80, w: 130, label: "Cloud storage", sub: "photos, video", since: 6 })
  return b
}

const frames = (): Frame[] => []

function wires(k: number): Wire[] {
  if (k === 0) return []
  const w: Wire[] = [{ a: "a", b: "chat1" }]
  if (k === 1) return [...w, { a: "chat1", b: "b" }]
  w.push({ a: "chat2", b: "b" }, { a: "a", b: "lb" }, { a: "lb", b: "api" }, { a: "api", b: "disc" }, { a: "push", b: "b" })
  if (k < 4) w.push({ a: "chat1", b: "chat2" }, { a: "chat1", b: "push" })
  if (k === 3) w.push({ a: "chat1", b: "idgen" }, { a: "idgen", b: "kv" })
  if (k >= 3) w.push({ a: "api", b: "userdb" })
  if (k >= 4) w.push({ a: "chat1", b: "idgen" }, { a: "idgen", b: "queue" }, { a: "queue", b: "kv" }, { a: "queue", b: "chat2" }, { a: "queue", b: "push" })
  if (k >= 5) w.push({ a: "b", b: "presence" })
  if (k >= 6) w.push({ a: "a", b: "media" })
  return w
}

const FOCUS: Record<number, string[]> = {
  4: ["a", "chat1", "idgen", "kv", "chat2", "b", "push", "a-chat1", "chat1-idgen", "chat2-b", "push-b"],
  6: ["disc", "chat1", "chat2"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Real-time", "50 M users", "History kept", "Presence"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "chat", sections.chat),
  boxes, frames, wires,
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -120, y: 26, width: 1140, height: 468 },
  navLabel: "Chat design steps",
  minWidth: 820,
}

export function ChatScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
