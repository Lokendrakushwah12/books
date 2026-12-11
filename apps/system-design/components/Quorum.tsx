"use client";
import { useState } from "react";
import { Slider, Stat, Controls, Readout, Hint } from "./Slider";

export function Quorum() {
  const [n, setN] = useState(3);
  const [w, setW] = useState(2);
  const [r, setR] = useState(2);
  const [down, setDown] = useState(0);
  const W = Math.min(w, n), R = Math.min(r, n), up = n - Math.min(down, n);
  const strong = W + R > n;
  return (
    <div>
      <Controls>
        <Slider label="N replicas" value={n} min={1} max={7} onChange={setN} />
        <Slider label="W acks to finish a write" value={W} min={1} max={n} onChange={setW} />
        <Slider label="R replies to finish a read" value={R} min={1} max={n} onChange={setR} />
        <Slider label="Replicas down" value={Math.min(down, n)} min={0} max={n} onChange={setDown} />
      </Controls>
      <div className="flex flex-wrap items-center gap-2" style={{ gap: 6, marginBottom: 14 }}>
        {Array.from({ length: n }, (_, i) => (
          <span key={i} style={{ width: 34, height: 34, borderRadius: 8, display: "grid", placeItems: "center", fontFamily: "var(--font-mono)", fontSize: 12,
            background: i < up ? "var(--fluid-accent)" : "var(--border)", color: i < up ? "var(--background)" : "var(--muted)" }}>{i < up ? "up" : "×"}</span>
        ))}
      </div>
      <Readout>
        <Stat label="W + R > N?" value={strong ? "yes: reads see latest write" : "no: reads may be stale"} tone={strong ? "good" : "bad"} />
        <Stat label="Writes available?" value={up >= W ? "yes" : "no"} tone={up >= W ? "good" : "bad"} />
        <Stat label="Reads available?" value={up >= R ? "yes" : "no"} tone={up >= R ? "good" : "bad"} />
      </Readout>
      <Hint>W=1 gives fast writes, R=1 fast reads. Overlap (W+R&gt;N) buys consistency by waiting on more replicas, and fewer failures are tolerated.</Hint>
    </div>
  );
}
