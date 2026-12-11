import { notFound } from "next/navigation"
import { books, getBook } from "@/books"
import { MixedPractice } from "@/components/learn/mixed"

export const dynamicParams = false
export const generateStaticParams = () => books.map((b) => ({ book: b.slug }))
export const metadata = { title: "Mixed practice" }

export default async function Mixed({ params }: { params: Promise<{ book: string }> }) {
  const book = getBook((await params).book)
  if (!book) notFound()
  return (
    <main className="mx-auto max-w-[44rem] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <p className="font-mono text-[13px] text-[var(--fluid-accent)]">{book.title}</p>
      <h1 className="mb-2 mt-1 text-[clamp(30px,5vw,40px)] leading-tight" style={{ fontVariationSettings: "'wght' 680, 'opsz' 32, 'ROND' 15" }}>Which one fits?</h1>
      <p className="mb-8 text-[16px] text-muted-foreground">
        Situations from across the book, shuffled. The hard part of design isn't knowing what a cache is; it's knowing when a cache is the wrong answer.
      </p>
      <MixedPractice bookSlug={book.slug} />
    </main>
  )
}
