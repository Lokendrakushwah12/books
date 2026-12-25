"use client"

import { useEffect, useState } from "react"
import { getBook } from "@/books"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardEyebrow, CardGroup, CardHeader } from "@/components/ui/card"
import { shuffled } from "@/components/learn/recall"
import { heroIcons } from "@/lib/icons-hero"

// ponytail: mixed drills aren't scheduled; add them to the SRS queue if people come back for them.
export function MixedPractice({ bookSlug }: { bookSlug: string }) {
  const all = getBook(bookSlug)!.scenarios
  const [order, setOrder] = useState<typeof all | null>(null)
  useEffect(() => setOrder([...all].sort(() => Math.random() - 0.5)), [all])
  const [i, setI] = useState(0)
  const [pick, setPick] = useState<string | null>(null)
  const [score, setScore] = useState(0)
  if (!order) return <div className="min-h-[300px]" />
  if (!all.length) return <p className="text-muted-foreground">No mixed questions for this book yet.</p>
  if (i >= order.length) {
    return (
      <div className="grid gap-3 rounded-2xl border border-border bg-muted/40 p-5">
        <p className="text-[22px]" style={{ fontVariationSettings: "'wght' 620, 'opsz' 24, 'ROND' 15" }}>{score} of {order.length} right.</p>
        <Button variant="primary" className="w-fit" leadingIcon={heroIcons["rotate-ccw"]} onClick={() => { setOrder([...all].sort(() => Math.random() - 0.5)); setI(0); setScore(0); setPick(null) }}>Again, reshuffled</Button>
      </div>
    )
  }
  const s = order[i]
  return (
    <CardGroup border="outlined" fluidHover={false}>
      <Card>
        <CardHeader className="pb-1">
          <CardEyebrow className="font-mono">{i + 1} / {order.length} · score {score}</CardEyebrow>
          <p className="text-[18px] leading-[1.5]" style={{ fontVariationSettings: "'wght' 560, 'opsz' 20, 'ROND' 15" }}>{s.situation}</p>
        </CardHeader>
        <CardContent className="grid gap-3 pb-4">
          <div className="grid gap-2 sm:grid-cols-2">
            {shuffled(s.options, s.id).map((o) => (
              <Button
                key={o}
                variant={pick ? (o === s.answer ? "primary" : o === pick ? "secondary" : "ghost") : "secondary"}
                disabled={!!pick && o !== s.answer && o !== pick}
                onClick={() => { if (pick) return; setPick(o); if (o === s.answer) setScore((x) => x + 1) }}
                className="justify-start"
              >
                {o}
              </Button>
            ))}
          </div>
          {pick && (
            <>
              <p className="rounded-xl bg-muted/60 p-3.5 text-[15px] leading-[1.6]">
                <span className={pick === s.answer ? "text-[var(--series-green)]" : "text-destructive"}>{pick === s.answer ? "Right. " : `Not ${pick}. It's ${s.answer}. `}</span>
                {s.why}
              </p>
              <Button variant="primary" className="w-fit" trailingIcon={heroIcons["arrow-right"]} onClick={() => { setI(i + 1); setPick(null) }}>Next</Button>
            </>
          )}
        </CardContent>
      </Card>
    </CardGroup>
  )
}
