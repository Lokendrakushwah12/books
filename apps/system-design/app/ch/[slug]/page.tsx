import Link from "next/link"
import { notFound } from "next/navigation"
import { chapters, neighbours } from "@/lib/chapters"

export const dynamicParams = false

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = chapters.find((x) => x.slug === slug)
  return { title: c?.title, description: c?.blurb }
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = chapters.find((x) => x.slug === slug)
  if (!c) notFound()
  const { default: Content } = await import(`@/content/${slug}.mdx`)
  const { prev, next } = neighbours(slug)
  return (
    <article className="prose">
      <p className="eyebrow">{c.part} · {/^\d/.test(c.n) ? `Chapter ${c.n}` : `Appendix ${c.n}`}</p>
      <h1>{c.title}</h1>
      <p className="lede">{c.blurb}</p>
      <Content />
      <nav className="not-prose mt-16 grid grid-cols-2 gap-2">
        {prev ? <PagerLink href={`/ch/${prev.slug}`} label="Previous" title={prev.title} /> : <span />}
        {next ? <PagerLink href={`/ch/${next.slug}`} label="Next" title={next.title} right /> : <span />}
      </nav>
    </article>
  )
}

function PagerLink({ href, label, title, right }: { href: string; label: string; title: string; right?: boolean }) {
  return (
    <Link href={href} className={`rounded-xl bg-muted px-4 py-3 transition-colors hover:bg-hover ${right ? "text-right" : ""}`}>
      <small className="block text-[12px] text-muted-foreground">{label}</small>
      <span className="text-[14px] text-foreground" style={{ fontWeight: 560 }}>{title}</span>
    </Link>
  )
}
