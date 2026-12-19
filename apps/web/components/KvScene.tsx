"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/system-design/sections.json"

const STEPS: Step[] = [
  { slug: "cap-theorem", title: "Pick two of three", added: "A client and three nodes. When the network between them splits, they must refuse some requests (CP) or answer with maybe stale data (AP).", fixes: [], cost: "Networks do partition, so partition tolerance is not optional." },
  { slug: "building-blocks", title: "Partition and replicate", added: "A coordinator spreads keys with consistent hashing and copies each to N = 3 nodes. With W = 2 and R = 2, W + R > N, so reads see the latest write.", fixes: ["Scales", "Consistent"], cost: "Concurrent writes still conflict, and vector clocks hand that work to the client." },
  { slug: "handling-failures", title: "Handle failures", added: "Nodes gossip heartbeat lists, a stand-in keeps a hint for a dead node, and Merkle trees find keys that drifted.", fixes: ["Available"], cost: "A sloppy quorum counts stand-ins, so the W + R > N overlap is no longer guaranteed." },
  { slug: "write-and-read-paths-cassandra-style", title: "Write and read paths", added: "A write hits a commit log, then a memtable that flushes to SSTables. A read checks the memtable, then Bloom filters, then only the SSTables that might hold the key.", fixes: ["Durable"], cost: "Reads check several files, and compaction causes spikes." },
  { slug: "summary-of-techniques", title: "Every goal covered", added: "Each goal maps to one technique: consistent hashing, replication, quorum, vector clocks, hinted handoff and Merkle trees.", fixes: [], cost: "Many moving parts, and most teams never need vector clocks." },
]

function boxes(k: number): Box[] {
  const node = (i: number) => k === 0 ? "may partition" : k === 2 && i === 3 ? "down" : `replica ${i} of 3`
  const b: Box[] = [
    { id: "client", x: 0, y: 200, label: "Client", sub: "put, get", since: 0 },
    { id: "n1", x: 440, y: 100, label: "Node 1", sub: node(1), since: 0 },
    { id: "n2", x: 440, y: 200, label: "Node 2", sub: node(2), since: 0 },
    { id: "n3", x: 440, y: 300, label: "Node 3", sub: node(3), since: 0 },
  ]
  if (k >= 1) b.push({ id: "coord", x: 220, y: 200, label: "Coordinator", sub: "N=3, W=2, R=2", since: 1 })
  if (k >= 2) b.push(
    { id: "gossip", x: 440, y: 30, w: 240, pill: true, label: "Gossip: heartbeat lists", since: 2 },
    { id: "n4", x: 220, y: 330, label: "Node 4", sub: "stand-in, hint", since: 2 },
    { id: "merkle", x: 660, y: 300, label: "Merkle trees", sub: "find drift", since: 2 },
  )
  if (k >= 3) b.push(
    { id: "log", x: 660, y: 100, label: "Commit log", sub: "append on disk", since: 3 },
    { id: "mem", x: 660, y: 200, label: "Memtable", sub: "in memory", since: 3 },
    { id: "bloom", x: 860, y: 100, label: "Bloom filters", sub: "maybe here", since: 3 },
    { id: "sst", x: 860, y: 200, label: "SSTables", sub: "sorted, immutable", since: 3 },
  )
  return b
}

const frames = (k: number): Frame[] => k >= 3 ? [{ id: "inside", x: 588, y: 48, w: 352, h: 204, label: "inside node 1", since: 3 }] : []

function wires(k: number): Wire[] {
  const nodes = ["n1", "n2", "n3"].map((n) => ({ a: "bus", b: n }))
  const w: Wire[] = k === 0 ? [{ a: "client", b: "bus" }, ...nodes] : [{ a: "client", b: "coord" }, { a: "coord", b: "bus" }, ...nodes]
  if (k >= 2) w.push({ a: "coord", b: "n4" }, { a: "n4", b: "n3" }, { a: "n3", b: "merkle" })
  if (k >= 3) w.push({ a: "n1", b: "log" }, { a: "n1", b: "mem" }, { a: "mem", b: "sst" }, { a: "mem", b: "bloom" }, { a: "bloom", b: "sst" })
  return w
}

const FOCUS: Record<number, string[]> = {
  4: ["coord", "n1", "n2", "n3", "n4", "merkle", "gossip", "bus-n1", "bus-n2", "bus-n3", "coord-n4", "n4-n3"],
}

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Scales", "Consistent", "Available", "Durable"],
  pressuresLabel: "What each step adds",
  section: sectionLookup("system-design", "key-value-store", sections["key-value-store"]),
  boxes, frames, wires,
  bus: { bus: { x: 330, y: 200 } },
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -120, y: -16, width: 1100, height: 400 },
  navLabel: "Key-value store design steps",
  minWidth: 860,
}

export function KvScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
