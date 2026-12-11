// Runnable checks: node --experimental-strip-types scripts/check.ts
import assert from "node:assert/strict"
import { DAY, LADDER_DAYS, gradeChoice, gradeFromPoints, interleave, schedule } from "../lib/srs.ts"

const t0 = Date.UTC(2027, 0, 1)
const a = schedule(undefined, 2, t0)
assert.equal(a.step, 0); assert.equal(a.due, t0 + DAY)
const b = schedule(a, 2, a.due)
assert.equal(b.step, 1); assert.equal(b.due, a.due + 3 * DAY)
const c = schedule(b, 0, b.due)
assert.equal(c.step, 0); assert.equal(c.lapses, 1); assert.equal(c.due, b.due + DAY)
const d = schedule(b, 1, b.due)
assert.equal(d.step, 1)
let s = a
for (let i = 0; i < 20; i++) s = schedule(s, 2, s.due)
assert.equal(s.step, LADDER_DAYS.length - 1)
assert.equal(gradeFromPoints(3, 3), 2); assert.equal(gradeFromPoints(1, 3), 1); assert.equal(gradeFromPoints(0, 3), 0)
assert.deepEqual(interleave(["a1", "a2", "a3", "b1", "c1", "c2"], (x) => x[0]), ["a1", "b1", "c1", "a2", "c2", "a3"])
const single = [{ ok: false }, { ok: true }, { ok: false }, { ok: false }]
assert.equal(gradeChoice(single, new Set([1])), 2); assert.equal(gradeChoice(single, new Set([0])), 0)
const multi = [{ ok: true }, { ok: true }, { ok: true }, { ok: false }, { ok: false }]
assert.equal(gradeChoice(multi, new Set([0, 1, 2])), 2)
assert.equal(gradeChoice(multi, new Set([0, 1])), 1)
assert.equal(gradeChoice(multi, new Set([0, 1, 2, 3])), 1)
assert.equal(gradeChoice(multi, new Set([0, 3, 4])), 0)
assert.equal(gradeChoice(multi, new Set([3])), 0)
console.log("srs ok")

// Every section of every chapter that has practice must have an entry, and card ids must be unique.
const { readdirSync } = await import("node:fs")
const dir = new URL("../books/system-design/practice/", import.meta.url)
const practice: Record<string, { sections: Record<string, { attempt: string; attemptOptions?: { ok: boolean; why?: string }[]; recall: { id: string; q: string; options?: { ok: boolean; why?: string }[] }[] }> }> = {}
for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts") && !["index.ts", "scenarios.ts"].includes(f)))
  practice[f.slice(0, -3)] = (await import(new URL(f, dir).href)).default
const ids = new Set<string>()
for (const [chapter, p] of Object.entries(practice)) {
  const slugs = readdirSync(new URL(`../content/system-design/${chapter}`, import.meta.url)).map((f) => f.replace(/^\d+-/, "").replace(/\.mdx$/, ""))
  for (const s of slugs) assert.ok(p.sections[s], `${chapter}/${s} has no practice`)
  for (const [slug, sec] of Object.entries(p.sections)) {
    const o = sec.attemptOptions ?? [], right = o.filter((x) => x.ok).length
    assert.ok(o.length >= 4 && o.length <= 5 && right >= 1 && right < o.length, `${chapter}/${slug}: guess needs 4-5 options, some right, some wrong`)
    assert.ok(o.every((x) => x.why), `${chapter}/${slug}: every guess option needs a why`)
  }
  for (const sec of Object.values(p.sections)) for (const r of sec.recall) {
    assert.ok(!ids.has(r.id), `duplicate card id ${r.id}`); ids.add(r.id)
    const o = r.options ?? [], right = o.filter((x) => x.ok).length
    assert.ok(o.length >= 4 && o.length <= 6, `${r.id}: needs 4-6 options`)
    assert.ok(right >= 1 && right < o.length, `${r.id}: needs at least one right and one wrong option`)
    assert.ok(o.every((x) => x.ok || x.why), `${r.id}: every wrong option needs a why`)
  }
}
const { scenarios } = await import("../books/system-design/practice/scenarios.ts")
for (const s of scenarios) assert.ok(s.options.includes(s.answer), `${s.id} answer not in options`)
console.log(`practice ok: ${Object.keys(practice).length} chapters, ${ids.size} cards, ${scenarios.length} scenarios`)
