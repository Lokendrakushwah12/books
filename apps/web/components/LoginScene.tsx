"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/security/sections.json"

const STEPS: Step[] = [
  { slug: "requirements", title: "Who is at the keyboard?", added: "A browser, a login service, and the invoicing app that trusts its answer.", fixes: [], cost: "Six support staff can't handle 3,000 resets a day, so recovery has to run without them." },
  { slug: "sign-up-and-storage", title: "Store it so a leak is useless", added: "At least 15 characters, checked against leaked passwords, hashed slowly, with a pepper key kept elsewhere.", fixes: ["Stolen database"], cost: "One more key to look after. Lose it and every password stops working." },
  { slug: "sign-in-and-the-second-factor", title: "Passkey first", added: "A passkey for everyone who will use one. Accounts with payouts must have it, or a password and an app code.", fixes: [], cost: "A code typed into a fake page still works, so the money needs its own check next." },
  { slug: "sessions", title: "A session you can end", added: "A random id looked up on the server, and a new bank account waits 3 days before it gets money.", fixes: ["Stolen session", "Phished payout"], cost: "A lookup on each request, and a wait for honest users." },
  { slug: "recovery", title: "The second front door", added: "A link resets the password only. Losing everything means a 3-day wait and a notice to every device.", fixes: [], cost: "Honest users who lost everything wait three days." },
  { slug: "abuse-and-monitoring", title: "Limits before the hash", added: "Repeated failures slow down, by account and by address, before the slow hash runs. A log feeds a few alerts.", fixes: ["Floods"], cost: "Alerts have to be tuned against a normal month." },
  { slug: "what-i-d-build-first", title: "Biggest loss first", added: "Password path, then limiter and log, then the payout check. Recovery, passkeys and alerts follow.", fixes: [], cost: "One gap stays: no second factor and a stolen inbox still opens an account." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "browser", x: -20, y: 160, label: "Browser", since: 0 },
    { id: "login", x: 340, y: 160, label: "Login service", since: 0 },
    { id: "app", x: 660, y: 160, label: "Invoicing app", since: 0 },
  ]
  if (k >= 1) b.push(
    { id: "blocked", x: 160, y: 300, label: "Blocked list", sub: "leaked passwords", since: 1 },
    { id: "accounts", x: 340, y: 300, label: "Account store", sub: "slow hashes", since: 1 },
    { id: "pepper", x: 520, y: 300, label: "Pepper key", sub: "kept elsewhere", since: 1 },
  )
  if (k >= 2) b.push(
    { id: "passkey", x: 160, y: 40, label: "Passkey", sub: "offered first", since: 2 },
    { id: "second", x: 340, y: 40, label: "Password path", sub: "+ app code", since: 2 },
  )
  if (k >= 3) b.push(
    { id: "sessions", x: 660, y: 300, label: "Session store", sub: "hashed ids", since: 3 },
    { id: "payout", x: 840, y: 160, label: "Payout check", sub: "3-day wait", since: 3 },
  )
  if (k >= 4) b.push(
    { id: "recovery", x: 520, y: 40, label: "Recovery", sub: "link, then wait", since: 4 },
    { id: "notifier", x: 840, y: 40, label: "Notifier", sub: "every device", since: 4 },
  )
  if (k >= 5) b.push(
    { id: "limiter", x: 150, y: 160, label: "Rate limiter", sub: "before the hash", since: 5 },
    { id: "log", x: 840, y: 300, label: "Security log", sub: "a few alerts", since: 5 },
  )
  return b
}

function frames(_k: number): Frame[] {
  return []
}

function wires(k: number): Wire[] {
  const w: Wire[] = [{ a: "login", b: "app" }]
  if (k >= 5) w.push({ a: "browser", b: "limiter" }, { a: "limiter", b: "login" }, { a: "payout", b: "log" })
  else w.push({ a: "browser", b: "login" })
  if (k >= 1) w.push({ a: "login", b: "blocked" }, { a: "login", b: "accounts" }, { a: "login", b: "pepper" })
  if (k >= 2) w.push({ a: "login", b: "passkey" }, { a: "login", b: "second" })
  if (k >= 3) w.push({ a: "app", b: "sessions" }, { a: "app", b: "payout" })
  if (k >= 4) w.push({ a: "recovery", b: "login" }, { a: "recovery", b: "notifier" }, { a: "payout", b: "notifier" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Stolen database", "Stolen session", "Phished payout", "Floods"],
  pressuresLabel: "What the design survives",
  section: sectionLookup("security", "design-login", sections["design-login"]),
  boxes, frames, wires,
  bounds: { x: -90, y: 0, width: 1000, height: 340 },
  navLabel: "Login design steps",
  minWidth: 690,
  focus: (k) => (k === 6 ? ["accounts", "pepper", "limiter", "log", "payout"] : []),
}

export function LoginScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
