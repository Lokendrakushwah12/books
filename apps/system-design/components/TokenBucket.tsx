"use client";
import { useEffect, useRef, useState } from "react";
import { Slider, Stat, Controls, Readout, Hint } from "./Slider";
import { Button } from "@/components/ui/button";

export function TokenBucket() {
  const [capacity, setCapacity] = useState(5);
  const [rate, setRate] = useState(2);
  const [tokens, setTokens] = useState(5);
  const [ok, setOk] = useState(0);
  const [dropped, setDropped] = useState(0);
  const cap = useRef(capacity);
  cap.current = capacity;

  useEffect(() => {
    const id = setInterval(() => setTokens((t) => Math.min(cap.current, t + rate / 10)), 100);
    return () => clearInterval(id);
  }, [rate]);

  const send = (n: number) => {
    setTokens((t) => {
      const allowed = Math.min(n, Math.floor(t));
      setOk((o) => o + allowed);
      setDropped((d) => d + n - allowed);
      return t - allowed;
    });
  };

  return (
    <div>
      <Controls>
        <Slider label="Bucket size (max burst)" value={capacity} min={1} max={20} onChange={(v) => { setCapacity(v); setTokens((t) => Math.min(v, t)); }} />
        <Slider label="Refill (tokens / second)" value={rate} min={0.5} max={10} step={0.5} onChange={setRate} />
      </Controls>
      <div style={{ height: 14, borderRadius: 7, background: "var(--border)", overflow: "hidden", marginBottom: 12 }}>
        <div style={{ height: "100%", width: `${(tokens / capacity) * 100}%`, background: "var(--fluid-accent)", transition: "width 100ms linear" }} />
      </div>
      <div className="flex flex-wrap items-center gap-2" style={{ marginBottom: 12 }}>
        <Button variant="primary" onClick={() => send(1)}>Send 1 request</Button>
        <Button variant="tertiary" onClick={() => send(10)}>Burst of 10</Button>
        <Button variant="tertiary" onClick={() => { setOk(0); setDropped(0); }}>Reset counts</Button>
      </div>
      <Readout>
        <Stat label="Tokens in bucket" value={tokens.toFixed(1)} />
        <Stat label="Allowed" value={String(ok)} tone="good" />
        <Stat label="Rejected (429)" value={String(dropped)} tone={dropped ? "bad" : undefined} />
      </Readout>
      <Hint>The bucket size is how big a burst you forgive. The refill rate is the long-run limit. Two numbers, two different promises.</Hint>
    </div>
  );
}
