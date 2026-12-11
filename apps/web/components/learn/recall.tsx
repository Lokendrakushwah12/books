"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsItem } from "@/components/ui/tabs"
import { CheckboxGroup, CheckboxItem } from "@/components/ui/checkbox-group"
import { Card, CardContent, CardEyebrow, CardGroup, CardHeader } from "@/components/ui/card"
import { gradeFromPoints, type Confidence, type Grade } from "@/lib/srs"
import { learn } from "@/lib/learn-store"
import { heroIcons } from "@/lib/icons-hero"
import { cn } from "@/lib/utils"

export type RecallItem = { id: string; q: string; a: string; points: string[]; context?: string }

const CONF = ["Guessing", "Unsure", "Sure"] as const
const GRADES: { g: Grade; label: string }[] = [
  { g: 0, label: "Missed it" },
  { g: 1, label: "Partly" },
  { g: 2, label: "Got it" },
]

/** Write from memory → rate confidence → compare with the model answer → grade yourself. */
export function RecallCard({ item, onGraded, retry }: {
  item: RecallItem
  onGraded: (grade: Grade, conf: Confidence) => void
  retry?: boolean
}) {
  const [text, setText] = useState("")
  const [conf, setConf] = useState<Confidence>(1)
  const [revealed, setRevealed] = useState(false)
  const [ticked, setTicked] = useState<Set<number>>(new Set())
  const suggested = gradeFromPoints(ticked.size, item.points.length)
  const confidentMiss = revealed && conf === 2 && suggested < 2

  return (
    <CardGroup border="outlined" fluidHover={false} className="bg-background">
      <Card>
        <CardHeader className="pb-1">
          <CardEyebrow className="font-mono">
            {item.context ?? "Recall"}{retry && <span className="text-[var(--series-amber)]"> · again, until you get it</span>}
          </CardEyebrow>
          <p className="text-[18px] leading-[1.45] text-foreground" style={{ fontVariationSettings: "'wght' 560, 'opsz' 20, 'ROND' 15" }}>{item.q}</p>
        </CardHeader>
        <CardContent className="grid gap-3 pb-4">
          <Textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            disabled={revealed}
            placeholder="Answer from memory, in your own words. Messy is fine; blank is not."
            className="text-[15px]"
          />
          {!revealed ? (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[13px] text-muted-foreground">How sure are you?</span>
              <Tabs selectedIndex={conf} onSelect={(i) => setConf(i as Confidence)} size="compact">
                {CONF.map((c, i) => <TabsItem key={c} index={i} label={c} />)}
              </Tabs>
              <Button className="ml-auto" variant="primary" disabled={text.trim().length < 3} onClick={() => setRevealed(true)} trailingIcon={heroIcons["arrow-right"]}>
                Check
              </Button>
            </div>
          ) : (
            <>
              <div className="rounded-xl bg-muted/60 p-3.5 text-[15px] leading-[1.6]">
                <p className="mb-1 text-[12px] text-muted-foreground">Model answer</p>
                {item.a}
              </div>
              <div>
                <p className="mb-1.5 text-[13px] text-muted-foreground">Tick what your answer actually covered. Be strict.</p>
                <CheckboxGroup checkedIndices={ticked}>
                  {item.points.map((p, i) => (
                    <CheckboxItem
                      key={p}
                      index={i}
                      label={p}
                      checked={ticked.has(i)}
                      onToggle={() => setTicked((t) => { const n = new Set(t); if (n.has(i)) n.delete(i); else n.add(i); return n })}
                    />
                  ))}
                </CheckboxGroup>
              </div>
              {confidentMiss && (
                <p className="rounded-xl border border-[var(--series-amber)]/50 bg-[var(--series-amber)]/10 p-3 text-[14px]">
                  You were sure, and you missed part of it. Confident mistakes are the ones you can fix fastest: read the model answer once more, slowly.
                </p>
              )}
              <div className="flex flex-wrap gap-2">
                {GRADES.map(({ g, label }) => (
                  <Button key={g} variant={g === suggested ? "primary" : "secondary"} onClick={() => onGraded(g, conf)}>
                    {label}
                  </Button>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </CardGroup>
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
