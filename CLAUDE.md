# Books

A Turborepo with one Next.js app, `apps/web`, that serves a library of study books at `/` and each
book at `/<book>/<chapter>/<section>`. Every book shares the same reader: cover home, one page per
section, contents menu, progress strip, interactive figures.

## Adding a book

1. **Write the chapters** as `apps/web/content/<book>/<chapter>.mdx`, one file per chapter, each
   section starting with `## Title`. Write in your own words: summarise and explain, never copy the
   source's text, figures or code. Keep what someone uses at work: the idea from first principles,
   the numbers, the tradeoffs.
2. **Split into sections**: `cd apps/web && python3 scripts/split-book.py <book> [glossary cheat-sheet ...]`.
   It writes `content/<book>/<chapter>/NN-<slug>.mdx` and `books/<book>/sections.json`.
3. **Register it**: copy `books/system-design/index.tsx` to `books/<book>/index.tsx` and fill in the
   `Book` fields (`books/types.ts` documents each one): chapters in reading order with a `part` each
   (numbered `n` for chapters, letters for appendices), cover colours, intro, optional featured
   figure. Then add it to the array in `books/index.ts`.
4. `pnpm build` and check `/`, `/<book>` and a few section pages in the browser.

## MDX building blocks

Available in every section (registered in `apps/web/mdx-components.tsx`):

- `<Note>`, `<Work>` (an "at work" box), `<Tradeoff title gain={[]} cost={[]} />`
- Interactive figures in `components/`. Build new ones from the kit in `components/fig.tsx`:
  `Figure > Body > Stage > Panel`, `Stats > StatCard`, `Adjust > Knob` (equal-width scrubber
  sliders) and `RunButton` with `useClock` for anything that plays over time. Register each new
  figure in `mdx-components.tsx`.

## Conventions

- Use Fluid components from `apps/web/components/ui` for every control: `Button` (links too, via
  `LinkButton` in `components/link-button.tsx`), `Tabs`, `Tooltip`, `Breadcrumb`, `Slider`, and `Card`/`CardGroup` for every card-like surface
  (helpers in `components/cards.tsx`: `CardGrid`, `CardList`, `LinkRow`, `PagerCards`, `CalloutCard`). Never
  hand-roll a button or toggle: Fluid's carry the press effect, focus ring and size ladder.

- Font is Allo with roundness 15: every `font-variation-settings` string carries `'ROND' 15`.
- Icons are Heroicons 20/solid. Numbers are tabular.
- Series colours are `--series-amber|sky|green|rose` and `--fluid-accent`, via `C` in `fig.tsx`.
- Don't use `light-dark()` in our own CSS: Lightning CSS rewrites it into a form that breaks here.
