import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, neighbours } from "@/lib/chapters";

export const dynamicParams = false;

export function generateStaticParams() {
  return chapters.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = chapters.find((x) => x.slug === slug);
  return { title: c?.title, description: c?.blurb };
}

export default async function ChapterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = chapters.find((x) => x.slug === slug);
  if (!c) notFound();
  const { default: Content } = await import(`@/content/${slug}.mdx`);
  const { prev, next } = neighbours(slug);
  return (
    <article className="chapter">
      <p className="eyebrow">{c.part} · {/^\d/.test(c.n) ? `Chapter ${c.n}` : `Appendix ${c.n}`}</p>
      <h1>{c.title}</h1>
      <p className="lede">{c.blurb}</p>
      <Content />
      <nav className="pager">
        {prev ? <Link href={`/ch/${prev.slug}`}><small>Previous</small>{prev.title}</Link> : <span />}
        {next ? <Link href={`/ch/${next.slug}`} className="right"><small>Next</small>{next.title}</Link> : <span />}
      </nav>
    </article>
  );
}
