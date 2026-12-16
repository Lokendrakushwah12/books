"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Stage, StatCard, Stats, compact } from "./fig"

const FOLLOWS = 200
const CELEB = 1_000_000

export function Fanout() {
  const [followersExp, setFollowersExp] = useState(3)
  const [posts, setPosts] = useState(5)
  const [reads, setReads] = useState(20)
  const f = Math.round(10 ** followersExp)
  const push = { write: f * posts, read: 1 } // one read per feed load: the feed is prebuilt
  const pull = { write: posts, read: FOLLOWS } // one write per post; each load reads everyone followed
  const hybrid = f >= CELEB ? pull : push
  const rows = [
    { name: "Fan-out on write (push)", write: push.write, read: push.read * reads, color: C.amber },
    { name: "Fan-out on read (pull)", write: pull.write, read: pull.read * reads, color: C.sky },
  ]
  const max = Math.log10(Math.max(...rows.flatMap((r) => [r.write, r.read]), 10))
  const w = (v: number) => `${Math.max(2, (Math.log10(Math.max(1, v)) / max) * 100)}%`
  return (
    <Figure predict={"An account with 50 million followers posts once. What should the feed system do with that post?"} n="11.1" title="Push vs pull feeds." caption="Push precomputes every follower's feed when you post; pull assembles yours when you open the app. Bars are operations per day on a log scale.">
      <Body>
        <Stage>
          {rows.map((r) => (
            <Panel key={r.name} title={r.name} status={hybrid === (r.color === C.amber ? push : pull) ? { label: "Hybrid picks this", color: C.green } : undefined}>
              <div className="grid gap-2 text-[12px]">
                {[["Writes / day", r.write], ["Reads / reader / day", r.read]].map(([label, v]) => (
                  <div key={label as string} className="grid grid-cols-[130px_1fr] items-center gap-3">
                    <span className="text-muted-foreground">{label}</span>
                    <div className="flex items-center gap-2">
                      <div className="h-3 rounded-full transition-[width] duration-300" style={{ width: w(v as number), background: r.color }} />
                      <span className="font-mono text-foreground">{compact(v as number)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          ))}
        </Stage>
        <Stats>
          <StatCard color={C.amber} label="Push cost per post" value={compact(f)} unit="writes" caption={f >= CELEB ? "Celebrity: one post melts the cache" : "Cheap at this size"} tone={f >= CELEB ? "bad" : undefined} />
          <StatCard color={C.sky} label="Pull cost per feed load" value={FOLLOWS} unit="queries" caption={`Reader following ${FOLLOWS} accounts`} />
          <StatCard label="Hybrid rule" value={f >= CELEB ? "pull" : "push"} caption="Push for most, pull for the few huge accounts" tone="good" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Author's followers" value={followersExp} min={1} max={8} step={0.1} onChange={setFollowersExp} format={() => compact(f)} />
        <Knob label="Author's posts / day" value={posts} min={1} max={50} onChange={setPosts} />
        <Knob label="Feed loads / reader / day" value={reads} min={1} max={100} onChange={setReads} />
      </Adjust>
    </Figure>
  )
}
