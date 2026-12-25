import type { Choice } from "./practice-types"
import { predicts as agents } from "./agents/predicts"
import { predicts as security } from "./security/predicts"
import { predicts as systemDesign } from "./system-design/predicts"

/** Predict-first choices per book, keyed by gate id (`fig:<n>`, `tradeoff:<title>`). Client-safe: text only. */
export const predicts: Record<string, Record<string, Choice>> = { "system-design": systemDesign, agents, security }
