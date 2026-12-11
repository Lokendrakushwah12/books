import type { Book } from "@/books/types"
import { CoverRibbon } from "@/components/cover-ribbon"
import { cardsOf } from "@/lib/chapters"
import { cn } from "@/lib/utils"

/**
 * A clothbound hardback, front-on. The board, spine, page edges, ink grain and ribbon are the
 * same for every book; the plate (`book.cover.Art`) is printed in two riso inks that overprint
 * with multiply and sit a hair out of register, like a real two-pass print.
 * The ribbon hangs further out the more of the book you've mastered.
 */
export function BookCover({ book, className, ribbon = true }: { book: Book; className?: string; ribbon?: boolean }) {
  const { board, inks, Art } = book.cover
  const id = `riso-${book.slug}`
  return (
    <div className={cn("relative pb-[16%]", className)}>
      {/* page block peeking past the boards */}
      <div aria-hidden className="absolute bottom-[calc(16%+5px)] right-[-5px] top-[5px] w-3 rounded-r-[5px] bg-[repeating-linear-gradient(90deg,#f6f1e4_0_1px,#d9d2c0_1px_2px)] shadow-[1px_1px_0_rgba(0,0,0,.12)]" />
      <div
        className="relative aspect-[3/4] overflow-hidden rounded-[4px_12px_12px_4px] shadow-[0_1px_0_rgba(255,255,255,.5)_inset,0_-1px_0_rgba(0,0,0,.18)_inset,0_24px_40px_-22px_rgba(0,0,0,.55),0_2px_6px_rgba(0,0,0,.12)]"
        style={{ background: board }}
      >
        <svg viewBox="0 0 300 400" className="absolute inset-0 size-full" role="img" aria-label={`${book.title} cover`}>
          <defs>
            <filter id={`${id}-ink`} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="1.7" numOctaves="2" seed="7" result="n" />
              <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.05" result="holes" />
              <feComposite in="SourceGraphic" in2="holes" operator="in" />
            </filter>
            <filter id={`${id}-paper`}>
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" seed="3" />
              <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.32 -0.1" />
            </filter>
          </defs>
          <g filter={`url(#${id}-ink)`}>
            <g style={{ color: inks[1], mixBlendMode: "multiply" }} transform="translate(1.4 -1.1)"><Art layer={1} /></g>
            <g style={{ color: inks[0], mixBlendMode: "multiply" }}><Art layer={0} /></g>
          </g>
          <rect width="300" height="400" filter={`url(#${id}-paper)`} />
          {/* spine hinge */}
          <rect width="17" height="400" fill="rgba(0,0,0,.09)" />
          <line x1="17.5" x2="17.5" y2="400" stroke="rgba(255,255,255,.45)" />
          <line x1="20.5" x2="20.5" y2="400" stroke="rgba(0,0,0,.1)" />
        </svg>
      </div>
      {ribbon && <CoverRibbon book={book.slug} total={cardsOf(book).length} color={inks[1]} />}
    </div>
  )
}
