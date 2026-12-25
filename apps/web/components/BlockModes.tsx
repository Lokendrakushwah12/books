"use client"
import { useState } from "react"
import { Body, C, Figure, Panel, Segmented, Stage, StatCard, Stats } from "./fig"

type Mode = "plain" | "same" | "fresh"
const N = 24
const picture = Array.from({ length: N * N }, (_, i) => {
  const x = (i % N) - 11.5, y = Math.floor(i / N) - 11.5
  const body = Math.abs(x) <= 7 && y >= -1 && y <= 9
  const hole = (Math.hypot(x, y - 3) < 2) || (Math.abs(x) < 1 && y > 3 && y < 7)
  const r = Math.hypot(x, y + 2)
  const shackle = y < 0 && r > 4.2 && r < 6.6
  return hole ? 2 : body || shackle ? 1 : 0
})
// Stand-in for a block cipher: a fixed mixing function. Good enough to show the pattern, useless as a cipher.
const mix = (n: number) => { let h = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); return (h ^ (h >>> 16)) >>> 0 }
const shade = (h: number) => `hsl(${h % 360} 45% ${34 + ((h >>> 9) % 34)}%)`
const PLAIN = ["var(--muted)", "var(--fluid-accent)", "var(--background)"]

/** Why each block must not always encrypt to the same thing: a picture, one block per square. */
export function BlockModes() {
  const [mode, setMode] = useState<Mode>("same")
  const cells = picture.map((v, i) => (mode === "plain" ? { id: v, color: PLAIN[v] } : (() => { const h = mix(mode === "same" ? v + 101 : v + 101 + (i + 1) * 7919); return { id: h, color: shade(h) } })()))
  const kinds = new Set(cells.map((c) => c.id)).size
  return (
    <Figure predict={"You encrypt a picture of a padlock with an unbreakable cipher, one small square at a time, always with the same key. What does the result look like?"} n="6.1" title="One picture, encrypted two ways." caption="Each square is one block. With the same key and nothing else, equal blocks turn into equal results, so the shape survives. Mixing in a counter makes every block come out different." note="The scrambling here is a simple stand-in for a real cipher. Real ciphers show exactly the same pattern when used this way.">
      <Body>
        <Segmented value={mode} onChange={setMode} options={[{ value: "plain", label: "Not encrypted" }, { value: "same", label: "Each block alone" }, { value: "fresh", label: "With a counter" }]} />
        <Stage>
          <div className="mx-auto grid w-full max-w-[340px] overflow-hidden rounded-xl" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }} role="img" aria-label={mode === "fresh" ? "Coloured noise. No shape can be seen." : "A padlock shape is clearly visible."}>
            {cells.map((c, i) => <span key={i} className="aspect-square" style={{ background: c.color }} />)}
          </div>
        </Stage>
        <Stats>
          <StatCard label="Blocks" value={N * N} caption="One for each square" />
          <StatCard color={C.violet} label="Different results" value={kinds} caption={mode === "fresh" ? "No two blocks match" : "As many as there are colours in the picture"} tone={mode === "fresh" ? "good" : "bad"} />
          <StatCard label="Can you see the padlock?" value={mode === "fresh" ? "no" : "yes"} tone={mode === "fresh" ? "good" : "bad"} caption={mode === "same" ? "And nobody broke the cipher" : mode === "plain" ? "Nothing is hidden yet" : "Only the size is left"} />
        </Stats>
      </Body>
    </Figure>
  )
}
