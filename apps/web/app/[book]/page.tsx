import Link from "next/link"
import { ArrowUpRightIcon, BookOpenIcon, ListBulletIcon } from "@heroicons/react/20/solid"
import { notFound } from "next/navigation"
import { books, getBook } from "@/books"
import { appendices, chapterLabel, partsOf, sectionHref, sectionsOf } from "@/lib/chapters"
import { ContinueReading } from "@/components/progress"
import { BookCover } from "@/components/book-cover"

const sideButton =
  "flex h-10 items-center justify-center gap-2 rounded-xl border border-border text-[14px] text-foreground transition-colors hover:bg-muted"

export const dynamicParams = false

export function generateStaticParams() {
  return books.map((b) => ({ book: b.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ book: string }> }) {
  const book = getBook((await params).book)
  return book ? { title: book.title, description: book.blurb } : {}
}

export default async function BookHome({ params }: { params: Promise<{ book: string }> }) {
  const book = getBook((await params).book)
  if (!book) notFound()
  const Featured = book.featured?.Figure
  return (
    <main className="mx-auto grid max-w-[1000px] gap-10 px-5 pb-24 pt-10 sm:px-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 lg:pt-14">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <BookCover book={book} className="max-h-[420px] max-lg:mx-auto max-lg:w-[240px]" />
        <div className="mx-auto mt-4 grid max-w-[240px] gap-2">
          <ContinueReading bookSlug={book.slug} className="flex h-10 items-center justify-center gap-2 rounded-xl bg-foreground text-[14px] text-background transition-opacity hover:opacity-90" />
          {appendices(book).map((c) => (
            <Link key={c.slug} href={sectionHref(book, c, sectionsOf(book, c)[0])} className={sideButton}>
              {c.slug === "glossary" ? <ListBulletIcon className="size-4 text-muted-foreground" /> : <BookOpenIcon className="size-4 text-muted-foreground" />} {c.title}
            </Link>
          ))}
          {book.source?.url && (
            <a href={book.source.url} target="_blank" rel="noreferrer" className={sideButton}>
              The source book <ArrowUpRightIcon className="size-4 text-muted-foreground" />
            </a>
          )}
        </div>
      </aside>

      <div className="prose max-w-none">
        <h2 className="!mt-0">{book.intro.heading}</h2>
        {book.intro.body.map((p, i) => <p key={i} className="text-muted-foreground">{p}</p>)}
        {book.source && (
          <p className="text-[15px] text-muted-foreground">
            A companion to <em>{book.source.title}</em> by {book.source.author}, in my own words.
          </p>
        )}

        {Featured && (
          <>
            <h2>Try one</h2>
            <p className="text-muted-foreground">From {book.featured!.from}. {book.featured!.caption}</p>
            <Featured />
          </>
        )}

        <div id="contents" className="scroll-mt-20" />
        {partsOf(book).map((p) => (
          <section key={p}>
            <p className="section-number !mt-12">{p}</p>
            {book.chapters.filter((c) => c.part === p).map((c) => {
              const secs = sectionsOf(book, c)
              return (
                <div key={c.slug} className="not-prose mt-6">
                  <Link href={sectionHref(book, c, secs[0])} className="group mb-2 inline-flex items-center gap-2 text-[22px] text-foreground" style={{ fontVariationSettings: "'wght' 620, 'opsz' 24, 'ROND' 15" }}>
                    {c.n}. {c.title}
                    <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <ol className="overflow-hidden rounded-2xl border border-border">
                    {secs.map((s) => (
                      <li key={s.slug} className="border-b border-border last:border-0">
                        <Link href={sectionHref(book, c, s)} className="group flex items-center gap-3 px-3 py-2.5 text-[14px] text-foreground transition-colors hover:bg-muted">
                          <span className="flex size-6 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors group-hover:border-[var(--fluid-accent)] group-hover:text-[var(--fluid-accent)]">
                            <ArrowUpRightIcon className="size-3.5" />
                          </span>
                          <span className="w-8 shrink-0 font-mono text-[12px] text-muted-foreground">{s.n}</span>
                          <span className="truncate">{secs.length === 1 ? `${chapterLabel(c)}: ${c.blurb}` : s.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ol>
                </div>
              )
            })}
          </section>
        ))}
      </div>
    </main>
  )
}
