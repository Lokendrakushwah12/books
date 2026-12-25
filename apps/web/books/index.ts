import type { Book } from "./types"
import { agents } from "./agents"
import { security } from "./security"
import { systemDesign } from "./system-design"

// The shelf, in display order. Add a book: see CLAUDE.md at the repo root.
export const books: Book[] = [systemDesign, agents, security]

export const getBook = (slug: string) => books.find((b) => b.slug === slug)
