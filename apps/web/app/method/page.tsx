import { LinkButton } from "@/components/link-button"
import { CardGrid } from "@/components/cards"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata = { title: "How this works" }

const rules = [
  {
    what: "You answer before you read",
    how: "Every section opens with a question, and the page stays locked until you commit an answer. System chapters open with a full design exercise.",
    why: "Guessing first, even wrongly, makes the right answer stick better once you see it. Trying to solve a problem before being taught it improves conceptual understanding and transfer.",
    refs: [0, 1],
  },
  {
    what: "You recall with the page hidden",
    how: "After reading, the page disappears and you answer from memory by choosing from options, then see why each one is right or wrong.",
    why: "Self-testing is one of the two best-supported study techniques; rereading and highlighting are among the weakest. Retrieval also beat elaborate study methods such as concept mapping on tests of understanding.",
    refs: [2, 3, 4],
  },
  {
    what: "Misses repeat until you get them, then come back later",
    how: "Cards you miss come back at the end of the session. Cards you get return after 1, 3, 7, 16, 35, 90 and 180 days, and a miss drops a card to the bottom.",
    why: "Successive relearning (recall until correct, then again in later spaced sessions) is one of the most effective known ways to make learning last. The best gap between reviews grows as you aim to remember for longer.",
    refs: [5, 6],
  },
  {
    what: "You say how sure you are",
    how: "Before seeing the answer you rate it Guessing, Unsure or Sure. Confident misses are flagged, and the book home tracks how often 'Sure' was actually right.",
    why: "Mistakes made with high confidence are corrected more readily than low-confidence ones once you see the answer. Tracking confidence also exposes the illusion of knowing that rereading creates.",
    refs: [7, 4],
  },
  {
    what: "Reviews are mixed across chapters",
    how: "The review queue round-robins between chapters instead of drilling one topic at a time.",
    why: "Interleaving helps most when it forces you to tell similar ideas apart (cache or queue? token bucket or leaky bucket?), and less for plain prose, so it's used in review, not in the reading order.",
    refs: [8],
  },
  {
    what: "You predict before the figure moves",
    how: "Simulators and tradeoff boxes ask for your prediction first, then show the result with your guess pinned above it.",
    why: "It's the same mechanism as answering before reading: committing to a guess turns a passive demo into a test you can fail.",
    refs: [0],
  },
]

const sources = [
  { t: "Richland, Kornell & Kao (2009). The pretesting effect: do unsuccessful retrieval attempts enhance learning?", u: "https://learninglab.uchicago.edu/Pre-Testing_files/RichlandKornellKao.pdf" },
  { t: "Sinha & Kapur (2021). When problem solving followed by instruction works. Review of Educational Research 91(5).", u: "https://escholarship.org/content/qt89k7p1wr/qt89k7p1wr.pdf" },
  { t: "Dunlosky, Rawson, Marsh, Nathan & Willingham (2013). Improving students' learning with effective learning techniques.", u: "https://pubmed.ncbi.nlm.nih.gov/26173288/" },
  { t: "Karpicke & Blunt (2011). Retrieval practice produces more learning than elaborative studying with concept mapping. Science 331.", u: "https://pubmed.ncbi.nlm.nih.gov/21252317/" },
  { t: "Karpicke, Butler & Roediger (2009). Metacognitive strategies in student learning. Memory 17(4).", u: "https://pubmed.ncbi.nlm.nih.gov/19358016/" },
  { t: "Rawson & Dunlosky (2022). Successive relearning: an underexplored but potent technique. Current Directions in Psychological Science.", u: "https://journals.sagepub.com/doi/full/10.1177/09637214221100484" },
  { t: "Cepeda, Vul, Rohrer, Wixted & Pashler (2008). Spacing effects in learning: a temporal ridgeline of optimal retention.", u: "https://pubmed.ncbi.nlm.nih.gov/19076480/" },
  { t: "Metcalfe & Finn. Hypercorrection of high-confidence errors (review).", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3079415" },
  { t: "Brunmair & Richter (2019). Similarity matters: a meta-analysis of interleaved learning. Psychological Bulletin.", u: "https://pubmed.ncbi.nlm.nih.gov/31556629/" },
]

export default function Method() {
  return (
    <main className="mx-auto max-w-[48rem] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <p className="font-mono text-[13px] text-[var(--fluid-accent)]">How this works</p>
      <h1 className="mt-2 text-[clamp(32px,5vw,46px)] leading-[1.05] tracking-[-0.02em]" style={{ fontVariationSettings: "'wght' 680, 'opsz' 32, 'ROND' 15" }}>
        Reading feels like learning. It mostly isn't.
      </h1>
      <p className="mt-4 text-[18px] leading-[1.65] text-muted-foreground">
        Rereading a clear explanation gives you fluency: it all makes sense while it's in front of you, and most of it is gone in a week. What lasts is what you had to pull out of your own head, more than once, with gaps in between. So every page here makes you work before, during and after reading. It's slower per page and much faster per thing remembered.
      </p>

      <div className="mt-10 grid gap-3">
        {rules.map((r, i) => (
          <div key={r.what} className="grid gap-2 rounded-3xl border border-border p-4 sm:grid-cols-[40px_minmax(0,1fr)] sm:p-5">
            <span className="font-mono text-[14px] text-[var(--fluid-accent)]">{String(i + 1).padStart(2, "0")}</span>
            <div className="grid gap-1.5">
              <p className="text-[19px]" style={{ fontVariationSettings: "'wght' 620, 'opsz' 20, 'ROND' 15" }}>{r.what}</p>
              <p className="text-[15px] leading-[1.6] text-foreground">{r.how}</p>
              <p className="text-[15px] leading-[1.6] text-muted-foreground">
                {r.why}{" "}
                {r.refs.map((n) => <a key={n} href={`#ref-${n + 1}`} className="font-mono text-[12px] text-[var(--fluid-accent)]">[{n + 1}]</a>)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-[22px]" style={{ fontVariationSettings: "'wght' 620, 'opsz' 24, 'ROND' 15" }}>A good session</h2>
      <div className="mt-4">
        <CardGrid columns={3} hover={false}>
          {[
            ["1. Review what's due", "5 to 15 minutes. Old material first, while you're fresh."],
            ["2. Learn one or two sections", "Attempt, read, recall. Don't skip the attempt even when you're sure you have no idea."],
            ["3. Stop while it's easy", "Come back tomorrow. The gaps are part of the method, not a delay."],
          ].map(([t, d]) => (
            <Card key={t}><CardHeader className="pb-4"><CardTitle>{t}</CardTitle><CardDescription>{d}</CardDescription></CardHeader></Card>
          ))}
        </CardGrid>
      </div>

      <h2 className="mt-12 text-[22px]" style={{ fontVariationSettings: "'wght' 620, 'opsz' 24, 'ROND' 15" }}>Sources</h2>
      <ol className="mt-3 grid gap-2 text-[14px] leading-[1.55] text-muted-foreground">
        {sources.map((s, i) => (
          <li key={s.u} id={`ref-${i + 1}`} className="grid grid-cols-[28px_minmax(0,1fr)]">
            <span className="font-mono">[{i + 1}]</span>
            <a href={s.u} target="_blank" rel="noreferrer" className="hover:text-foreground hover:underline">{s.t}</a>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap gap-2"><LinkButton href="/" variant="primary" icon="arrow-left">Back to the library</LinkButton><LinkButton href="/learn" variant="secondary" icon="rocket">Use it on any subject</LinkButton></div>
    </main>
  )
}
