"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { RadioGroup, RadioItem } from "@/components/ui/radio-group"
import { Tabs, TabsItem } from "@/components/ui/tabs"
import { CheckboxGroup, CheckboxItem } from "@/components/ui/checkbox-group"
import { Card, CardContent, CardEyebrow, CardGroup, CardHeader } from "@/components/ui/card"
import { gradeChoice, type Confidence, type Grade } from "@/lib/srs"
import type { Option } from "@/books/practice-types"
import { learn } from "@/lib/learn-store"
import { heroIcons } from "@/lib/icons-hero"
import { cn } from "@/lib/utils"

export type RecallItem = { id: string; q: string; a: string; points: string[]; options: Option[]; context?: string }

const CONF = ["Guessing", "Unsure", "Sure"] as const

/** Stable per-card shuffle, so the right answer isn't always first and doesn't move between visits. */
export function shuffled<T>(xs: T[], seed: string): T[] {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const out = [...xs]
  for (let i = out.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0
    const j = h % (i + 1)
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Pick → rate confidence → auto-graded, with why each option is right or wrong. */
export function RecallCard({ item, onGraded, retry }: {
  item: RecallItem
  onGraded: (grade: Grade, conf: Confidence) => void
  retry?: boolean
}) {
  // a fresh order each time the card is shown, so position can't be memorised
  const [seed] = useState(() => `${item.id}:${Math.random()}`)
  const options = useMemo(() => shuffled(item.options, seed), [item, seed])
  const multi = isMulti(options)
  const [picked, setPicked] = useState<Set<number>>(new Set())
  const [conf, setConf] = useState<Confidence>(1)
  const [revealed, setRevealed] = useState(false)
  const grade = gradeChoice(options, picked)
  const toggle = (i: number) => setPicked((p) => togglePick(p, i, multi))

  return (
    <CardGroup border="outlined" fluidHover={false} className="bg-background">
      <Card>
        <CardHeader className="pb-1">
          <CardEyebrow className="font-mono">
            {item.context ?? "Recall"}{retry && <span className="text-[var(--series-amber)]"> · again, until you get it</span>}
          </CardEyebrow>
          <p className="text-[18px] leading-[1.45] text-foreground" style={{ fontVariationSettings: "'wght' 560, 'opsz' 20, 'ROND' 15" }}>
            {item.q.replace(/\s*\(select all that apply\)\s*$/i, "")}
          </p>
          <p className="font-mono text-[12px] text-muted-foreground">{multi ? "Select all that apply" : "Pick one"}</p>
        </CardHeader>
        <CardContent className="grid gap-3 pb-4">
          {!revealed ? (
            <>
              <ChoicePicker options={options} picked={picked} onToggle={toggle} />
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[13px] text-muted-foreground">How sure are you?</span>
                <Tabs selectedIndex={conf} onSelect={(i) => setConf(i as Confidence)} size="compact">
                  {CONF.map((c, i) => <TabsItem key={c} index={i} label={c} />)}
                </Tabs>
                <Button className="ml-auto" variant="primary" disabled={!picked.size} onClick={() => setRevealed(true)} trailingIcon={heroIcons["arrow-right"]}>
                  Check
                </Button>
              </div>
            </>
          ) : (
            <>
              <ChoiceResults options={options} picked={picked} />
              <div className="rounded-xl bg-muted/60 p-3.5 text-[15px] leading-[1.6]">
                <p className="mb-1 text-[12px] text-muted-foreground">In one breath</p>
                {item.a}
              </div>
              {conf === 2 && grade < 2 && (
                <p className="rounded-xl border border-[var(--series-amber)]/50 bg-[var(--series-amber)]/10 p-3 text-[14px]">
                  You were sure, and it wasn't fully right. Confident mistakes are the ones you can fix fastest: read the reasons above once more, slowly.
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <span className={cn("text-[15px]", grade === 2 ? "text-[var(--series-green)]" : grade === 1 ? "text-[var(--series-amber)]" : "text-destructive")}>
                  {grade === 2 ? "Got it." : grade === 1 ? "Partly. It comes back later this session." : "Missed. It comes back later this session."}
                </span>
                <Button className="ml-auto" variant="primary" onClick={() => onGraded(grade, conf)} trailingIcon={heroIcons["arrow-right"]}>Continue</Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </CardGroup>
  )
}

export const isMulti = (options: Option[]) => options.filter((o) => o.ok).length > 1

/** Picks are stored as the chosen options' texts, one per line; anything else (older typed answers) doesn't parse. */
export function parsePicks(saved: string | undefined, options: Option[]): Set<number> | null {
  if (!saved) return null
  const idx = saved.split("\n").map((l) => options.findIndex((o) => o.t === l))
  return idx.every((i) => i >= 0) ? new Set(idx) : null
}

export const savePicks = (picked: Set<number>, options: Option[]) => [...picked].sort().map((i) => options[i].t).join("\n")

export const stripMulti = (q: string) => q.replace(/\s*\(select all that apply\)\s*$/i, "")

export function togglePick(p: Set<number>, i: number, multi: boolean) {
  if (!multi) return new Set([i])
  const n = new Set(p); if (n.has(i)) n.delete(i); else n.add(i); return n
}

export function ChoicePicker({ options, picked, onToggle }: { options: Option[]; picked: Set<number>; onToggle: (i: number) => void }) {
  return isMulti(options) ? (
    <CheckboxGroup checkedIndices={picked} className="w-full">
      {options.map((o, i) => <CheckboxItem key={o.t} index={i} label={o.t} checked={picked.has(i)} onToggle={() => onToggle(i)} />)}
    </CheckboxGroup>
  ) : (
    <RadioGroup selectedIndex={[...picked][0] ?? -1} className="w-full">
      {options.map((o, i) => <RadioItem key={o.t} index={i} label={o.t} selected={picked.has(i)} onSelect={() => onToggle(i)} />)}
    </RadioGroup>
  )
}

/** Every option marked right / missed / wrong / fine, with its reason. */
export function ChoiceResults({ options, picked }: { options: Option[]; picked: Set<number> }) {
  return (
    <ul className="grid gap-1.5">
      {options.map((o, i) => {
        const mine = picked.has(i)
        const tone = o.ok ? (mine ? "right" : "missed") : mine ? "wrong" : "fine"
        return (
          <li key={o.t} className={cn(
            "grid grid-cols-[20px_minmax(0,1fr)] gap-2 rounded-xl px-3 py-2 text-[15px] leading-[1.5]",
            tone === "right" && "bg-[var(--series-green)]/12",
            tone === "missed" && "bg-[var(--series-amber)]/12",
            tone === "wrong" && "bg-destructive/12",
            tone === "fine" && "text-muted-foreground",
          )}>
            <span className={cn("font-mono", tone === "right" && "text-[var(--series-green)]", tone === "missed" && "text-[var(--series-amber)]", tone === "wrong" && "text-destructive")}>
              {tone === "right" ? "✓" : tone === "missed" ? "+" : tone === "wrong" ? "✗" : "·"}
            </span>
            <span>
              {o.t}
              {tone === "missed" && <span className="block text-[13px] text-[var(--series-amber)]">You missed this one.</span>}
              {o.why && (tone !== "fine" || !o.ok) && <span className="block text-[13px] text-muted-foreground">{o.why}</span>}
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export type SessionResult = { id: string; first: Grade; conf: Confidence; tries: number }

/** Successive relearning inside one sitting: a missed card comes back at the end until recalled. */
export function RecallSession({ book, items, onComplete }: {
  book: string
  items: RecallItem[]
  onComplete: (results: SessionResult[]) => void
}) {
  const [queue, setQueue] = useState(items.map((i) => i.id))
  const [results, setResults] = useState<Record<string, SessionResult>>({})
  const [round, setRound] = useState(0)
  const byId = Object.fromEntries(items.map((i) => [i.id, i]))
  const current = byId[queue[0]]
  const doneCount = items.length - new Set(queue).size

  const grade = (g: Grade, conf: Confidence) => {
    const id = current.id
    learn.logAttempt(book, id, g, conf)
    const prev = results[id]
    const r: SessionResult = prev ? { ...prev, tries: prev.tries + 1 } : { id, first: g, conf, tries: 1 }
    const next = { ...results, [id]: r }
    setResults(next)
    const rest = queue.slice(1)
    if (g === 2) learn.finish(book, id, r.first)
    const q = g === 2 ? rest : [...rest, id]
    setRound((x) => x + 1)
    if (q.length === 0) onComplete(Object.values(next))
    else setQueue(q)
  }

  if (!current) return null
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3 text-[13px] text-muted-foreground">
        <span className="font-mono">{doneCount} / {items.length}</span>
        <div className="flex flex-1 gap-1">
          {items.map((i) => (
            <span key={i.id} className={cn("h-1 flex-1 rounded-full", queue.includes(i.id) ? (results[i.id] ? "bg-[var(--series-amber)]" : "bg-foreground/15") : "bg-[var(--series-green)]")} />
          ))}
        </div>
      </div>
      <RecallCard key={`${current.id}-${round}`} item={current} retry={!!results[current.id]} onGraded={grade} />
    </div>
  )
}
