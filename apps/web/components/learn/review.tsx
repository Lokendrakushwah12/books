"use client"

import { useState } from "react"
import { getBook } from "@/books"
import { useLearn } from "@/lib/learn-store"
import { now } from "@/lib/clock"
import { dueCards, nextDueAt, nextSection } from "@/lib/progress-stats"
import { chapterLabel } from "@/lib/chapters"
import { RecallSession, type SessionResult } from "@/components/learn/recall"
import { LinkButton } from "@/components/link-button"

export function ReviewSession({ bookSlug }: { bookSlug: string }) {
  const book = getBook(bookSlug)!
  const state = useLearn(bookSlug)
  const [items, setItems] = useState<ReturnType<typeof dueCards> | null>(null)
  const [done, setDone] = useState<SessionResult[] | null>(null)
  if (!state) return <div className="min-h-[40vh]" />
  // Freeze the queue at the start so cards don't vanish mid-session as they're rescheduled.
  const queue = items ?? dueCards(book, state, now())
  if (!items && queue.length) setItems(queue)

  if (done) {
    const clean = done.filter((r) => r.first === 2).length
    return (
      <Empty title={`Done. ${clean} of ${done.length} recalled cleanly.`} body="Missed cards were repeated until you got them and come back tomorrow. Clean ones come back later each time.">
        <Next bookSlug={bookSlug} />
      </Empty>
    )
  }
  if (!queue.length) {
    const at = nextDueAt(state)
    return (
      <Empty
        title="Nothing due right now."
        body={at ? `Next card comes due ${new Date(at).toLocaleString(undefined, { weekday: "long", hour: "numeric", minute: "2-digit" })}. Cards only enter review once you finish a section's recall.` : "Cards enter review when you finish a section's closed-book recall."}
      >
        <Next bookSlug={bookSlug} />
      </Empty>
    )
  }
  return (
    <RecallSession
      book={bookSlug}
      items={queue.map((c) => ({ ...c, context: `${chapterLabel(c.chapter)} · ${c.chapter.title} · ${c.section.title}` }))}
      onComplete={setDone}
    />
  )
}

function Next({ bookSlug }: { bookSlug: string }) {
  const state = useLearn(bookSlug)
  const next = state && nextSection(getBook(bookSlug)!, state)
  return (
    <div className="flex flex-wrap gap-2">
      {next && <LinkButton href={next.href} variant="primary" icon="play">Learn next: {next.n} {next.title}</LinkButton>}
      <LinkButton href={`/${bookSlug}`}>Back to the book</LinkButton>
    </div>
  )
}

function Empty({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-3 rounded-2xl border border-border bg-muted/40 p-5">
      <p className="text-[22px]" style={{ fontVariationSettings: "'wght' 620, 'opsz' 24, 'ROND' 15" }}>{title}</p>
      <p className="text-[15px] text-muted-foreground">{body}</p>
      {children}
    </div>
  )
}
