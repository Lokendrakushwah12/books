"use client"
import { useState } from "react"
import { Adjust, Body, C, Figure, Knob, Panel, Segmented, Stage, StatCard, Stats } from "./fig"

type Proto = "dns" | "ssdp" | "ntp" | "memcached"
const PROTO: Record<Proto, { label: string; factor: number }> = { dns: { label: "DNS", factor: 54 }, ssdp: { label: "SSDP", factor: 30.8 }, ntp: { label: "NTP", factor: 556.9 }, memcached: { label: "Memcached", factor: 51000 } }
const rate = (mbps: number) => (mbps >= 1e6 ? { v: (mbps / 1e6).toFixed(mbps >= 1e7 ? 0 : 1), u: "Tbit/s" } : mbps >= 1000 ? { v: (mbps / 1000).toFixed(mbps >= 1e4 ? 0 : 1), u: "Gbit/s" } : { v: mbps.toFixed(0), u: "Mbit/s" })

/** Bandwidth amplification: what is sent, times the reply factor, reaches the victim. Factors: CISA TA14-017A (upper values). */
export function Amplification() {
  const [proto, setProto] = useState<Proto>("dns")
  const [sent, setSent] = useState(100)
  const [link, setLink] = useState(1)
  const [blocked, setBlocked] = useState(0)
  const f = PROTO[proto].factor
  const through = sent * (1 - blocked / 100)
  const hits = through * f, r = rate(hits), full = hits / (link * 1000)
  return (
    <Figure predict={"An attacker sends 100 Mbit/s of small questions to open DNS servers, pretending to be you. Each answer can be up to 54 times the size of the question. How much traffic reaches you?"} n="11.1" title="Small questions, huge answers." caption="The attacker puts the victim's address on each question, so the answers go to the victim. Networks that refuse to send packets with a false address stop this at the source." note="Factors are the upper figures published by CISA.">
      <Body>
        <Segmented value={proto} onChange={setProto} options={(Object.keys(PROTO) as Proto[]).map((value) => ({ value, label: PROTO[value].label }))} />
        <Stage>
          <Panel title="Attacker to victim" meta={`each byte becomes ${f.toLocaleString()}`}>
            <div className="grid gap-3 text-[13px]">
              {[["Sent by the attacker", through, C.amber], ["Arrives at the victim", hits, C.rose], ["What the victim's line can carry", link * 1000, C.sky]].map(([t, v, c]) => (
                <div key={String(t)} className="grid gap-1">
                  <p className="flex justify-between gap-3"><span className="text-muted-foreground">{t}</span><span className="font-mono text-foreground">{rate(Number(v)).v} {rate(Number(v)).u}</span></p>
                  <span className="h-2.5 overflow-hidden rounded-full bg-foreground/10"><span className="block h-full rounded-full transition-[width] duration-150" style={{ width: `${Number(v) <= 0 ? 0 : Math.min(100, Math.max(2, (Math.log10(Number(v)) / 8) * 100))}%`, background: String(c) }} /></span>
                </div>
              ))}
              <p className="text-[12px] text-muted-foreground">Bars grow by equal steps for each ten times more traffic.</p>
            </div>
          </Panel>
        </Stage>
        <Stats>
          <StatCard color={C.rose} label="Reaches the victim" value={r.v} unit={r.u} caption={`${f.toLocaleString()} times what was sent`} />
          <StatCard label="Compared with the line" value={full >= 10 ? Math.round(full).toLocaleString() : full.toFixed(2)} unit="×" caption={full >= 1 ? "The line is full. Real users can't get in" : "The line copes, for now"} tone={full >= 1 ? "bad" : "good"} />
          <StatCard label="Blocked at the source" value={blocked} unit="%" caption="By networks that check sender addresses" />
        </Stats>
      </Body>
      <Adjust>
        <Knob label="Attacker sends" value={sent} min={10} max={1000} step={10} onChange={setSent} format={(v) => `${v} Mbit/s`} />
        <Knob label="Victim's line" value={link} min={1} max={400} onChange={setLink} format={(v) => `${v} Gbit/s`} />
        <Knob label="False addresses blocked at source" value={blocked} min={0} max={100} step={5} onChange={setBlocked} format={(v) => `${v}%`} />
      </Adjust>
    </Figure>
  )
}
