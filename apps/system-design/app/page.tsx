import Link from "next/link"
import { chapters, parts } from "@/lib/chapters"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <article className="prose">
      <p className="eyebrow">A companion to System Design Interview, Vol. 1</p>
      <h1>Learn System Design</h1>
      <p className="lede">
        Every large system is built from the same dozen parts: load balancers, caches, queues, replicas, shards,
        hashes and IDs. This explains each one from first principles, shows the tradeoff it makes, and gives you the
        numbers to decide with. Written for day-to-day engineering, not just interviews.
      </p>
      <div className="not-prose flex flex-wrap gap-2">
        <Button variant="primary" render={<Link href="/ch/scale" />}>Start reading</Button>
        <Button variant="tertiary" render={<Link href="/ch/cheat-sheet" />}>Jump to the cheat sheet</Button>
      </div>
      <h2>The one idea under everything</h2>
      <p>
        Every design decision trades one of five things for another: <strong>latency</strong>, <strong>throughput</strong>,{" "}
        <strong>consistency</strong>, <strong>availability</strong> and <strong>cost</strong> (money and complexity). You
        never get all five. The skill is knowing which one this system can afford to give up, and proving it with a number.
      </p>
      {parts.map((p) => (
        <section key={p}>
          <h2>{p}</h2>
          <ol className="not-prose grid gap-2 sm:grid-cols-2">
            {chapters.filter((c) => c.part === p).map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/ch/${c.slug}`}
                  className="grid h-full grid-cols-[20px_1fr] gap-x-2 rounded-xl bg-muted p-3 transition-colors hover:bg-hover"
                >
                  <span className="row-span-2 pt-0.5 font-mono text-[11px] text-muted-foreground">{c.n}</span>
                  <strong className="text-[14px] text-foreground" style={{ fontWeight: 560 }}>{c.title}</strong>
                  <span className="text-[13px] leading-5 text-muted-foreground">{c.blurb}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </article>
  )
}
