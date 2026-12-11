"use client";
import { useState } from "react";
import { Hint } from "./Slider";
import { Button } from "@/components/ui/button";

const EPOCH = 1288834974657n;
const parts = [
  { name: "sign", bits: 1, color: "var(--muted)" },
  { name: "timestamp (ms since epoch)", bits: 41, color: "var(--fluid-accent)" },
  { name: "datacenter", bits: 5, color: "var(--success)" },
  { name: "machine", bits: 5, color: "var(--warning)" },
  { name: "sequence", bits: 12, color: "var(--destructive)" },
];

export function Snowflake() {
  const [seq, setSeq] = useState(0);
  const [id, setId] = useState<bigint | null>(null);
  const make = () => {
    const ts = BigInt(Date.now()) - EPOCH;
    const next = (seq + 1) % 4096;
    setSeq(next);
    setId((ts << 22n) | (3n << 17n) | (17n << 12n) | BigInt(next));
  };
  const bits = id === null ? "" : id.toString(2).padStart(64, "0");
  let at = 0;
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" style={{ marginBottom: 14 }}>
        <Button variant="primary" onClick={make}>Generate an ID</Button>
        {id !== null && <code style={{ fontSize: 15 }}>{id.toString()}</code>}
      </div>
      {id !== null && (
        <div style={{ display: "grid", gap: 6 }}>
          {parts.map((p) => {
            const slice = bits.slice(at, (at += p.bits));
            return (
              <div key={p.name} style={{ display: "grid", gridTemplateColumns: "170px 1fr", gap: 10, fontSize: 13 }}>
                <span style={{ color: p.color }}>{p.name} · {p.bits}b</span>
                <code style={{ wordBreak: "break-all", color: p.color, background: "none", padding: 0 }}>{slice} = {parseInt(slice, 2)}</code>
              </div>
            );
          })}
        </div>
      )}
      <Hint>Click fast: the timestamp barely moves, the sequence climbs. Sorting IDs sorts by time. 41 bits of ms lasts ~69 years; 12 bits allows 4,096 IDs per ms per machine.</Hint>
    </div>
  );
}
