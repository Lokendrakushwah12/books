import type { MDXComponents } from "mdx/types";
import { Note, Work, Tradeoff } from "@/components/blocks";
import { Estimator } from "@/components/Estimator";
import { TokenBucket } from "@/components/TokenBucket";
import { HashRing } from "@/components/HashRing";
import { Quorum } from "@/components/Quorum";
import { Snowflake } from "@/components/Snowflake";
import { Fanout } from "@/components/Fanout";
import { ShortCode } from "@/components/ShortCode";
import { Availability } from "@/components/Availability";
import { LatencyLadder } from "@/components/LatencyLadder";
import { QueueSim } from "@/components/QueueSim";
import { CacheSim } from "@/components/CacheSim";

const components: MDXComponents = { Note, Work, Tradeoff, Estimator, TokenBucket, HashRing, Quorum, Snowflake, Fanout, CacheSim, QueueSim, LatencyLadder, Availability, ShortCode };

export function useMDXComponents(): MDXComponents {
  return components;
}
