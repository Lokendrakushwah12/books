import type { Recall } from "@/books/practice-types"
import type { Book, Chapter } from "@/books/types"

export type { Book, Chapter }
export type Section = { slug: string; file: string; title: string; n: string; index: number }

const numbered = (c: Chapter) => /^\d/.test(c.n)

export function sectionsOf(book: Book, c: Chapter): Section[] {
  return book.sections[c.slug].map((s, i) => ({
    ...s,
    title: s.title ?? c.title,
    n: numbered(c) ? `${c.n}.${i + 1}` : c.n,
    index: i,
  }))
}

export const chapterLabel = (c: Chapter) => (numbered(c) ? `Chapter ${c.n}` : `Appendix ${c.n}`)

export const sectionHref = (book: Book, c: Chapter, s: { slug: string }) => `/${book.slug}/${c.slug}/${s.slug}`

export const firstHref = (book: Book, c = book.chapters[0]) => sectionHref(book, c, sectionsOf(book, c)[0])

export const partsOf = (book: Book) => [...new Set(book.chapters.map((c) => c.part))]

export const appendices = (book: Book) => book.chapters.filter((c) => !numbered(c))

export function statsOf(book: Book) {
  return {
    chapters: book.chapters.filter(numbered).length,
    sections: book.chapters.reduce((n, c) => n + book.sections[c.slug].length, 0),
  }
}

export function locate(book: Book, chapterSlug: string, sectionSlug: string) {
  const { chapters } = book
  const ci = chapters.findIndex((c) => c.slug === chapterSlug)
  if (ci < 0) return null
  const chapter = chapters[ci]
  const secs = sectionsOf(book, chapter)
  const si = secs.findIndex((s) => s.slug === sectionSlug)
  if (si < 0) return null
  const prevChapter = chapters[ci - 1]
  const nextChapter = chapters[ci + 1]
  const prev = si > 0
    ? { chapter, section: secs[si - 1] }
    : prevChapter ? { chapter: prevChapter, section: sectionsOf(book, prevChapter).at(-1)! } : null
  const next = si < secs.length - 1
    ? { chapter, section: secs[si + 1] }
    : nextChapter ? { chapter: nextChapter, section: sectionsOf(book, nextChapter)[0] } : null
  return { chapter, section: secs[si], sections: secs, prev, next }
}

export type CardRef = Recall & { chapter: Chapter; section: Section }

/** Every recall card in the book, in reading order. */
export function cardsOf(book: Book): CardRef[] {
  return book.chapters.flatMap((c) =>
    sectionsOf(book, c).flatMap((s) =>
      (book.practice[c.slug]?.sections[s.slug]?.recall ?? []).map((r) => ({ ...r, chapter: c, section: s })),
    ),
  )
}

export const sectionKey = (c: Chapter, s: { slug: string }) => `${c.slug}/${s.slug}`
