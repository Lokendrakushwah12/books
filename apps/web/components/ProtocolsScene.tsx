"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/security/sections.json"

const STEPS: Step[] = [
  { slug: "a-protocol-is-a-conversation-with-rules", title: "Say your number", added: "The badge sends 4417. The reader finds it on a list and opens the lock.", fixes: [], cost: "Anyone listening nearby now has the number too." },
  { slug: "replay-and-how-to-stop-it", title: "A code that changes", added: "The badge shares a secret key with the reader. It adds a value that never repeats and sends a keyed code of the whole message.", fixes: ["Right badge"], cost: "The badge talks without being asked, so a code collected away from the door still works later." },
  { slug: "challenge-and-response", title: "The door asks first", added: "The reader sends a fresh random question, and the answer names both sides and the purpose.", fixes: ["Fresh"], cost: "It takes a two-way conversation, and random numbers nobody can predict." },
  { slug: "the-person-in-the-middle", title: "Prove you're here", added: "The owner taps to approve, or the reader measures how far away the phone is.", fixes: ["Really here"], cost: "A tap each time, or newer radio chips in every phone and door." },
  { slug: "sharing-a-key-through-someone-both-trust", title: "A ticket from the server", added: "Each phone and door shares one key with a server. It hands out tickets for one door that soon expire.", fixes: ["Many doors"], cost: "Whoever controls the server can open everything, and clocks have to agree." },
  { slug: "change-the-setting-and-it-breaks", title: "Write down what it stands on", added: "List the assumptions, keep one key for each purpose, and give old versions an end date.", fixes: [], cost: "Someone has to reread the list each time the door is reused for something new." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "phone", x: 40, y: 200, label: k >= 2 ? "Phone" : "Badge", sub: k >= 1 ? "holds a key" : "number 4417", since: 0 },
    { id: "reader", x: 560, y: 200, label: "Reader", sub: k >= 2 ? "asks, checks" : "checks a list", since: 0 },
    { id: "lock", x: 750, y: 200, label: "Lock", since: 0 },
    { id: "mallory", x: 300, y: 390, w: 130, label: "Mallory", sub: ["records it", "saves unused codes", "relays far away", "can't fake it", "can't use a ticket", "looks for changes"][k], since: 0 },
  ]
  if (k === 0) b.push({ id: "number", x: 300, y: 200, label: "“4417”", sub: "same every day", since: 0 })
  if (k === 1) b.push({ id: "code", x: 300, y: 200, label: "Keyed code", sub: "used only once", since: 1 })
  if (k >= 2) b.push(
    { id: "question", x: 300, y: 140, label: "Question", sub: "fresh, random", since: 2 },
    { id: "answer", x: 300, y: 260, label: "Answer", sub: "who, to whom, why", since: 2 },
  )
  if (k >= 3) b.push(
    { id: "tap", x: 40, y: 320, label: "Owner taps", sub: "“open this door”", since: 3 },
    { id: "distance", x: 560, y: 320, label: "Distance", sub: "timed radio", since: 3 },
  )
  if (k >= 4) b.push(
    { id: "server", x: 300, y: 10, label: "Server", sub: "one key for each", since: 4 },
    { id: "ticket", x: 40, y: 80, label: "Ticket", sub: "one door, expires", since: 4 },
  )
  if (k >= 5) b.push(
    { id: "old", x: 750, y: 80, label: "Old versions", sub: "get an end date", since: 5 },
    { id: "assume", x: 750, y: 320, label: "Assumptions", sub: "written down", since: 5 },
  )
  return b
}

function frames(_k: number): Frame[] {
  return []
}

function wires(k: number): Wire[] {
  const w: Wire[] = [{ a: "reader", b: "lock" }]
  if (k < 2) {
    const m = k === 0 ? "number" : "code"
    w.push({ a: "phone", b: m }, { a: m, b: "reader" }, { a: m, b: "mallory" })
  } else w.push({ a: "reader", b: "question" }, { a: "question", b: "phone" }, { a: "phone", b: "answer" }, { a: "answer", b: "reader" }, { a: "answer", b: "mallory" })
  if (k >= 3) w.push({ a: "tap", b: "phone" }, { a: "distance", b: "reader" })
  if (k >= 4) w.push({ a: "server", b: "ticket" }, { a: "ticket", b: "phone" })
  if (k >= 5) w.push({ a: "old", b: "reader" }, { a: "assume", b: "reader" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Right badge", "Fresh", "Really here", "Many doors"],
  pressuresLabel: "What the door can now be sure of",
  section: sectionLookup("security", "protocols", sections.protocols),
  boxes, frames, wires,
  bounds: { x: -40, y: -30, width: 870, height: 460 },
  navLabel: "Protocol steps",
}

export function ProtocolsScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
