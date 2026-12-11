# Brief for practice writers: "Learn Agent Engineering"

Repo: `/Users/lokendrakushwah/work/books/apps/web`. You write the practice for some chapters of the
agents book. Learners answer **only by choosing**, never by typing.

Read first:
- `books/practice-types.ts`: the types. Follow them exactly.
- `books/system-design/practice/rate-limiter.ts` and `url-shortener.ts`: the model for tone,
  density, option quality and the drill shape.
- `books/agents/sections.json`: the section slugs per chapter. Keys in `sections` must match these
  slugs exactly, one entry per section, none missing.
- The chapter's sections: `content/agents/<chapter>/*.mdx`. **Ask only what the section teaches.**
  Every number in a question or answer must appear in that chapter's text (or be plain arithmetic
  on numbers there). Never add facts from memory.

## Output

One file per chapter: `books/agents/practice/<chapter-slug>.ts`, shaped like
`export default { sections: { ... }, drill?: { ... } } satisfies ChapterPractice` with
`import type { ChapterPractice } from "@/books/practice-types"`.

Per section:
- `attempt`: asked **before** reading. A question the learner can reason about but probably gets
  wrong or half-right. `attemptOptions`: 4–5 options, each with a `why`.
- `recall`: 2–3 cards, asked after reading with the page hidden.
  - `id`: `ag.<short-chapter>.<short-concept>`, unique across the whole book (prefix with your
    chapter's short name so it can't collide), stable forever.
  - `q`, `a` (model answer, 1–3 sentences), `points` (2–4 ideas a full answer covers).
  - `options`: 4–6. Wrong options are plausible misconceptions a smart engineer actually holds, never
    jokes or obviously silly. **Every wrong option has a `why`.** Right options may have one.
  - If more than one option is right, the `q` must end with ` (select all that apply)`; if exactly
    one is right, it must not. Same rule for drill steps and attempt questions.
  - Mix single and multi; vary where the right option sits; keep option lengths similar so the
    longest one isn't always right.

Drill (only if your assignment says "drill"): `brief` (a one-sentence concrete design task with
numbers) and 5 `steps`, each a choice with 4–5 options all carrying a `why`. Steps walk the
decisions in the order the chapter makes them. Base it on what the chapter argues.

## Done

Run `cd /Users/lokendrakushwah/work/books/apps/web && npx tsc --noEmit -p .` and fix any errors in
your files (errors elsewhere are not yours). Touch no other file. Report: files written, card count
per chapter, any section where you struggled to find a fair question.
