import { notFound, redirect } from "next/navigation"
import { books, getBook } from "@/books"
import { firstHref } from "@/lib/chapters"

export const dynamicParams = false

export function generateStaticParams() {
  return books.flatMap((b) => b.chapters.map((c) => ({ book: b.slug, chapter: c.slug })))
}

export default async function ChapterIndex({ params }: { params: Promise<{ book: string; chapter: string }> }) {
  const { book: slug, chapter } = await params
  const book = getBook(slug)
  const c = book?.chapters.find((x) => x.slug === chapter)
  if (!book || !c) notFound()
  redirect(firstHref(book, c))
}
