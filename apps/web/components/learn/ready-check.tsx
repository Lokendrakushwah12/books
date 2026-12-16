"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardEyebrow, CardGroup, CardHeader } from "@/components/ui/card"
import { LinkButton } from "@/components/link-button"
import { ChoicePicker, ChoiceResults, isMulti, shuffled, stripMulti, togglePick } from "@/components/learn/recall"
import { gradeChoice } from "@/lib/srs"
import type { Prereqs } from "@/books/types"
import { heroIcons } from "@/lib/icons-hero"

/** "Do you need chapter 0?" A few questions on the book's basics: all right sends you to chapter 1, else to chapter 0. */
export function ReadyCheck({ prereqs, zeroHref, oneHref }: { prereqs: Prereqs; zeroHref: string; oneHref: string }) {
  const [open, setOpen] = useState(false)
  const [picks, setPicks] = useState<Set<number>[]>(() => prereqs.check.map(() => new Set()))
  const [checked, setChecked] = useState(false)
  const qs = useMemo(() => prereqs.check.map((c, i) => ({ ...c, options: shuffled(c.options, `ready:${i}`) })), [prereqs])
  const right = qs.filter((q, i) => gradeChoice(q.options, picks[i]) === 2).length
  const ready = checked && right === qs.length

  return (
    <CardGroup border="outlined" fluidHover={false} className="not-prose my-8 bg-muted/40">
      <Card>
        <CardHeader className="pb-1">
          <CardEyebrow className="font-mono uppercase tracking-[0.08em] text-[var(--fluid-accent)]">Before you start</CardEyebrow>
          <p className="text-[17px] leading-[1.5] text-foreground">{prereqs.assumes}</p>
          {!open && <p className="text-[15px] leading-[1.6] text-muted-foreground">Not sure? Answer {qs.length} questions. Get them all right and start at chapter 1; otherwise chapter 0 covers it in a few short pages.</p>}
        </CardHeader>
        <CardContent className="grid gap-5 pb-4">
          {!open ? (
            <div className="flex flex-wrap gap-2">
              <Button variant="primary" leadingIcon={heroIcons["corner-down-right"]} onClick={() => setOpen(true)}>Check in {qs.length} questions</Button>
              <LinkButton href={zeroHref} variant="tertiary">Start with chapter 0</LinkButton>
            </div>
          ) : (
            <>
              {qs.map((q, i) => (
                <div key={q.q} className="grid gap-2">
                  <p className="text-[15px] text-foreground">{i + 1}. {stripMulti(q.q)}{isMulti(q.options) && <span className="text-muted-foreground"> (select all that apply)</span>}</p>
                  {checked
                    ? <ChoiceResults options={q.options} picked={picks[i]} />
                    : <ChoicePicker options={q.options} picked={picks[i]} onToggle={(k) => setPicks((p) => p.map((s, j) => (j === i ? togglePick(s, k, isMulti(q.options)) : s)))} />}
                </div>
              ))}
              {!checked ? (
                <Button variant="primary" className="justify-self-start" disabled={picks.some((p) => !p.size)} onClick={() => setChecked(true)}>Check my answers</Button>
              ) : (
                <div className="grid gap-3">
                  <p className="text-[15px] text-foreground">
                    {ready ? "All right. You have the basics; start at chapter 1." : `${right} of ${qs.length} right. Chapter 0 fills the gap in a few short pages.`}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <LinkButton href={ready ? oneHref : zeroHref} variant="primary" icon="play">{ready ? "Start at chapter 1" : "Start with chapter 0"}</LinkButton>
                    <LinkButton href={ready ? zeroHref : oneHref} variant="tertiary">{ready ? "Read chapter 0 anyway" : "Skip to chapter 1"}</LinkButton>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </CardGroup>
  )
}
