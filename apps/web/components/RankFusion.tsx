"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Segmented, Stage, StatCard, Stats } from "./fig"

type Doc = { name: string; words?: number; meaning?: number; right?: boolean }
type Query = "parcel" | "code"

const QUERIES: Record<Query, { text: string; docs: Doc[] }> = {
  parcel: {
    text: "my parcel never came",
    docs: [
      { name: "Lost shipment policy", words: 4, meaning: 1, right: true },
      { name: "Parcel size limits", words: 1, meaning: 6 },
      { name: "How to pack a parcel", words: 2 },
      { name: "Never share your PIN", words: 3 },
      { name: "Late delivery refunds", meaning: 2 },
      { name: "Track an order", words: 5, meaning: 3 },
      { name: "Change your address", words: 6, meaning: 4 },
      { name: "Return an item", meaning: 5 },
    ],
  },
  code: {
    text: "error TS-999",
    docs: [
      { name: "Fixing TS-999", words: 1, meaning: 4, right: true },
      { name: "Common error messages", words: 5, meaning: 1 },
      { name: "TS-100 setup guide", words: 2 },
      { name: "Error log settings", words: 3, meaning: 6 },
      { name: "Report a problem", words: 4, meaning: 5 },
      { name: "Contact support", meaning: 2 },
      { name: "Restart the app", meaning: 3 },
    ],
  },
}

function List({ title, meta, rows, keep, color }: { title: string; meta: string; rows: { doc: Doc; note?: string }[]; keep: number; color: string }) {
  return (
    <Panel title={title} meta={meta} bodyClassName="p-2">
      <ol className="grid gap-1">
        {rows.slice(0, 6).map(({ doc, note }, i) => (
          <li key={doc.name} className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px]" style={{ opacity: i < keep ? 1 : 0.45, background: doc.right ? `color-mix(in oklab, ${color} 16%, transparent)` : undefined }}>
            <span className="w-3 shrink-0 font-mono text-[11px] text-muted-foreground">{i + 1}</span>
            <span className="min-w-0 flex-1 text-foreground">{doc.name}{doc.right && <span className="sr-only"> (the right passage)</span>}</span>
            {doc.right && <span aria-hidden style={{ color }}>★</span>}
            {note && <span className="font-mono text-[11px] text-muted-foreground">{note}</span>}
          </li>
        ))}
      </ol>
    </Panel>
  )
}

/** Reciprocal rank fusion over two ranked lists. Titles and ranks are made up; the arithmetic is the real formula. */
export function RankFusion() {
  const [query, setQuery] = useState<Query>("parcel")
  const [k, setK] = useState(60)
  const [keep, setKeep] = useState(3)
  const { text, docs } = QUERIES[query]
  const by = (f: "words" | "meaning") => docs.filter((d) => d[f]).sort((a, b) => a[f]! - b[f]!).map((doc) => ({ doc }))
  const words = by("words"), meaning = by("meaning")
  const joined = docs
    .map((doc) => ({ doc, score: (doc.words ? 1 / (k + doc.words) : 0) + (doc.meaning ? 1 / (k + doc.meaning) : 0) }))
    .sort((a, b) => b.score - a.score)
  const place = (rows: { doc: Doc }[]) => rows.findIndex((r) => r.doc.right) + 1
  const stat = (label: string, rows: { doc: Doc }[], color: string) => {
    const at = place(rows)
    return <StatCard color={color} label={label} value={`#${at}`} tone={at <= keep ? "good" : "bad"} caption={at <= keep ? `Kept in the top ${keep}` : `Lost: only ${keep} kept`} />
  }
  return (
    <Figure predict={"Passage A is 1st in the word search and missing from the meaning search. Passage B is 3rd in both. Joined by rank with the usual constant of 60, which comes first?"} n="7.1" title="Two searches, joined by rank." caption="Each passage scores 1 / (constant + rank) in every list it appears in, and the scores are added. The star marks the passage that answers the question." note="Titles and ranks are made up to show the method. The joining is the real formula.">
      <Body>
        <Segmented value={query} onChange={setQuery} options={[{ value: "parcel", label: "Plain question" }, { value: "code", label: "Error code" }]} />
        <Stage>
          <p className="px-1 font-mono text-[12px] text-muted-foreground">The user asks: “{text}”</p>
          <div className="grid gap-3 md:grid-cols-3">
            <List title="By words" meta="BM25" rows={words} keep={keep} color={C.amber} />
            <List title="By meaning" meta="embeddings" rows={meaning} keep={keep} color={C.sky} />
            <List title="Joined" meta="score" rows={joined.map((r) => ({ doc: r.doc, note: r.score.toFixed(4) }))} keep={keep} color={C.violet} />
          </div>
        </Stage>
        <Stats>
          {stat("Right passage, by words", words, C.amber)}
          {stat("By meaning", meaning, C.sky)}
          {stat("Joined", joined, C.violet)}
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Passages you keep" value={keep} min={1} max={6} onChange={setKeep} />
        <Knob label="Constant in the formula" value={k} min={1} max={100} onChange={setK} />
      </Adjust>
    </Figure>
  )
}
