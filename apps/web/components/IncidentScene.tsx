"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/security/sections.json"

const STEPS: Step[] = [
  { slug: "assume-you-ll-be-breached", title: "How they got in", added: "A stolen contractor login, an old bug in the dispatch server, then eleven quiet days before files are locked.", fixes: [], cost: "There were chances to stop it on days 1, 3, 9, 10 and 11." },
  { slug: "notice", title: "Five signals", added: "Events that are rarely innocent go to a phone and not to an unread inbox.", fixes: ["Seen"], cost: "Storage, false alarms, and somebody who will be woken up." },
  { slug: "contain-then-clean", title: "Cut off first", added: "Cables out, remote access off, admin accounts closed, one new admin on a clean laptop. Dispatch goes to paper.", fixes: ["Contained"], cost: "Healthy systems go down too." },
  { slug: "backups-that-survive-an-attacker", title: "Rebuild from the locked copy", added: "New servers from fresh installers. Only the data comes back, from the day 7 copy, checked before use.", fixes: ["Restored"], cost: "Monday to Thursday is lost and typed in again from delivery notes." },
  { slug: "tell-people", title: "One script for everyone", added: "Customers on Friday, the people whose data was taken on Saturday, the regulator on Sunday.", fixes: ["Told"], cost: "You speak before you know everything, so you say what you don't know." },
  { slug: "learn-without-blame", title: "Four fixes", added: "The review asks why the mistake was easy to make. Each fix has a name and a date.", fixes: [], cost: "People have to be honest, and the fixes can't rely on memory." },
  { slug: "patch-for-the-life-of-the-product", title: "No patch, so buy time", added: "The old dispatch server is reachable from six desks only, with a date to replace it.", fixes: ["Contained"], cost: "Without the date, a stopgap becomes permanent." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "attacker", x: 0, y: 160, label: "Attackers", sub: k >= 2 ? "locked out" : "stolen login", since: 0 },
    { id: "remote", x: 180, y: 160, label: "Remote access", sub: k >= 5 ? "2nd factor on" : k >= 2 ? "switched off" : "password only", since: 0 },
    { id: "dispatch", x: 360, y: 160, label: "Dispatch server", sub: k >= 6 ? "six desks only" : k >= 3 ? "rebuilt" : "old bug", since: 0 },
    { id: "files", x: 540, y: 160, label: "Files", sub: k >= 3 ? "from day 7" : "locked on day 12", since: 0 },
    { id: "nightly", x: 540, y: 280, label: "Nightly backup", sub: k >= 5 ? "its own account" : "deleted on day 11", since: 0 },
  ]
  if (k >= 1) b.push({ id: "signals", x: 360, y: 20, label: "Five signals", sub: "to a phone", since: 1 })
  if (k >= 2) b.push(
    { id: "clean", x: 180, y: 20, label: "Clean laptop", sub: "one new admin", since: 2 },
    { id: "paper", x: 180, y: 280, label: "Paper dispatch", sub: "slow, but it works", w: 130, since: 2 },
  )
  if (k >= 3) b.push(
    { id: "copy", x: 720, y: 160, label: "Locked copy", sub: "separate account", since: 3 },
    { id: "fresh", x: 720, y: 280, label: "New servers", sub: "fresh installers", since: 3 },
  )
  if (k >= 4) b.push(
    { id: "script", x: 720, y: 20, label: "One script", sub: "known, not known", since: 4 },
    { id: "customers", x: 910, y: 20, label: "Customers", sub: "Friday 09:00", since: 4 },
    { id: "people", x: 910, y: 90, label: "People affected", sub: "Saturday", since: 4 },
    { id: "regulator", x: 910, y: 160, label: "Regulator", sub: "within 72 hours", since: 4 },
  )
  if (k >= 5) b.push({ id: "review", x: 910, y: 280, label: "Review", sub: "four fixes", since: 5 })
  if (k >= 6) b.push({ id: "date", x: 360, y: 280, label: "End date", sub: "for the old server", w: 130, since: 6 })
  return b
}

function frames(k: number): Frame[] {
  return k >= 2 ? [{ id: "cut", x: 288, y: 104, w: 324, h: 218, label: "cut off from everything", since: 2, dim: k >= 3 }] : []
}

function wires(k: number): Wire[] {
  const w: Wire[] = [{ a: "dispatch", b: "files" }]
  if (k < 2) w.push({ a: "attacker", b: "remote" }, { a: "remote", b: "dispatch" }, { a: "dispatch", b: "nightly" })
  if (k >= 1) w.push({ a: "dispatch", b: "signals" })
  if (k >= 2) w.push({ a: "clean", b: "remote" })
  if (k >= 3) w.push({ a: "copy", b: "fresh" }, { a: "fresh", b: "files" })
  if (k >= 4) w.push({ a: "script", b: "customers" }, { a: "script", b: "people" }, { a: "script", b: "regulator" })
  if (k >= 5) w.push({ a: "fresh", b: "review" }, { a: "files", b: "nightly" }, { a: "remote", b: "dispatch" })
  if (k >= 6) w.push({ a: "date", b: "dispatch" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Seen", "Contained", "Restored", "Told"],
  pressuresLabel: "How far the response has got",
  section: sectionLookup("security", "incidents", sections.incidents),
  boxes, frames, wires,
  bounds: { x: -80, y: -20, width: 1070, height: 350 },
  navLabel: "Incident steps",
  minWidth: 690,
}

export function IncidentScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
