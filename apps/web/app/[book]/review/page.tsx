import { notFound } from "next/navigation"
import { books, getBook } from "@/books"
import { ReviewSession } from "@/components/learn/review"

export const dynamicParams = false
export const generateStaticParams = () => books.map((b) => ({ book: b.slug }))
export const metadata = { title: "Review" }

export default async function Review({ params }: { params: Promise<{ book: string }> }) {
  const book = getBook((await params).book)
  if (!book) notFound()
  return (
    <main className="mx-auto max-w-[44rem] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <p className="font-mono text-[13px] text-[var(--fluid-accent)]">{book.title}</p>
      <h1 className="mb-2 mt-1 text-[clamp(30px,5vw,40px)] leading-tight" style={{ fontVariationSettings: "'wght' 680, 'opsz' 32, 'ROND' 15" }}>Review</h1>
      <p className="mb-8 text-[16px] text-muted-foreground">
        Due cards from every chapter, mixed together. Answer from memory first; a miss comes back at the end of this session until you get it.
      </p>
      <ReviewSession bookSlug={book.slug} />
    </main>
  )
}
