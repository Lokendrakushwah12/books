"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { heroIcons } from "@/lib/icons-hero"

/** An optional narrated explainer: a button until asked for, so the page never downloads it unwatched. */
export function Video({ src, poster, length, title }: { src: string; poster: string; length: string; title: string }) {
  const [open, setOpen] = useState(false)
  if (!open)
    return (
      <div className="not-prose my-6">
        <Button variant="secondary" size="compact" leadingIcon={heroIcons.play} onClick={() => setOpen(true)}>
          Watch it explained · {length}
        </Button>
      </div>
    )
  return (
    <figure className="not-prose my-6 overflow-hidden rounded-xl border border-border bg-card">
      <video src={src} poster={poster} controls autoPlay playsInline className="aspect-video w-full" aria-label={title} />
    </figure>
  )
}
