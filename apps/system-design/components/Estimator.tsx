"use client";
import { useState } from "react";
import { Slider, Stat, compact, bytes } from "./Slider";

export function Estimator() {
  const [dauExp, setDauExp] = useState(8);
  const [writes, setWrites] = useState(2);
  const [ratio, setRatio] = useState(10);
  const [size, setSize] = useState(1000);
  const [years, setYears] = useState(5);
  const [replicas, setReplicas] = useState(3);
  const dau = 10 ** (dauExp / 2);
  const writeQps = (dau * writes) / 86_400;
  const perDay = dau * writes * size;
  const total = perDay * 365 * years * replicas;
  return (
    <div>
      <div className="controls">
        <Slider label="Daily active users" value={dauExp} min={6} max={19} onChange={setDauExp} format={() => compact(dau)} />
        <Slider label="Writes per user per day" value={writes} min={1} max={50} onChange={setWrites} />
        <Slider label="Reads per write" value={ratio} min={1} max={1000} onChange={setRatio} />
        <Slider label="Bytes per record" value={size} min={100} max={1_000_000} step={100} onChange={setSize} format={bytes} />
        <Slider label="Retention (years)" value={years} min={1} max={10} onChange={setYears} />
        <Slider label="Replicas" value={replicas} min={1} max={5} onChange={setReplicas} />
      </div>
      <div className="readout">
        <Stat label="Write QPS (avg)" value={compact(writeQps)} />
        <Stat label="Write QPS (peak ≈ 2×)" value={compact(writeQps * 2)} />
        <Stat label="Read QPS (avg)" value={compact(writeQps * ratio)} />
        <Stat label="New data / day" value={bytes(perDay)} />
        <Stat label="Stored over retention" value={bytes(total)} tone={total > 1e15 ? "bad" : undefined} />
      </div>
      <p className="hint">
        One machine handles roughly 1–10k simple QPS and a few TB comfortably. Divide and you have your server and shard count.
      </p>
    </div>
  );
}
