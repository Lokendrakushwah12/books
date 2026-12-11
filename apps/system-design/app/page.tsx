import Link from "next/link";
import { chapters, parts } from "@/lib/chapters";

export default function Home() {
  return (
    <article className="home">
      <p className="eyebrow">A companion to System Design Interview, Vol. 1</p>
      <h1>Learn System Design</h1>
      <p className="lede">
        Every large system is built from the same dozen parts: load balancers, caches, queues, replicas,
        shards, hashes and IDs. This site explains each one from first principles, shows the tradeoff it
        makes, and gives you the numbers to decide with. Written for day-to-day engineering, not just interviews.
      </p>
      <div className="cta">
        <Link href="/ch/scale" className="button">Start reading</Link>
        <Link href="/ch/cheat-sheet" className="button ghost">Jump to the cheat sheet</Link>
      </div>
      <h2>The one idea under everything</h2>
      <p>
        Every design decision trades one of five things for another: <strong>latency</strong>,{" "}
        <strong>throughput</strong>, <strong>consistency</strong>, <strong>availability</strong> and{" "}
        <strong>cost</strong> (money and complexity). You never get all five. The skill is knowing which
        one this system can afford to give up, and proving it with a number.
      </p>
      <div id="contents" />
      {parts.map((p) => (
        <section key={p}>
          <h2>{p}</h2>
          <ol className="cards">
            {chapters.filter((c) => c.part === p).map((c) => (
              <li key={c.slug}>
                <Link href={`/ch/${c.slug}`}>
                  <span className="num">{c.n}</span>
                  <strong>{c.title}</strong>
                  <span>{c.blurb}</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </article>
  );
}
