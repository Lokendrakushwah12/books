"use client"

import { useLearn } from "@/lib/learn-store"
import { MASTERED_STEP } from "@/lib/srs"

/** The bookmark ribbon: a stub on a new book, full length once every card is mastered. */
export function CoverRibbon({ book, total, color }: { book: string; total: number; color: string }) {
  const s = useLearn(book)
  const mastered = s ? Object.values(s.cards).filter((c) => c.step >= MASTERED_STEP).length : 0
  const share = total ? Math.min(1, mastered / total) : 0
  return (
    <span
      title={`${Math.round(share * 100)}% mastered`}
      className="absolute left-[70%] top-[calc(84%-6px)] w-[7%] min-w-2.5 origin-top transition-[height] duration-700 [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)]"
      style={{ height: `calc(12% * ${0.35 + share * 0.65} + 10px)`, background: `linear-gradient(90deg, rgba(0,0,0,.18), transparent 35%, rgba(255,255,255,.18) 60%, rgba(0,0,0,.12)), ${color}` }}
    />
  )
}
