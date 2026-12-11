import Link from "next/link"
import { ArrowUpRightIcon, BookOpenIcon, ListBulletIcon } from "@heroicons/react/20/solid"
import { chapterLabel, chapters, parts, sectionHref, sectionsOf } from "@/lib/chapters"
import { ContinueReading } from "@/components/progress"
import { LogoMark } from "@/components/logo"
import { HashRing } from "@/components/HashRing"

const sideButton =
  "flex h-10 items-center justify-center gap-2 rounded-xl border border-border text-[14px] text-foreground transition-colors hover:bg-muted"

export default function Home() {
  const numbered = chapters.filter((c) => /^\d/.test(c.n))
  const appendix = chapters.filter((c) => !/^\d/.test(c.n))
  return (
    <main className="mx-auto grid max-w-[1000px] gap-10 px-5 pb-24 pt-10 sm:px-8 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-12 lg:pt-14">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="cover relative flex aspect-[3/4] max-h-[420px] flex-col justify-between overflow-hidden rounded-2xl p-5 text-white max-lg:mx-auto max-lg:w-[240px]">
          <LogoMark className="size-7 [--fluid-accent:white]" />
          <div>
            <p className="text-[34px] uppercase leading-[0.95] tracking-[-0.02em]" style={{ fontVariationSettings: "'wght' 800, 'opsz' 32, 'ROND' 15" }}>
              Learn<br />System<br />Design
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase leading-4 tracking-wide text-white/80">
              From one server<br />to millions of users
            </p>
          </div>
        </div>
        <div className="mx-auto mt-4 grid max-w-[240px] gap-2">
          <ContinueReading className="flex h-10 items-center justify-center gap-2 rounded-xl bg-foreground text-[14px] text-background transition-opacity hover:opacity-90" />
          <Link href="/ch/cheat-sheet" className={sideButton}>
            <BookOpenIcon className="size-4 text-muted-foreground" /> Cheat sheet
          </Link>
          <Link href="/ch/glossary" className={sideButton}>
            <ListBulletIcon className="size-4 text-muted-foreground" /> Glossary
          </Link>
        </div>
      </aside>

      <div className="prose max-w-none">
        <h2 className="!mt-0">Everything before the first outage</h2>
        <p className="text-muted-foreground">
          Every large system is built from the same dozen parts: load balancers, caches, queues, replicas, shards,
          hashes and IDs. Each one fixes a specific wall a small system hits, and each one costs you something
          (latency, consistency, money, or complexity).
        </p>
        <p className="text-muted-foreground">
          This is an interactive companion to <em>System Design Interview, Vol. 1</em> by Alex Xu. It follows the
          book&apos;s chapters, rewritten from first principles for day-to-day engineering, with simulators for the
          ideas you grasp faster by dragging a slider than by reading a paragraph.
        </p>

        <h2>Try one</h2>
        <p className="text-muted-foreground">
          From chapter 5. Add servers and virtual nodes, and watch how evenly keys spread and how many move.
        </p>
        <HashRing />

        <div id="contents" className="scroll-mt-20" />
        {parts.map((p) => (
          <section key={p}>
            <p className="section-number !mt-12">{p}</p>
            {[...numbered, ...appendix].filter((c) => c.part === p).map((c) => {
              const secs = sectionsOf(c)
              return (
                <div key={c.slug} className="not-prose mt-6">
                  <Link href={sectionHref(c, secs[0])} className="group mb-2 inline-flex items-center gap-2 text-[22px] text-foreground" style={{ fontVariationSettings: "'wght' 620, 'opsz' 24, 'ROND' 15" }}>
                    {c.n}. {c.title}
                    <ArrowUpRightIcon className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                  <ol className="overflow-hidden rounded-2xl border border-border">
                    {secs.map((s) => (
                      <li key={s.slug} className="border-b border-border last:border-0">
                        <Link href={sectionHref(c, s)} className="group flex items-center gap-3 px-3 py-2.5 text-[14px] text-foreground transition-colors hover:bg-muted">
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
