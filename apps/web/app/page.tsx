import Link from "next/link"
import { LinkButton } from "@/components/link-button"
import { DueBadge } from "@/components/learn/today"
import { Card, CardGroup } from "@/components/ui/card"
import { books } from "@/books"
import { BookCover } from "@/components/book-cover"
import { ContinueReading } from "@/components/progress"
import { cardsOf, statsOf } from "@/lib/chapters"

export default function Library() {
  const cards = books.reduce((n, b) => n + cardsOf(b).length, 0)
  return (
    <main className="mx-auto max-w-[1120px] px-5 pb-24 pt-12 sm:px-8 sm:pt-20">
      <header className="max-w-[44rem]">
        <h1 className="text-[clamp(40px,6.4vw,72px)] leading-[0.98] tracking-[-0.035em]" style={{ fontVariationSettings: "'wght' 640, 'opsz' 48, 'ROND' 15" }}>
          Learn it once.{" "}
          <span className="relative inline-block">
            Keep it.
            <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden className="absolute -bottom-2 left-0 h-[0.28em] w-full text-[#ff4f9a]">
              <path d="M3 12c40-7 98-9 140-7 28 1 50 3 74 1" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
            </svg>
          </span>
        </h1>
        <p className="mt-6 max-w-[36rem] text-[18px] leading-[1.6] text-muted-foreground">
          Books to practise, not to read. Every section makes you guess first, answer with the page hidden, and come back on a schedule.
        </p>
        <p className="mt-4 -rotate-1 text-[24px] leading-none text-[var(--fluid-accent)]" style={{ fontFamily: "var(--font-script)" }}>
          ↳ {cards} cards, spaced out over 180 days
        </p>
        <div className="mt-6"><LinkButton href="/method" variant="secondary" icon="lightbulb">Why it works this way</LinkButton></div>
      </header>

      <p className="mt-16 mb-4 flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.08em] text-muted-foreground">
        <span>The shelf · {books.length} {books.length === 1 ? "book" : "books"}</span>
        <span className="h-px flex-1 bg-border" />
      </p>

      <CardGroup separated fluidHover={false} columns={1} className="gap-4 sm:grid-cols-2! lg:grid-cols-3!">
        {books.map((book) => {
          const st = statsOf(book)
          const { board, inks } = book.cover
          return (
            <Card
              key={book.slug}
              className="group bg-[var(--tint)] dark:bg-[var(--tint-dark)]"
              style={{
                "--tint": `color-mix(in oklab, ${inks[1]} 10%, ${board})`,
                "--tint-dark": `color-mix(in oklab, ${inks[0]} 26%, #101010)`,
              } as React.CSSProperties}
            >
              <div className="flex h-full flex-col p-5 sm:p-6">
                <Link href={`/${book.slug}`} tabIndex={-1} aria-hidden className="block w-[62%] max-w-[240px]">
                  <BookCover book={book} className="transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-[1.5deg]" />
                </Link>
                <p className="mt-3 text-[24px] leading-none" style={{ fontFamily: "var(--font-script)", color: inks[1] }}>{book.short}</p>
                <h2 className="mt-1 text-[24px] leading-tight tracking-[-0.015em]" style={{ fontVariationSettings: "'wght' 650, 'opsz' 26, 'ROND' 15" }}>
                  <Link href={`/${book.slug}`} className="hover:underline decoration-1 underline-offset-4">{book.title}</Link>
                </h2>
                <ul className="mt-3 grid gap-1.5 text-[15px] text-foreground/80">
                  {book.highlights.map((h) => <li key={h} className="flex gap-2"><span aria-hidden className="text-muted-foreground">+</span>{h}</li>)}
                </ul>
                <p className="mt-4 w-fit rounded-full bg-background/60 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.06em] tabular-nums text-muted-foreground">
                  {st.chapters} chapters · {st.sections} sections · <span className="text-foreground">{cardsOf(book).length} cards</span>
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                  <DueBadge bookSlug={book.slug} />
                  <ContinueReading bookSlug={book.slug} />
                  <LinkButton href={`/${book.slug}`} variant="ghost" trailingIcon="arrow-right" className="ml-auto">Open</LinkButton>
                </div>
              </div>
            </Card>
          )
        })}
      </CardGroup>
    </main>
  )
}
