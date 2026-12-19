# Books

A Turborepo with one Next.js app, `apps/web`, that serves a library of study books at `/` and each
book at `/<book>/<chapter>/<section>`. Every book shares the same reader: cover home, one page per
section, contents menu, progress strip, interactive figures.

## Adding a book

Use the **add-book** skill (`~/.claude/skills/add-book/`): it runs the whole job below in order, from a
PDF or from a topic, with the lessons from the books so far. The steps here are the mechanics it follows.

1. **Write the chapters** as `apps/web/content/<book>/<chapter>.mdx`, one file per chapter, each
   section starting with `## Title`. Write in your own words: summarise and explain, never copy the
   source's text, figures or code. Keep what someone uses at work: the idea from first principles,
   the numbers, the tradeoffs.
2. **Split into sections**: `cd apps/web && python3 scripts/split-book.py <book> [glossary cheat-sheet ...]`.
   It writes `content/<book>/<chapter>/NN-<slug>.mdx` and `books/<book>/sections.json`.
3. **Register it**: copy `books/system-design/index.tsx` to `books/<book>/index.tsx` and fill in the
   `Book` fields (`books/types.ts` documents each one): chapters in reading order with a `part` each
   (numbered `n` for chapters, letters for appendices), `short` (the hand-lettered sub-brand),
   three `highlights`, intro, optional featured figure, and the `cover` (see Brand below). Then add it to the array in `books/index.ts`.
4. **Write the practice** (the site is a learning loop, not a reader; see `/method`). For each
chapter add `books/<book>/practice/<chapter>.ts` (schema in `books/practice-types.ts`, example
`books/system-design/practice/rate-limiter.ts`) and list it in `practice/index.ts`. Every section gets
an `attempt` with 4–5 `attemptOptions` (a guess picked before the section unlocks, graded with reasons
after reading) and 1–3 `recall` cards: why/how/when questions with a
model answer, key points and 4–6 auto-graded `options` (one right = pick one; several = select all,
ending the question with " (select all that apply)"). Wrong options are plausible misconceptions, each
with a `why`. Length must not give the answer away: the right option is neither usually the longest
nor usually the shortest (`check.ts` fails a book above 35% either way). No definition questions. Card `id`s are permanent: review
history is keyed to them, so never rename or reuse one. Design chapters also get a `drill`: a brief
plus 5 design decisions asked as choices before the chapter and graded after its last section. Add
cross-chapter "which one fits?" items to `practice/scenarios.ts`. Every `<Figure predict>` and
`<Tradeoff>` needs choices in `books/<book>/predicts.ts` (keyed `fig:<n>` / `tradeoff:<title>`),
and the book listed in `books/predicts.ts`. Nothing is typed anywhere: every question is a choice.
5. **Prerequisites** (`check.ts` fails a book without them). List the basics the book takes for
granted: scan the first chapters for terms used before they are explained, and the terms used most
often anywhere. Teach them in **chapter 0**, `content/<book>/before-you-start/` (`n: "0"`, part
"Start here", a few short sections with practice like any chapter; cite sources the way the book
does). Write `books/<book>/prereqs.ts`: one `assumes` sentence and three `check` questions on chapter
0's basics. The book's home page shows them, and a reader who gets all three right is sent to
chapter 1 (expertise reversal: don't make experts reread basics). Put every basic term in the
**glossary** too: `- **Term:** definition` or `| Term | definition |`. `lib/remark-glossary.mjs` then
links each term's first use on every page, with its definition on hover. It skips terms on over half
the book's pages (the book's own subject), and a term written `Head (qualifier)` unless the head is an
acronym. The dev server caches compiled pages, so after a glossary edit restart it with
`rm -rf apps/web/.next`.
6. `node --experimental-strip-types scripts/check.ts` (scheduler + practice coverage), `pnpm build`,
and check `/`, `/<book>`, a section's full attempt → read → recall loop, and `/<book>/review?now=<a date
a few days ahead>` in the browser.

## Learning loop

- Section pages run `components/learn/section-loop.tsx`: attempt → read → closed-book recall → summary.
- Cards are scheduled by `lib/srs.ts` (successive relearning on a 1/3/7/16/35/90/180-day ladder); misses
repeat inside the session until recalled. Progress lives in `localStorage` (`lib/learn-store.ts`), with
export/import on the book home.
- `<Figure predict="...">` and every `<Tradeoff>` hide their content until the reader picks a prediction
  (choices from `books/<book>/predicts.ts`), then show it graded.
- `?now=YYYY-MM-DD` on any page overrides the clock, for testing schedules.

## Brand

- Wordmark: the hardback-with-ribbon mark plus "books" in Allo (`components/logo.tsx`). Each book is
  a sub-brand: its `short` name in mono caps after a bookmark-ribbon glyph in the book's bright ink.
  Margin notes use the same glyph. Headlines stay plain: emphasis is a second tone (muted), not an
  effect. The print treatment lives on the covers only. Allo is the only typeface besides mono: no
  script faces, no hand-drawn underlines, no overprinted type.
- Every book is the same physical object (`components/book-cover.tsx`): a clothbound hardback with
  spine hinge, page block, paper grain and a cloth ribbon whose length shows how much of the book
  you've mastered. What changes per book is the print: a `board` colour and two riso `inks`
  (overprinted with multiply, a hair out of register), and a bespoke `Art` plate drawn on a 300×400
  viewBox, once per ink layer, with its own subject-specific picture and lettering set in Allo's
  weights (skew it for an oblique) (`books/<book>/cover.tsx`). Don't reuse another book's plate recoloured: the art is the identity.
- Library cards are tinted from the book's inks; meta is a mono pill; highlights are `+` lines.

## MDX building blocks

Available in every section (registered in `apps/web/mdx-components.tsx`):

- `<Note>`, `<Work>` (an "at work" box), `<Tradeoff title gain={[]} cost={[]} />`
- Interactive figures in `components/`. Build new ones from the kit in `components/fig.tsx`:
  `Figure > Body > Stage > Panel`, `Stats > StatCard`, `Adjust > Knob` (equal-width scrubber
  sliders) and `RunButton` with `useClock` for anything that plays over time. Register each new
  figure in `mdx-components.tsx`.
- `<Video src poster length title />`: an optional narrated explainer. It shows as a button and
- `<XScene at={n} />` (ScaleScene, DriveScene, HarnessScene, …): one React Flow diagram per chapter that grows section by section. `components/scene.tsx` is the engine; each scene file is only data (steps, boxes, frames, wires, and `focus` to light a path on a step that adds no new part). Use it for a chapter that builds one system up, not for one that compares options. Put it at the very top of each section with `at` set to that section's index. The add-book skill, step 5b, has the rules.
  loads nothing until clicked. Put it after the figure's predict gate, never before it, and only
  on pages whose idea moves (ROADMAP item 5b). Make it with the claude-s `explainer-lesson`
  skill: riso look, Caramel-2 voice (`ENGINE=caramel node narrate.mjs`). Keep the project in
  `~/Movies/explainer-lessons/<slug>`, and save the MP4 and a JPG poster to
  `apps/web/public/videos/<book>/`.

## Conventions

- Use Fluid components from `apps/web/components/ui` for every control: `Button` (links too, via
  `LinkButton` in `components/link-button.tsx`), `Tabs`, `Tooltip`, `Breadcrumb`, `Slider`, and `Card`/`CardGroup` for every card-like surface
  (helpers in `components/cards.tsx`: `CardGrid`, `CardList`, `LinkRow`, `PagerCards`, `CalloutCard`). Never
  hand-roll a button or toggle: Fluid's carry the press effect, focus ring and size ladder.

- Font is Allo with roundness 15: every `font-variation-settings` string carries `'ROND' 15`.
- Icons are Heroicons 20/solid. Numbers are tabular.
- Series colours are `--series-amber|sky|green|rose` and `--fluid-accent`, via `C` in `fig.tsx`.
- Don't use `light-dark()` in our own CSS: Lightning CSS rewrites it into a form that breaks here.
