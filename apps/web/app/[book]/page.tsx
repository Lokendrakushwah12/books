import Link from "next/link"
import { ArrowUpRightIcon } from "@heroicons/react/20/solid"
import { LinkButton } from "@/components/link-button"
import { CardList, LinkRow } from "@/components/cards"
import { Today } from "@/components/learn/today"
import { notFound } from "next/navigation"
import { books, getBook } from "@/books"
import { appendices, chapterLabel, partsOf, sectionHref, sectionsOf } from "@/lib/chapters"
import { ContinueReading } from "@/components/progress"
import { BookCover } from "@/components/book-cover"
import { ReadyCheck } from "@/components/learn/ready-check"
import { firstHref } from "@/lib/chapters"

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
          <ContinueReading bookSlug={book.slug} className="w-full" />
          {appendices(book).map((c) => (
            <LinkButton key={c.slug} href={sectionHref(book, c, sectionsOf(book, c)[0])} icon={c.slug === "glossary" ? "tag" : "file"} className="w-full">
              {c.title}
            </LinkButton>
          ))}
          {book.source?.url && (
            <LinkButton href={book.source.url} external variant="tertiary" trailingIcon="link" className="w-full">
              The source book
            </LinkButton>
          )}
        </div>
      </aside>

      <div className="prose max-w-none">
        <Today bookSlug={book.slug} />

        <h2>{book.intro.heading}</h2>
        {book.intro.body.map((p, i) => <p key={i} className="text-muted-foreground">{p}</p>)}
        <ReadyCheck prereqs={book.prereqs} zeroHref={firstHref(book)} oneHref={firstHref(book, book.chapters[1])} />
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
                  <CardList>
                    {secs.map((s) => (
                      <LinkRow key={s.slug} href={sectionHref(book, c, s)} n={s.n} title={secs.length === 1 ? c.blurb : s.title} />
                    ))}
                  </CardList>
                </div>
              )
            })}
          </section>
        ))}
      </div>
    </main>
  )
}
