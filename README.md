# books

Interactive study companions for technical books, written from first principles.

| App | Book |
| --- | --- |
| `apps/system-design` | *System Design Interview, Vol. 1* (Alex Xu): 15 chapters, cheat sheet, glossary, interactive figures |

Content is a condensed rewrite in my own words, not the book's text. Built on the [Fluid Functionalism](https://www.fluidfunctionalism.com) design system (Base UI, pill, compact, violet), set in [Allo](https://allo.joshpuckett.me) (OFL) at roundness 15.

```bash
pnpm install
pnpm dev      # turbo dev
pnpm build    # turbo build
```

Add a book: create `apps/<name>`, write chapters as MDX in `content/`, list them in `lib/chapters.ts`.
