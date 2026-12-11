# Brief for chapter writers: "Learn Agent Engineering"

You write chapters of an original study book on building AI agents for working engineers. Repo:
`/Users/lokendrakushwah/work/books/apps/web`. Read first:
- `../../research/agents/outline.md`: the whole book, so you know what other chapters cover. Don't
  duplicate them; point to them ("chapter 8") instead.
- `../../research/agents/sources.md`: **the only allowed source of facts and numbers.** Every number,
  benchmark result, price, quote-like claim or paper finding you state must come from an entry there.
  After such a claim, put the source id in a bracket, e.g. `[anthropic-effective-agents]`, using
  the entry's id exactly as written in its `### [id]` heading. Mechanisms and reasoning that are
  general engineering knowledge need no citation. Anything marked time-sensitive gets "as of <date>".
  If you need a number that isn't there, explain the mechanism without the number.
- A model section for tone and density: `content/system-design/rate-limiter/03-*.mdx` and
  `content/system-design/scale/04-*.mdx`.

## Output

One file per chapter: `content/agents/<chapter-slug>.mdx`. Each `## Heading` starts a section (it
becomes its own page), 6 to 8 sections per chapter, about 180–350 words each. Text before the first
`##` is not allowed. Use `###` for sub-headings inside a section. No `#` heading.

## Voice

- **Your own words, always.** Never copy or closely paraphrase sentences from any source. Explain
  from first principles: what problem this solves, the mechanism, what it costs, when to use it and
  when not to.
- Concrete over abstract: a small worked example, a number, a failure story ("an agent that…").
- Short paragraphs, bullets where they help, tables for comparisons. No filler, no hype, no
  "in today's fast-paced world". No em-dash runs; prefer full stops and colons.
- Audience: a strong software engineer who has called an LLM API but never built a serious agent.

## Building blocks (MDX)

- `<Note>…</Note>`: one first-principles takeaway per chapter or two. `<Note title="...">` for other titles.
- `<Work>…</Work>`: "at work" practical advice: what to do on Monday.
- `<Tradeoff title="..." gain={["...", "..."]} cost={["...", "..."]} />`: at least one per chapter
  where a real choice exists. The title must be unique across the book; make it specific
  (e.g. "Subagents for research").
- Figures: place the figure tag on its own line where the outline says, in the section whose idea
  it shows, after the paragraph that sets it up: `<AgentLoop />`, `<Compounding />`, `<PassK />`,
  `<ContextBudget />`, `<CacheCost />`, `<PrefixBreak />`, `<RouterCost />`, `<Trifecta />`,
  `<Checkpoint />`, `<FanOutCost />`, `<EvalCI />`. Only the ones the outline assigns to your chapters.
  Read the figure's component in `components/<Name>.tsx` so your prose matches what it shows.
- Inline code in backticks; short code blocks only when they clarify (a tool schema, a loop in
  ~10 lines of TypeScript or pseudocode).
- In MDX, escape `{`, `}`, `<` and `>` in prose (write `&lt;`), or put them in backticks.

## Design chapters (16–18)

Structure: requirements and numbers → the loop and tools → context and memory → the hard deep dive
→ evals and safety → wrap-up with what you'd build first. The reader will have answered a design
drill before reading, so make the decisions explicit and justified.

When done, run nothing else. Report: files written, section titles per chapter, which source ids
you used, and any claim you wanted to make but couldn't source.
