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

// Every book: every section has practice, card ids unique, every choice well-formed, every predict gate has choices.
const { readdirSync, readFileSync } = await import("node:fs")
type Ch = { q: string; options: { t: string; ok: boolean; why?: string }[] }
const checkChoice = (where: string, c: Ch) => {
  const right = c.options.filter((x) => x.ok).length
  assert.ok(c.options.length >= 4 && c.options.length <= 5 && right >= 1 && right < c.options.length, `${where}: needs 4-5 options, some right, some wrong`)
  assert.ok(c.options.every((x) => x.why), `${where}: every option needs a why`)
  assert.equal(/\(select all that apply\)$/.test(c.q), right > 1, `${where}: "(select all that apply)" iff several are right`)
}
const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), "utf8")
const bookSlugs = readdirSync(new URL("../books/", import.meta.url), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)
const registry = read("../books/index.ts") + read("../books/predicts.ts")
for (const book of bookSlugs) {
  assert.ok(registry.includes(`/${book}"`), `${book}: add it to books/index.ts and books/predicts.ts`)
  const dir = new URL(`../books/${book}/practice/`, import.meta.url)
  const practice: Record<string, { drill?: { steps: Ch[] }; sections: Record<string, { attempt: string; attemptOptions?: { t: string; ok: boolean; why?: string }[]; recall: { id: string; q: string; options?: { t: string; ok: boolean; why?: string }[] }[] }> }> = {}
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".ts") && !["index.ts", "scenarios.ts"].includes(f)))
    practice[f.slice(0, -3)] = (await import(new URL(f, dir).href)).default
  const indexed = read(`../books/${book}/practice/index.ts`)
  const ids = new Set<string>()
  let drills = 0
  // the right option must not give itself away by being the longest
  const singles: { t: string; ok: boolean }[][] = []
  const tally = (o: { t?: string; ok: boolean }[]) => { if (o.filter((x) => x.ok).length === 1) singles.push(o as { t: string; ok: boolean }[]) }
  for (const [chapter, p] of Object.entries(practice)) {
    assert.ok(indexed.includes(`./${chapter}"`), `${book}/${chapter}: not listed in practice/index.ts`)
    const slugs = readdirSync(new URL(`../content/${book}/${chapter}`, import.meta.url)).map((f) => f.replace(/^\d+-/, "").replace(/\.mdx$/, ""))
    for (const s of slugs) assert.ok(p.sections[s], `${book}/${chapter}/${s} has no practice`)
    for (const [slug, sec] of Object.entries(p.sections)) {
      const o = sec.attemptOptions ?? [], right = o.filter((x) => x.ok).length
      assert.ok(o.length >= 4 && o.length <= 5 && right >= 1 && right < o.length, `${book}/${chapter}/${slug}: guess needs 4-5 options, some right, some wrong`)
      assert.ok(o.every((x) => x.why), `${book}/${chapter}/${slug}: every guess option needs a why`)
      tally(o as { t: string; ok: boolean }[])
      for (const r of sec.recall) {
        tally((r.options ?? []) as { t: string; ok: boolean }[])
        assert.ok(!ids.has(r.id), `duplicate card id ${r.id}`); ids.add(r.id)
        const ro = r.options ?? [], rr = ro.filter((x) => x.ok).length
        assert.ok(ro.length >= 4 && ro.length <= 6, `${r.id}: needs 4-6 options`)
        assert.ok(rr >= 1 && rr < ro.length, `${r.id}: needs at least one right and one wrong option`)
        assert.ok(ro.every((x) => x.ok || x.why), `${r.id}: every wrong option needs a why`)
      }
    }
    if (p.drill) { drills++; p.drill.steps.forEach((st, i) => { checkChoice(`${book}/${chapter} drill step ${i + 1}`, st); tally(st.options) }) }
  }
  // chapter 0 teaches what the book assumes, and prereqs.ts lets a reader who knows it skip ahead
  assert.ok(readdirSync(new URL(`../content/${book}`, import.meta.url)).includes("before-you-start"), `${book}: needs chapter 0, content/${book}/before-you-start`)
  assert.ok(practice["before-you-start"], `${book}: chapter 0 needs practice like any chapter`)
  const { prereqs } = await import(new URL(`../books/${book}/prereqs.ts`, import.meta.url).href) as { prereqs: { assumes: string; check: Ch[] } }
  assert.ok(prereqs.assumes && prereqs.check.length >= 3, `${book}: prereqs.ts needs an assumes line and at least 3 check questions`)
  prereqs.check.forEach((c, i) => { checkChoice(`${book} prereq check ${i + 1}`, c); tally(c.options) })
  for (const [word, pick] of [["longest", Math.max], ["shortest", Math.min]] as const) {
    const n = singles.filter((o) => o.find((x) => x.ok)!.t.length === pick(...o.map((x) => x.t.length))).length
    assert.ok(n <= singles.length * 0.35, `${book}: the right option is the ${word} in ${n}/${singles.length} single-answer questions (max 35%)`)
  }
  const { scenarios } = await import(new URL("scenarios.ts", dir).href) as { scenarios: { id: string; answer: string; options: string[] }[] }
  for (const s of scenarios) assert.ok(s.options.includes(s.answer), `${s.id} answer not in options`)
  const { predicts } = await import(new URL(`../books/${book}/predicts.ts`, import.meta.url).href) as { predicts: Record<string, Ch> }
  for (const [id, c] of Object.entries(predicts)) checkChoice(`${book} ${id}`, c)
  const mdx = readdirSync(new URL(`../content/${book}`, import.meta.url), { recursive: true }).filter((f) => String(f).endsWith(".mdx")).map((f) => read(`../content/${book}/${f}`)).join("\n")
  const gates = [...mdx.matchAll(/<Tradeoff title="([^"]+)"/g)].map((m) => `tradeoff:${m[1]}`)
  for (const f of readdirSync(new URL("../components", import.meta.url)).filter((f) => f.endsWith(".tsx"))) {
    const src = read(`../components/${f}`), name = f.slice(0, -4)
    const n = src.match(/<Figure predict=\{[^}]*\} n=(?:"([\d.]+)"|\{n\})/)
    if (!n || !new RegExp(`<${name}[\\s/>]`).test(mdx)) continue
    const key = `fig:${n[1] ?? src.match(/\bn = "([\d.]+)"/)![1]}`
    gates.push(key)
    // the gate shows predicts.ts's question; the component's own copy must not drift from it
    const own = src.match(/<Figure predict=\{"([^"]*)"\}/)?.[1]
    if (own && predicts[key]) assert.equal(own, predicts[key].q, `${book} ${key}: ${name}.tsx's predict text differs from predicts.ts`)
  }
  for (const g of gates) assert.ok(predicts[g], `${book}: ${g} has no predict choices`)
  console.log(`${book} ok: ${Object.keys(practice).length} chapters, ${ids.size} cards, ${drills} drills, ${gates.length} predict gates, ${scenarios.length} scenarios`)
}
