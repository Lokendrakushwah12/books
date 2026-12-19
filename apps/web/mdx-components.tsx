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
import { AgentLoop } from "@/components/AgentLoop";
import { Compounding } from "@/components/Compounding";
import { PassK } from "@/components/PassK";
import { ContextBudget } from "@/components/ContextBudget";
import { CacheCost } from "@/components/CacheCost";
import { PrefixBreak } from "@/components/PrefixBreak";
import { RouterCost } from "@/components/RouterCost";
import { Trifecta } from "@/components/Trifecta";
import { Checkpoint } from "@/components/Checkpoint";
import { FanOutCost } from "@/components/FanOutCost";
import { EvalCI } from "@/components/EvalCI";
import { Video } from "@/components/Video";
import { ScaleScene } from "@/components/ScaleScene";
import { HarnessScene } from "@/components/HarnessScene";
import { NotifyScene } from "@/components/NotifyScene";
import { Term } from "@/components/Term";

const components: MDXComponents = { ScaleScene, HarnessScene, NotifyScene, Note, Work, Tradeoff, Estimator, TokenBucket, HashRing, Quorum, Snowflake, Fanout, CacheSim, QueueSim, LatencyLadder, Availability, ShortCode, AgentLoop, Compounding, PassK, ContextBudget, CacheCost, PrefixBreak, RouterCost, Trifecta, Checkpoint, FanOutCost, EvalCI, Video, Term };

export function useMDXComponents(): MDXComponents {
  return components;
}
