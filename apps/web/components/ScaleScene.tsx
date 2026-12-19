"use client"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { heroIcons } from "@/lib/icons-hero"
import { C } from "./fig"

type Pressure = "Load" | "Availability" | "Latency" | "Data size"
const PRESSURES: Pressure[] = ["Load", "Availability", "Latency", "Data size"]

const STEPS: { slug: string; title: string; added: string; fixes: Pressure[]; cost: string }[] = [
  { slug: "split-the-database-out", title: "One box", added: "Web app, database and cache share one server", fixes: [], cost: "If that server dies, everything is down" },
  { slug: "split-the-database-out", title: "Split the database out", added: "+ Database on its own machine", fixes: ["Load"], cost: "Every query now crosses the network" },
  { slug: "vertical-vs-horizontal-scaling", title: "Scale out", added: "+ A second web server", fixes: ["Load"], cost: "Nothing sends traffic to it yet" },
  { slug: "load-balancer", title: "Load balancer", added: "+ Load balancer holding the one public IP", fixes: ["Load", "Availability"], cost: "The balancer itself must run as a pair" },
  { slug: "database-replication", title: "Read replicas", added: "Database → one primary, two replicas", fixes: ["Load", "Availability"], cost: "A read right after a write can be stale" },
  { slug: "cache", title: "Cache", added: "+ Cache in front of the database", fixes: ["Latency", "Load"], cost: "Cache and database can disagree for a while" },
  { slug: "cdn", title: "CDN", added: "+ CDN serving static files near users", fixes: ["Latency"], cost: "You pay per byte; files need versioned names" },
  { slug: "stateless-web-tier", title: "Stateless web tier", added: "+ Shared session store; any server takes any request", fixes: ["Load"], cost: "One more store that has to stay up" },
  { slug: "multiple-data-centers", title: "Multiple data centres", added: "+ GeoDNS and a second data centre", fixes: ["Availability", "Latency"], cost: "Regions sync late and can briefly disagree" },
  { slug: "message-queue", title: "Message queue", added: "+ Queue and workers for slow jobs", fixes: ["Load"], cost: "Work turns async; you need retries and idempotency" },
  { slug: "logging-metrics-automation", title: "Logs, metrics, automation", added: "+ Logs, metrics and CI across every tier", fixes: [], cost: "More tooling, but you can see what broke" },
  { slug: "sharding-the-database", title: "Shard the database", added: "Database → four shards, each with replicas", fixes: ["Data size"], cost: "Resharding, hot keys, no cheap cross-shard joins" },
  { slug: "the-checklist", title: "Millions of users", added: "Every tier is redundant, and state lives in a few stores", fixes: [], cost: "Each box above is one more thing to run" },
]

const W = 104, H = 42
type Node = { id: string; x: number; y: number; label: string; sub?: string; since: number }

function nodes(k: number): Node[] {
  const n: Node[] = [{ id: "user", x: 64, y: 190, label: "Users", sub: "browser, app", since: 0 }]
  n.push({ id: "dns", x: 64, y: 90, label: k >= 8 ? "GeoDNS" : "DNS", sub: "name → IP", since: k >= 8 ? 8 : 0 })
  if (k === 0) return [...n, { id: "box", x: 420, y: 190, label: "One server", sub: "web + db + cache", since: 0 }]
  if (k >= 6) n.push({ id: "cdn", x: 64, y: 290, label: "CDN", sub: "static files", since: 6 })
  if (k >= 3) n.push({ id: "lb", x: 250, y: 190, label: "Load balancer", sub: "public IP", since: 3 })
  const webs = k >= 7 ? 3 : k >= 2 ? 2 : 1
  for (let i = 0; i < webs; i++) n.push({ id: `web${i}`, x: 420, y: 190 + (i - (webs - 1) / 2) * 58, label: `Web ${i + 1}`, sub: k >= 7 ? "stateless" : "app", since: i === 0 ? 1 : i === 1 ? 2 : 7 })
  if (k >= 5) n.push({ id: "cache", x: 560, y: 70, label: "Cache", sub: "hot reads", since: 5 })
  if (k >= 7) n.push({ id: "session", x: 560, y: 300, label: "Sessions", sub: "shared store", since: 7 })
  if (k >= 9) {
    n.push({ id: "queue", x: 500, y: 360, label: "Queue", sub: "jobs", since: 9 })
    n.push({ id: "workers", x: 640, y: 360, label: "Workers", sub: "resize, email", since: 9 })
  }
  if (k >= 11) for (let i = 0; i < 4; i++) n.push({ id: `shard${i}`, x: 700, y: 100 + i * 60, label: `Shard ${i}`, sub: "+ replicas", since: 11 })
  else if (k >= 4) {
    n.push({ id: "db", x: 700, y: 130, label: "Primary", sub: "all writes", since: 4 })
    n.push({ id: "rep0", x: 700, y: 200, label: "Replica", sub: "serves reads", since: 4 })
    n.push({ id: "rep1", x: 700, y: 260, label: "Replica", sub: "serves reads", since: 4 })
  } else n.push({ id: "db", x: 700, y: 190, label: "Database", sub: "one machine", since: 1 })
  return n
}

function edges(k: number, by: Map<string, Node>): { a: string; b: string; since: number; dashed?: boolean }[] {
  const e: { a: string; b: string; since: number; dashed?: boolean }[] = [{ a: "user", b: "dns", since: by.get("dns")!.since, dashed: true }]
  const webs = [...by.keys()].filter((id) => id.startsWith("web"))
  if (k === 0) return [...e, { a: "user", b: "box", since: 0 }]
  if (by.has("lb")) {
    e.push({ a: "user", b: "lb", since: 3 })
    for (const w of webs) e.push({ a: "lb", b: w, since: Math.max(3, by.get(w)!.since) })
  } else e.push({ a: "user", b: "web0", since: 1 })
  if (by.has("cdn")) e.push({ a: "user", b: "cdn", since: 6 })
  const outs = [...by.keys()].filter((id) => ["db", "cache", "session", "queue"].includes(id) || id.startsWith("rep") || id.startsWith("shard"))
  if (webs.length > 1) for (const w of webs) e.push({ a: w, b: "bus", since: by.get(w)!.since })
  const from = webs.length > 1 ? "bus" : "web0"
  for (const d of outs) e.push({ a: from, b: d, since: by.get(d)!.since })
  if (by.has("workers")) e.push({ a: "queue", b: "workers", since: 9 })
  return e
}

const BUS: Node = { id: "bus", x: 500, y: 190, label: "", since: 0 }

function side(a: Node, b: Node): [number, number, number, number] {
  const size = (n: Node) => (n.id === "bus" ? [0, 0] : [W, H])
  const [aw, ah] = size(a), [bw, bh] = size(b)
  const dx = b.x - a.x, dy = b.y - a.y
  if (Math.abs(dx) * H > Math.abs(dy) * W) {
    const s = Math.sign(dx)
    return [a.x + (s * aw) / 2, a.y, b.x - (s * bw) / 2, b.y]
  }
  const s = Math.sign(dy)
  return [a.x, a.y + (s * ah) / 2, b.x, b.y - (s * bh) / 2]
}

export function ScaleScene({ at }: { at: number }) {
  const [k, setK] = useState(at)
  const step = STEPS[k]
  const ns = nodes(k)
  const by = new Map([...ns, BUS].map((n) => [n.id, n]))
  const es = edges(k, by)
  const fixedBefore = new Set(STEPS.slice(0, k).flatMap((s) => s.fixes))
  return (
    <figure className="figure not-prose">
      <div className="figure-card">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-border px-4 py-3">
          <span className="font-mono text-[12px] text-muted-foreground">Step {k} of {STEPS.length - 1}</span>
          <span className="text-[15px] text-foreground" style={{ fontWeight: 600 }}>{step.title}</span>
          <span className="ml-auto flex flex-wrap gap-1.5">
            {PRESSURES.map((p) => {
              const now = step.fixes.includes(p), done = fixedBefore.has(p)
              return (
                <span key={p} className="inline-flex h-6 items-center gap-1.5 rounded-full border border-border px-2 text-[11px]" style={{ color: now ? "var(--foreground)" : done ? "var(--foreground)" : C.muted, opacity: now || done ? 1 : 0.6 }}>
                  <span className="size-1.5 rounded-full" style={{ background: now ? C.violet : done ? C.green : "transparent", border: now || done ? "none" : `1px solid ${C.muted}` }} />
                  {p}
                </span>
              )
            })}
          </span>
        </div>
        <div className="stage m-3 rounded-2xl sm:m-4">
          <svg viewBox="0 0 770 400" className="block h-auto w-full" role="img" aria-label={`${step.title}: ${step.added}`}>
            <defs>
              <marker id="ss-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0 0 L8 4 L0 8 z" fill="context-stroke" />
              </marker>
            </defs>
            {k >= 8 && (
              <g className="scene-in">
                <rect x={194} y={32} width={570} height={366} rx={18} fill="none" stroke={C.muted} strokeOpacity={0.35} strokeDasharray="4 5" transform="translate(-6 -6)" />
                <rect x={194} y={32} width={570} height={366} rx={18} fill="none" stroke={C.muted} strokeOpacity={0.6} strokeDasharray="4 5" />
                <text x={208} y={50} textAnchor="start" className="font-mono" fontSize={10} fill={C.muted}>data centre us-east (eu-west behind)</text>
              </g>
            )}
            {k >= 10 && (
              <g className="scene-in">
                <rect x={300} y={8} width={360} height={24} rx={12} fill="var(--background)" stroke={k === 10 ? C.violet : "var(--border)"} strokeWidth={k === 10 ? 2 : 1} />
                <text x={480} y={24} textAnchor="middle" fontSize={11} fill="var(--foreground)">Logs · metrics · CI, across every box</text>
              </g>
            )}
            {es.map((e) => {
              const [x1, y1, x2, y2] = side(by.get(e.a)!, by.get(e.b)!)
              const fresh = e.since === k && k > 0
              return (
                <line key={`${e.a}-${e.b}`} x1={x1} y1={y1} x2={x2} y2={y2} markerEnd={e.b === "bus" ? undefined : "url(#ss-arrow)"}
                  className={fresh ? "scene-flow" : undefined}
                  stroke={fresh ? C.violet : C.muted} strokeOpacity={fresh ? 1 : 0.45} strokeWidth={fresh ? 1.6 : 1}
                  strokeDasharray={e.dashed || fresh ? "4 4" : undefined} />
              )
            })}
            {ns.map((n) => {
              const fresh = n.since === k && k > 0 && k < STEPS.length - 1
              return (
                <g key={n.id} className="scene-in" transform={`translate(${n.x - W / 2} ${n.y - H / 2})`}>
                  <rect width={W} height={H} rx={10} fill="var(--background)" stroke={fresh ? C.violet : "var(--border)"} strokeWidth={fresh ? 2 : 1} />
                  <text x={W / 2} y={18} textAnchor="middle" fontSize={12} fill="var(--foreground)" style={{ fontWeight: 600 }}>{n.label}</text>
                  {n.sub && <text x={W / 2} y={32} textAnchor="middle" fontSize={9.5} className="font-mono" fill={C.muted}>{n.sub}</text>}
                </g>
              )
            })}
          </svg>
        </div>
        <div className="grid gap-1 px-4 pb-1 text-[13.5px] leading-[1.5]">
          <p className="text-foreground">{step.added}</p>
          <p className="text-muted-foreground">Cost: {step.cost}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 border-t border-border px-4 py-3 mt-3">
          <Button variant="secondary" size="compact" leadingIcon={heroIcons["arrow-left"]} disabled={k === 0} onClick={() => setK(k - 1)}>Back</Button>
          <Button variant="secondary" size="compact" trailingIcon={heroIcons["arrow-right"]} disabled={k === STEPS.length - 1} onClick={() => setK(k + 1)}>Next</Button>
          <span className="flex gap-1" aria-hidden>
            {STEPS.map((_, i) => (
              <button key={i} tabIndex={-1} onClick={() => setK(i)} className="size-2 rounded-full" style={{ background: i === k ? C.violet : i < k ? C.muted : "var(--border)" }} />
            ))}
          </span>
          {k !== at && step.slug !== STEPS[at].slug && (
            <Link href={`/system-design/scale/${step.slug}`} className="ml-auto text-[13px] text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground">Read this step</Link>
          )}
        </div>
      </div>
      <figcaption className="mt-3 max-w-[44rem] text-[14px] leading-[1.55] text-muted-foreground">
        <span className="text-foreground">The system so far.</span> Each section of this chapter adds one piece to the same diagram. Step back to see what came before, or ahead to see where it goes.
      </figcaption>
    </figure>
  )
}
