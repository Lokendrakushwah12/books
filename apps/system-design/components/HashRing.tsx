"use client";
import { useMemo, useState } from "react";
import { Slider, Stat, Controls, Readout, Hint } from "./Slider";

const KEYS = 20_000;
const hash = (s: string) => {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13;
  return (h >>> 0) / 2 ** 32;
};

function ring(servers: number, vnodes: number) {
  const points: { at: number; s: number }[] = [];
  for (let s = 0; s < servers; s++) for (let v = 0; v < vnodes; v++) points.push({ at: hash(`server-${s}#${v}`), s });
  return points.sort((a, b) => a.at - b.at);
}

function owner(points: { at: number; s: number }[], k: number) {
  let lo = 0, hi = points.length;
  while (lo < hi) { const m = (lo + hi) >> 1; if (points[m].at < k) lo = m + 1; else hi = m; }
  return points[lo % points.length].s;
}

const COLORS = ["#2f5bd3", "#d3542f", "#1f9a5d", "#a63fc4", "#c49a1a", "#1a9bb5", "#d33f7c", "#6b6861", "#5a7d1a", "#3f3fc4"];

export function HashRing() {
  const [servers, setServers] = useState(4);
  const [vnodes, setVnodes] = useState(1);
  const r = useMemo(() => {
    const keys = Array.from({ length: KEYS }, (_, i) => hash(`key-${i}`));
    const a = ring(servers, vnodes), b = ring(servers + 1, vnodes);
    const load = new Array(servers).fill(0);
    let movedRing = 0, movedMod = 0;
    keys.forEach((k, i) => {
      const o = owner(a, k);
      load[o]++;
      if (o !== owner(b, k)) movedRing++;
      if (i % servers !== i % (servers + 1)) movedMod++;
    });
    const mean = KEYS / servers;
    const sd = Math.sqrt(load.reduce((s, l) => s + (l - mean) ** 2, 0) / servers);
    return { points: a, load, sd: (sd / mean) * 100, max: Math.max(...load) / mean, movedRing: movedRing / KEYS, movedMod: movedMod / KEYS };
  }, [servers, vnodes]);

  return (
    <div>
      <Controls>
        <Slider label="Servers" value={servers} min={2} max={10} onChange={setServers} />
        <Slider label="Virtual nodes per server" value={vnodes} min={1} max={200} onChange={setVnodes} />
      </Controls>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,220px) 1fr", gap: 20, alignItems: "center" }}>
        <svg viewBox="-110 -110 220 220" role="img" aria-label="Hash ring with server positions">
          <circle r="90" fill="none" stroke="var(--border)" strokeWidth="8" />
          {r.points.map((p, i) => {
            const t = p.at * 2 * Math.PI - Math.PI / 2;
            return <circle key={i} cx={90 * Math.cos(t)} cy={90 * Math.sin(t)} r={vnodes > 40 ? 2 : 4} fill={COLORS[p.s]} />;
          })}
        </svg>
        <div style={{ display: "grid", gap: 4 }}>
          {r.load.map((l, s) => (
            <div key={s} style={{ display: "grid", gridTemplateColumns: "28px 1fr", alignItems: "center", gap: 8, fontSize: 12, fontFamily: "var(--font-mono)" }}>
              <span style={{ color: COLORS[s] }}>s{s}</span>
              <div style={{ height: 10, width: `${(l / KEYS) * servers * 50}%`, background: COLORS[s], borderRadius: 3, maxWidth: "100%" }} />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4"><Readout>
        <Stat label="Load spread (std dev)" value={`${r.sd.toFixed(0)}%`} tone={r.sd > 25 ? "bad" : "good"} />
        <Stat label="Hottest server vs mean" value={`${r.max.toFixed(2)}×`} tone={r.max > 1.3 ? "bad" : "good"} />
        <Stat label="Keys moved adding 1 server" value={`${(r.movedRing * 100).toFixed(0)}%`} tone="good" />
        <Stat label="…with hash mod N instead" value={`${(r.movedMod * 100).toFixed(0)}%`} tone="bad" />
      </Readout></div>
      <Hint>Push virtual nodes from 1 to 200 and watch the spread collapse. Adding a server moves about 1/(N+1) of keys on a ring, nearly all of them with mod N.</Hint>
    </div>
  );
}
