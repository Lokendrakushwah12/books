"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/agents/sections.json"

const STEPS: Step[] = [
  { slug: "why-agents-need-a-protocol", title: "Fifteen wrappers", added: "Three agents each write their own wrapper for each of five systems. That is up to fifteen integrations.", fixes: [], cost: "When the CRM changes its API, three teams fix three wrappers." },
  { slug: "hosts-clients-and-servers", title: "Hosts, clients, servers", added: "Each system is wrapped once as a server. The host holds the model and the user, with one client per server speaking JSON-RPC over a stateful connection.", fixes: ["Wrap once"], cost: "Every server is another process to deploy, monitor and authenticate." },
  { slug: "what-servers-offer-tools-resources-prompts", title: "What servers offer", added: "Servers offer tools the model calls, resources the host or user attaches, and prompts the user picks.", fixes: [], cost: "A protocol does not make a badly designed tool good." },
  { slug: "what-clients-offer-back-sampling-roots-elicitati", title: "What clients offer", added: "Clients offer features back: sampling runs the host's model for a server, roots say which paths are in scope, and elicitation asks the user.", fixes: [], cost: "Roots state intent, not a sandbox. A server that ignores them still runs." },
  { slug: "designing-a-good-server", title: "A good server", added: "Each server offers a few high-impact tools, prefixed by service, with descriptions written for the model. A concise response used 72 tokens against 206.", fixes: ["Usable tools"], cost: "Every tool definition sits in the model's context on every call." },
  { slug: "trust-consent-and-the-security-gap", title: "Trust and consent", added: "The host adds consent and gates writes. Each server is listed by the leg it holds: private data, untrusted input, or a way to send data out.", fixes: ["Safe"], cost: "The protocol cannot enforce consent. The host has to." },
  { slug: "agent-to-agent-interop", title: "Agent to agent", added: "Another agent is wrapped behind a server. Its answer comes back as a tool result, with progress and cancellation for long calls.", fixes: ["Agent links"], cost: "The other agent's output is untrusted input, like a web page." },
]

const SYS = ["Issue tracker", "CRM", "Docs wiki", "Warehouse", "Chat"]
const SRV = ["Tracker server", "CRM server", "Wiki server", "Data server", "Chat server"]
const LEGS = ["untrusted input", "private data", "untrusted input", "private data", "sends data out"]
const ROWS = [40, 120, 200, 280, 360]

function serverSub(k: number, i: number) {
  if (k === 1) return "JSON-RPC 2.0"
  if (k === 4) return "few, prefixed tools"
  if (k >= 5) return LEGS[i]
  return "tools, resources, prompts"
}

function boxes(k: number): Box[] {
  const b: Box[] = SYS.map((label, i) => ({ id: `sys${i}`, x: 980, y: ROWS[i], label, since: 0, pill: true }))
  if (k === 0) return [
    ...b,
    { id: "coding", x: 0, y: 80, w: 130, label: "Coding agent", since: 0 },
    { id: "support", x: 0, y: 200, w: 130, label: "Support bot", since: 0 },
    { id: "analytics", x: 0, y: 320, w: 130, label: "Analytics agent", since: 0 },
    { id: "wrap", x: 480, y: 200, w: 160, label: "Custom wrappers", sub: "one per pair", since: 0 },
  ]
  b.push(
    { id: "model", x: 0, y: 80, w: 130, label: "Model", sub: "host's own", since: 1 },
    { id: "app", x: 0, y: 200, w: 130, label: "Host app", sub: "owns the chat", since: 1 },
    { id: "user", x: 0, y: 320, w: 130, label: "User", sub: "answers, approves", since: 1 },
  )
  ROWS.forEach((y, i) => b.push(
    { id: `c${i}`, x: 480, y, w: 160, label: "Client", sub: k >= 3 ? "sampling, roots, ask" : "one per server", since: 1 },
    { id: `s${i}`, x: 740, y, w: 170, label: SRV[i], sub: serverSub(k, i), since: 1 },
  ))
  if (k >= 5) b.push({ id: "consent", x: 180, y: 200, w: 110, label: "Consent", sub: "gates writes", since: 5 })
  if (k >= 6) b.push(
    { id: "c5", x: 480, y: 440, w: 160, label: "Client", sub: "progress, cancel", since: 6 },
    { id: "s5", x: 740, y: 440, w: 170, label: "Agent server", sub: "agent as a tool", since: 6 },
    { id: "other", x: 980, y: 440, label: "Other agent", sub: "its own loop", since: 6 },
  )
  return b
}

function frames(k: number): Frame[] {
  if (k === 0) return []
  return [{ id: "host", x: -85, y: 0, w: 665, h: k >= 6 ? 490 : 400, label: "host", since: 1 }]
}

function wires(k: number): Wire[] {
  if (k === 0) return [
    { a: "coding", b: "bus0" }, { a: "support", b: "bus0" }, { a: "analytics", b: "bus0" },
    { a: "bus0", b: "wrap" }, { a: "wrap", b: "bus1" },
    ...SYS.map((_, i) => ({ a: "bus1", b: `sys${i}` })),
  ]
  const w: Wire[] = [{ a: "user", b: "app" }, { a: "app", b: "model" }]
  if (k >= 5) w.push({ a: "app", b: "consent" }, { a: "consent", b: "bus" })
  else w.push({ a: "app", b: "bus" })
  ROWS.forEach((_, i) => w.push({ a: "bus", b: `c${i}` }, { a: `c${i}`, b: `s${i}` }, { a: `s${i}`, b: `sys${i}` }))
  if (k >= 6) w.push({ a: "bus", b: "bus2" }, { a: "bus2", b: "c5" }, { a: "c5", b: "s5" }, { a: "s5", b: "other" })
  return w
}

const FOCUS: Record<number, string[]> = {
  2: ["s0", "s1", "s2", "s3", "s4", "model"],
  3: ["c0", "c1", "c2", "c3", "c4", "model", "user", "app-model", "user-app"],
  4: ["s0", "s1", "s2", "s3", "s4"],
  5: ["s0", "s1", "s4"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Wrap once", "Usable tools", "Safe", "Agent links"],
  pressuresLabel: "What each step adds to the protocol",
  section: sectionLookup("agents", "protocols", sections.protocols),
  boxes, frames, wires,
  bus: { bus0: { x: 150, y: 200 }, bus1: { x: 740, y: 200 }, bus: { x: 270, y: 200 }, bus2: { x: 270, y: 440 } },
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -145, y: -30, width: 1245, height: 550 },
  navLabel: "Protocol steps",
  minWidth: 880,
}

export function ProtocolScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
