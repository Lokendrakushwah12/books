import { LearnAnything } from "@/components/LearnAnything"
import { LinkButton } from "@/components/link-button"

export const metadata = { title: "Learn anything", description: "A ten-minute exercise in starting any subject: a reason, a few core ideas, then the details." }

const sources = [
  { t: "Hulleman & Harackiewicz (2009). Promoting interest and performance in high school science classes. Science 326.", u: "https://pubmed.ncbi.nlm.nih.gov/19965759/" },
  { t: "Gollwitzer & Sheeran (2006). Implementation intentions and goal achievement: a meta-analysis of effects and processes.", u: "https://doi.org/10.1016/S0065-2601(06)38002-1" },
  { t: "Chi, Feltovich & Glaser (1981). Categorization and representation of physics problems by experts and novices.", u: "https://doi.org/10.1207/s15516709cog0502_2" },
  { t: "Simonsmeier et al. (2022). Domain-specific prior knowledge and learning: a meta-analysis.", u: "https://doi.org/10.1080/00461520.2021.1939700" },
  { t: "Dunlosky, Rawson, Marsh, Nathan & Willingham (2013). Improving students' learning with effective learning techniques.", u: "https://pubmed.ncbi.nlm.nih.gov/26173288/" },
  { t: "Cepeda, Pashler, Vul, Wixted & Rohrer (2006). Distributed practice in verbal recall tasks: a review and quantitative synthesis.", u: "https://pubmed.ncbi.nlm.nih.gov/16719566/" },
  { t: "Kluger & DeNisi (1996). The effects of feedback interventions on performance: a historical review and meta-analysis.", u: "https://doi.org/10.1037/0033-2909.119.2.254" },
]

export default function Page() {
  return (
    <main className="mx-auto max-w-[1040px] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <header className="max-w-[44rem]">
        <p className="font-mono text-[13px] text-[var(--fluid-accent)]">Learn anything</p>
        <h1 className="mt-2 text-[clamp(32px,5vw,46px)] leading-[1.05] tracking-[-0.02em] [text-wrap:balance]" style={{ fontVariationSettings: "'wght' 680, 'opsz' 32, 'ROND' 15" }}>
          Grow the trunk before the leaves.
        </h1>
        <p className="mt-4 text-[18px] leading-[1.65] text-muted-foreground">
          A new subject looks like a thousand facts. It's closer to a tree: a few ideas hold it up, and every detail hangs on one of them. In about ten minutes you'll grow one small tree here, then leave with a week's plan for a subject of your own.
        </p>
      </header>

      <LearnAnything />

      <h2 className="mt-16 text-[22px]" style={{ fontVariationSettings: "'wght' 620, 'opsz' 24, 'ROND' 15" }}>Sources</h2>
      <ol className="mt-3 grid max-w-[44rem] gap-2 text-[14px] leading-[1.55] text-muted-foreground">
        {sources.map((s, i) => (
          <li key={s.u} id={`ref-${i + 1}`} className="grid scroll-mt-20 grid-cols-[28px_minmax(0,1fr)]">
            <span className="font-mono">[{i + 1}]</span>
            <a href={s.u} target="_blank" rel="noreferrer" className="hover:text-foreground hover:underline">{s.t}</a>
          </li>
        ))}
      </ol>
      <p className="mt-4 max-w-[44rem] text-[14px] leading-[1.55] text-muted-foreground">
        The picture of trunk, branches and leaves is usually credited to Elon Musk. We met it in <a href="https://x.com/RayFromZero/status/2136140511828222194" target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-foreground">a guide by @RayFromZero</a>. The steps, example and wording here are ours.
      </p>

      <div className="mt-10 flex flex-wrap gap-2">
        <LinkButton href="/" variant="primary" icon="arrow-left">Back to the library</LinkButton>
        <LinkButton href="/method" variant="secondary" icon="lightbulb">How the books work</LinkButton>
      </div>
    </main>
  )
}
