import Link from "next/link"
import { LinkButton } from "@/components/link-button"
import { StatTiles } from "@/components/cards"
import { DueBadge } from "@/components/learn/today"
import { Card, CardGroup } from "@/components/ui/card"
import { books } from "@/books"
import { BookCover } from "@/components/book-cover"
import { ContinueReading } from "@/components/progress"
import { partsOf, statsOf } from "@/lib/chapters"

export default function Library() {
  return (
    <main className="mx-auto max-w-[1000px] px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
      <header className="max-w-[40rem]">
        <p className="font-mono text-[13px] text-[var(--fluid-accent)]">Library</p>
        <h1 className="mt-2 text-[clamp(34px,5vw,48px)] leading-[1.05] tracking-[-0.025em]" style={{ fontVariationSettings: "'wght' 680, 'opsz' 32, 'ROND' 15" }}>
          Learn it once. Keep it.
        </h1>
        <p className="mt-4 text-[18px] leading-[1.6] text-muted-foreground">
          Not books to read: books to practise. Every section makes you guess first, recall with the page hidden, and come back on a schedule, because that's what makes knowledge last.
        </p>
        <div className="mt-5"><LinkButton href="/method" variant="secondary" icon="lightbulb">Why it works this way</LinkButton></div>
      </header>

      <p className="mt-14 mb-4 flex items-center gap-3 text-[13px] text-muted-foreground">
        <span className="font-mono">{books.length} {books.length === 1 ? "book" : "books"}</span>
        <span className="h-px flex-1 bg-border" />
      </p>

      <CardGroup separated border="outlined" fluidHover={false} className="gap-4">
        {books.map((book) => {
          const stats = statsOf(book)
          return (
            <Card key={book.slug} className="bg-muted/40">
              <div className="group grid gap-6 p-4 sm:grid-cols-[200px_minmax(0,1fr)] sm:p-5">
              <Link href={`/${book.slug}`} className="block w-[200px] max-sm:mx-auto" aria-hidden="true" tabIndex={-1}>
                <BookCover book={book} size="sm" className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-[-1deg]" />
              </Link>
              <div className="flex min-w-0 flex-col">
                {book.source && (
                  <p className="text-[13px] text-muted-foreground">
                    Companion to <em>{book.source.title}</em> · {book.source.author}
                  </p>
                )}
                <h2 className="mt-1 text-[26px] leading-tight tracking-[-0.015em]" style={{ fontVariationSettings: "'wght' 650, 'opsz' 28, 'ROND' 15" }}>
                  <Link href={`/${book.slug}`} className="hover:underline underline-offset-4 decoration-1">{book.title}</Link>
                </h2>
                <p className="mt-2 text-[16px] leading-[1.6] text-muted-foreground">{book.blurb}</p>

                <div className="mt-5 sm:max-w-[420px]">
                  <StatTiles items={[
                    { label: "Chapters", value: stats.chapters },
                    { label: "Sections", value: stats.sections },
                    { label: "Parts", value: partsOf(book).length },
                  ]} />
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                  <DueBadge bookSlug={book.slug} />
                  <ContinueReading bookSlug={book.slug} />
                  <LinkButton href={`/${book.slug}#contents`} trailingIcon="arrow-right">Contents</LinkButton>
                </div>
              </div>
              </div>
            </Card>
          )
        })}
      </CardGroup>
    </main>
  )
}
