import type { Book } from "@/books/types"
import { LogoMark } from "@/components/logo"
import { cn } from "@/lib/utils"

export function BookCover({ book, className, size = "lg" }: { book: Book; className?: string; size?: "sm" | "lg" }) {
  return (
    <div
      className={cn("relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl text-white shadow-[0_1px_0_rgba(255,255,255,.25)_inset,0_20px_40px_-20px_rgba(0,0,0,.6)]", size === "lg" ? "p-5" : "p-4", className)}
      style={{
        background: `radial-gradient(rgba(255,255,255,.22) 1px, transparent 1px) 0 0 / 14px 14px, linear-gradient(160deg, ${book.cover.from}, ${book.cover.to})`,
      }}
    >
      <LogoMark className={cn("[--fluid-accent:white]", size === "lg" ? "size-7" : "size-5")} />
      <div>
        <p
          className={cn("uppercase leading-[0.95] tracking-[-0.02em]", size === "lg" ? "text-[34px]" : "text-[24px]")}
          style={{ fontVariationSettings: "'wght' 800, 'opsz' 32, 'ROND' 15" }}
        >
          {book.coverTitle.map((l, i) => <span key={i} className="block">{l}</span>)}
        </p>
        <p className={cn("mt-3 font-mono uppercase leading-4 tracking-wide text-white/80", size === "lg" ? "text-[11px]" : "text-[10px]")}>
          {book.tagline}
        </p>
      </div>
    </div>
  )
}
