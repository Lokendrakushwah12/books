"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats, compact } from "./fig"

const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
const base62 = (n: number) => {
  let s = ""
  do { s = ALPHABET[n % 62] + s; n = Math.floor(n / 62) } while (n > 0)
  return s
}

export function ShortCode() {
  const [len, setLen] = useState(7)
  const [perDayExp, setPerDayExp] = useState(16)
  const [years, setYears] = useState(10)
  const [id, setId] = useState(2009215674938)
  const space = 62 ** len
  const perDay = 10 ** (perDayExp / 2)
  const need = perDay * 365 * years
  const used = need / space
  const digits: number[] = []
  for (let n = id; ; n = Math.floor(n / 62)) { digits.unshift(n % 62); if (n < 62) break }
  return (
    <Figure predict={"Using letters and digits (62 symbols), how many characters does a short code need for 100 million new URLs a day kept for 10 years?"} n="8.1" title="How long must the short code be?" caption="Each character is one of 62 symbols, so n characters give 62ⁿ codes. Base-62 encoding turns a unique numeric ID straight into a code with no collisions to check.">
      <Body>
        <Stage>
          <Panel title="Base-62 of an ID" meta={`id ${id.toLocaleString()}`}>
            <div className="flex flex-wrap gap-1.5">
              {digits.map((d, i) => (
                <div key={i} className="flex w-12 flex-col items-center rounded-lg border border-border py-1.5">
                  <span className="font-mono text-[18px]" style={{ color: C.violet }}>{ALPHABET[d]}</span>
                  <span className="font-mono text-[10px] text-muted-foreground">{d}·62<sup>{digits.length - 1 - i}</sup></span>
                </div>
              ))}
            </div>
            <p className="mt-3 font-mono text-[13px] text-foreground">short.ly/<span style={{ color: C.violet }}>{base62(id)}</span></p>
          </Panel>
          <Panel title="Code space used" meta={`${len} chars`}>
            <div className="h-3 rounded-full bg-muted">
              <div className="h-full rounded-full transition-[width] duration-300" style={{ width: `${Math.min(100, Math.max(0.6, used * 100))}%`, background: used > 1 ? C.rose : used > 0.5 ? C.amber : C.green }} />
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.violet} label="Codes available" value={compact(space)} caption={`62^${len}`} />
          <StatCard color={C.amber} label="URLs needed" value={compact(need)} caption={`${compact(perDay)}/day for ${years} years`} />
          <StatCard label="Fits?" value={used > 1 ? "no" : `${(used * 100).toFixed(used < 0.01 ? 3 : 1)}%`} unit={used > 1 ? undefined : "used"} caption={used > 1 ? "Add a character: ×62 more room" : "Room to spare"} tone={used > 1 ? "bad" : "good"} />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Code length" value={len} min={4} max={10} onChange={setLen} format={(v) => `${v} chars`} />
        <Knob label="New URLs per day" value={perDayExp} min={8} max={20} onChange={setPerDayExp} format={() => compact(perDay)} />
        <Knob label="Years kept" value={years} min={1} max={50} onChange={setYears} format={(v) => `${v} yr`} />
        <Knob label="Numeric ID to encode" value={id} min={1} max={3_521_614_606_207} step={1_000_000_007} onChange={setId} format={(v) => compact(v)} />
      </Adjust>
    </Figure>
  )
}
