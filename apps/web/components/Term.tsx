"use client"
import Link from "next/link"
import { Tooltip } from "@/components/ui/tooltip"

/** A glossary term on first use: its definition on hover or focus, the glossary entry on click. remark-glossary adds these. */
export function Term({ def, href, children }: { def: string; href: string; children: React.ReactNode }) {
  return (
    <Tooltip content={def} className="max-w-[300px] whitespace-normal py-2 leading-[1.45]">
      <Link href={href} className="term">{children}</Link>
    </Tooltip>
  )
}
