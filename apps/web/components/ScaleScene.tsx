"use client"
import "@xyflow/react/dist/base.css"
import Link from "next/link"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Handle, Position, ReactFlow, ReactFlowProvider, useReactFlow, type Edge, type Node, type NodeProps } from "@xyflow/react"
import { Button } from "@/components/ui/button"
import { heroIcons } from "@/lib/icons-hero"
import { cn } from "@/lib/utils"

type Pressure = "Load" | "Availability" | "Latency" | "Data size"
const PRESSURES: Pressure[] = ["Load", "Availability", "Latency", "Data size"]

const STEPS: { slug: string; title: string; added: string; fixes: Pressure[]; cost: string }[] = [
  { slug: "split-the-database-out", title: "One box", added: "Web app, database and cache share one server.", fixes: [], cost: "If that server dies, everything is down." },
  { slug: "split-the-database-out", title: "Split the database out", added: "The database moves to its own machine.", fixes: ["Load"], cost: "Every query now crosses the network." },
  { slug: "vertical-vs-horizontal-scaling", title: "Scale out", added: "A second web server joins the first.", fixes: ["Load"], cost: "Nothing sends traffic to it yet." },
  { slug: "load-balancer", title: "Load balancer", added: "A load balancer holds the one public IP and spreads requests.", fixes: ["Load", "Availability"], cost: "The balancer itself must run as a pair." },
  { slug: "database-replication", title: "Read replicas", added: "The database becomes one primary for writes and two replicas for reads.", fixes: ["Load", "Availability"], cost: "A read right after a write can be stale." },
  { slug: "cache", title: "Cache", added: "A cache answers hot reads before they reach the database.", fixes: ["Latency", "Load"], cost: "Cache and database can disagree for a while." },
  { slug: "cdn", title: "CDN", added: "A CDN serves static files from near the user.", fixes: ["Latency"], cost: "You pay per byte, and files need versioned names." },
  { slug: "stateless-web-tier", title: "Stateless web tier", added: "Sessions move to a shared store, so any server can take any request.", fixes: ["Load"], cost: "One more store that has to stay up." },
  { slug: "multiple-data-centers", title: "Multiple data centres", added: "GeoDNS sends users to the nearest of two data centres.", fixes: ["Availability", "Latency"], cost: "Regions sync late and can briefly disagree." },
  { slug: "message-queue", title: "Message queue", added: "Slow jobs go on a queue, and workers pick them up.", fixes: ["Load"], cost: "Work turns async, so you need retries and idempotency." },
  { slug: "logging-metrics-automation", title: "Logs, metrics, automation", added: "Logs, metrics and CI cover every tier.", fixes: [], cost: "More tooling, but you can see what broke." },
  { slug: "sharding-the-database", title: "Shard the database", added: "The data splits across four shards, each with its own replicas.", fixes: ["Data size"], cost: "Resharding, hot keys, and no cheap cross-shard joins." },
  { slug: "the-checklist", title: "Millions of users", added: "Every tier is redundant, and state lives in a few stores.", fixes: [], cost: "Each box is one more thing to run." },
]
const LAST = STEPS.length - 1
const SECTION: Record<string, string> = { "split-the-database-out": "Split the database out", "vertical-vs-horizontal-scaling": "Vertical vs horizontal scaling", "load-balancer": "Load balancer", "database-replication": "Database replication", "cache": "Cache", "cdn": "CDN", "stateless-web-tier": "Stateless web tier", "multiple-data-centers": "Multiple data centers", "message-queue": "Message queue", "logging-metrics-automation": "Logging, metrics, automation", "sharding-the-database": "Sharding the database", "the-checklist": "The checklist" }

const W = 120, H = 48
type Box = { id: string; x: number; y: number; label: string; sub?: string; since: number }

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "user", x: 0, y: 200, label: "Users", sub: "browser, app", since: 0 },
    { id: "dns", x: 0, y: 90, label: k >= 8 ? "GeoDNS" : "DNS", sub: "name → IP", since: k >= 8 ? 8 : 0 },
  ]
  if (k === 0) return [...b, { id: "box", x: 380, y: 200, label: "One server", sub: "web, db, cache", since: 0 }]
  if (k >= 6) b.push({ id: "cdn", x: 0, y: 310, label: "CDN", sub: "static files", since: 6 })
  if (k >= 3) b.push({ id: "lb", x: 190, y: 200, label: "Load balancer", sub: "public IP", since: 3 })
  const webs = k >= 7 ? 3 : k >= 2 ? 2 : 1
  for (let i = 0; i < webs; i++) b.push({ id: `web${i}`, x: 380, y: 200 + (i - (webs - 1) / 2) * 72, label: `Web ${i + 1}`, sub: k >= 7 ? "stateless" : "app", since: [1, 2, 7][i] })
  if (k >= 5) b.push({ id: "cache", x: 580, y: 40, label: "Cache", sub: "hot reads", since: 5 })
  if (k >= 7) b.push({ id: "session", x: 580, y: 360, label: "Sessions", sub: "shared store", since: 7 })
  if (k >= 9) {
    b.push({ id: "queue", x: 380, y: 440, label: "Queue", sub: "slow jobs", since: 9 })
    b.push({ id: "workers", x: 580, y: 440, label: "Workers", sub: "resize, email", since: 9 })
  }
  if (k >= 11) for (let i = 0; i < 4; i++) b.push({ id: `shard${i}`, x: 780, y: 104 + i * 64, label: `Shard ${i}`, sub: "+ replicas", since: 11 })
  else if (k >= 4) b.push(
    { id: "db", x: 780, y: 120, label: "Primary", sub: "all writes", since: 4 },
    { id: "rep0", x: 780, y: 200, label: "Replica", sub: "reads", since: 4 },
    { id: "rep1", x: 780, y: 280, label: "Replica", sub: "reads", since: 4 },
  )
  else b.push({ id: "db", x: 780, y: 200, label: "Database", sub: "own machine", since: 1 })
  return b
}

function links(k: number, ids: Set<string>, since: (id: string) => number): { a: string; b: string; since: number }[] {
  const l = [{ a: "user", b: "dns", since: since("dns") }]
  if (k === 0) return [...l, { a: "user", b: "box", since: 0 }]
  const webs = [...ids].filter((id) => id.startsWith("web"))
  if (ids.has("lb")) {
    l.push({ a: "user", b: "lb", since: 3 })
    for (const w of webs) l.push({ a: "lb", b: w, since: Math.max(3, since(w)) })
  } else l.push({ a: "user", b: "web0", since: 1 })
  if (ids.has("cdn")) l.push({ a: "user", b: "cdn", since: 6 })
  const from = webs.length > 1 ? "bus" : "web0"
  if (from === "bus") for (const w of webs) l.push({ a: w, b: "bus", since: since(w) })
  for (const id of ids) if (["db", "cache", "session", "queue"].includes(id) || /^(rep|shard)/.test(id)) l.push({ a: from, b: id, since: since(id) })
  if (ids.has("workers")) l.push({ a: "queue", b: "workers", since: 9 })
  return l
}

const SIDES = { l: Position.Left, r: Position.Right, t: Position.Top, b: Position.Bottom }
function handles(a: { x: number; y: number }, b: { x: number; y: number }): [keyof typeof SIDES, keyof typeof SIDES] {
  const dx = b.x - a.x, dy = b.y - a.y
  if (Math.abs(dx) >= Math.abs(dy) * 1.2) return dx > 0 ? ["r", "l"] : ["l", "r"]
  return dy > 0 ? ["b", "t"] : ["t", "b"]
}

const allHandles = (["l", "r", "t", "b"] as const).flatMap((s) => [
  <Handle key={`s${s}`} id={`s${s}`} type="source" position={SIDES[s]} isConnectable={false} />,
  <Handle key={`t${s}`} id={`t${s}`} type="target" position={SIDES[s]} isConnectable={false} />,
])

type BoxData = { label: string; sub?: string; fresh: boolean }
function BoxNode({ data }: NodeProps<Node<BoxData>>) {
  return (
    <div className={cn("scene-box relative grid h-12 w-[120px] place-content-center rounded-[10px] bg-background text-center", data.fresh && "scene-box-fresh")}>
      {data.fresh && <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-[var(--fluid-accent)] px-1.5 text-[10px] leading-4 text-white" style={{ fontWeight: 600 }}>New</span>}
      <span className="text-[13px] leading-tight text-foreground" style={{ fontWeight: 600 }}>{data.label}</span>
      {data.sub && <span className="font-mono text-[10.5px] leading-tight text-muted-foreground">{data.sub}</span>}
      {allHandles}
    </div>
  )
}

function DotNode() {
  return <div className="size-1.5 rounded-full bg-muted-foreground">{allHandles}</div>
}

function FrameNode({ data }: NodeProps<Node<{ label: string; fresh: boolean }>>) {
  return (
    <div className={cn("scene-frame relative h-full w-full rounded-[18px]", data.fresh && "scene-frame-fresh")}>
      {data.label && <span className="absolute left-3 top-2 font-mono text-[10.5px] text-muted-foreground">{data.label}</span>}
    </div>
  )
}

function BarNode({ data }: NodeProps<Node<{ fresh: boolean }>>) {
  return (
    <div className={cn("scene-box relative grid h-8 w-[520px] place-content-center rounded-full bg-background text-[12px] text-foreground", data.fresh && "scene-box-fresh")}>
      {data.fresh && <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-[var(--fluid-accent)] px-1.5 text-[10px] leading-4 text-white" style={{ fontWeight: 600 }}>New</span>}
      Logs, metrics and CI, across every box
    </div>
  )
}

const nodeTypes = { box: BoxNode, dot: DotNode, frame: FrameNode, bar: BarNode }
const BOUNDS = { x: -70, y: -50, width: 940, height: 530 }

function build(k: number): { nodes: Node[]; edges: Edge[] } {
  const bs = boxes(k)
  const fresh = (since: number) => since === k && k > 0 && k < LAST
  const pos = new Map<string, { x: number; y: number }>(bs.map((b) => [b.id, b]))
  pos.set("bus", { x: 490, y: 200 })
  const nodes: Node[] = []
  if (k >= 8) nodes.push(
    { id: "dc2", type: "frame", position: { x: 128, y: -2 }, data: { label: "", fresh: false }, style: { width: 740, height: 484, opacity: 0.45 }, zIndex: -2 },
    { id: "dc", type: "frame", position: { x: 118, y: -12 }, data: { label: "us-east, with eu-west behind it", fresh: k === 8 }, style: { width: 740, height: 484 }, zIndex: -1 },
  )
  if (k >= 10) nodes.push({ id: "logs", type: "bar", position: { x: 228, y: -44 }, data: { fresh: k === 10 } })
  for (const b of bs) nodes.push({ id: b.id, type: "box", position: { x: b.x - W / 2, y: b.y - H / 2 }, data: { label: b.label, sub: b.sub, fresh: fresh(b.since) } })
  const ids = new Set(bs.map((b) => b.id))
  const since = (id: string) => bs.find((b) => b.id === id)!.since
  const ls = links(k, ids, since)
  if (ls.some((l) => l.b === "bus")) nodes.push({ id: "bus", type: "dot", position: { x: 490 - 3, y: 200 - 3 }, data: {} })
  const edges: Edge[] = ls.map((l) => {
    const [s, t] = handles(pos.get(l.a)!, pos.get(l.b)!)
    const f = fresh(l.since)
    return {
      id: `${l.a}-${l.b}`, source: l.a, target: l.b, sourceHandle: `s${s}`, targetHandle: `t${t}`,
      type: "smoothstep", animated: f, className: f ? "scene-edge-fresh" : "scene-edge",
      markerEnd: l.b === "bus" ? undefined : { type: "arrowclosed", width: 14, height: 14, color: f ? "var(--fluid-accent)" : "var(--muted-foreground)" },
      pathOptions: { borderRadius: 10 },
    } as Edge
  })
  return { nodes, edges }
}

function Canvas({ k }: { k: number }) {
  const { nodes, edges } = useMemo(() => build(k), [k])
  const rf = useReactFlow()
  const wrap = useRef<HTMLDivElement>(null)
  const fit = useCallback(() => { rf.fitBounds(BOUNDS, { padding: 0.02 }) }, [rf])
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [fit])
  return (
    <div ref={wrap} className="scene-canvas aspect-[940/530] w-full">
      <ReactFlow
        nodes={nodes} edges={edges} nodeTypes={nodeTypes} onInit={fit} minZoom={0.1}
        nodesDraggable={false} nodesConnectable={false} nodesFocusable={false} edgesFocusable={false} elementsSelectable={false}
        panOnDrag={false} panOnScroll={false} zoomOnScroll={false} zoomOnPinch={false} zoomOnDoubleClick={false} preventScrolling={false}
        disableKeyboardA11y proOptions={{ hideAttribution: true }}
      />
    </div>
  )
}

export function ScaleScene({ at }: { at: number }) {
  const [k, setK] = useState(at)
  const step = STEPS[k]
  const before = new Set(STEPS.slice(0, k).flatMap((s) => s.fixes))
  const Check = heroIcons.check, Plus = heroIcons.plus
  const parts = boxes(k).map((b) => b.label).join(", ")
  return (
    <figure className="figure not-prose">
      <div className="figure-card">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 pt-4">
          <div className="grid gap-0.5">
            <span className="font-mono text-[12px] tabular-nums text-muted-foreground">Step {k} of {LAST}</span>
            <p className="text-[17px] leading-tight text-foreground [text-wrap:balance]" style={{ fontWeight: 600 }} role="status">{step.title}</p>
          </div>
          <ul className="ms-auto flex flex-wrap gap-1.5" aria-label="The four pressures">
            {PRESSURES.map((p) => {
              const now = step.fixes.includes(p), done = before.has(p)
              return (
                <li key={p} className={cn("inline-flex h-6 items-center gap-1 whitespace-nowrap rounded-full px-2 text-[12px]",
                  now ? "bg-[var(--fluid-accent)] text-white" : done ? "bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] text-foreground" : "text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]")}>
                  {now ? <Plus size={12} /> : done ? <Check size={12} /> : null}
                  {p}
                  <span className="sr-only">{now ? ", eased by this step" : done ? ", eased earlier" : ", not yet addressed"}</span>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="stage mx-3 mt-4 overflow-x-auto overscroll-x-contain rounded-2xl sm:mx-4" tabIndex={0} role="region" aria-label="Diagram, scrolls sideways on small screens">
          <div className="min-w-[680px]" role="img" aria-label={`${step.title}. Parts: ${parts}.`}>
            <ReactFlowProvider><Canvas k={k} /></ReactFlowProvider>
          </div>
        </div>
        <dl className="grid gap-1.5 px-4 pt-4 text-[14px] leading-[1.5]">
          <div className="flex gap-3"><dt className="w-12 shrink-0 text-muted-foreground">Adds</dt><dd className="text-foreground [text-wrap:pretty]">{step.added}</dd></div>
          <div className="flex gap-3"><dt className="w-12 shrink-0 text-muted-foreground">Costs</dt><dd className="text-foreground [text-wrap:pretty]">{step.cost}</dd></div>
        </dl>
        <nav className="mt-4 flex flex-wrap items-center gap-3 border-t border-border px-4 py-3" aria-label="Scaling steps">
          <Button variant="secondary" size="compact" leadingIcon={heroIcons["arrow-left"]} disabled={k === 0} onClick={() => setK(k - 1)}>Back</Button>
          <Button variant="primary" size="compact" trailingIcon={heroIcons["arrow-right"]} disabled={k === LAST} onClick={() => setK(k + 1)}>Next</Button>
          <ol className="flex items-center">
            {STEPS.map((s, i) => (
              <li key={i}>
                <button type="button" onClick={() => setK(i)} aria-label={`Step ${i}: ${s.title}`} aria-current={i === k ? "step" : undefined}
                  className="grid size-6 place-items-center rounded-full">
                  <span className={cn("block h-1.5 rounded-full transition-[width,background-color] duration-150", i === k ? "w-4 bg-[var(--fluid-accent)]" : i < k ? "w-1.5 bg-muted-foreground" : "w-1.5 bg-[var(--border)]")} />
                </button>
              </li>
            ))}
          </ol>
          {step.slug !== STEPS[at].slug && (
            <Link href={`/system-design/scale/${step.slug}`} className="ms-auto text-[13px] text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground">
              Read “{SECTION[step.slug]}”
            </Link>
          )}
        </nav>
      </div>
      <figcaption className="mt-3 max-w-[44rem] text-[14px] leading-[1.55] text-muted-foreground [text-wrap:pretty]">
        <span className="text-foreground">The system so far.</span> Each section of this chapter adds one piece to the same diagram. Step back to see what came before, or ahead to see where it goes.
      </figcaption>
    </figure>
  )
}
