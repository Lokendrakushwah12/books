import Link from "next/link"
import { notFound } from "next/navigation"
import { PagerCards } from "@/components/cards"
import { SectionLoop } from "@/components/learn/section-loop"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { books, getBook } from "@/books"
import { chapterLabel, locate, sectionHref, sectionKey, sectionsOf } from "@/lib/chapters"
import { RememberPlace } from "@/components/progress"

export const dynamicParams = false

export function generateStaticParams() {
  return books.flatMap((b) => b.chapters.flatMap((c) => sectionsOf(b, c).map((s) => ({ book: b.slug, chapter: c.slug, section: s.slug }))))
}

type Params = { params: Promise<{ book: string; chapter: string; section: string }> }

export async function generateMetadata({ params }: Params) {
  const { book: slug, chapter, section } = await params
  const book = getBook(slug)
  const here = book && locate(book, chapter, section)
  return here ? { title: `${here.section.title} · ${here.chapter.title} · ${book.title}` } : {}
}

export default async function SectionPage({ params }: Params) {
  const { book: slug, chapter, section } = await params
  const book = getBook(slug)
  const here = book && locate(book, chapter, section)
  if (!book || !here) notFound()
  const { default: Content } = await import(`@/content/${slug}/${chapter}/${here.section.file}.mdx`)
  const path = sectionHref(book, here.chapter, here.section)
  const single = here.sections.length === 1
  const chapterPractice = book.practice[chapter]
  const drill = chapterPractice?.drill && !single
    ? here.section.index === 0 ? { spec: chapterPractice.drill, at: "start" as const }
      : here.section.index === here.sections.length - 1 ? { spec: chapterPractice.drill, at: "end" as const } : undefined
    : undefined
  return (
    <main className="px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <RememberPlace book={slug} path={path} />
      <article className="prose reader mx-auto">
        <div className="not-prose mb-5 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href={`/${slug}#contents`} />}>Contents</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbItem>
                {single ? (
                  <BreadcrumbPage>{chapterLabel(here.chapter)} · {here.chapter.title}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={sectionHref(book, here.chapter, here.sections[0])} />}>
                    {chapterLabel(here.chapter)} · {here.chapter.title}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          {!single && (
            <span className="border-l border-border pl-3 font-mono text-[12px] text-muted-foreground">
              {here.section.index + 1} of {here.sections.length}
            </span>
          )}
        </div>
        <p className="section-number">{here.section.n}</p>
        <h1>{here.section.title}</h1>
        {here.section.index === 0 && <p className="lede">{here.chapter.blurb}</p>}
        <SectionLoop
          book={slug}
          chapter={chapter}
          sectionKey={sectionKey(here.chapter, here.section)}
          practice={chapterPractice?.sections[here.section.slug]}
          drill={drill}
          next={here.next ? { href: sectionHref(book, here.next.chapter, here.next.section), title: here.next.section.title } : undefined}
        >
          <Content />
        </SectionLoop>
        <div className="not-prose mt-16 border-t border-border pt-8">
          <PagerCards
            prev={here.prev ? { href: sectionHref(book, here.prev.chapter, here.prev.section), title: here.prev.section.title } : undefined}
            next={here.next ? { href: sectionHref(book, here.next.chapter, here.next.section), title: here.next.section.title } : undefined}
          />
        </div>
      </article>
    </main>
  )
}
