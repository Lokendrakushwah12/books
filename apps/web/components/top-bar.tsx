"use client"

import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { useTheme } from "next-themes"
import { Popover } from "@base-ui/react/popover"
import { Bars3Icon, MoonIcon, SunIcon, XMarkIcon } from "@heroicons/react/20/solid"
import { LogoMark } from "@/components/logo"
import { getBook } from "@/books"
import type { Book } from "@/books/types"
import { chapterLabel, locate, sectionHref, sectionsOf } from "@/lib/chapters"
import { cn } from "@/lib/utils"

const iconButton =
  "inline-flex size-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-hover hover:text-foreground focus-visible:outline-2 focus-visible:outline-[var(--fluid-accent)]"

export function TopBar() {
  const params = useParams<{ book?: string; chapter?: string; section?: string }>()
  const book = params.book ? getBook(params.book) : undefined
  const here = book && params.chapter && params.section ? locate(book, params.chapter, params.section) : null
  const { resolvedTheme, setTheme } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="relative flex h-14 items-center gap-3 px-4 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-[16px] text-foreground" style={{ fontWeight: 600 }}>
          <LogoMark />
          <span className="hidden sm:inline">Books</span>
        </Link>
        {book && !here && (
          <>
            <span className="text-muted-foreground/50">/</span>
            <Link href={`/${book.slug}`} className="truncate text-[15px] text-muted-foreground hover:text-foreground">{book.title}</Link>
          </>
        )}

        {here && (
          <div className="pointer-events-none absolute inset-x-0 top-0 mx-auto flex h-14 max-w-[min(52vw,560px)] flex-col items-center justify-center">
            <p className="truncate text-[13px] text-foreground" style={{ fontWeight: 560 }}>
              {chapterLabel(here.chapter)} · {here.chapter.title}
            </p>
            <p className="max-w-full truncate text-[11px] text-muted-foreground">{here.section.title}</p>
            {here.sections.length > 1 && (
              <div className="absolute bottom-[5px] flex w-[min(420px,48vw)] gap-1" aria-hidden="true">
                {here.sections.map((s) => (
                  <span
                    key={s.slug}
                    className={cn(
                      "h-[3px] flex-1 rounded-full transition-colors",
                      s.index < here.section.index && "bg-foreground/45",
                      s.index === here.section.index && "bg-[var(--fluid-accent)]",
                      s.index > here.section.index && "bg-foreground/12",
                    )}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        <div className="ml-auto flex items-center gap-1">
          <button
            type="button"
            className={iconButton}
            aria-label="Toggle light and dark"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            <SunIcon className="hidden size-[18px] dark:block" />
            <MoonIcon className="size-[18px] dark:hidden" />
          </button>
          {book && <Popover.Root open={open} onOpenChange={setOpen}>
            <Popover.Trigger className={cn(iconButton, open && "bg-hover text-foreground")} aria-label="Contents">
              {open ? <XMarkIcon className="size-[18px]" /> : <Bars3Icon className="size-[18px]" />}
            </Popover.Trigger>
            <Popover.Portal>
              <Popover.Positioner side="bottom" align="end" sideOffset={10} className="z-50">
                <Popover.Popup className="w-[min(380px,calc(100vw-24px))] origin-[var(--transform-origin)] rounded-2xl border border-border bg-popover text-popover-foreground shadow-2xl transition-[opacity,scale] duration-150 data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
                  <Contents book={book} current={here ? sectionHref(book, here.chapter, here.section) : null} onPick={() => setOpen(false)} />
                </Popover.Popup>
              </Popover.Positioner>
            </Popover.Portal>
          </Popover.Root>}
        </div>
      </div>
    </header>
  )
}

function Contents({ book, current, onPick }: { book: Book; current: string | null; onPick: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const box = ref.current, el = box?.querySelector<HTMLElement>("[aria-current=page]")
      if (box && el) box.scrollTop = el.offsetTop - box.clientHeight / 2
    })
    return () => cancelAnimationFrame(id)
  }, [])
  return (
    <div ref={ref} className="relative max-h-[min(72vh,640px)] overflow-y-auto overscroll-contain p-3">
      <p className="px-2 pb-2 text-[12px] text-muted-foreground">Chapters</p>
      <Link href={`/${book.slug}`} onClick={onPick} className="block px-2 pb-3 text-[15px] text-foreground" style={{ fontWeight: 600 }}>{book.title}</Link>
      {book.chapters.map((c) => {
        const secs = sectionsOf(book, c)
        const inChapter = current?.startsWith(`/${book.slug}/${c.slug}/`)
        return (
          <div key={c.slug} className="mb-2">
            <Link
              href={sectionHref(book, c, secs[0])}
              onClick={onPick}
              className={cn("flex items-baseline gap-3 rounded-lg px-2 py-1.5 text-[14px] transition-colors hover:bg-hover", inChapter ? "text-foreground" : "text-muted-foreground")}
              style={{ fontWeight: inChapter ? 600 : 450 }}
            >
              <span className={cn("w-3 font-mono text-[11px]", inChapter && "text-[var(--fluid-accent)]")}>{c.n}</span>
              {c.title}
            </Link>
            {secs.length > 1 && (
              <ol className="ml-[22px] border-l border-border">
                {secs.map((s) => {
                  const href = sectionHref(book, c, s)
                  const active = href === current
                  return (
                    <li key={s.slug}>
                      <Link
                        href={href}
                        onClick={onPick}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "-ml-px block border-l py-1 pl-3 pr-2 text-[13px] leading-5 transition-colors",
                          active
                            ? "border-[var(--fluid-accent)] text-foreground"
                            : "border-transparent text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {s.title}
                      </Link>
                    </li>
                  )
                })}
              </ol>
            )}
          </div>
        )
      })}
    </div>
  )
}
