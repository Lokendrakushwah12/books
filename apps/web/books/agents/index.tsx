import type { Book, Chapter } from "@/books/types"
import { Compounding } from "@/components/Compounding"
import sections from "./sections.json"
import { prereqs } from "./prereqs"
import { practice } from "./practice"
import { scenarios } from "./practice/scenarios"
import { AgentsArt } from "./cover"

const chapters: Chapter[] = [
  { part: "Start here", slug: "before-you-start", n: "0", title: "Before you start", blurb: "Start with the basics a model call is made of: text in, text out, tokens, messages, and how a model asks for a tool." },
  { part: "Foundations", slug: "what-is-an-agent", n: "1", title: "What an agent is", blurb: "A model in a loop with tools. When that beats a fixed workflow, and when it's an expensive way to be unreliable." },
  { part: "Foundations", slug: "the-loop", n: "2", title: "The agent loop", blurb: "Call the model, run the tool it asked for, append the result, repeat. Everything else hangs off these four lines." },
  { part: "Foundations", slug: "reliability", n: "3", title: "Why agents fail", blurb: "Per-step errors compound over long tasks. Verification, retries and pass^k are how you fight the exponent." },
  { part: "Building blocks", slug: "tools", n: "4", title: "Tools", blurb: "The agent-computer interface: names, schemas, errors and outputs designed for a model, not a human." },
  { part: "Building blocks", slug: "context", n: "5", title: "Context engineering", blurb: "The window is a budget, not a bucket. What goes in, in what order, and what gets thrown away." },
  { part: "Building blocks", slug: "memory", n: "6", title: "Memory", blurb: "Scratchpads, compaction, notes files and long-term stores: how an agent remembers past its window." },
  { part: "Building blocks", slug: "retrieval", n: "7", title: "Retrieval", blurb: "Finding the right text among thousands of documents: when you need an index, how to build a good one, and how to tell if it works." },
  { part: "Building blocks", slug: "planning", n: "8", title: "Planning and reflection", blurb: "Think before acting, plan before doing, check after: which of these actually help, and what they cost." },
  { part: "Building blocks", slug: "cost-latency", n: "9", title: "Cost and latency", blurb: "Prompt caching, stable prefixes, model routing and parallel calls: the economics of running a loop." },
  { part: "The harness", slug: "harness", n: "10", title: "Anatomy of a harness", blurb: "What sits around the model in a coding agent: loop, tools, permissions, hooks, sandbox, compaction, subagents." },
  { part: "The harness", slug: "security", n: "11", title: "Permissions and prompt injection", blurb: "Text the agent reads can steer it. The lethal trifecta, and designs that stay safe anyway." },
  { part: "The harness", slug: "long-running", n: "12", title: "Long-running agents", blurb: "Checkpoints, idempotent tools, retries and humans in the loop for jobs that take hours." },
  { part: "Orchestration", slug: "workflows", n: "13", title: "Workflow patterns", blurb: "Chaining, routing, parallelising, orchestrator-workers and evaluator-optimizer: structure before autonomy." },
  { part: "Orchestration", slug: "multi-agent", n: "14", title: "Multi-agent systems", blurb: "When splitting work across agents wins, what it costs in tokens, and why context isolation is the point." },
  { part: "Orchestration", slug: "protocols", n: "15", title: "MCP and interop", blurb: "How tools and context get plugged into any agent through one protocol, and where the trust boundaries sit." },
  { part: "Making it good", slug: "evals", n: "16", title: "Evaluating agents", blurb: "Task suites, graders, LLM judges, error analysis, and how many tasks you need before a number means anything." },
  { part: "Making it good", slug: "production", n: "17", title: "Running agents in production", blurb: "Traces, safe releases, the few numbers worth watching, and the limits that get an agent through a bad day." },
  { part: "Systems", slug: "coding-agent", n: "18", title: "Design: a coding agent", blurb: "Edit a real repo safely: search, edit, run tests, verify, and know when to stop." },
  { part: "Systems", slug: "research-agent", n: "19", title: "Design: a research agent", blurb: "Fan out searches to subagents, keep sources straight, and write a report you can trust." },
  { part: "Systems", slug: "support-agent", n: "20", title: "Design: a support agent", blurb: "Follow policy, call business APIs, hand off to humans, and stay consistent across thousands of runs." },
  { part: "Reference", slug: "cheat-sheet", n: "A", title: "Cheat sheet", blurb: "Every pattern, number and tradeoff in the book on one page." },
  { part: "Reference", slug: "glossary", n: "B", title: "Glossary", blurb: "Every term, defined once, in plain words." },
  { part: "Reference", slug: "references", n: "C", title: "References", blurb: "The papers and engineering posts every claim in this book comes from." },
]

export const agents: Book = {
  slug: "agents",
  title: "Learn Agent Engineering",
  short: "agents & harnesses",
  tagline: "From one model call to agents you can trust",
  blurb:
    "How to build agents that finish real work: the loop, tools, context, memory, the harness around the model, orchestration across agents, and the evals that tell you whether any of it helped. Written from the papers and engineering posts, with simulators for the math.",
  cover: { board: "#f0dfc8", inks: ["#1d6a4e", "#ff6a2b"], Art: AgentsArt },
  highlights: ["The loop, tools, context and memory", "Harnesses, permissions and injection", "Orchestration and evals with real math"],
  chapters,
  sections,
  intro: {
    heading: "Everything between one model call and an agent you can leave running",
    body: [
      "An agent is a model calling tools in a loop until a task is done. The loop is a few lines of code; making it finish long tasks reliably, cheaply and safely is the whole discipline. Most of that work happens outside the model: in the tools you give it, what you put in its context, the harness that runs it, and the evals that tell you whether a change helped.",
      "This book is original, written from the primary sources (papers, lab engineering posts, protocol specs) listed in the References. Every number cites its source and the date it was read, because in this field numbers go stale fast. The mechanisms don't.",
    ],
  },
  prereqs,
  practice,
  scenarios,
  featured: { from: "Chapter 3", caption: "Set the per-step success rate and task length, then add a checker, and watch the exponent bend.", Figure: Compounding },
}
