import type { ChapterPractice } from "@/books/practice-types"
import beforeYouStart from "./before-you-start"
import whatIsAnAgent from "./what-is-an-agent"
import theLoop from "./the-loop"
import reliability from "./reliability"
import tools from "./tools"
import context from "./context"
import memory from "./memory"
import retrieval from "./retrieval"
import planning from "./planning"
import costLatency from "./cost-latency"
import harness from "./harness"
import security from "./security"
import longRunning from "./long-running"
import workflows from "./workflows"
import multiAgent from "./multi-agent"
import protocols from "./protocols"
import evals from "./evals"
import production from "./production"
import codingAgent from "./coding-agent"
import researchAgent from "./research-agent"
import supportAgent from "./support-agent"

export const practice: Record<string, ChapterPractice> = {
  "before-you-start": beforeYouStart,
  "what-is-an-agent": whatIsAnAgent,
  "the-loop": theLoop,
  "reliability": reliability,
  "tools": tools,
  "context": context,
  "memory": memory,
  "retrieval": retrieval,
  "planning": planning,
  "cost-latency": costLatency,
  "harness": harness,
  "security": security,
  "long-running": longRunning,
  "workflows": workflows,
  "multi-agent": multiAgent,
  "protocols": protocols,
  "evals": evals,
  "production": production,
  "coding-agent": codingAgent,
  "research-agent": researchAgent,
  "support-agent": supportAgent,
}
