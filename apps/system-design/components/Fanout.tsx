"use client";
import { useState } from "react";
import { Slider, Stat, compact } from "./Slider";

export function Fanout() {
  const [followers, setFollowers] = useState(3);
  const [posts, setPosts] = useState(5);
  const [reads, setReads] = useState(20);
  const f = Math.round(10 ** followers);
  const pushWrites = f * posts;
  const pullReads = reads * 200;
  return (
    <div>
      <div className="controls">
        <Slider label="Author's followers" value={followers} min={1} max={8} step={0.1} onChange={setFollowers} format={() => compact(f)} />
        <Slider label="Author's posts / day" value={posts} min={1} max={50} onChange={setPosts} />
        <Slider label="Feed loads / reader / day" value={reads} min={1} max={100} onChange={setReads} />
      </div>
      <div className="readout">
        <Stat label="Push: cache writes / day" value={compact(pushWrites)} tone={pushWrites > 1e7 ? "bad" : "good"} />
        <Stat label="Push: feed read cost" value="1 cache read" tone="good" />
        <Stat label="Pull: queries per reader / day (200 follows)" value={compact(pullReads)} tone="bad" />
      </div>
      <p className="hint">Push is cheap until the author is a celebrity: one post becomes millions of writes. So push for normal users, pull for the few huge accounts, merge at read time.</p>
    </div>
  );
}
