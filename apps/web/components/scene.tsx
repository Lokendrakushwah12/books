"use client"
import "@xyflow/react/dist/base.css"
import Link from "next/link"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Handle, Position, ReactFlow, ReactFlowProvider, useReactFlow, type Edge, type Node, type NodeProps } from "@xyflow/react"
import { Button } from "@/components/ui/button"
import { heroIcons } from "@/lib/icons-hero"
import { cn } from "@/lib/utils"

export type Step = { slug: string; title: string; added: string; fixes: string[]; cost: string }
export type Box = { id: string; x: number; y: number; label: string; sub?: string; since: number; w?: number; pill?: boolean }
export type Frame = { id: string; x: number; y: number; w: number; h: number; label?: string; since: number; dim?: boolean }
export type Wire = { a: string; b: string }
export type SceneDef = {
  steps: Step[]
  pressures: string[]
  pressuresLabel: string
  section: (slug: string) => { title: string; href: string }
  boxes: (k: number) => Box[]
  frames: (k: number) => Frame[]
  // a wire is new when its newer end is; ids starting "bus" are junction dots
  wires: (k: number, ids: Set<string>) => Wire[]
  bus?: Record<string, { x: number; y: number }>
  bounds: { x: number; y: number; width: number; height: number }
  navLabel: string
  minWidth?: number
  // ids of boxes, and wires as "a-b", to light up on a step that adds nothing new (a flow, a failure)
  focus?: (k: number) => string[]
  // replaces the default "each section adds one piece" caption, for a scene that lives in one section
  caption?: { lead: string; body: string }
}

const H = 48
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

const NewBadge = () => (
  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-[var(--fluid-accent)] px-1.5 text-[10px] leading-4 text-white" style={{ fontWeight: 600 }}>New</span>
)

function BoxNode({ data }: NodeProps<Node<{ label: string; sub?: string; fresh: boolean; lit: boolean; w: number; pill?: boolean }>>) {
  return (
    <div style={{ width: data.w }} className={cn("scene-box relative grid place-content-center bg-background text-center", data.pill ? "h-8 rounded-full" : "h-12 rounded-[10px]", (data.fresh || data.lit) && "scene-box-fresh")}>
      {data.fresh && <NewBadge />}
      <span className={cn("leading-tight text-foreground", data.pill ? "text-[12px]" : "text-[13px]")} style={{ fontWeight: data.pill ? 400 : 600 }}>{data.label}</span>
      {data.sub && <span className="font-mono text-[10.5px] leading-tight text-muted-foreground">{data.sub}</span>}
      {allHandles}
    </div>
  )
}

function DotNode() {
  return <div className="size-1.5 rounded-full bg-muted-foreground">{allHandles}</div>
}

function FrameNode({ data }: NodeProps<Node<{ label?: string; fresh: boolean }>>) {
  return (
    <div className={cn("scene-frame relative h-full w-full rounded-[18px]", data.fresh && "scene-frame-fresh")}>
      {data.label && <span className="absolute left-3 top-2 font-mono text-[10.5px] text-muted-foreground">{data.label}</span>}
    </div>
  )
}

const nodeTypes = { box: BoxNode, dot: DotNode, frame: FrameNode }

function build(def: SceneDef, k: number): { nodes: Node[]; edges: Edge[] } {
  const fresh = (since: number) => since === k && k > 0
  const lit = new Set(def.focus?.(k) ?? [])
  const bs = def.boxes(k)
  const at = new Map(bs.map((b) => [b.id, b]))
  const nodes: Node[] = def.frames(k).map((f, i) => ({
    id: f.id, type: "frame", position: { x: f.x, y: f.y }, data: { label: f.label, fresh: fresh(f.since) },
    style: { width: f.w, height: f.h, opacity: f.dim ? 0.45 : 1 }, zIndex: -10 + i,
  }))
  for (const b of bs) {
    const w = b.w ?? 120
    nodes.push({ id: b.id, type: "box", position: { x: b.x - w / 2, y: b.y - (b.pill ? 16 : H / 2) }, data: { label: b.label, sub: b.sub, fresh: fresh(b.since), lit: lit.has(b.id), w, pill: b.pill } })
  }
  const ws = def.wires(k, new Set(at.keys()))
  const pos = (id: string) => at.get(id) ?? def.bus![id]
  const since = (id: string) => at.get(id)?.since ?? -1
  for (const id of new Set(ws.flatMap((w) => [w.a, w.b]).filter((id) => id.startsWith("bus")))) {
    nodes.push({ id, type: "dot", position: { x: def.bus![id].x - 3, y: def.bus![id].y - 3 }, data: {} })
  }
  const edges: Edge[] = ws.map(({ a, b }) => {
    const [s, t] = handles(pos(a), pos(b))
    const f = fresh(Math.max(since(a), since(b))) || lit.has(`${a}-${b}`)
    return {
      id: `${a}-${b}`, source: a, target: b, sourceHandle: `s${s}`, targetHandle: `t${t}`,
      type: "smoothstep", animated: f, className: f ? "scene-edge-fresh" : "scene-edge",
      markerEnd: b.startsWith("bus") ? undefined : { type: "arrowclosed", width: 14, height: 14, color: f ? "var(--fluid-accent)" : "var(--muted-foreground)" },
      pathOptions: { borderRadius: 10 },
    } as Edge
  })
  return { nodes, edges }
}

function Canvas({ def, k }: { def: SceneDef; k: number }) {
  const { nodes, edges } = useMemo(() => build(def, k), [def, k])
  const rf = useReactFlow()
  const wrap = useRef<HTMLDivElement>(null)
  const fit = useCallback(() => { rf.fitBounds(def.bounds, { padding: 0.02 }) }, [rf, def])
  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [fit])
  return (
    <div ref={wrap} className="scene-canvas w-full" style={{ aspectRatio: `${def.bounds.width} / ${def.bounds.height}` }}>
      <ReactFlow
        nodes={nodes} edges={edges} nodeTypes={nodeTypes} onInit={fit} minZoom={0.1}
        nodesDraggable={false} nodesConnectable={false} nodesFocusable={false} edgesFocusable={false} elementsSelectable={false}
        panOnDrag={false} panOnScroll={false} zoomOnScroll={false} zoomOnPinch={false} zoomOnDoubleClick={false} preventScrolling={false}
        disableKeyboardA11y proOptions={{ hideAttribution: true }}
      />
    </div>
  )
}

export function Scene({ def, at }: { def: SceneDef; at: number }) {
  const [k, setK] = useState(at)
  const last = def.steps.length - 1
  const step = def.steps[k]
  const before = new Set(def.steps.slice(0, k).flatMap((s) => s.fixes))
  const Check = heroIcons.check, Plus = heroIcons.plus
  const parts = def.boxes(k).map((b) => b.label).join(", ")
  const away = step.slug !== def.steps[at].slug ? def.section(step.slug) : null
  return (
    <figure className="figure not-prose">
      <div className="figure-card">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 pt-4">
          <div className="grid gap-0.5">
            <span className="font-mono text-[12px] tabular-nums text-muted-foreground">Step {k} of {last}</span>
            <p className="text-[17px] leading-tight text-foreground [text-wrap:balance]" style={{ fontWeight: 600 }} role="status">{step.title}</p>
          </div>
          <ul className="ms-auto flex flex-wrap gap-1.5" aria-label={def.pressuresLabel}>
            {def.pressures.map((p) => {
              const now = step.fixes.includes(p), done = before.has(p)
              return (
                <li key={p} className={cn("inline-flex h-6 items-center gap-1 whitespace-nowrap rounded-full px-2 text-[12px]",
                  now ? "bg-[var(--fluid-accent)] text-white" : done ? "bg-[color-mix(in_oklab,var(--foreground)_8%,transparent)] text-foreground" : "text-muted-foreground shadow-[inset_0_0_0_1px_var(--border)]")}>
                  {now ? <Plus size={12} /> : done ? <Check size={12} /> : null}
                  {p}
                  <span className="sr-only">{now ? ", added by this step" : done ? ", added earlier" : ", not yet"}</span>
                </li>
              )
            })}
          </ul>
        </div>
        <div className="stage mx-3 mt-4 overflow-x-auto overscroll-x-contain rounded-2xl sm:mx-4" tabIndex={0} role="region" aria-label="Diagram, scrolls sideways on small screens">
          <div style={{ minWidth: def.minWidth ?? 680 }} role="img" aria-label={`${step.title}. Parts: ${parts}.`}>
            <ReactFlowProvider><Canvas def={def} k={k} /></ReactFlowProvider>
          </div>
        </div>
        <dl className="grid gap-1.5 px-4 pt-4 text-[14px] leading-[1.5]">
          <div className="flex gap-3"><dt className="w-12 shrink-0 text-muted-foreground">Adds</dt><dd className="text-foreground [text-wrap:pretty]">{step.added}</dd></div>
          <div className="flex gap-3"><dt className="w-12 shrink-0 text-muted-foreground">Costs</dt><dd className="text-foreground [text-wrap:pretty]">{step.cost}</dd></div>
        </dl>
        <nav className="mt-4 flex flex-wrap items-center gap-3 border-t border-border px-4 py-3" aria-label={def.navLabel}>
          <Button variant="secondary" size="compact" leadingIcon={heroIcons["arrow-left"]} disabled={k === 0} onClick={() => setK(k - 1)}>Back</Button>
          <Button variant="primary" size="compact" trailingIcon={heroIcons["arrow-right"]} disabled={k === last} onClick={() => setK(k + 1)}>Next</Button>
          <ol className="flex items-center">
            {def.steps.map((s, i) => (
              <li key={i}>
                <button type="button" onClick={() => setK(i)} aria-label={`Step ${i}: ${s.title}`} aria-current={i === k ? "step" : undefined}
                  className="grid size-6 place-items-center rounded-full">
                  <span className={cn("block h-1.5 rounded-full transition-[width,background-color] duration-150", i === k ? "w-4 bg-[var(--fluid-accent)]" : i < k ? "w-1.5 bg-muted-foreground" : "w-1.5 bg-[var(--border)]")} />
                </button>
              </li>
            ))}
          </ol>
          {away && (
            <Link href={away.href} className="ms-auto text-[13px] text-muted-foreground underline decoration-dotted underline-offset-4 hover:text-foreground">
              Read “{away.title}”
            </Link>
          )}
        </nav>
      </div>
      <figcaption className="mt-3 max-w-[44rem] text-[14px] leading-[1.55] text-muted-foreground [text-wrap:pretty]">
        <span className="text-foreground">{def.caption?.lead ?? "The system so far."}</span> {def.caption?.body ?? "Each section of this chapter adds one piece to the same diagram. Step back to see what came before, or ahead to see where it goes."}
      </figcaption>
    </figure>
  )
}

export const sectionLookup = (book: string, chapter: string, list: { slug: string; title: string }[]) => (slug: string) => ({
  title: list.find((s) => s.slug === slug)?.title ?? slug,
  href: `/${book}/${chapter}/${slug}`,
})
