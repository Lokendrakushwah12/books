import Link from "next/link"
import { ArrowRightIcon } from "@heroicons/react/20/solid"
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
          Books worth reading slowly
        </h1>
        <p className="mt-4 text-[18px] leading-[1.6] text-muted-foreground">
          Long books, cut down to what you use at work and rebuilt from first principles, with simulators where a slider teaches faster than a paragraph.
        </p>
      </header>

      <p className="mt-14 mb-4 flex items-center gap-3 text-[13px] text-muted-foreground">
        <span className="font-mono">{books.length} {books.length === 1 ? "book" : "books"}</span>
        <span className="h-px flex-1 bg-border" />
      </p>

      <ul className="grid gap-4">
        {books.map((book) => {
          const stats = statsOf(book)
          return (
            <li key={book.slug} className="group relative grid gap-6 rounded-3xl border border-border bg-muted/40 p-4 transition-colors hover:bg-muted/70 sm:grid-cols-[200px_minmax(0,1fr)] sm:p-5">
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
                  <Link href={`/${book.slug}`} className="after:absolute after:inset-0 after:rounded-3xl">{book.title}</Link>
                </h2>
                <p className="mt-2 text-[16px] leading-[1.6] text-muted-foreground">{book.blurb}</p>

                <dl className="mt-5 grid grid-cols-3 gap-2 sm:max-w-[420px]">
                  {[
                    ["Chapters", stats.chapters],
                    ["Sections", stats.sections],
                    ["Parts", partsOf(book).length],
                  ].map(([label, v]) => (
                    <div key={label} className="rounded-xl border border-border bg-background px-3 py-2">
                      <dt className="text-[12px] text-muted-foreground">{label}</dt>
                      <dd className="font-mono text-[20px] text-foreground">{v}</dd>
                    </div>
                  ))}
                </dl>

                <div className="relative z-10 mt-auto flex flex-wrap items-center gap-2 pt-5">
                  <ContinueReading bookSlug={book.slug} className="inline-flex h-10 items-center gap-2 rounded-xl bg-foreground px-4 text-[14px] text-background transition-opacity hover:opacity-90" />
                  <Link href={`/${book.slug}#contents`} className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-border bg-background px-4 text-[14px] text-foreground transition-colors hover:bg-muted">
                    Contents <ArrowRightIcon className="size-4 text-muted-foreground" />
                  </Link>
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
