import type { MDXComponents } from "mdx/types";
import { Note, Work, Tradeoff, Fig } from "@/components/blocks";
import { Estimator } from "@/components/Estimator";
import { TokenBucket } from "@/components/TokenBucket";
import { HashRing } from "@/components/HashRing";
import { Quorum } from "@/components/Quorum";
import { Snowflake } from "@/components/Snowflake";
import { Fanout } from "@/components/Fanout";

const components: MDXComponents = { Note, Work, Tradeoff, Fig, Estimator, TokenBucket, HashRing, Quorum, Snowflake, Fanout };

export function useMDXComponents(): MDXComponents {
  return components;
}
