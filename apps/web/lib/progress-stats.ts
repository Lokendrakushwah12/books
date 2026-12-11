import type { Book } from "@/books/types"
import { cardsOf, sectionKey, sectionsOf, sectionHref } from "@/lib/chapters"
import type { Learn } from "@/lib/learn-store"
import { DAY, MASTERED_STEP, interleave, isDue } from "@/lib/srs"

export function dueCards(book: Book, s: Learn, t: number) {
  return interleave(cardsOf(book).filter((c) => isDue(s.cards[c.id], t)), (c) => c.chapter.slug)
}

export type SectionStatus = "new" | "attempted" | "done" | "mastered"

export function sectionStatus(book: Book, s: Learn, chapter: Book["chapters"][number], slug: string): SectionStatus {
  const key = sectionKey(chapter, { slug })
  const cards = book.practice[chapter.slug]?.sections[slug]?.recall ?? []
  if (s.done[key] && cards.length && cards.every((c) => (s.cards[c.id]?.step ?? -1) >= MASTERED_STEP)) return "mastered"
  if (s.done[key]) return "done"
  if (s.attempts[key] !== undefined) return "attempted"
  return "new"
}

export function nextSection(book: Book, s: Learn) {
  for (const c of book.chapters) for (const sec of sectionsOf(book, c)) {
    const hasPractice = !!book.practice[c.slug]?.sections[sec.slug]
    if (hasPractice && !s.done[sectionKey(c, sec)]) return { href: sectionHref(book, c, sec), title: sec.title, n: sec.n }
  }
  return null
}

export function streak(s: Learn, t: number) {
  const days = new Set(s.log.map((l) => Math.floor(l.t / DAY)))
  let d = Math.floor(t / DAY)
  if (!days.has(d)) d -= 1
  let n = 0
  while (days.has(d)) { n++; d-- }
  return n
}

/** Of first answers rated "Sure", how many were actually right. Low = overconfident. */
export function calibration(s: Learn) {
  const sure = s.log.filter((l) => l.conf === 2)
  return { sure: sure.length, right: sure.filter((l) => l.grade === 2).length }
}

export function nextDueAt(s: Learn) {
  const dues = Object.values(s.cards).map((c) => c.due)
  return dues.length ? Math.min(...dues) : null
}
