# Agents book: outline (working)

Slug `agents`, title "Learn Agent Engineering", short "agents & harnesses". Original book, no
`source`: written from the open sources in `sources.md`, which are listed in a References appendix.

Bar: at least system design's depth (15 chapters, 109 sections, 193 cards, 11 figures, 8 drills,
20 scenarios).

## Parts and chapters

**Foundations**
1. `what-is-an-agent`: What an agent is. Workflows vs agents, the autonomy spectrum, when not to
   build one.
2. `the-loop`: The agent loop. Model, tools, loop, stop conditions, ReAct. Fig 2.1 `AgentLoop`.
3. `reliability`: Why agents fail. Compounding error, verification, retries, pass^k.
   Fig 3.1 `Compounding`, Fig 3.2 `PassK`.

**Building blocks**
4. `tools`: Tools and the agent-computer interface. Naming, schemas, errors, granularity.
5. `context`: Context engineering. The window as a budget, ordering, just-in-time retrieval, rot.
   Fig 5.1 `ContextBudget`.
6. `memory`: Memory. Scratchpads, compaction, notes files, long-term stores.
7. `planning`: Planning, reasoning and reflection. CoT, self-consistency, plan-then-act, Reflexion.
8. `cost-latency`: Cost and latency. Prompt caching, prefix stability, routing, parallel calls.
   Fig 8.1 `CacheCost`, Fig 8.2 `PrefixBreak`, Fig 8.3 `RouterCost`.

**The harness**
9. `harness`: Anatomy of a harness. Loop, tools, permissions, hooks, sandbox, compaction, subagents. Drill.
10. `security`: Permissions, sandboxing and prompt injection. Lethal trifecta, dual LLM, CaMeL.
    Fig 10.1 `Trifecta`. Drill.
11. `long-running`: Long-running agents. Checkpoints, idempotency, retries, human-in-the-loop.
    Fig 11.1 `Checkpoint`. Drill.

**Orchestration**
12. `workflows`: Workflow patterns. Chaining, routing, parallelisation, orchestrator-workers,
    evaluator-optimizer.
13. `multi-agent`: Multi-agent systems. When they win, what they cost, context isolation.
    Fig 13.1 `FanOutCost`. Drill.
14. `protocols`: MCP and interop.

**Making it good**
15. `evals`: Evaluating agents. Task suites, graders, LLM-as-judge, error analysis, sample size.
    Fig 15.1 `EvalCI`. Drill.

**Systems**
16. `coding-agent`: Design: a coding agent. Drill.
17. `research-agent`: Design: a deep-research agent. Drill.
18. `support-agent`: Design: a customer-support agent. Drill.

**Reference**
- A `cheat-sheet`
- B `glossary`
- C `references`
