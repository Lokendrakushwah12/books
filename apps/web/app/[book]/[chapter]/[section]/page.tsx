import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/20/solid"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage } from "@/components/ui/breadcrumb"
import { books, getBook } from "@/books"
import { chapterLabel, locate, sectionHref, sectionsOf } from "@/lib/chapters"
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
  return (
    <main className="px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <RememberPlace book={slug} path={path} />
      <article className="prose mx-auto">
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
        <Content />
        <nav className="not-prose mt-16 grid grid-cols-2 gap-3 border-t border-border pt-8">
          {here.prev ? (
            <Pager href={sectionHref(book, here.prev.chapter, here.prev.section)} label="Previous" title={here.prev.section.title} />
          ) : <span />}
          {here.next ? (
            <Pager href={sectionHref(book, here.next.chapter, here.next.section)} label="Next" title={here.next.section.title} next />
          ) : <span />}
        </nav>
      </article>
    </main>
  )
}

function Pager({ href, label, title, next }: { href: string; label: string; title: string; next?: boolean }) {
  return (
    <Link
      href={href}
      className={`group rounded-2xl border border-border bg-muted/50 px-4 py-3 transition-colors hover:bg-muted ${next ? "col-start-2 text-right" : ""}`}
    >
      <span className={`flex items-center gap-1 text-[12px] text-muted-foreground ${next ? "justify-end" : ""}`}>
        {!next && <ArrowLeftIcon className="size-3.5 transition-transform group-hover:-translate-x-0.5" />}
        {label}
        {next && <ArrowRightIcon className="size-3.5 transition-transform group-hover:translate-x-0.5" />}
      </span>
      <span className="mt-0.5 block text-[16px] text-foreground" style={{ fontWeight: 560 }}>{title}</span>
    </Link>
  )
}
