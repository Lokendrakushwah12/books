import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon, ArrowRightIcon, ChevronRightIcon } from "@heroicons/react/20/solid"
import { chapterLabel, chapters, locate, sectionHref, sectionsOf } from "@/lib/chapters"
import { RememberPlace } from "@/components/progress"

export const dynamicParams = false

export function generateStaticParams() {
  return chapters.flatMap((c) => sectionsOf(c).map((s) => ({ chapter: c.slug, section: s.slug })))
}

type Params = { params: Promise<{ chapter: string; section: string }> }

export async function generateMetadata({ params }: Params) {
  const { chapter, section } = await params
  const here = locate(chapter, section)
  return here ? { title: `${here.section.title} · ${here.chapter.title}` } : {}
}

export default async function SectionPage({ params }: Params) {
  const { chapter, section } = await params
  const here = locate(chapter, section)
  if (!here) notFound()
  const { default: Content } = await import(`@/content/${chapter}/${here.section.file}.mdx`)
  const path = sectionHref(here.chapter, here.section)
  const single = here.sections.length === 1
  return (
    <main className="px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <RememberPlace path={path} />
      <article className="prose mx-auto">
        <nav className="not-prose mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px]" aria-label="Breadcrumb">
          <Link href="/#contents" className="text-muted-foreground transition-colors hover:text-foreground">Contents</Link>
          <ChevronRightIcon className="size-3.5 text-muted-foreground/60" />
          <Link href={sectionHref(here.chapter, here.sections[0])} className="text-[var(--fluid-accent)]">
            {chapterLabel(here.chapter)} · {here.chapter.title}
          </Link>
          {!single && (
            <span className="border-l border-border pl-2 text-muted-foreground">
              {here.section.index + 1} of {here.sections.length}
            </span>
          )}
        </nav>
        <p className="section-number">{here.section.n}</p>
        <h1>{here.section.title}</h1>
        {here.section.index === 0 && <p className="lede">{here.chapter.blurb}</p>}
        <Content />
        <nav className="not-prose mt-16 grid grid-cols-2 gap-3 border-t border-border pt-8">
          {here.prev ? (
            <Pager href={sectionHref(here.prev.chapter, here.prev.section)} label="Previous" title={here.prev.section.title} />
          ) : <span />}
          {here.next ? (
            <Pager href={sectionHref(here.next.chapter, here.next.section)} label="Next" title={here.next.section.title} next />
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
