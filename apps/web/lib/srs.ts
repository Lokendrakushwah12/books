// Successive relearning on an expanding ladder (Rawson & Dunlosky): a card is
// practised until recalled correctly, then returns after growing gaps.
// ponytail: fixed ladder, not FSRS. Swap in FSRS if per-person fitting ever matters.

export const DAY = 86_400_000
export const LADDER_DAYS = [1, 3, 7, 16, 35, 90, 180]
/** A card at or past this rung (16+ day gap, recalled) counts as mastered. */
export const MASTERED_STEP = 3

export type Grade = 0 | 1 | 2 // missed, partly, got it
export type Confidence = 0 | 1 | 2 // guessing, unsure, sure

export type CardState = { step: number; due: number; reps: number; lapses: number; last: number }

/**
 * Schedule after a session in which the card was finally recalled.
 * `firstGrade` is how the first attempt in that session went: a clean recall climbs the
 * ladder, a partial one holds the rung, a miss drops to the bottom (it was relearned in-session).
 */
export function schedule(prev: CardState | undefined, firstGrade: Grade, now: number): CardState {
  const base = prev ?? { step: -1, due: now, reps: 0, lapses: 0, last: now }
  const step =
    firstGrade === 2 ? Math.min(base.step + 1, LADDER_DAYS.length - 1)
    : firstGrade === 1 ? Math.max(base.step, 0)
    : 0
  return {
    step,
    due: now + LADDER_DAYS[step] * DAY,
    reps: base.reps + 1,
    lapses: base.lapses + (firstGrade === 0 && prev ? 1 : 0),
    last: now,
  }
}

export const isDue = (s: CardState | undefined, now: number) => !!s && s.due <= now

/** Suggested grade from the share of key points the learner ticked. */
export const gradeFromPoints = (ticked: number, total: number): Grade =>
  total === 0 ? 2 : ticked === total ? 2 : ticked === 0 ? 0 : 1

/** Round-robin across groups so consecutive cards come from different chapters. */
export function interleave<T>(items: T[], group: (t: T) => string): T[] {
  const buckets = new Map<string, T[]>()
  for (const it of items) buckets.set(group(it), [...(buckets.get(group(it)) ?? []), it])
  const lists = [...buckets.values()]
  const out: T[] = []
  for (let i = 0; out.length < items.length; i++) for (const l of lists) if (l[i] !== undefined) out.push(l[i])
  return out
}

/** All right and nothing wrong = got it; for multi-answer, some right with at most one slip = partly; else missed. */
export function gradeChoice(options: { ok: boolean }[], picked: Set<number>): Grade {
  const right = options.filter((o) => o.ok).length
  const hits = [...picked].filter((i) => options[i].ok).length
  const slips = picked.size - hits
  if (hits === right && slips === 0) return 2
  if (right > 1 && hits > 0 && slips <= 1) return 1
  return 0
}
