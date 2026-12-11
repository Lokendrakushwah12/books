"use client"

import { useEffect, useSyncExternalStore } from "react"
import { LinkButton } from "@/components/link-button"
import { getBook } from "@/books"
import { firstHref, locate, sectionHref } from "@/lib/chapters"

const key = (book: string) => `books:last:${book}`
const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb)
  return () => window.removeEventListener("storage", cb)
}

export function RememberPlace({ book, path }: { book: string; path: string }) {
  useEffect(() => localStorage.setItem(key(book), path), [book, path])
  return null
}

export function ContinueReading({ bookSlug, className }: { bookSlug: string; className?: string }) {
  const book = getBook(bookSlug)!
  const last = useSyncExternalStore(subscribe, () => localStorage.getItem(key(bookSlug)), () => null)
  const [, , chapter, section] = last?.split("/") ?? []
  const here = chapter && section ? locate(book, chapter, section) : null
  return (
    <LinkButton variant="primary" icon="play" href={here ? sectionHref(book, here.chapter, here.section) : firstHref(book)} className={className}>
      {here ? `Continue reading · ${here.section.n}` : "Start reading"}
    </LinkButton>
  )
}
