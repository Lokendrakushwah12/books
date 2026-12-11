"use client"

import Link from "next/link"
import { useEffect, useSyncExternalStore } from "react"
import { PlayIcon } from "@heroicons/react/20/solid"
import { chapters, locate, sectionHref, sectionsOf } from "@/lib/chapters"

const KEY = "lsd:last"
const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb)
  return () => window.removeEventListener("storage", cb)
}

export function RememberPlace({ path }: { path: string }) {
  useEffect(() => localStorage.setItem(KEY, path), [path])
  return null
}

export function ContinueReading({ className }: { className?: string }) {
  const last = useSyncExternalStore(subscribe, () => localStorage.getItem(KEY), () => null)
  const [, , chapter, section] = last?.split("/") ?? []
  const here = chapter && section ? locate(chapter, section) : null
  const first = chapters[0]
  const href = here ? sectionHref(here.chapter, here.section) : sectionHref(first, sectionsOf(first)[0])
  return (
    <Link href={href} className={className}>
      <PlayIcon className="size-4" />
      {here ? `Continue reading · ${here.section.n}` : "Start reading"}
    </Link>
  )
}
