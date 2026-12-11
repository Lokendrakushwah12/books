import type { Book } from "./types"
import { systemDesign } from "./system-design"

// The shelf, in display order. Add a book: see CLAUDE.md at the repo root.
export const books: Book[] = [systemDesign]

export const getBook = (slug: string) => books.find((b) => b.slug === slug)
