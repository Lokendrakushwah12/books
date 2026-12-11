"use client"

import { useSyncExternalStore } from "react"
import { schedule, type CardState, type Confidence, type Grade } from "@/lib/srs"
import { now } from "@/lib/clock"

export type LogEntry = { id: string; t: number; grade: Grade; conf: Confidence }

export type Learn = {
  cards: Record<string, CardState>
  /** sectionKey ("chapter/section") → the attempt typed before reading */
  attempts: Record<string, string>
  /** sectionKey → when its closed-book recall was finished */
  done: Record<string, number>
  /** chapter → the learner's own design, written before reading */
  drills: Record<string, string>
  /** figure/tradeoff key → prediction */
  predictions: Record<string, string>
  log: LogEntry[]
}

const empty = (): Learn => ({ cards: {}, attempts: {}, done: {}, drills: {}, predictions: {}, log: [] })
const key = (book: string) => `books:learn:${book}`
const cache = new Map<string, Learn>()
const listeners = new Set<() => void>()

function read(book: string): Learn {
  if (!cache.has(book)) {
    let v = empty()
    try { v = { ...empty(), ...JSON.parse(localStorage.getItem(key(book)) ?? "{}") } } catch {}
    cache.set(book, v)
  }
  return cache.get(book)!
}

function write(book: string, next: Learn) {
  cache.set(book, next)
  localStorage.setItem(key(book), JSON.stringify(next))
  listeners.forEach((l) => l())
}

function subscribe(cb: () => void) {
  listeners.add(cb)
  const onStorage = (e: StorageEvent) => { if (e.key?.startsWith("books:learn:")) { cache.clear(); cb() } }
  window.addEventListener("storage", onStorage)
  return () => { listeners.delete(cb); window.removeEventListener("storage", onStorage) }
}

/** null on the server and during hydration, so nothing time- or progress-dependent renders statically. */
export function useLearn(book: string): Learn | null {
  return useSyncExternalStore<Learn | null>(subscribe, () => read(book), () => null)
}

export const learn = {
  get: read,
  setAttempt(book: string, section: string, text: string) {
    const s = read(book); write(book, { ...s, attempts: { ...s.attempts, [section]: text } })
  },
  setDrill(book: string, chapter: string, text: string) {
    const s = read(book); write(book, { ...s, drills: { ...s.drills, [chapter]: text } })
  },
  setPrediction(book: string, id: string, text: string) {
    const s = read(book); write(book, { ...s, predictions: { ...s.predictions, [id]: text } })
  },
  /** Log one attempt at a card. Returns nothing; scheduling happens in `finish`. */
  logAttempt(book: string, id: string, grade: Grade, conf: Confidence) {
    const s = read(book); write(book, { ...s, log: [...s.log, { id, t: now(), grade, conf }] })
  },
  /** The card was finally recalled this session; schedule it from its first grade. */
  finish(book: string, id: string, firstGrade: Grade) {
    const s = read(book); write(book, { ...s, cards: { ...s.cards, [id]: schedule(s.cards[id], firstGrade, now()) } })
  },
  markDone(book: string, section: string) {
    const s = read(book); write(book, { ...s, done: { ...s.done, [section]: now() } })
  },
  export(book: string) { return JSON.stringify(read(book), null, 1) },
  import(book: string, json: string) { write(book, { ...empty(), ...JSON.parse(json) }) },
}
