"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { learn, useLearn } from "@/lib/learn-store"
import { heroIcons } from "@/lib/icons-hero"

/**
 * Hides `children` until the reader commits a prediction (predict, observe, explain).
 * Once committed, the prediction stays pinned above what it was hiding.
 */
export function PredictGate({ id, question, children, minChars = 10 }: {
  id: string; question: string; children: React.ReactNode; minChars?: number
}) {
  const { book } = useParams<{ book: string }>()
  const s = useLearn(book)
  const [t, setT] = useState("")
  const saved = s?.predictions[id]
  if (!s) return <div className="min-h-24" />
  if (saved === undefined) {
    return (
      <div className="grid gap-2.5 p-3.5 sm:p-4">
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-[var(--fluid-accent)]">Predict first</p>
        <p className="text-[16px] leading-[1.5] text-foreground" style={{ fontVariationSettings: "'wght' 560, 'opsz' 18, 'ROND' 15" }}>{question}</p>
        <Textarea value={t} onChange={(e) => setT(e.target.value)} placeholder="Your guess, and why" className="text-[15px]" />
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" disabled={t.trim().length < minChars} onClick={() => learn.setPrediction(book, id, t.trim())} trailingIcon={heroIcons["arrow-right"]}>
            Lock it in and see
          </Button>
          <Button variant="ghost" onClick={() => learn.setPrediction(book, id, "")}>Skip</Button>
        </div>
      </div>
    )
  }
  return (
    <>
      {saved && (
        <p className="mx-3.5 mt-3.5 rounded-xl bg-muted/60 px-3 py-2 text-[13px] text-muted-foreground sm:mx-4">
          <span className="text-foreground">You predicted:</span> {saved}
        </p>
      )}
      {children}
    </>
  )
}
