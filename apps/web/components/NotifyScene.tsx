"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "requirements-and-numbers", title: "The job", added: "Services must reach users by iOS push, Android push, SMS and email: about 16 M messages a day.", fixes: [], cost: "Nothing sends yet." },
  { slug: "how-each-channel-actually-sends", title: "Four vendors", added: "Each channel goes through a third party: APNs, FCM, an SMS provider, an email provider.", fixes: [], cost: "Each vendor has its own limits and its own outages." },
  { slug: "contact-info-gathering", title: "Contact info", added: "Device tokens, phone numbers and emails are saved at sign-up. One user can have many devices.", fixes: [], cost: "Tokens go stale, so the table needs upkeep." },
  { slug: "the-naive-design-and-its-problems", title: "One server", added: "A single notification server looks up contacts and calls every vendor itself.", fixes: ["Delivers"], cost: "One point of failure, hard to scale, and one slow vendor blocks the rest." },
  { slug: "the-improved-design", title: "Queues per channel", added: "An API checks the caller, servers render and enqueue, and each channel gets its own queue and workers.", fixes: ["Scales"], cost: "Delivery turns async, so you need retries, dedupe and queue monitoring." },
  { slug: "reliability", title: "Never lose one", added: "Every notification is written to a log before it is sent, and workers drop repeats by event ID.", fixes: ["Never loses"], cost: "At-least-once still means duplicates, so every send must be idempotent." },
  { slug: "other-pieces", title: "The other pieces", added: "Templates, per-user opt-outs, retries with backoff, queue-depth alerts and open tracking.", fixes: ["Respects users"], cost: "Each is small, but skip opt-outs or rate limits and users switch everything off." },
  { slug: "final-flow", title: "The final flow", added: "Check, render, log, queue, send, track, retry.", fixes: [], cost: "Six moving parts per channel, each one to watch." },
]

const CH = [["iOS", "APNs", "iOS push"], ["Android", "FCM", "Android push"], ["SMS", "SMS vendor", "Twilio etc."], ["Email", "Email vendor", "SendGrid etc."]]
const row = (i: number) => 90 + i * 100

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "services", x: 0, y: 240, label: "Services", sub: "or scheduled jobs", since: 0 },
    { id: "users", x: 1060, y: 240, label: "Users", sub: "phones, inboxes", since: 0 },
  ]
  if (k >= 1) CH.forEach(([, v, sub], i) => b.push({ id: `v${i}`, x: 880, y: row(i), label: v, sub, since: 1 }))
  if (k >= 2) b.push({ id: "contacts", x: 340, y: 440, label: "Contacts", sub: "tokens, phone, email", w: 140, since: 2 })
  if (k === 3) b.push({ id: "srv", x: 340, y: 240, label: "Server", sub: "does everything", since: 3 })
  if (k >= 4) {
    b.push(
      { id: "api", x: 160, y: 240, label: "API", sub: "auth, rate limit", since: 4 },
      { id: "srv0", x: 340, y: 190, label: "Server 1", sub: "render, enqueue", since: 4 },
      { id: "srv1", x: 340, y: 290, label: "Server 2", sub: "render, enqueue", since: 4 },
      { id: "cache", x: 340, y: 60, label: "Cache", sub: "settings, contacts", since: 4 },
    )
    CH.forEach(([c], i) => {
      b.push({ id: `q${i}`, x: 520, y: row(i), label: `${c} queue`, since: 4 })
      b.push({ id: `w${i}`, x: 700, y: row(i), label: `${c} workers`, sub: k >= 5 ? "dedupe by ID" : "call vendor", since: 4 })
    })
  }
  if (k >= 5) b.push({ id: "log", x: 430, y: 520, w: 150, label: "Notification log", sub: "written before send", since: 5 })
  if (k >= 6) b.push(
    { id: "templates", x: 160, y: 60, label: "Templates", sub: "with parameters", since: 6 },
    { id: "settings", x: 160, y: 440, label: "Settings", sub: "opt-outs", since: 6 },
    { id: "track", x: 1060, y: 440, label: "Tracking", sub: "opens, clicks", since: 6 },
    { id: "monitor", x: 610, y: -10, w: 440, pill: true, label: "Alerts on queue depth and stuck sends", since: 6 },
  )
  return b
}

const frames = (): Frame[] => []

function wires(k: number): Wire[] {
  if (k === 0) return [{ a: "services", b: "users" }]
  const w: Wire[] = CH.map((_, i) => ({ a: `v${i}`, b: "users" }))
  if (k === 3) w.push({ a: "services", b: "srv" }, { a: "srv", b: "contacts" }, ...CH.map((_, i) => ({ a: "srv", b: `v${i}` })))
  if (k >= 4) {
    w.push({ a: "services", b: "api" }, { a: "api", b: "srv0" }, { a: "api", b: "srv1" }, { a: "srv0", b: "bus" }, { a: "srv1", b: "bus" }, { a: "srv0", b: "cache" }, { a: "srv1", b: "contacts" })
    CH.forEach((_, i) => w.push({ a: "bus", b: `q${i}` }, { a: `q${i}`, b: `w${i}` }, { a: `w${i}`, b: `v${i}` }))
  }
  if (k >= 5) w.push({ a: "bus", b: "log" })
  if (k >= 6) w.push({ a: "srv0", b: "templates" }, { a: "srv1", b: "settings" }, { a: "users", b: "track" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Delivers", "Scales", "Never loses", "Respects users"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "notifications", sections.notifications),
  boxes, frames, wires,
  bus: { bus: { x: 430, y: 240 } },
  bounds: { x: -70, y: -40, width: 1200, height: 600 },
  navLabel: "Notification system steps",
  minWidth: 860,
}

export function NotifyScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
