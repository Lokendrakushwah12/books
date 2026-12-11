"use client"

import { useMemo, useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ChoicePicker, ChoiceResults, isMulti, parsePicks, savePicks, shuffled, stripMulti, togglePick } from "@/components/learn/recall"
import { predicts } from "@/books/predicts"
import { learn, useLearn } from "@/lib/learn-store"
import { heroIcons } from "@/lib/icons-hero"

/**
 * Hides `children` until the reader commits a prediction (predict, observe, explain).
 * Once committed, the graded prediction stays pinned above what it was hiding.
 */
export function PredictGate({ id, question, children }: { id: string; question: string; children: React.ReactNode }) {
  const { book } = useParams<{ book: string }>()
  const s = useLearn(book)
  const choice = predicts[book]?.[id]
  const options = useMemo(() => (choice ? shuffled(choice.options, id) : []), [choice, id])
  const [picked, setPicked] = useState<Set<number>>(new Set())
  if (!s) return <div className="min-h-24" />
  if (!choice) return <>{children}</>
  const saved = s.predictions[id]
  const multi = isMulti(options)
  if (saved === undefined) {
    return (
      <div className="grid gap-2.5 p-3.5 sm:p-4">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--fluid-accent)]">Predict first</p>
        <p className="text-[16px] leading-[1.5] text-foreground" style={{ fontVariationSettings: "'wght' 560, 'opsz' 18, 'ROND' 15" }}>{stripMulti(choice.q || question)}</p>
        <p className="font-mono text-[12px] text-muted-foreground">{multi ? "Select all that apply" : "Pick one"}</p>
        <ChoicePicker options={options} picked={picked} onToggle={(i) => setPicked((p) => togglePick(p, i, multi))} />
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" disabled={!picked.size} onClick={() => learn.setPrediction(book, id, savePicks(picked, options))} trailingIcon={heroIcons["arrow-right"]}>
            Lock it in and see
          </Button>
          <Button variant="ghost" onClick={() => learn.setPrediction(book, id, "")}>Skip</Button>
        </div>
      </div>
    )
  }
  const mine = parsePicks(saved, options)
  return (
    <>
      {mine ? (
        <div className="mx-3.5 mt-3.5 grid gap-2 rounded-xl bg-muted/60 px-3 py-2.5 text-[13px] sm:mx-4">
          <p className="text-foreground">Your prediction: {stripMulti(choice.q)}</p>
          <ChoiceResults options={options} picked={mine} />
        </div>
      ) : saved && (
        <p className="mx-3.5 mt-3.5 rounded-xl bg-muted/60 px-3 py-2 text-[13px] text-muted-foreground sm:mx-4">
          <span className="text-foreground">You predicted:</span> {saved}
        </p>
      )}
      {children}
    </>
  )
}
