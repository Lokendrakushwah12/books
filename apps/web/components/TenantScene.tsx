"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/security/sections.json"

const STEPS: Step[] = [
  { slug: "requirements", title: "One app, many companies", added: "3,000 companies share one HR product. The worst outcome is one of them seeing another.", fixes: [], cost: "Every user is signed in, so login alone doesn't help." },
  { slug: "where-the-wall-goes", title: "Shared tables, with a directory", added: "Most customers share one database. Five have their own. A directory says who lives where, and stops if it doesn't know.", fixes: [], cost: "One missed check can now expose many customers." },
  { slug: "every-query-knows-its-customer", title: "The database checks too", added: "The customer comes from the session, once per request. Row rules hide every other company's rows.", fixes: ["Forgotten filter"], cost: "It takes careful setup, and caches, files and jobs need the customer id as well." },
  { slug: "roles-inside-a-customer", title: "Role, record, field", added: "One permission check that every page calls, with four fixed roles.", fixes: ["Changed id"], cost: "Big customers will ask for exceptions." },
  { slug: "support-staff-and-other-insiders", title: "Our own staff", added: "Support opens one customer, for one ticket, for one hour, with salaries hidden. Engineers have no standing access.", fixes: ["Our own staff"], cost: "More to build than an admin tool that opens everything." },
  { slug: "exports-logs-and-deletion", title: "The doors you built", added: "Exports run as a controlled job, a log records who read what, and a job deletes within 30 days.", fixes: ["Leaves cleanly"], cost: "Backups can be kept for 28 days and no longer." },
  { slug: "what-i-d-build-first", title: "The wall first", added: "Customer context and row rules from the first table, then the two-customer test, then one permission check.", fixes: [], cost: "A flaw in the shared app or database could still cross the wall." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "a", x: 0, y: 90, label: "Company A", since: 0 },
    { id: "b", x: 0, y: 230, label: "Company B", since: 0 },
    { id: "app", x: 200, y: 160, label: "HR app", sub: "serves everyone", since: 0 },
  ]
  if (k >= 1) b.push(
    { id: "directory", x: 390, y: 160, label: "Directory", sub: "who lives where", since: 1 },
    { id: "shared", x: 590, y: 90, w: 130, label: "Shared database", sub: "nearly everyone", since: 1 },
    { id: "own", x: 590, y: 230, w: 130, label: "Own databases", sub: "5 customers", since: 1 },
  )
  if (k >= 2) b.push(
    { id: "context", x: 390, y: 30, w: 140, label: "Customer context", sub: "from the session", since: 2 },
    { id: "rules", x: 780, y: 90, label: "Row rules", sub: "hide other rows", since: 2 },
  )
  if (k >= 3) b.push(
    { id: "check", x: 200, y: 280, w: 140, label: "Permission check", sub: "role, record, field", since: 3 },
    { id: "roles", x: 200, y: 390, label: "Role table", sub: "four fixed roles", since: 3 },
  )
  if (k >= 4) b.push(
    { id: "support", x: 0, y: 390, label: "Support console", sub: "one ticket", since: 4 },
    { id: "grants", x: 390, y: 280, label: "Access grants", sub: "end in an hour", since: 4 },
  )
  if (k >= 5) b.push(
    { id: "export", x: 590, y: 380, w: 130, label: "Export job", sub: "HR only", since: 5 },
    { id: "audit", x: 780, y: 230, label: "Audit log", sub: "add, never edit", since: 5 },
    { id: "deletion", x: 780, y: 380, label: "Deletion job", sub: "within 30 days", since: 5 },
  )
  return b
}

function frames(_k: number): Frame[] {
  return []
}

function wires(k: number): Wire[] {
  const w: Wire[] = [{ a: "a", b: "app" }, { a: "b", b: "app" }]
  if (k >= 2) w.push({ a: "app", b: "context" }, { a: "context", b: "directory" }, { a: "rules", b: "shared" })
  else if (k >= 1) w.push({ a: "app", b: "directory" })
  if (k >= 1) w.push({ a: "directory", b: "shared" }, { a: "directory", b: "own" })
  if (k >= 3) w.push({ a: "app", b: "check" }, { a: "check", b: "roles" })
  if (k >= 4) w.push({ a: "support", b: "check" }, { a: "check", b: "grants" }, { a: "grants", b: "directory" })
  if (k >= 5) w.push({ a: "rules", b: "audit" }, { a: "own", b: "export" }, { a: "deletion", b: "own" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Forgotten filter", "Changed id", "Our own staff", "Leaves cleanly"],
  pressuresLabel: "What the design handles",
  section: sectionLookup("security", "design-saas", sections["design-saas"]),
  boxes, frames, wires,
  bounds: { x: -80, y: -10, width: 940, height: 440 },
  navLabel: "Shared product steps",
  focus: (k) => (k === 6 ? ["context", "rules", "check"] : []),
}

export function TenantScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
