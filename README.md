# books

Interactive study companions for technical books, written from first principles.

| App | Book |
| --- | --- |
| `apps/web` | The library at `/` and every book in it. Today: *Learn System Design*, a companion to *System Design Interview, Vol. 1* (Alex Xu) |

Content is a condensed rewrite in my own words, not the book's text. Built on the [Fluid Functionalism](https://www.fluidfunctionalism.com) design system (Base UI, pill, compact, violet), set in [Allo](https://allo.joshpuckett.me) (OFL) at roundness 15.

```bash
pnpm install
pnpm dev      # turbo dev
pnpm build    # turbo build
```

Add a book: create `apps/<name>`, write chapters as MDX in `content/`, list them in `lib/chapters.ts`.

## Adding a book

See [CLAUDE.md](CLAUDE.md#adding-a-book): write chapters as MDX, split them with `scripts/split-book.py`, register the book in `apps/web/books/index.ts`.
