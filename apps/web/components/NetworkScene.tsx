"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/security/sections.json"

const STEPS: Step[] = [
  { slug: "the-internet-trusts-too-much", title: "Seal the letter", added: "HTTPS on the whole site, a strong second factor on the domain account, and an alert when anyone gets a certificate for the name.", fixes: ["Honest route"], cost: "Everything inside is still one flat network." },
  { slug: "floods-and-amplification", title: "A shield in front", added: "A protection service takes the flood. The web server accepts visitors only from it.", fixes: ["Stays up"], cost: "The provider can usually read the traffic, and if it goes down, so does the site." },
  { slug: "malware-and-how-it-spreads", title: "Healthy laptops", added: "A list of every device, automatic updates, no daily admin rights, and laptops that don't talk to each other.", fixes: ["Hard to spread"], cost: "Somebody has to keep the list true." },
  { slug: "walls-and-what-gets-through", title: "Four small zones", added: "Public, data, staff and things. Only named connections pass, in both directions.", fixes: ["Hard to spread"], cost: "New tools fail until someone adds a rule." },
  { slug: "watching-for-intruders", title: "Someone is watching", added: "Every zone sends its logs to a separate store, three alerts go to a named person, and a decoy login waits on the file server.", fixes: ["Gets noticed"], cost: "Alerts need a person who will look at them." },
  { slug: "zero-trust-stop-trusting-the-inside", title: "Nobody is inside", added: "No VPN. An access proxy checks person and device for every internal tool, from the office or from home.", fixes: ["Hard to spread"], cost: "The login system is now what everything depends on." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "visitors", x: 0, y: 120, label: "Customers", since: 0 },
    { id: "domain", x: 200, y: 10, label: "Domain account", sub: "2nd factor", since: 0 },
    { id: "web", x: 420, y: 120, label: "Website", sub: "https only", since: 0 },
    { id: "db", x: 620, y: 120, label: "Database", sub: "every customer", since: 0 },
    { id: "laptops", x: 420, y: 280, label: "40 laptops", sub: k >= 2 ? "updated, no admin" : "all trust all", since: 0 },
    { id: "things", x: 620, y: 280, label: "Printer, camera", since: 0 },
    { id: "files", x: 420, y: 480, label: "File server", since: 0 },
  ]
  if (k >= 1) b.push({ id: "shield", x: 200, y: 120, label: "Flood shield", sub: "a bigger line", since: 1 })
  if (k >= 2) b.push({ id: "devices", x: 200, y: 280, label: "Device list", sub: "nothing unknown", since: 2 })
  if (k >= 4) b.push(
    { id: "logs", x: 820, y: 120, label: "Log store", sub: "add, never delete", since: 4 },
    { id: "alerts", x: 820, y: 280, label: "Three alerts", sub: "to one person", since: 4 },
    { id: "decoy", x: 620, y: 480, label: "Decoy login", sub: "touch = alarm", since: 4 },
  )
  if (k >= 5) b.push(
    { id: "proxy", x: 420, y: 380, label: "Access proxy", sub: "person + device", since: 5 },
    { id: "home", x: 200, y: 380, label: "Home worker", since: 5 },
  )
  return b
}

function frames(k: number): Frame[] {
  if (k < 3) return [{ id: "office", x: 336, y: 60, w: 368, h: 470, label: "one office network", since: 0 }]
  return [
    { id: "public", x: 340, y: 64, w: 160, h: 96, label: "public", since: 3 },
    { id: "data", x: 540, y: 64, w: 160, h: 96, label: "data", since: 3 },
    { id: "staff", x: 340, y: 224, w: 160, h: 300, label: "staff", since: 3 },
    { id: "thing", x: 540, y: 224, w: 160, h: 96, label: "things", since: 3 },
  ]
}

function wires(k: number): Wire[] {
  const w: Wire[] = [{ a: "domain", b: "web" }, { a: "web", b: "db" }]
  if (k >= 1) w.push({ a: "visitors", b: "shield" }, { a: "shield", b: "web" })
  else w.push({ a: "visitors", b: "web" })
  if (k < 3) w.push({ a: "laptops", b: "db" }, { a: "things", b: "db" })
  else w.push({ a: "laptops", b: "things" })
  if (k >= 2) w.push({ a: "devices", b: "laptops" })
  if (k >= 5) w.push({ a: "laptops", b: "proxy" }, { a: "home", b: "proxy" }, { a: "proxy", b: "files" })
  else w.push({ a: "laptops", b: "files" })
  if (k >= 4) w.push({ a: "db", b: "logs" }, { a: "logs", b: "alerts" }, { a: "files", b: "decoy" }, { a: "decoy", b: "alerts" })
  return w
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Honest route", "Stays up", "Hard to spread", "Gets noticed"],
  pressuresLabel: "What the company has now",
  section: sectionLookup("security", "networks", sections.networks),
  boxes, frames, wires,
  bounds: { x: -80, y: -30, width: 980, height: 570 },
  navLabel: "Network steps",
}

export function NetworkScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
