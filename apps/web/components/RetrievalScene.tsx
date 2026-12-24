"use client"
import { Scene, sectionLookup, type Box, type Frame, type SceneDef, type Step, type Wire } from "./scene"
import sections from "@/books/agents/sections.json"

const STEPS: Step[] = [
  { slug: "do-you-need-an-index", title: "Everything in the prompt", added: "The documents go straight into the prompt with the question. For a small set that rarely changes, this is all you need.", fixes: [], cost: "It stops working once the documents don't fit." },
  { slug: "how-a-basic-index-works", title: "A basic index", added: "Documents are cut into chunks and indexed by meaning. Each question brings back the closest ones.", fixes: ["Finds it"], cost: "It always returns something, even when nothing answers the question." },
  { slug: "cutting-documents-into-chunks", title: "Better chunks", added: "Chunks are cut where the document breaks, and each one carries its title and a line of context.", fixes: ["Finds it"], cost: "Writing that context means a model call for every chunk." },
  { slug: "search-by-words-and-by-meaning", title: "Words and meaning", added: "A keyword search runs beside the search by meaning, and the two lists are joined by rank.", fixes: ["Exact terms"], cost: "Two indexes to build and keep in step." },
  { slug: "rerank-then-keep-less", title: "Rerank", added: "A slower model reads the question with each of the 150 best passages and keeps 20.", fixes: ["Finds it"], cost: "Every search takes longer, and it can't bring back what the first search missed." },
  { slug: "who-may-see-it-and-is-it-still-true", title: "Allowed and current", added: "Your code adds a permission filter to every search, and changes and deletions in the documents reach the index.", fixes: ["Allowed"], cost: "A filter that runs too late leaves you with too few results." },
  { slug: "when-one-search-is-not-enough", title: "Search again", added: "The agent reads what came back, rewrites the query and searches again.", fixes: ["Finds it"], cost: "Each extra search is another model turn." },
  { slug: "measure-the-search-and-the-answer-apart", title: "Two scores", added: "One score asks whether the right passage arrived. The other asks whether the answer stuck to it.", fixes: ["Provable"], cost: "Somebody has to mark the right passages for about 50 questions." },
]

function boxes(k: number): Box[] {
  const b: Box[] = [
    { id: "q", x: 0, y: 200, label: "Question", sub: "from the user", since: 0 },
    { id: "docs", x: 0, y: 420, label: "Documents", sub: k >= 5 ? "edits, deletions" : "policies, pages", since: 0 },
    { id: "model", x: 950, y: 200, label: "Model", sub: "writes the answer", since: 0 },
  ]
  if (k >= 1) b.push(
    { id: "chunks", x: 380, y: 420, w: 140, label: "Chunks", sub: k >= 2 ? "title and context" : "short passages", since: 1 },
    { id: "meaning", x: 380, y: 130, w: 140, label: "Meaning index", sub: "embeddings", since: 1 },
  )
  if (k >= 3) b.push(
    { id: "words", x: 380, y: 270, w: 140, label: "Word index", sub: "BM25", since: 3 },
    { id: "join", x: 580, y: 200, label: "Join by rank", sub: "one list", since: 3 },
  )
  if (k >= 4) b.push({ id: "rerank", x: 760, y: 200, label: "Reranker", sub: "150 in, 20 out", since: 4 })
  if (k >= 5) b.push({ id: "filter", x: 190, y: 200, w: 140, label: "Permission filter", sub: "set by your code", since: 5 })
  if (k >= 6) b.push(
    { id: "again", x: 950, y: 30, label: "Good enough?", sub: "if not, search", since: 6 },
    { id: "rewrite", x: 190, y: 30, label: "New query", sub: "uses what it read", w: 140, since: 6 },
  )
  if (k >= 7) b.push(
    { id: "recall", x: 760, y: 350, label: "Search score", sub: "recall@k", since: 7 },
    { id: "faith", x: 950, y: 350, label: "Answer score", sub: "faithful?", since: 7 },
  )
  return b
}

const frames = (k: number): Frame[] => k >= 3 ? [{ id: "ix", x: 290, y: 76, w: 180, h: 242, label: "same chunks, two indexes", since: 3 }] : []

function wires(k: number): Wire[] {
  if (k === 0) return [{ a: "q", b: "model" }, { a: "docs", b: "model" }]
  const w: Wire[] = [{ a: "docs", b: "chunks" }]
  const from = k >= 5 ? "filter" : "q"
  if (k >= 5) w.push({ a: "q", b: "filter" })
  if (k < 3) return [...w, { a: "chunks", b: "meaning" }, { a: "q", b: "meaning" }, { a: "meaning", b: "model" }]
  w.push({ a: "chunks", b: "words" }, { a: from, b: "meaning" }, { a: from, b: "words" }, { a: "meaning", b: "join" }, { a: "words", b: "join" })
  if (k >= 4) w.push({ a: "join", b: "rerank" }, { a: "rerank", b: "model" })
  else w.push({ a: "join", b: "model" })
  if (k >= 6) w.push({ a: "model", b: "again" }, { a: "again", b: "rewrite" }, { a: "rewrite", b: "filter" })
  if (k >= 7) w.push({ a: "rerank", b: "recall" }, { a: "model", b: "faith" })
  return w
}

const FOCUS: Record<number, string[]> = { 2: ["chunks", "docs-chunks", "chunks-meaning"], 5: ["docs", "docs-chunks"] }

const def: SceneDef = {
  steps: STEPS,
  pressures: ["Finds it", "Exact terms", "Allowed", "Provable"],
  pressuresLabel: "What each step gives the search",
  section: sectionLookup("agents", "retrieval", sections.retrieval),
  boxes, frames, wires,
  focus: (k) => FOCUS[k] ?? [],
  bounds: { x: -80, y: -20, width: 1110, height: 490 },
  navLabel: "Retrieval steps",
  minWidth: 820,
}

export function RetrievalScene({ at }: { at: number }) {
  return <Scene def={def} at={at} />
}
