"use client"

import Link from "next/link"
import { useRef } from "react"
import { getBook } from "@/books"
import { useLearn, learn } from "@/lib/learn-store"
import { now } from "@/lib/clock"
import { calibration, dueCards, nextSection, sectionStatus, streak, type SectionStatus } from "@/lib/progress-stats"
import { cardsOf, sectionHref, sectionsOf } from "@/lib/chapters"
import { MASTERED_STEP } from "@/lib/srs"
import { Button } from "@/components/ui/button"
import { Tooltip } from "@/components/ui/tooltip"
import { LinkButton } from "@/components/link-button"
import { CardGrid } from "@/components/cards"
import { Card, CardDescription, CardHeader } from "@/components/ui/card"
import { heroIcons } from "@/lib/icons-hero"
import { cn } from "@/lib/utils"

const STATUS: Record<SectionStatus, string> = {
  new: "bg-foreground/10",
  attempted: "bg-[var(--series-amber)]/60",
  done: "bg-[var(--fluid-accent)]/70",
  mastered: "bg-[var(--series-green)]",
}

export function Today({ bookSlug }: { bookSlug: string }) {
  const book = getBook(bookSlug)!
  const s = useLearn(bookSlug)
  const file = useRef<HTMLInputElement>(null)
  if (!s) return <div className="min-h-[220px]" />
  const t = now()
  const due = dueCards(book, s, t).length
  const next = nextSection(book, s)
  const all = cardsOf(book)
  const mastered = all.filter((c) => (s.cards[c.id]?.step ?? -1) >= MASTERED_STEP).length
  const cal = calibration(s)
  const days = streak(s, t)

  return (
    <section className="not-prose grid gap-4">
      <div className="grid gap-3 rounded-3xl border border-border bg-muted/40 p-4 sm:p-5">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--fluid-accent)]">Today</p>
        <p className="text-[22px] leading-tight" style={{ fontVariationSettings: "'wght' 640, 'opsz' 24, 'ROND' 15" }}>
          {due ? `${due} card${due > 1 ? "s" : ""} due. Review first, then learn something new.` : next ? "Nothing due. Learn the next section." : "Everything learned. Keep your reviews up."}
        </p>
        <div className="flex flex-wrap gap-2">
          {due > 0 && <LinkButton href={`/${bookSlug}/review`} variant="primary" icon="rotate-ccw">Review {due} due</LinkButton>}
          {next && <LinkButton href={next.href} variant={due ? "secondary" : "primary"} icon="play">Learn {next.n} · {next.title}</LinkButton>}
          <LinkButton href={`/${bookSlug}/mixed`} variant="secondary" icon="brain">Which one fits?</LinkButton>
          <LinkButton href="/method" variant="ghost" icon="lightbulb">How this works</LinkButton>
        </div>
      </div>

      <CardGrid columns={4} hover={false}>
        <Stat label="Due now" value={due} />
        <Stat label="Mastered cards" value={`${mastered}/${all.length}`} hint="Recalled at a 16+ day gap" />
        <Stat label="Streak" value={`${days}d`} hint="Days in a row with any recall" />
        <Stat label="When sure, right" value={cal.sure ? `${Math.round((cal.right / cal.sure) * 100)}%` : "–"} hint="Below ~80% means you feel surer than you are" />
      </CardGrid>

      <div className="rounded-3xl border border-border p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center gap-3 text-[12px] text-muted-foreground">
          <span className="text-[14px] text-foreground" style={{ fontVariationSettings: "'wght' 600, 'opsz' 14, 'ROND' 15" }}>Mastery map</span>
          {(Object.keys(STATUS) as SectionStatus[]).map((k) => (
            <span key={k} className="flex items-center gap-1.5"><span className={cn("size-2.5 rounded-[3px]", STATUS[k])} />{k}</span>
          ))}
        </div>
        <div className="grid gap-1.5">
          {book.chapters.filter((c) => book.practice[c.slug]).map((c) => (
            <div key={c.slug} className="grid grid-cols-[28px_minmax(0,1fr)] items-center gap-2">
              <span className="font-mono text-[11px] text-muted-foreground">{c.n}</span>
              <div className="flex flex-wrap gap-1">
                {sectionsOf(book, c).map((sec) => {
                  const st = sectionStatus(book, s, c, sec.slug)
                  return (
                    <Tooltip key={sec.slug} content={`${sec.n} ${sec.title} · ${st}`}>
                      <Link href={sectionHref(book, c, sec)} aria-label={`${sec.n} ${sec.title}, ${st}`} className={cn("h-4 w-6 rounded-[4px] transition-transform hover:scale-110", STATUS[st])} />
                    </Tooltip>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
          <span className="mr-auto text-[12px] text-muted-foreground">Progress is saved in this browser only.</span>
          <Button variant="ghost" size="compact" leadingIcon={heroIcons["arrow-down"]} onClick={() => {
            const a = document.createElement("a")
            a.href = URL.createObjectURL(new Blob([learn.export(bookSlug)], { type: "application/json" }))
            a.download = `${bookSlug}-progress.json`
            a.click()
          }}>Export</Button>
          <Button variant="ghost" size="compact" leadingIcon={heroIcons["arrow-up"]} onClick={() => file.current?.click()}>Import</Button>
          <input ref={file} type="file" accept="application/json" hidden onChange={async (e) => {
            const f = e.target.files?.[0]
            if (f && confirm("Replace this browser's progress with the file?")) learn.import(bookSlug, await f.text())
          }} />
        </div>
      </div>
    </section>
  )
}

function Stat({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
  return (
    <Card size="compact">
      <CardHeader className="gap-0.5 px-3.5 py-3">
        <CardDescription className="text-[12px]">{label}</CardDescription>
        <p className="font-mono text-[22px] text-foreground">{value}</p>
        {hint && <p className="text-[11px] leading-[1.4] text-muted-foreground">{hint}</p>}
      </CardHeader>
    </Card>
  )
}

/** Due count for the library card. */
export function DueBadge({ bookSlug }: { bookSlug: string }) {
  const s = useLearn(bookSlug)
  if (!s) return null
  const due = dueCards(getBook(bookSlug)!, s, now()).length
  if (!due) return null
  return <LinkButton href={`/${bookSlug}/review`} variant="primary" icon="rotate-ccw">Review {due} due</LinkButton>
}
