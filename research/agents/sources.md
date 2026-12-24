# Research notes: building AI agents (sources)

Compiled 2026-12-11. These notes are the only factual basis for the book. Every claim below was read on the
page at the URL given or, where marked, in a search snippet. Pages were read through a fetch-and-summarise tool, so
spot-check any number before publishing it. Nothing was filled in from memory. Wording is paraphrased. Short phrases in quotation
marks are exact quotes kept because the wording matters.

Conventions:
- **"Read: abstract only"** means only the arXiv abstract page was opened. Body numbers were not checked.
- **"(as of X)"** marks time-sensitive numbers such as benchmarks, prices and context sizes. For undated docs
  pages, X is the access date, 2026-12-11.
- **"NOT FOUND on page"** means a detail was looked for and not found. Don't fill these gaps from memory.
- **"CONFLICT"** notes mark disagreements between sources. They are recorded as found and left unresolved.

---

## Part A: "Best book" pick

### Candidates checked

#### [B1] AI Engineering: Building Applications with Foundation Models. Chip Huyen, O'Reilly, Jan 2025
- **Evidence opened:**
  - ToC: https://github.com/chiphuyen/aie-book/blob/main/ToC.md
  - Agents excerpt: https://huyenchip.com/2025/01/07/agents.html
  - Third-party list: https://www.kdnuggets.com/5-best-books-for-building-agentic-ai-systems-in-2026
- **Release:** January 2025, O'Reilly (from search snippet of the O'Reilly listing, oreilly.com/library/view/ai-engineering/9781098166298/).
- **Chapters:** 10, from the ToC. The index starts at p. 497, so roughly 500 pages.
  1. Introduction (p1)
  2. Understanding Foundation Models (p49)
  3. Evaluation Methodology (p113)
  4. Evaluate AI Systems (p159)
  5. Prompt Engineering (p211)
  6. RAG and Agents (p253)
  7. Finetuning (p307)
  8. Dataset Engineering (p363)
  9. Inference Optimization (p405)
  10. AI Engineering Architecture and User Feedback (p449)
- **Agent coverage:** about pp. 275–305 of ch. 6. Sections are Agent Overview (276), Tools (278), Planning (281),
  Agent Failure Modes and Evaluation (298–300) and Memory (300).
- **Evaluation coverage:** two whole chapters, pp. 113–210, about 100 pages. These cover evaluation of AI systems in
  general. Agent-specific evaluation is only pp. 298–300.
- **KDnuggets:** praises its engineering-first approach and its section on evaluating non-deterministic multi-step agents.
- **Assessment:**
  - The deepest treatment of general evaluation, from an established publisher.
  - Agent orchestration and harness design are thin, about 30 pages.
  - Multi-agent orchestration is not a dedicated section.

#### [B2] Designing Multi-Agent Systems: Principles, Patterns, and Implementation for AI Agents. Victor Dibia, self-published, Nov 2025
- **Evidence opened:**
  - Book repo: https://github.com/victordibia/designing-multiagent-systems
  - Author's own review list: https://newsletter.victordibia.com/p/top-books-on-ai-agents-in-2025
- **Publication details:** come from search snippets of retailer listings (Foyles, Books-A-Million, Goodreads).
  - Publisher: Victor Dibia.
  - Release: 12 or 14 Nov 2025.
  - Length: about 394–398 pages.
  - ISBN: 9798993101200.
- **Parts and chapters seen in the repo:**
  - Part I, Foundations:
    - Ch1 Understanding MAS
    - Ch2 Multi-Agent Patterns (workflows vs autonomous coordination)
    - Ch3 UX Design Principles
  - Part II, Building MAS from Scratch:
    - Ch4 First Agent
    - Ch5 Computer Use Agents
    - Ch6 Multi-Agent Workflows
    - Ch7 Autonomous Orchestration (GroupChat, LLM-driven, plan-based)
    - Ch8 Agent UX Apps
    - Ch9 Frameworks
  - Part III: Ch10 Evaluating MAS (LLM-as-judge, metrics).
  - Part IV: case studies (Ch14 Business questions from unstructured data, Ch17 Software Engineering Agent).
  - Chapters 11–13 and 15–16 were not visible.
- **Companion code:** a from-scratch framework, PicoAgents. The repo also mentions checkpointing and resumable workflows.
- **Author's newsletter description:**
  - 15 chapters in 4 parts. CONFLICT: the repo lists a Ch17, so the chapter count is unclear.
  - Six orchestration patterns.
  - Ten failure modes.
  - MCP/A2A.
  - Two case studies.
  - **Caution:** this is the author describing his own book.
- **Assessment:**
  - Closest match to "harness + orchestration + evals" in one volume.
  - It builds an agent library from scratch, which is harness-level.
  - It has dedicated orchestration and evaluation chapters.
  - Weaknesses: self-published, and the only detailed review found is the author's own. The Goodreads page returned empty, so independent reviews could not be checked.

#### [B3] Agentic Design Patterns: A Hands-On Guide to Building Intelligent Systems. Antonio Gulli, Springer, Oct 2025
- **Evidence:** search snippets only. The Springer page (link.springer.com/book/10.1007/978-3-032-01402-3) redirected to an auth wall and was NOT opened.
- **From the snippets:**
  - 427 pages.
  - eBook 30 Oct 2025, ISBN 978-3-032-01402-3.
  - 21 patterns, one chapter each, with code in LangChain/LangGraph, CrewAI and others.
- **Assessment:** a broad pattern catalogue. Depth on evals and harness internals is unverified.

#### [B4] Building Applications with AI Agents: Designing and Implementing Multiagent Systems. Michael Albada, O'Reilly, 2025
- **Evidence opened:** UPenn catalog record, https://find.library.upenn.edu/catalog/9979747744303681. The O'Reilly page returned 403.
- **Length:** 355 pp.
- **Chapters visible in the record:** 1 Introduction to Agents, 2 Designing Agent Systems, 3 UX Design for Agentic Systems, 4 Tool Use, 5 Orchestration.
- **From search snippets:** Ch13 is Human-Agent Collaboration, and the release was Sept 2025.
- **Dibia's review:** introductory; implements scenarios in LangGraph, LangChain and AutoGen; code may go stale; no evaluation coverage mentioned.

#### [B5] AI Agents: The Definitive Guide. Nicole Koenigstein, O'Reilly, Oct 2026
- **Evidence:** search snippets of the O'Reilly listing only. The page returned 403.
- **From the snippets:**
  - Oct 2026, 350 pp.
  - Outline covers planning, reactivity, multi-agent systems, production contracts and tools, and secure execution and tool governance.
  - A preview marks the ToC "Not Yet Final".
- **Assessment:** potentially the most on-target (evals, security, multi-agent), but too new to have reviews. Unverified.

#### Also seen, not shortlisted
- Lakshmanan & Hapke, *Generative AI Design Patterns* (2025). Per Dibia's list: 32 patterns, with agents in ch. 7 only.
- Iusztin & Labonne, *LLM Engineer's Handbook* (Packt, late 2024). Per KDnuggets.
- Sinan Ozdemir, *Building Agentic AI* (Dec 2025). Search snippet only.

### Recommendation
**Chip Huyen, *AI Engineering* (O'Reilly, 2025)** is the single in-depth pick, with Dibia's *Designing Multi-Agent Systems* as the companion for orchestration.

**Reasoning:**
- **Huyen wins on vetting and on evaluation depth, not on coverage of the three topics asked for.**
- **On coverage, Dibia's [B2] is the closer match:**
  - A from-scratch agent library (harness-level).
  - Dedicated orchestration chapters.
  - An evaluation chapter.
- **Huyen's case:**
  - Established publisher.
  - Independent third-party recommendation found (KDnuggets).
  - Two full chapters (~100 pages) on evaluation methodology, though general rather than agent-specific.
- **Dibia's case against:** self-published, and no independent review could be verified (the Goodreads page returned empty).
- Evaluation method is the hardest part of agent engineering to learn from blog posts.
- **Honest gap:** none of the books verified here covers harness design (agent loop, permissions, compaction, checkpoints) in depth. Huyen's agent material is about 30 pages.
- For harnesses and orchestration, the primary engineering sources in Part B are more current and more specific than any book: Anthropic, OpenAI, Cognition, Manus, SWE-agent and the Claude Code/Codex docs.
- Dibia's book covers orchestration and from-scratch implementation best, but it is self-published and only self-reviewed.
- Koenigstein's book (Oct 2026) may overtake both once reviewed. Re-check in 2027.

---

## Part B: Primary sources

### Papers: reasoning and the agent loop

### [react] ReAct: Synergizing Reasoning and Acting in Language Models. Yao, Zhao, Yu, Du, Shafran, Narasimhan, Cao, 2022
URL: https://arxiv.org/abs/2210.03629
Date accessed: 2026-12-11. Read: abstract only. v1 is 6 Oct 2022; v3 is 10 Mar 2023.

Claims:
- On HotpotQA and FEVER it uses a simple Wikipedia API. This reduces the hallucination and error propagation seen in chain-of-thought.
- On ALFWorld and WebShop it beats imitation-learning and RL baselines by an absolute success rate of +34% and +10% respectively (as of 2022).
- It needs only one or two in-context examples.

Useful for chapter(s): agent loop (thought/action/observation), tools, history of agents.

### [cot] Chain-of-Thought Prompting Elicits Reasoning in Large Language Models. Wei et al., 2022
URL: https://arxiv.org/abs/2201.11903
Date accessed: 2026-12-11. Read: abstract only. v1 is 28 Jan 2022.

Claims:
- Tested on three large language models.
- A 540B-parameter model prompted with eight chain-of-thought exemplars reached state-of-the-art GSM8K accuracy. It surpassed finetuned GPT-3 with a verifier (as of 2022).
- Gains span arithmetic, commonsense and symbolic reasoning.

Useful for chapter(s): planning/reasoning foundations.

### [sc] Self-Consistency Improves Chain of Thought Reasoning in Language Models. Wang et al., 2022
URL: https://arxiv.org/abs/2203.11171
Date accessed: 2026-12-11. Read: abstract only. v1 is 21 Mar 2022; ICLR 2023.

Claims:
- Mechanism: sample several diverse reasoning paths instead of decoding greedily, then pick the most consistent final answer by marginalising over the sampled paths.
- Reported gains (as of 2022):

  | Benchmark | Gain |
  |---|---|
  | GSM8K | +17.9% |
  | SVAMP | +11.0% |
  | AQuA | +12.2% |
  | StrategyQA | +6.4% |
  | ARC-challenge | +3.9% |

- The abstract does not say whether these are percentage points or relative gains.

Useful for chapter(s): planning, reliability via sampling/voting, cost vs accuracy.

### [tot] Tree of Thoughts: Deliberate Problem Solving with Large Language Models. Yao et al., 2023
URL: https://arxiv.org/abs/2305.10601
Date accessed: 2026-12-11. Read: abstract only. v1 is 17 May 2023.

Claims:
- Mechanism: intermediate text steps are treated as "thoughts". The model explores several branches, evaluates its own options, and can look ahead or backtrack.
- Evaluated on three tasks: Game of 24, Creative Writing and Mini Crosswords.
- Game of 24: GPT-4 with CoT solved 4%; ToT reached 74% (as of 2023).

Useful for chapter(s): planning/search.

### [reflexion] Reflexion: Language Agents with Verbal Reinforcement Learning. Shinn, Cassano, Berman, Gopinath, Narasimhan, Yao, 2023
URL: https://arxiv.org/abs/2303.11366
Date accessed: 2026-12-11. Read: abstract only. v1 is 20 Mar 2023.

Claims:
- The agent improves through linguistic feedback rather than weight updates.
- It reflects verbally on task feedback and stores the reflections in an episodic memory buffer used in later trials.
- HumanEval pass@1 was 91%, against 80% for the previous state of the art, GPT-4 (as of 2023).

Useful for chapter(s): reflection/self-correction, memory, retries.

### [toolformer] Toolformer: Language Models Can Teach Themselves to Use Tools. Schick et al., 2023
URL: https://arxiv.org/abs/2302.04761
Date accessed: 2026-12-11. Read: abstract only. v1 is 9 Feb 2023.

Claims:
- Self-supervised training needs only a handful of demonstrations per API.
- The model learns which API to call, when, with what arguments, and how to fold results into later token prediction.
- Tools: calculator, Q&A system, two search engines, translation system and calendar.
- Zero-shot performance improved substantially and was often competitive with much larger models. Core language-modelling ability was kept.
- The abstract gives no specific numbers.

Useful for chapter(s): tools (history; learned tool use).

### [debate] Improving Factuality and Reasoning in Language Models through Multiagent Debate. Du, Li, Torralba, Tenenbaum, Mordatch, 2023
URL: https://arxiv.org/abs/2305.14325
Date accessed: 2026-12-11. Read: abstract only. Submitted 23 May 2023.

Claims:
- Several instances of a model each propose an answer and reasoning, then debate over several rounds until they converge on a shared answer.
- Debate improves maths and strategic reasoning and improves factual validity (fewer hallucinations).
- It works with black-box models, using the same procedure and prompts across tasks.
- The abstract gives no numbers.

Useful for chapter(s): multi-agent orchestration (debate pattern), cost of multi-agent.

### Papers: memory and long context

### [genagents] Generative Agents: Interactive Simulacra of Human Behavior. Park, O'Brien, Cai, Morris, Liang, Bernstein, 2023
URL: https://arxiv.org/abs/2304.03442
Date accessed: 2026-12-11. Read: abstract only. v1 is 7 Apr 2023.

Claims:
- Architecture:
  - Stores a complete natural-language record of each agent's experiences.
  - Synthesises those memories into higher-level reflections over time.
  - Retrieves memories dynamically and uses them to plan behaviour.
- Ablations name observation, planning and reflection as components that each matter.
- Setup: 25 agents in a Sims-like town.
- Example: from one user-specified seed idea, agents spread Valentine's party invitations over the next two days.
- The abstract does not use the term "memory stream".

Useful for chapter(s): memory (record → reflect → retrieve), multi-agent simulation.

### [memgpt] MemGPT: Towards LLMs as Operating Systems. Packer, Wooders, Lin, Fang, Patil, Stoica, Gonzalez, 2023
URL: https://arxiv.org/abs/2310.08560
Date accessed: 2026-12-11. Read: abstract only. v1 is 12 Oct 2023.

Claims:
- "Virtual context management" is inspired by OS hierarchical memory. Data is moved between fast and slow memory tiers to give the illusion of a larger context.
- Interrupts manage control flow between the system and the user.
- It analyses documents far larger than the model's context window.
- It supports multi-session chat agents that remember, reflect and evolve.

Useful for chapter(s): memory, context engineering (paging), harness design.

### [lim] Lost in the Middle: How Language Models Use Long Contexts. Liu, Lin, Hewitt, Paranjape, Bevilacqua, Petroni, Liang, 2023
URL: https://arxiv.org/abs/2307.03172
Date accessed: 2026-12-11. Read: abstract only. v1 is 6 Jul 2023; TACL.

Claims:
- Tasks: multi-document QA and key-value retrieval.
- Performance is often highest when the relevant information is at the beginning or end of the input, and drops significantly when it is in the middle. This holds even for explicitly long-context models.
- The abstract gives no numbers. "U-shaped" is not the abstract's term.

Useful for chapter(s): context engineering (placement, recitation), memory.

### [voyager] Voyager: An Open-Ended Embodied Agent with Large Language Models. Wang et al., 2023
URL: https://arxiv.org/abs/2305.16291
Date accessed: 2026-12-11. Read: abstract only. v1 is 25 May 2023.

Claims:
- Three components:
  1. An automatic curriculum.
  2. A growing skill library of executable code.
  3. Iterative prompting that uses environment feedback, execution errors and self-verification.
- Results against the prior state of the art in Minecraft (as of 2023):
  - 3.3x more unique items.
  - 2.3x longer distances travelled.
  - Tech-tree milestones unlocked up to 15.3x faster.

Useful for chapter(s): memory as code/skills (procedural memory), self-verification.

### Papers: coding agents and harnesses

### [sweagent] SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. Yang, Jimenez, Wettig, Lieret, Yao, Narasimhan, Press, 2024
URL: https://arxiv.org/abs/2405.15793
Date accessed: 2026-12-11. Read: abstract only. v1 is 6 May 2024.

Claims:
- LM agents are a new kind of end user and benefit from interfaces designed for them (the agent-computer interface, ACI), the way humans benefit from IDEs.
- The custom ACI improves the agent's ability to create and edit files, navigate repos, and run tests and programs.
- pass@1 was 12.5% on SWE-bench and 87.7% on HumanEvalFix (as of 2024).

Useful for chapter(s): harnesses, tool design (ACI), coding agents.

### [swebench] SWE-bench: Can Language Models Resolve Real-World GitHub Issues? Jimenez, Yang, Wettig, Yao, Pei, Press, Narasimhan, 2023
URL: https://arxiv.org/abs/2310.06770
Date accessed: 2026-12-11. Read: abstract only. v1 is 10 Oct 2023.

Claims:
- 2,294 problems drawn from real GitHub issues and their PRs across 12 popular Python repos.
- Task: given the codebase and the issue text, edit the code to resolve the issue.
- The best model then, Claude 2, resolved 1.96% (as of Oct 2023).

Useful for chapter(s): evaluation (benchmarks), coding agents.

### [swebv] Introducing SWE-bench Verified. OpenAI, 2024
URL: https://openai.com/index/introducing-swe-bench-verified/
Date accessed: 2026-12-11. Released 13 Aug 2024; page updated 24 Feb 2025.

Claims:
- 500 human-validated samples.
- 93 Python-experienced developers screened 1,699 random SWE-bench samples, with each sample labelled by 3 annotators.
- 68.3% of the annotated samples were filtered out. The authors call this likely overly strict.
- Why the original benchmark underestimates ability:
  - Some issues are underspecified.
  - Some unit tests are too narrow or unrelated, so valid fixes are rejected.
  - Some environments are flaky.
- GPT-4o (as of Aug 2024): 33.2% on Verified with the Agentless scaffold, against 16% on the original.
- Difficulty buckets: an "easy" subset of 196 tasks (<15 min to fix) and a "hard" subset of 45 tasks (>1 hour).
- Memorisation of codebases may make tasks easier for LLMs than these estimates suggest.

Useful for chapter(s): evaluation (benchmark construction, label noise), scaffolds matter.

### [mlh] Measuring AI Ability to Complete Long Software Tasks. Kwa et al., 2025 (the METR paper per [metr-blog]; the arXiv page does not name METR)
URL: https://arxiv.org/abs/2503.14499
Date accessed: 2026-12-11. Read: abstract only. v1 is 18 Mar 2025; v4 is 10 Jul 2026; NeurIPS 2025.

Claims:
- Definition: the 50% task-completion time horizon is the time humans typically take on tasks that the model completes with 50% success.
- Claude 3.7 Sonnet: about 50 minutes (as of Mar 2025).
- The frontier horizon has doubled roughly every seven months since 2019. The trend may have accelerated in 2024.
- If the result generalises, within five years AI could automate many software tasks that take humans a month. The authors caveat external validity.

Useful for chapter(s): reliability, planning horizon, the future-of-agents chapter.

### [metr-blog] Measuring AI Ability to Complete Long Tasks (blog). METR, 2025
URL: https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/
Date accessed: 2026-12-11. Published 19 Mar 2025. The page notes it is partly out of date and points to TH1.1.

Claims:
- Method: for each model, fit a logistic curve of success probability against human task length. The horizon is where the curve crosses the chosen success level, e.g. 50%.
- Doubling time: about 7 months over roughly 6 years. On SWE-Bench Verified the doubling time is under 3 months.
- Fitting only 2024–2025 data brings the month-long-task forecast forward by about 2.5 years.
- Claude 3.7 Sonnet: approximately one hour (as of Mar 2025).
  - CONFLICT: [mlh] says about 50 minutes.
- Projections:
  - At 1–4 doublings per year, week-long tasks could be feasible within 2–4 years.
  - Month-long projects by end of decade if the trend holds.
- The page gives no 80%-horizon ratio. Task counts were NOT FOUND on page.

Useful for chapter(s): reliability, future.

### [metr-th11] Time Horizon 1.1. METR, 2026
URL: https://metr.org/blog/2026-1-29-time-horizon-1-1
Date accessed: 2026-12-11. Published 29 Jan 2026.

Claims (as of Jan 2026):
- P50 doubling times:

  | Window | TH1.0 | TH1.1 |
  |---|---|---|
  | Overall | 195.8 days [162, 223] | 196.5 days |
  | Post-2023 | 165.3 days [129, 211] | 130.8 days [107, 161] |
  | Since 2024 | 108.9 days | 88.6 days |

- Task suite grew from 170 to 228 tasks. Tasks of 8h+ grew from 14 to 31, and only 5 of those 31 have measured human baselines.
- Highest 50% horizon: Claude Opus 4.5 at 320 min [170, 729] under TH1.1, against 289 min [110, 1268] under TH1.
- Caveats:
  - Only 14 of the 33 models were re-estimated.
  - The new tasks likely come from a slightly different difficulty distribution.
  - Scaffolding (Vivaria vs Inspect) changed some models' scores.
  - The CIs likely overstate run-level variance.

Useful for chapter(s): reliability, evaluation methodology (scaffold sensitivity), future.

### [metr-page] Time horizons (tracker page). METR
URL: https://metr.org/time-horizons/
Date accessed: 2026-12-11. Last updated 8 Sep 2026; the page is "no longer actively updated".

Claims:
- FAQ example: GPT-5's horizon is "around 2 hours and 17 minutes". The page doesn't say whether this is 50% or 80%.
- Update of 8 May 2026: "Measurements above 16 hrs are unreliable with our current task suite."
- Per-model values live in a YAML file that was not read.

Useful for chapter(s): future; measurement ceilings.

### Papers: benchmarks for agents

### [taubench] τ-bench: A Benchmark for Tool-Agent-User Interaction in Real-World Domains. Yao, Shinn, Razavi, Narasimhan, 2024
URL: https://arxiv.org/abs/2406.12045 (abstract) and https://arxiv.org/html/2406.12045 (body; first 100k of 178k characters read)
Date accessed: 2026-12-11. Submitted 17 Jun 2024.

Claims:
- An LM-simulated user talks with an agent that has domain API tools and policy guidelines.
- Grading compares the final database state with an annotated goal state.
- Domains: τ-retail has 115 tasks and τ-airline has 50.
- Definitions:
  - pass^k is "the chance that all k i.i.d. task trials are successful, averaged across tasks".
  - Its unbiased estimator, with n trials and c successes per task, is pass^k = E_task[ C(c,k) / C(n,k) ].
  - pass@k = 1 − E_task[ C(n−c,k) / C(n,k) ].
  - At k=1 both equal E[c/n].
- Results (as of Jun 2024):
  - gpt-4o pass^1 with function calling: 61.2 on retail and 35.2 on airline.
  - The abstract says SOTA agents succeed on fewer than 50% of tasks, and retail pass^8 is below 25%.

Useful for chapter(s): evaluation (pass@k vs pass^k), reliability, customer-service agents.

### [gaia] GAIA: a benchmark for General AI Assistants. Mialon, Fourrier, Swift, Wolf, LeCun, Scialom, 2023
URL: https://arxiv.org/abs/2311.12983
Date accessed: 2026-12-11. Read: abstract only. Submitted 21 Nov 2023.

Claims:
- 466 questions. Answers to 300 of them are withheld for a leaderboard.
- Humans score 92% against 15% for GPT-4 with plugins (as of Nov 2023).

Useful for chapter(s): evaluation (general assistant benchmarks).

### [agentbench] AgentBench: Evaluating LLMs as Agents. Liu et al. (22 authors), 2023
URL: https://arxiv.org/abs/2308.03688
Date accessed: 2026-12-11. Read: abstract only. v1 is 7 Aug 2023; ICLR 2024.

Claims:
- 8 distinct environments.
- Top commercial LLMs are capable agents. Many open-source models of 70B or fewer parameters are much worse (as of 2023).
- Main failure causes: weak long-term reasoning, decision-making and instruction following.
- Training on code has mixed effects across agent tasks.
- Number of LLMs tested: NOT FOUND on page.

Useful for chapter(s): evaluation, failure modes, model selection.

### [webarena] WebArena: A Realistic Web Environment for Building Autonomous Agents. Zhou et al., 2023
URL: https://arxiv.org/abs/2307.13854
Date accessed: 2026-12-11. Read: abstract only. v1 is 25 Jul 2023.

Claims:
- Four self-hosted site domains: e-commerce, social forums, collaborative software development and content management.
- The best GPT-4 agent reaches 14.41% end-to-end success against 78.24% for humans (as of 2023).
- Task count: NOT FOUND on page.

Useful for chapter(s): evaluation (web agents), computer/browser use.

### [osworld] OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments. Xie et al., 2024
URL: https://arxiv.org/abs/2404.07972
Date accessed: 2026-12-11. Read: abstract only. v1 is 11 Apr 2024.

Claims:
- 369 computer tasks.
- Humans exceed 72.36%; the best model reaches 12.24% (as of Apr 2024).

Useful for chapter(s): evaluation (computer-use agents).

### Papers: evaluation methodology

### [mtbench] Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena. Zheng et al., 2023
URL: https://arxiv.org/abs/2306.05685
Date accessed: 2026-12-11. Read: abstract only. v1 is 9 Jun 2023; NeurIPS 2023 D&B.

Claims:
- Judge biases: position, verbosity and self-enhancement. Judges also have limited reasoning ability.
- Strong judges such as GPT-4 reach over 80% agreement with human preferences, the same level humans reach with each other (as of 2023).
- Data released: 3K expert votes and 30K conversations with human preferences.
- MT-Bench question count: NOT FOUND on page.

Useful for chapter(s): evaluation (LLM-as-judge and its biases).

### [errorbars] Adding Error Bars to Evals: A Statistical Approach to Language Model Evaluations. Evan Miller, 2024
URL: https://arxiv.org/abs/2411.00640 (abstract) and https://arxiv.org/html/2411.00640 (body)
Date accessed: 2026-12-11. Submitted 1 Nov 2024.

Claims:
- **Standard error:** SE = √(Var(s)/n). For 0/1 scores, SE = √(p̄(1−p̄)/n), and the 95% CI is p̄ ± 1.96·SE. The Bernoulli formula overstates uncertainty for fractional scores.
- **Clustered questions:** naive SEs can be about 3x too small. Examples: DROP 1.34 vs 0.44, and MGSM 1.62% vs 0.86%. Report the cluster count.
- **Resampling K answers per question:** in the uniform-difficulty example, variance scales by (1 + 2/K)/3. This is a 1/3 reduction at K=2 and 1/2 at K=4, with a ceiling of 2/3. Don't lower the temperature to cut variance.
- **Comparing models (paired):** SE_paired = √(SE_A² + SE_B² − 2·SE_A·SE_B·Corr). In the example, correlation 0.5 cuts variance from 1/6 to 1/9.
- **Sample size:** n = (z_{α/2} + z_β)² · (ω² + σ_A²/K_A + σ_B²/K_B) / δ².
  - Worked example: ω² = 1/9, δ = 0.03, α = 0.05 and 80% power give n ≈ 969. The paper suggests at least about 1,000 questions for new evals.
  - With n = 198, raising K from 1 to 10 lowers the minimum detectable effect from 13.2% to 7.5%.

Useful for chapter(s): evaluation (statistics, sample sizes), the interactive figure on CI width.

### Papers: security and prompt injection

### [greshake] Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection. Greshake, Abdelnabi, Mishra, Endres, Holz, Fritz, 2023
URL: https://arxiv.org/abs/2302.12173
Date accessed: 2026-12-11. Read: abstract only. v1 is 23 Feb 2023.

Claims:
- Attackers plant prompts in data the application is likely to retrieve. LLM-integrated apps "blur the line between data and instructions", so the attacker needs no direct access to the interface.
- Processing retrieved prompts can amount to arbitrary code execution. Attacks can control whether and how other APIs are called.
- Threat taxonomy: data theft, worming, information-ecosystem contamination and other novel risks.
- Demonstrated against Bing's GPT-4 Chat, code-completion engines and synthetic GPT-4 apps.
- Effective mitigations were lacking (as of 2023).

Useful for chapter(s): safety/prompt injection.

### [camel] Defeating Prompt Injections by Design (CaMeL). Debenedetti, Shumailov, Fan, Hayes, Carlini, Fabian, Kern, Shi, Terzis, Tramèr, 2025
URL: https://arxiv.org/abs/2503.18813
Date accessed: 2026-12-11. Read: abstract only. v1 is 24 Mar 2025; v2 is 24 Jun 2025.

Claims:
- A protective system layer around the LLM, so security holds even when the model itself is vulnerable.
- It extracts control flow and data flow from the trusted query, so untrusted retrieved data cannot change program flow.
- Capabilities plus policies enforced at tool-call time block unauthorised data flows (exfiltration).
- AgentDojo: 77% of tasks solved with provable security, against 84% for an undefended system (as of 2025). That is the utility cost of security.
- The abstract does not name the privileged/quarantined LLM split. That design comes from [dualllm].

Useful for chapter(s): safety, permissions architecture.

### Engineering posts and docs: building agents

### [bea] Building effective agents. Anthropic (authors per the page: "Erik S." and Barry Zhang), 2024
URL: https://www.anthropic.com/engineering/building-effective-agents
Date accessed: 2026-12-11. Published 19 Dec 2024.

Claims:
- **Workflows vs agents:**
  - Workflows run LLMs and tools through predefined code paths.
  - Agents let the LLM dynamically direct its own process and tool use.
- **Workflow patterns:**
  - Prompt chaining, with optional programmatic gates between steps.
  - Routing.
  - Parallelization, in two forms: sectioning and voting.
  - Orchestrator-workers.
  - Evaluator-optimizer.
- **When to use agents:**
  - Start with the simplest solution; often a single LLM call with retrieval and examples is enough.
  - Agents trade latency and cost for performance.
  - Use them for open-ended problems where the number of steps can't be predicted.
  - Errors compound, so test in sandboxes and add guardrails.
- **Three principles:**
  1. Simplicity.
  2. Transparency (show planning steps).
  3. Craft the agent-computer interface through tool docs and testing.
- **Tool design:**
  - Use formats the model has seen in natural text.
  - Avoid overhead such as line counting or heavy escaping.
  - Write descriptions as you would docstrings for a junior developer.
  - "Poka-yoke" the arguments.
- **SWE-bench anecdote:** they spent more time on tools than on the prompt. Requiring absolute filepaths fixed the model's relative-path errors after it changed directory.
- **Frameworks:**
  - Frameworks can obscure prompts and responses.
  - Start with the API directly.
  - If you use a framework, understand its underlying code.

Useful for chapter(s): agent loop, orchestration patterns, tools.

### [oai-guide] A practical guide to building agents. OpenAI, 2025
URL: https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf
Date accessed: 2026-12-11. The PDF metadata date is 7 Apr 2025; no publication date was found in the text. Read: selected sections of the text extracted with pdftotext.

Claims:
- **When to build an agent:** for workflows with (1) complex decision-making, (2) difficult-to-maintain rules, or (3) heavy reliance on unstructured data. Otherwise a deterministic solution may suffice.
- **Three components:**
  - Model.
  - Tools.
  - Instructions, which include guardrails.
- **Model selection:**
  - Prototype with the most capable model to get a baseline, then swap in smaller models.
  - The steps: (1) set up evals, (2) hit the accuracy target with the best models, (3) optimise cost and latency.
- **Tool types:**
  - Data tools.
  - Action tools.
  - Orchestration tools (agents as tools).
- **The run loop:** a run is a loop until an exit condition is reached: a final-output tool, a response with no tool calls, an error, or max turns.
- **Prompt templates:** a single base prompt with policy variables is suggested before moving to multi-agent.
- **Multi-agent patterns:**
  - Manager (agents as tools; edges are tool calls).
  - Decentralised handoffs (one-way transfer of execution; edges are handoffs).
- **Guardrails:** layered defence. A single guardrail is unlikely to be enough. Types:
  - Relevance classifier.
  - Safety classifier (jailbreak or prompt injection).
  - PII filter.
  - Moderation.
  - Tool safeguards: rate each tool low, medium or high risk by read/write access, reversibility, permissions and financial impact.
  - Rules-based checks (blocklists, length limits, regex).
  - Output validation.
- **Human intervention triggers:**
  1. Exceeding failure thresholds (retry or action limits).
  2. High-risk actions (sensitive, irreversible, high-stakes), e.g. cancelling orders, large refunds or payments.

Useful for chapter(s): agent loop, orchestration, safety/guardrails, operations.

### [oai-handoffs] Handoffs. OpenAI Agents SDK docs
URL: https://openai.github.io/openai-agents-python/handoffs/
Date accessed: 2026-12-11. Undated docs.

Claims:
- A handoff is presented to the model as a tool. For example, a "Refund Agent" becomes `transfer_to_refund_agent`.
- Options:
  - `on_handoff` callback, e.g. to prefetch data.
  - `input_type`, a validated argument schema such as reason or priority, passed to the callback.
  - `input_filter`, which controls what history the next agent sees. Built-in filters include `remove_all_tools`.
  - `RECOMMENDED_PROMPT_PREFIX` for agent instructions.

Useful for chapter(s): multi-agent orchestration (handoffs vs agents-as-tools), context passing.

### [oai-guardrails] Guardrails. OpenAI Agents SDK docs
URL: https://openai.github.io/openai-agents-python/guardrails/
Date accessed: 2026-12-11. Undated docs.

Claims:
- **Input guardrails** run on the first agent only by default.
- **Output guardrails** run only on the agent that produces the final output.
- **Tool guardrails** run before and after function-tool calls. Handoffs are not covered.
- A tripwire raises a specific exception and halts the run.
- **Execution modes for input guardrails:**
  - Parallel (the default): lower latency, but the agent may already have spent tokens or run tools before the tripwire cancels it.
  - Blocking: the agent never starts if the guardrail trips.
- **Rationale:** screen with a fast, cheap model before an expensive model runs.

Useful for chapter(s): safety, cost/latency trade-off of guardrails.

### [mcp] Model Context Protocol Specification (version 2025-11-25)
URL: https://modelcontextprotocol.io/specification/2025-11-25
Date accessed: 2026-12-11.

Claims:
- Uses JSON-RPC 2.0, stateful connections and capability negotiation.
- Roles: hosts (LLM apps), clients (connectors inside the host) and servers (context and capability providers). Inspired by the Language Server Protocol.
- Server features:
  - Resources: context and data.
  - Prompts: templated messages and workflows.
  - Tools: functions for the model to execute.
- Client features:
  - Sampling: server-initiated LLM calls.
  - Roots: filesystem/URI boundaries.
  - Elicitation: server requests for user info.
- Utilities: configuration, progress, cancellation, error reporting and logging.
- Security principles:
  - User consent and control.
  - Data privacy: no transmitting resource data without consent.
  - Tool safety: tools are arbitrary code execution. Tool descriptions and annotations are untrusted unless they come from a trusted server. Consent is needed before invoking any tool.
  - Sampling controls: the user approves sampling. The protocol limits server visibility into prompts.
- MCP cannot enforce these principles at the protocol level. Implementors SHOULD build consent flows.

Useful for chapter(s): tools, safety/permissions.

### [tools] Writing effective tools for agents (with agents). Anthropic, 2025
URL: https://www.anthropic.com/engineering/writing-tools-for-agents
Date accessed: 2026-12-11. Published 11 Sep 2025.

Claims:
- **Process:**
  1. Prototype, e.g. a local MCP server.
  2. Run an evaluation of realistic multi-step tasks with verifiable outcomes, in a simple agent loop.
  3. Read transcripts and tool-call metrics.
  4. Let Claude refactor the tools, using held-out test sets to avoid overfitting.
- **Principles:**
  - Build a few high-impact tools rather than wrapping every endpoint (e.g. `search_contacts` over `list_contacts`).
  - Consolidate multi-step operations.
  - Namespace by service and resource (e.g. `asana_projects_search`). Prefix vs suffix choice affects results.
  - Return natural-language names, not technical IDs.
  - Offer a `response_format` option. In the example, the detailed response took 206 tokens and the concise one 72.
- **Token efficiency:**
  - Paginate, filter and truncate with sensible defaults.
  - Claude Code caps tool responses at 25,000 tokens by default (as of Sep 2025).
  - Error messages should suggest fixes.
- **Descriptions:** write them for a new hire, with unambiguous parameter names (`user_id`). Refining descriptions took Claude Sonnet 3.5 to state-of-the-art on SWE-bench Verified.
- **Metrics to collect:** accuracy, runtime, number of tool calls, total tokens and tool errors.

Useful for chapter(s): tools, evaluation of tools, cost.

### Engineering posts and docs: context engineering and memory

### [ctxeng] Effective context engineering for AI agents. Anthropic, 2025
URL: https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents
Date accessed: 2026-12-11. Published 29 Sep 2025.

Claims:
- **Definitions:**
  - Context engineering means curating and maintaining the whole set of tokens at inference time, not just the prompt.
  - It is iterative and happens on every model call.
- **Context rot:** recall accuracy degrades gradually as the token count grows. There is no hard cliff.
- **Attention budget:**
  - Each new token draws on a limited budget.
  - Transformers create n² pairwise relationships for n tokens.
  - Models see fewer long sequences in training.
- **System prompts:**
  - Aim for the "right altitude", between brittle if-else logic and vague guidance.
  - Start minimal on the best model, then add instructions based on observed failures.
  - Prefer diverse canonical examples over lists of edge-case rules.
- **Tools:** return token-efficient results, minimise functional overlap, and avoid bloated, ambiguous toolsets.
- **Just-in-time retrieval:**
  - Keep lightweight references (paths, queries, links) and load data at runtime.
  - Claude Code is hybrid: CLAUDE.md loads up front, while glob/grep fetch files on demand.
- **Compaction:**
  - Summarise near the limit and restart with the summary.
  - Claude Code keeps architectural decisions, unresolved bugs and the 5 most recently accessed files.
  - Tune for recall first, then precision.
  - Tool-result clearing is the lightest form.
- **Structured note-taking:**
  - Persistent notes outside the context, e.g. NOTES.md.
  - Example: Claude playing Pokémon kept notes tracking progress across 1,234 game steps toward training goals. Treat this as an illustrative example, not a measured result.
  - A memory tool entered public beta.
- **Sub-agents:** each may use tens of thousands of tokens in a clean context and return a condensed 1,000–2,000-token summary.
- **Which technique when:**
  - Compaction for long back-and-forth.
  - Note-taking for milestone-driven work.
  - Multi-agent for parallelisable research.
- **Principle:** find the smallest set of high-signal tokens that maximises the chance of the desired outcome.

Useful for chapter(s): context engineering, memory, multi-agent.

### [manus] Context Engineering for AI Agents: Lessons from Building Manus. Yichao "Peak" Ji, 2025
URL: https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus
Date accessed: 2026-12-11. Published 18 Jul 2025.

Claims:
- **The key metric:** KV-cache hit rate is "the single most important metric for a production-stage AI agent."
- **Token shape:** the input-to-output ratio in Manus is about 100:1. A typical task averages about 50 tool calls.
- **Price gap:** with Claude Sonnet, cached input cost 0.30 USD/MTok against 3 USD/MTok uncached, a 10x difference (as of Jul 2025).
- **The agent framework was rebuilt four times.**
- **Keeping the cache warm:**
  - A one-token change invalidates the cache from that point on.
  - Keep no timestamps at the start of the system prompt.
  - Keep context append-only.
  - Use deterministic serialisation, because JSON key order can silently break caching.
  - Place cache breakpoints explicitly where providers need them.
- **Tools:**
  - Mask tools; don't remove them. Removing tools mid-task breaks the cache and confuses the model.
  - Use logit masking driven by a state machine.
  - Use shared name prefixes (`browser_`, `shell_`) so groups can be constrained.
  - Enforce Auto/Required/Specified calling modes by prefilling the response.
- **File system as context:** unlimited persistent memory with restorable compression. Drop page content but keep the URL; drop a document but keep its path.
- **Recitation:** rewriting todo.md pushes the goals to the end of the context, countering drift and lost-in-the-middle.
- **Keep failures in context:** errors and stack traces help the model avoid repeating them.
- **Avoid few-shot ruts:** repetitive context causes imitation (example: reviewing 20 resumes). Add structured variation.

Useful for chapter(s): context engineering, cost/latency (caching), tools, memory.

### [harness-long] Effective harnesses for long-running agents. Anthropic, 2025
URL: https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents
Date accessed: 2026-12-11. Published 26 Nov 2025.

Claims:
- **The problem:** each session starts without memory. Compaction alone was insufficient. Opus 4.5 looping across context windows still fell short of a production-quality web app from a high-level prompt.
- **Failure modes:**
  1. Trying to one-shot the app: it runs out of context mid-feature and leaves undocumented, half-built work.
  2. Later sessions declaring victory early.
  3. Also: marking features done without end-to-end testing.
- **Design:**
  - An initializer agent writes `init.sh`, `claude-progress.txt`, an initial git commit and a feature list.
  - A coding agent then works on one feature per session, leaving the code mergeable with a descriptive commit and a progress note.
  - The two agents differ only in their initial prompt.
- **Feature list:** over 200 features in JSON, all marked failing at first. Agents may only flip `passes`. JSON was chosen because models are less likely to wrongly edit it than Markdown.
- **Testing:** browser automation (Puppeteer MCP) for end-to-end tests markedly improved verification. Native alert modals stayed invisible.
- **Session start routine:** check the working directory, read git logs and progress files, read the feature list, run init.sh, and run a basic e2e test before new work.

Useful for chapter(s): harnesses, memory (external state), planning, reliability.

### Engineering posts and docs: harnesses (Claude Code, Codex)

### [cc-how] How Claude Code works. Anthropic docs
URL: https://code.claude.com/docs/en/how-claude-code-works
Date accessed: 2026-12-11. Undated docs page; "as of access" applies to all specifics.

Claims:
- **The loop:**
  - Three blended phases: gather context, take action, verify results.
  - The loop repeats until done, and the user can interrupt at any point.
- **Definition of "agentic harness":** the layer around the model that provides the tools and manages the context.
- **Built-in tool categories:** file operations, search, execution, web, and code intelligence (with plugins), plus subagent and ask-user tools.
- **Memory:**
  - CLAUDE.md is persistent project instructions; AGENTS.md can be read in its place.
  - Auto memory loads the first 200 lines or 25KB of MEMORY.md at session start.
- **Sessions:**
  - Stored as local JSONL.
  - Each session starts with a fresh context.
  - Sessions can be resumed or forked.
  - Git worktrees enable parallel sessions.
- **Context management:**
  - Auto-compaction summarises the conversation near the limit. Early detailed instructions may be lost, so persistent rules belong in CLAUDE.md.
  - Compaction stops after a few attempts if one huge output refills the context ("thrashing").
  - MCP tool definitions are deferred and loaded on demand via tool search.
  - Skills load in full only when used.
  - Subagents run in their own context and return a summary.
- **Checkpoints:**
  - Snapshot edited files.
  - Remote side effects (databases, APIs, deploys) can't be checkpointed and are governed by permissions.
- **Permission modes:**
  - Auto: a classifier blocks risky actions.
  - Manual.
  - Accept edits.
  - Plan.

Useful for chapter(s): harnesses, agent loop, context engineering, permissions.

### [cc-bp] Best practices for Claude Code. Anthropic docs
URL: https://code.claude.com/docs/en/best-practices. The old URL https://www.anthropic.com/engineering/claude-code-best-practices now 308-redirects here.
Date accessed: 2026-12-11. Undated. Read: the saved page, searched for key terms.

Claims:
- **Non-deterministic vs deterministic instructions:**
  - Prompts, CLAUDE.md and skills are read by the model, which usually follows them with no guarantee.
  - Hooks, deny rules and managed settings are executed by the harness every time.
  - Rule of thumb: "If something has to happen every time, make it a hook, a deny rule, or a managed setting."
- **Keep CLAUDE.md short:** every line costs attention on every task. Include what Claude can't infer from the code, plus anything corrected twice.
- **Give Claude a check to run:** tests, typecheck, or a Stop hook. A Stop hook that exits with code 2 sends Claude back to work. After 8 consecutive blocks without a tool call, the harness overrides it.
- **Reviews:** a reviewer told to find problems will always find something, so instruct it to "skip style".
- **Permissions:**
  - A WebFetch deny rule doesn't stop curl to the same domain unless the sandbox is on.
  - The OS sandbox confines shell commands.
  - Auto mode is a classifier and can be wrong, so "never" rules belong in deny rules or hooks.
- **Subagents:** cost mostly tokens. A fresh subagent must regather context, so it can be slower. Use a cheaper model for simple subagent work, and restrict a reviewer to read-only tools.
- **Context cost:**
  - Most current models have a 1M-token window plus auto-compaction (as of access).
  - Every request resends the whole conversation, discounted while the cache is warm.
  - The prompt cache lasts about 1 hour on a subscription and 5 minutes on an API key (as of access).
- **Course-correcting:**
  - Press Esc when the agent drifts.
  - "after two failed corrections run `/clear` and write a better prompt instead of a third."
  - /rewind rolls back the code and/or the conversation.
- **Unattended runs:** ask three questions: what does it need to know, can it check its own work, and what may it touch. `claude -p` runs headless for CI and loops.

Useful for chapter(s): harnesses, permissions/safety, operations, cost.

### [codex-sandbox] Sandboxing (Codex). OpenAI docs
URL: https://learn.chatgpt.com/docs/sandboxing (reached via redirects from developers.openai.com/codex/...)
Date accessed: 2026-12-11. Undated.

Claims:
- **Sandbox modes:**
  - `read-only`.
  - `workspace-write`, "the default low-friction mode for local work".
  - `danger-full-access`, which removes the filesystem and network boundaries.
- **Approval policies:**
  - `on-request`.
  - `never`.
  - `untrusted` is retired (as of access).
- **Approvals reviewer:** `user` (the default) or `auto_review`, a reviewer agent.
- **OS mechanisms:**
  - macOS: Seatbelt.
  - Linux and WSL2: Bubblewrap (bwrap).
  - Windows: a native sandbox.
- The page gives no default for local network access and does not mention prompt injection.

Useful for chapter(s): harnesses, permissions/sandboxing.

### Engineering posts: multi-agent orchestration

### [anth-mars] How we built our multi-agent research system. Anthropic, 2025
URL: https://www.anthropic.com/engineering/multi-agent-research-system
Date accessed: 2026-12-11. Published 13 Jun 2025.

Claims (all as of Jun 2025):
- **Performance:** Opus 4 as lead with Sonnet 4 subagents beat single-agent Opus 4 by 90.2% on an internal research eval.
- **What explains performance on BrowseComp:**
  - Token usage alone explains 80% of the variance.
  - Token usage plus tool-call count plus model choice explain 95%.
  - Upgrading to Sonnet 4 gained more than doubling the Sonnet 3.7 token budget.
- **Token cost:** agents use about 4x the tokens of chat; multi-agent systems use about 15x.
- **Scaling effort to complexity:**
  - Fact-finding: 1 agent and 3–10 tool calls.
  - Comparisons: 2–4 subagents with 10–15 calls each.
  - Complex research: more than 10 subagents.
  - Early versions spawned 50 subagents for simple queries.
- **Parallelism:** the lead spawns 3–5 subagents in parallel, and each subagent runs 3+ tools in parallel. This cuts research time by up to 90% for complex queries.
- **Tool descriptions:** a tool-testing agent rewrote flawed MCP tool descriptions and cut task completion time by 40%.
- **Evals:**
  - Start with about 20 real queries; early effect sizes were large.
  - One LLM-judge call with a rubric (factual accuracy, citation accuracy, completeness, source quality, tool efficiency) outputs a 0.0–1.0 score and pass/fail.
  - Human testers caught a preference for SEO content farms.
  - For stateful agents, judge the end state.
- **Operations:**
  - Checkpoints and retry logic resume from the point of failure.
  - Rainbow deployments shift traffic gradually so running agents aren't broken.
  - Monitoring looks at decision and interaction patterns without reading conversations.
  - The lead saves its plan to external memory because context over 200,000 tokens is truncated (as of Jun 2025).
- **Bottleneck:** the lead runs subagents synchronously. Asynchronous execution would add coordination, state-consistency and error-propagation problems.
- **Artifacts:** subagents write outputs to storage and pass lightweight references back.
- **Other lessons:**
  - Give subagents detailed task descriptions (objective, format, tools, boundaries).
  - Search broad, then narrow.
  - Interleaved thinking after tool results.

Useful for chapter(s): multi-agent orchestration, cost/latency, evaluation, production operations.

### [cognition] Don't Build Multi-Agents. Walden Yan (Cognition), 2025
URL: https://cognition.com/blog/dont-build-multi-agents (redirected from cognition.ai)
Date accessed: 2026-12-11. Published 12 Jun 2025.

Claims:
- **Principle 1:** "Share context, and share full agent traces, not just individual messages."
- **Principle 2:** "Actions carry implicit decisions, and conflicting decisions carry bad results."
- **Flappy Bird example:**
  - One subagent built a Super Mario-style background.
  - Another built a bird that didn't fit the game.
  - The merger had to reconcile incompatible pieces.
  - Copying the original task to each subagent isn't enough, because multi-turn context shapes the task's meaning.
- **Recommended default:** a single-threaded linear agent. Its limit is context overflow on very large tasks.
- **Long tasks:** a dedicated LLM, possibly a fine-tuned smaller model, compresses history into key details, events and decisions. It is hard to get right.
- **Claude Code subagents (as of Jun 2025):**
  - They don't run in parallel with the main agent.
  - They mostly answer narrow questions rather than write code.
  - Their value is keeping investigation out of the main history.
- **Edit-apply models (2024):** a large model described the edit and a small model rewrote the file. This was fragile; today one model usually does both.

Useful for chapter(s): multi-agent orchestration (the counter-argument), context engineering.

### [lg-persist] Persistence / Durability. LangGraph docs
URLs:
- https://docs.langchain.com/oss/python/langgraph/durable-execution (served the "Persistence" page when fetched)
- https://reference.langchain.com/python/langgraph/types/Durability

Date accessed: 2026-12-11. Undated docs.

Claims:
- **Persistence:** keeps information beyond a single graph run, so an agent can resume after interruption, recover from failure, or remember across interactions.
- **Checkpointers:**
  - Save a thread's graph state as checkpoints.
  - Used for conversation continuity, human-in-the-loop, time travel and fault tolerance.
  - Need the graph compiled with a checkpointer and a `thread_id` in the config.
- **Stores:** hold cross-thread, application-defined long-term data.
- **Production notes:**
  - In-memory savers lose checkpoints on restart; use PostgresSaver or SqliteSaver.
  - Keep thread_id under 255 characters with PostgresSaver.
  - Prune checkpoints on long threads.
  - A parent graph may not immediately see a subgraph's state changes.
- **Durability type:** `Literal['sync','async','exit']`.
  - exit: persisted only when the graph exits.
  - async: persisted asynchronously while the next step runs.
  - sync: persisted synchronously before the next step starts.
- **NOT READ on an official page:** idempotency/determinism guidance for tasks and the default mode. Search snippets disagreed on the default; do not use.

Useful for chapter(s): production operations (durable execution, checkpoint/resume), human-in-the-loop.

### Engineering posts: safety and prompt injection

### [trifecta] The lethal trifecta for AI agents. Simon Willison, 2025
URL: https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/
Date accessed: 2026-12-11. Published 16 Jun 2025.

Claims:
- **The trifecta:** high risk when an agent has all three of:
  1. Access to private data.
  2. Exposure to untrusted content.
  3. Ability to communicate externally, which enables exfiltration.
- **Users:** the only reliable protection is to avoid the combination entirely.
- **Developers:** use design patterns that constrain the agent after it has read untrusted input. CaMeL is cited.
- **Guardrails:** products that claim to catch "95% of attacks" are insufficient, because 95% is a failing grade in web security.
- **MCP:** mix-and-match tools easily combine all three legs. Any tool that makes HTTP requests, loads images or emits links can exfiltrate data.
- **GitHub MCP exploit:** a single tool covered all three legs (public issues, private repos, PR creation).
- **Products listed with reported exploits:**
  - Microsoft 365 Copilot.
  - The GitHub MCP server.
  - GitLab Duo.
  - ChatGPT and Operator.
  - Google Bard, NotebookLM and AI Studio.
  - Amazon Q.
  - Slack.
  - Mistral Le Chat.
  - Grok.
  - Claude iOS.

Useful for chapter(s): safety/permissions, tool design.

### [dualllm] The Dual LLM pattern for building AI assistants that can resist prompt injection. Simon Willison, 2023
URL: https://simonwillison.net/2023/Apr/25/dual-llm-pattern/
Date accessed: 2026-12-11. Published 25 Apr 2023; updated 11 Apr 2025 to point to CaMeL.

Claims:
- **Privileged LLM:** trusted input and tool access.
- **Quarantined LLM:** handles untrusted content, has no tools, and is assumed compromisable.
- **Controller:** plain software, not an LLM. It stores results as symbolic variables ($VAR1…) and passes them between the two LLMs. The privileged LLM sees only variable names.
- **Protects against:** confused-deputy tool misuse, and exfiltration (through restricted links, images and APIs).
- **Limits:**
  - Social engineering of the user (pasting untrusted text, copying out obfuscated data).
  - Implementation errors that leak untrusted text.
  - Chained quarantined output must never reach the privileged LLM unfiltered.
  - The author calls it "pretty bad", i.e. not fully reliable.
- The page has no "99%" claim. The 95% claim is in [trifecta].

Useful for chapter(s): safety architecture.

### Cost and latency docs

### [anth-cache] Prompt caching. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/build-with-claude/prompt-caching
Date accessed: 2026-12-11. Undated. First 100k of 157k characters read. All specifics are (as of 2026-12-11).

Claims:
- **What gets cached:**
  - The prefix, in order tools → system → messages, up to the block marked `cache_control`.
  - A hit requires 100% identical segments.
  - Caching doesn't change the output.
- **Breakpoints:**
  - Automatic mode uses one top-level field.
  - Up to 4 explicit breakpoints.
  - Lookback of at most 20 blocks per breakpoint.
- **Lifetime:**
  - 5 minutes by default, refreshed free on each use.
  - A 1-hour TTL is optional.
  - Longer TTL entries must come before shorter ones.
- **Multipliers on base input:**

  | Operation | Multiplier |
  |---|---|
  | 5-minute write | 1.25x |
  | 1-hour write | 2x |
  | Read | 0.1x on most models; 0.05x on Opus 5.5 and Sonnet 5.5; 0.025x on Fable/Mythos 5.1–5.2 |

- **Minimum cacheable length:** 512 to 4,096 tokens depending on the model. Shorter prompts silently don't cache.
- **Invalidation:** changing tool definitions invalidates everything. Changing tool_choice or images invalidates the messages level.

Useful for chapter(s): cost/latency, context engineering.

### [anth-pricing] Pricing. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/about-claude/pricing
Date accessed: 2026-12-11. All prices are (as of 2026-12-11).

Claims:
- **Example per-MTok prices:**

  | Model | Input | 5m write | 1h write | Cache read | Output |
  |---|---|---|---|---|---|
  | Opus 5.5 | $4 | $5 | $8 | $0.20 | $20 |
  | Sonnet 5.5 | $2 | $2.50 | $4 | $0.10 | $10 |
  | Opus 4.5–4.8 | $5 | $6.25 | $10 | $0.50 | $25 |
  | Haiku 4.5 | $1 | $1.25 | $2 | $0.10 | $5 |
  | Haiku 5.5 (≤100k prompt) | $0.10 | $0.125 | $0.20 | $0.01 | $0.50 |

- **Caching break-even:** a 5-minute cache pays off after one read; a 1-hour cache after two reads.
- **Batch API:** 50% off input and output. It stacks with caching.
- **Long context:** for Claude 4.6+ (except Haiku 5.5), the full 1M window is billed at standard rates.
- **Tokenizer:** Claude 4.7+ produces about 30% more tokens for the same text.
- **Tool-use overhead:**
  - A tool-use system prompt of 286–804 tokens depending on model and tool_choice.
  - The bash tool adds 325 tokens; the text editor 974 (4.7+).
  - Browser toolset about 6,600 tokens; computer toolset about 4,500.
- **Server tools:**
  - Web search costs $10 per 1,000 searches.
  - Web fetch has no extra fee. Typical sizes: a 10 kB page is about 2,500 tokens, and a 500 kB PDF about 125,000 tokens.
- **Managed Agents:**
  - Session runtime costs $0.08 per session-hour.
  - Worked example: 50k input + 15k output on Opus 5.5 over 1 hour costs $0.58. With 40k of the input as cache reads it costs $0.428.

Useful for chapter(s): cost/latency, interactive cost figures.

### [oai-cache] Prompt caching. OpenAI API docs
URL: https://developers.openai.com/api/docs/guides/prompt-caching (redirected from platform.openai.com)
Date accessed: 2026-12-11. Undated. All specifics are (as of 2026-12-11).

Claims:
- **Enabled by default.** The cached input rate is "discounted up to 95%". The page gives no latency percentage.
- **Minimum length:** 1,024 visible input tokens for GPT-5.6+. Earlier models vary.
- **Breakpoints:**
  - GPT-5.5 uses implicit breakpoints every 2,048 tokens.
  - GPT-5.6+ allows up to 4 explicit cache writes per request.
  - Earlier models report cached_tokens in multiples of 128.
- **Prefix matching:** the whole prefix must match.
- **`prompt_cache_key`:** helps routing; aim for about 15 requests per minute per key.
- **Retention:**
  - in_memory is about 5–10 minutes idle, up to 1 hour.
  - 24h is typically about 30 minutes, up to 24 hours.
  - GPT-5.6+ TTL is "30m" by default or "12h", with write rates of 1.25x and 2.5x.
- **Structure advice:**
  - Put stable content first and dynamic content (timestamps) last.
  - Append rather than rewrite.
  - Keep tool definitions stable; use allowed_tools to restrict.
  - Compaction and truncation can break prefix reuse.

Useful for chapter(s): cost/latency, context engineering.

### Evaluation practice

### [hamel] Your AI Product Needs Evals. Hamel Husain, 2024
URL: https://hamel.dev/blog/posts/evals/
Date accessed: 2026-12-11. Published 29 Mar 2024.

Claims:
- **Three levels:**
  1. Unit tests/assertions: cheap, run on every change. Rechat has hundreds.
  2. Human and model evaluation on logged traces, run on a cadence.
  3. A/B tests for mature products.
- **Cost ordering:** L3 > L2 > L1.
- **Look at your data:** remove all friction from looking at data, and never stop. Read logs until you stop learning anything new.
- **Case study:** Rechat's assistant "Lucy" plateaued on prompt engineering. The team moved to an eval-driven loop, with traces in LangSmith, a Metabase dashboard and a custom review tool.
- **Aligning the LLM judge:**
  - Check alignment with humans in batches of 25–50 examples and iterate on the judge prompt.
  - The example dataset had about 50% failures.
  - With imbalanced classes, raw agreement misleads; use precision and recall.
- **Synthetic inputs:** e.g. 50 contact-creation instructions per prompt, with listing-finder scenarios of one match, many matches and no match.

Useful for chapter(s): evaluation, operations.

### [anth-evals] Demystifying evals for AI agents. Anthropic, 2026
URL: https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents
Date accessed: 2026-12-11. Published 9 Jan 2026.

Claims:
- **Vocabulary:**
  - Task.
  - Trial.
  - Grader.
  - Transcript/trajectory.
  - Outcome (the final environment state).
  - Evaluation harness.
  - Agent harness/scaffold. Evaluating "an agent" means evaluating the harness and model together.
- **Grader types:**

  | Type | Strengths | Weaknesses |
  |---|---|---|
  | Code-based | Fast, cheap, objective | Brittle |
  | Model-based | Flexible, nuanced | Non-deterministic, costlier, needs calibration |
  | Human | Gold standard | Slow, expensive |

- **pass@k vs pass^k:**
  - pass@k rises with k; pass^k falls.
  - Example: 75% per trial gives pass^3 = (0.75)³ ≈ 42%.
  - They are identical at k=1 and diverge sharply by k=10.
- **Capability vs regression evals:**
  - Capability evals start at a low pass rate.
  - Regression evals sit near 100%.
  - Saturated capability evals graduate into regression suites.
- **Getting started:** "20-50 simple tasks drawn from real failures is a great start." Turn user-reported failures into cases, and test both should-happen and shouldn't-happen behaviour.
- **"Read the transcripts!"**
- **Saturation:** SWE-bench Verified went from about 30% to above 80% in a year (as of Jan 2026).

Useful for chapter(s): evaluation, reliability.

### [huyen-agents] Agents. Chip Huyen, 2025 (adapted from AI Engineering)
URL: https://huyenchip.com/2025/01/07/agents.html
Date accessed: 2026-12-11. Published 7 Jan 2025. Adapted from the Agents section of *AI Engineering* [B1].

Claims:
- **Compounding:** at 95% accuracy per step, accuracy falls to about 60% over 10 steps and to 0.6% over 100 steps.
- **Tool inventories:**
  - Chameleon used 13 tools and improved the best published few-shot result on ScienceQA by 11.37% and TabMWP by 17% (as of 2023, as reported in a 2025 post).
  - Toolformer: 5 tools.
  - Gorilla: selection among 1,645 APIs.
- **Function-calling modes:** `required`, `none` and `auto`. Generated parameters can be hallucinated.
- **Reflection:** adds latency and cost.
- **Planning failures:**
  - e.g. assigning only 40 of 50 people to rooms while claiming success.
  - Violating a $5,000 budget.
- **Efficiency metrics:** average steps per task, cost per task and time per action.
- **Planning evaluation:** from (task, tool inventory) pairs, generate K plans and measure:
  - The share of valid plans.
  - Plans needed to get one valid plan.
  - The share of valid tool calls.
  - Invalid tool calls.
  - Valid tools with invalid parameters.
  - Valid tools with wrong parameter values.

Useful for chapter(s): agent loop, planning, failure modes, evaluation, reliability (p^n).

---

## Part C: Quantitative mechanisms for interactive figures

Formulas marked **(derived)** are my own algebra. Their premises come from the cited sources, but the formula
itself is not printed there. Label them as models, not findings.

1. **Per-step reliability compounding.**
   - Formula: P(task) = p^n, for n independent steps each succeeding with probability p.
   - Sourced anchor: p = 0.95 gives about 60% at n = 10 and 0.6% at n = 100 [huyen-agents].
   - [bea] notes that errors compound in agents.
   - Sliders: p and n.
   - Overlay: the METR logistic success-vs-length curve [metr-blog].
   - Sources: [huyen-agents], [bea], [metr-blog].

2. **pass@k vs pass^k.**
   - Unbiased estimators [taubench]:
     - pass@k = 1 − E[C(n−c,k)/C(n,k)]
     - pass^k = E[C(c,k)/C(n,k)]
   - With a single per-trial success rate p and independence (derived):
     - pass@k = 1 − (1−p)^k
     - pass^k = p^k
   - Sourced anchors:
     - 0.75³ ≈ 42% [anth-evals].
     - gpt-4o retail pass^1 is 61.2 [taubench body]. The abstract separately says retail pass^8 is below 25% without naming the model, and its "fewer than 50%" success figure is a different aggregate from 61.2.
   - Figure: two diverging curves over k, with a toggle for "one success is enough" vs "must be consistent".
   - Sources: [taubench], [anth-evals].

3. **Prompt-cache cost per call.**
   - Formula: cost = P_in·(U + w·W + r·R) + P_out·O, where:
     - U = uncached input tokens.
     - W = tokens written to cache.
     - R = tokens read from cache.
     - w = 1.25 for a 5-minute TTL or 2 for 1 hour (Anthropic). OpenAI GPT-5.6+ uses 1.25 or 2.5.
     - r = 0.1, 0.05 or 0.025 depending on the model, or up to 95% off on OpenAI.
   - Keep w and r as parameters, not hard-coded values.
   - Break-even: one read for the 5-minute TTL, two for the 1-hour TTL [anth-pricing].
   - Worked example to reproduce: $0.58 → $0.428 [anth-pricing]. Both totals include $0.08 of Managed Agents session runtime, which the formula omits; add a runtime term if used.
   - Manus anchor: 10x cheaper cached input and a 100:1 input:output ratio [manus].
   - Sources: [anth-cache], [anth-pricing], [oai-cache], [manus].

4. **Context growth per turn, and compaction (derived).**
   - Without compaction: context at turn t is C_t = S + t·Δ, where S is the static prefix and Δ the tokens added per turn (tool results plus messages).
   - Because every request resends the whole conversation [cc-bp], cumulative input over T turns is Σ C_t = T·S + Δ·T(T+1)/2. Cost grows quadratically in T.
   - With compaction at limit L down to a summary of size s, the curve becomes a sawtooth: after each compaction C resets to S + s.
   - Combine with mechanism 3: cached prefix tokens are billed at r.
   - Sources (premises):
     - [cc-bp]: whole-conversation resend.
     - [ctxeng] and [cc-how]: compaction, tool-result clearing, 5 most recent files kept.
     - [manus]: about 50 tool calls per task, append-only.
     - [anth-mars]: context over 200k truncated (as of Jun 2025). CONFLICT: [cc-bp] says 1M on most current models (as of 2026-12).

5. **Parallel fan-out: tokens vs wall-clock (derived).**
   - Tokens: tokens_total ≈ T_lead + Σ_i T_i.
   - Wall-clock in parallel: T_lead + max_i(t_i) + synthesis.
   - Wall-clock sequentially: T_lead + Σ_i t_i.
   - Returned context per subagent: 1,000–2,000 tokens [ctxeng].
   - Sourced anchors [anth-mars]:
     - Multi-agent uses about 15x the tokens of chat; a single agent about 4x.
     - 3–5 parallel subagents, each running 3+ parallel tools.
     - Up to 90% time reduction.
     - Synchronous lead bottleneck.
   - Counterweight [cognition]: conflicting implicit decisions in parallel work.
   - Sources: [anth-mars], [ctxeng], [cognition], [cc-bp].

6. **Eval sample size vs confidence-interval width.**
   - Formulas:
     - SE = √(p(1−p)/n).
     - 95% CI half-width = 1.96·SE.
     - Minimum detectable effect for paired comparisons via n = (z_{α/2}+z_β)²·(ω² + σ²/K terms)/δ².
   - Sourced anchors [errorbars]:
     - n ≈ 969 for δ = 3 points.
     - With n = 198, MDE goes from 13.2% to 7.5% as K goes from 1 to 10.
     - Clustering can make naive SEs about 3x too small.
     - Pairing at correlation 0.5 cuts variance from 1/6 to 1/9.
   - Derived illustration: p = 0.5 and n = 20 gives a half-width ≈ ±22 points. That is why 20–50-task starter sets [anth-evals] and about 20 queries [anth-mars] only detect large effects.
   - Sources: [errorbars], [anth-evals], [anth-mars], [hamel].

7. **METR time-horizon doubling.**
   - Formula: H(t) = H₀·2^((t − t₀)/D).
   - Choices for D:
     - About 7 months since 2019 [mlh], [metr-blog].
     - 196.5 days overall, 130.8 days post-2023, or 88.6 days since 2024, from TH1.1 [metr-th11].
     - Under 3 months on SWE-bench Verified [metr-blog].
   - Anchors:
     - Claude 3.7 Sonnet at about 50 minutes [mlh] or about 1 hour [metr-blog].
     - Claude Opus 4.5 at 320 minutes [170, 729] [metr-th11].
   - Show the CI band.
   - Ceiling: measurements above 16 hours are unreliable [metr-page].
   - Sources: [mlh], [metr-blog], [metr-th11], [metr-page].

8. **Voting / self-consistency accuracy (derived).**
   - Formula: P(majority correct) = Σ_{j>k/2} C(k,j)·p^j·(1−p)^{k−j}, for k samples with per-sample accuracy p, binary answers and independence.
   - Show cost rising as k× tokens.
   - Assumption, not a sourced claim: real gains are likely smaller than the formula predicts because samples are correlated.
   - Anchor: +17.9% on GSM8K [sc].
   - Pattern names: "voting" in [bea], debate in [debate].
   - Sources: [sc], [bea], [debate].

9. **Guardrail catch-rate vs repeated attacks (derived).**
   - Formula: P(at least one success in n attempts) = 1 − c^n, where c is the per-attempt catch rate.
   - Anchor: at c = 0.95, the 95% figure Willison calls a failing grade, n = 20 attempts gives ≈ 64% (derived).
   - Contrast with architectural defences that don't depend on c:
     - Remove one leg of the trifecta [trifecta].
     - CaMeL: provable security at 77% utility against 84% undefended [camel].
   - Sources: [trifecta], [camel], [dualllm], [oai-guide].

10. **Attention cost and context rot.**
    - Formula: [ctxeng] states n² pairwise relationships. The exact count n(n−1)/2 is derived.
    - Combine with position sensitivity (start/end better than middle [lim]) and recitation via todo.md [manus].
    - Qualitative curve only: neither source gives a numeric decay rate.
    - Sources: [ctxeng], [lim], [manus].

11. **Token budget explains performance.**
    - Anchors [anth-mars]:
      - 80% of BrowseComp variance is explained by tokens alone; 95% by tokens, tool calls and model.
      - A better model beat a 2x token budget.
    - Figure: a stacked bar of explained variance next to the cost multipliers 1x (chat), 4x (agent) and 15x (multi-agent).
    - Sources: [anth-mars].

12. **Tool-output token budgets.**
    - Response-size anchors:
      - 206 vs 72 tokens for detailed vs concise responses [tools].
      - 25,000-token default cap [tools].
      - Web page ≈ 2,500 tokens; PDF ≈ 125,000 tokens [anth-pricing].
    - Fixed overheads [anth-pricing]:
      - Tool-use system prompt of 286–804 tokens.
      - Browser toolset ≈ 6,600 tokens.
    - Figure: how many tool results fit before compaction triggers. Combine with mechanism 4.
    - Sources: [tools], [anth-pricing], [cc-how].

---

## Source count and access notes

- **Part B entries:** 50.
  - Papers and benchmark or research posts: 27. This counts the METR blog, TH1.1 and tracker page and the SWE-bench Verified post.
  - Engineering posts and docs: 23.
- **Part A:** 5 books evaluated.
- **Could not open, or opened only partially:**
  - Springer page for Gulli, *Agentic Design Patterns*: auth redirect. Search snippets only.
  - O'Reilly pages for Albada and for Koenigstein: HTTP 403. The UPenn catalog was used for Albada; snippets only for Koenigstein.
  - OpenAI practical guide PDF: WebFetch could not parse it. The PDF was read via pdftotext from the saved file; no publication date was found.
  - LangGraph "durable-execution" URL: served the Persistence page. The durability modes came from the API reference. Official idempotency guidance was not read.
  - The old Anthropic Claude Code best-practices post now redirects to code.claude.com/docs/en/best-practices. The old post's content ("think/ultrathink", explore-plan-code-commit) was NOT read and must not be cited.
  - Partially read: τ-bench HTML (first 100k of 178k characters) and Anthropic prompt-caching docs (first 100k of 157k).
  - METR tracker page: per-model values (YAML) were not read.
  - Most arXiv entries: abstract only.

### [oai-tokens] What are tokens and how to count them. OpenAI Help Center
URL: https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them
Date accessed: 2026-12-16.

Claims:
- For English text, 1 token is roughly 4 characters, or about three-quarters of a word; 100 tokens ≈ 75 words. The page calls these rough estimates, not exact counts.

### [anth-tooluse] Tool use overview. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
Date accessed: 2026-12-16.

Claims:
- Each tool is passed with a name, a description and an `input_schema` (an object with `type`, `properties`, `required`). The model picks a tool from the user's request and the tool's description.
- When it wants a tool, the response has `stop_reason: "tool_use"` and one or more `tool_use` blocks.
- Client tools run in your application. Your code runs the operation and sends back a `tool_result` block (with the `tool_use_id`) in a `user` message, then calls the API again.

### [anth-messages] Working with messages. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/build-with-claude/working-with-messages
Date accessed: 2026-12-16.

Claims:
- By default the Messages API is stateless: you send the full conversation history with each request.
- Messages carry the roles `user` and `assistant`; the system prompt goes in a top-level `system` field.

### [anth-ctxwin] Context windows. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/build-with-claude/context-windows
Date accessed: 2026-12-16.

Claims:
- The context window is all the text a model can reference when generating a response, including the response itself: input and output both count.
- Most current Claude models have a 1M-token window; others have 200k (as of 2026-12-16).

### [anth-structured] Structured outputs. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/build-with-claude/structured-outputs (with its `/schema-rules` and `/troubleshooting` pages)
Date accessed: 2026-12-23.

Claims:
- Two features: JSON outputs (`output_config.format`) and strict tool use (`strict: true`), which validates tool names and inputs.
- A refusal or the token limit can end a response early, so the output may not match the schema. Parse only when `stop_reason` is `end_turn`.
- `minimum`, `maximum` and `multipleOf` are unsupported. `minLength` and `maxLength` are accepted but not enforced.

### [oai-structured] Structured model outputs. OpenAI API docs
URL: https://developers.openai.com/api/docs/guides/structured-outputs
Date accessed: 2026-12-23.

Claims:
- JSON mode gives valid JSON but does not adhere to a schema; Structured Outputs does.
- Structured Outputs constrains completed, non-refusal output to the supplied JSON Schema.

### [mcp-tools] Tools, Model Context Protocol specification (version 2026-07-28)
URL: https://modelcontextprotocol.io/specification/latest/server/tools
Date accessed: 2026-12-23.

Claims:
- Tool execution errors are reported in the tool result with `isError: true`, separate from JSON-RPC protocol errors.
- Clients should give tool execution errors to the model so it can correct itself.

### [anth-toolresults] Handle tool calls. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls
Date accessed: 2026-12-23.

Claims:
- A failed tool sends back a `tool_result` with `is_error: true`.
- Error messages should say what went wrong and what to try next. The loop should limit retries.

### [aws-retries] Timeouts, retries, and backoff with jitter. Amazon Builders' Library
URL: https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter
Date accessed: 2026-12-23.

Claims:
- Client errors should not be retried with the same request.
- Retries should be capped and spaced out with backoff and jitter.

### [owasp-agent] AI Agent Security Cheat Sheet. OWASP
URL: https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html
Date accessed: 2026-12-23.

Claims (memory section):
- Isolate memory between users and sessions; enforce access control on every read and write against an authenticated principal.
- Set expiration and size limits. Audit contents for sensitive data before saving.

### [ctxretr] Introducing Contextual Retrieval. Anthropic, 2024
URL: https://www.anthropic.com/news/contextual-retrieval
Date accessed: 2026-12-23.

Claims:
- Under 200,000 tokens (about 500 pages), put everything in the prompt.
- Top-20 retrieval failure (1 minus recall@20): 5.7% baseline, 3.7% with contextual embeddings, 2.9% with contextual BM25 as well, 1.9% with reranking.
- Reranked the top 150 down to 20. Tried 5, 10 and 20 passages; 20 did best.
- Contextualising costs about $1.02 per million document tokens, at their stated assumptions.
- BM25 example: a query for "Error code TS-999".

### [rag] Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks. Lewis et al., 2020
URL: https://arxiv.org/abs/2005.11401
Date accessed: 2026-12-23.

Claims:
- Combines a pre-trained sequence model with a dense vector index of Wikipedia.

### [agent-sdk] Building agents with the Claude Agent SDK. Anthropic, 2025
URL: https://claude.com/blog/building-agents-with-the-claude-agent-sdk
Date accessed: 2026-12-23.

Claims:
- Suggests starting with agentic search and adding semantic search only for faster results or more variations.

### [chroma-chunk] Evaluating Chunking Strategies for Retrieval. Chroma, 2024
URL: https://www.trychroma.com/research/evaluating-chunking
Date accessed: 2026-12-23.

Claims:
- Top-5, text-embedding-3-large, token recall: recursive 800/400 85.4, recursive 200/0 88.1, recursive 400/0 89.5, LLM chunker 91.9 (standard deviations near 30).
- Overlap helped TokenText 250 with all-MiniLM-L6-v2 (82.4 against 77.1).

### [beir] BEIR: A Heterogenous Benchmark for Zero-shot Evaluation of Information Retrieval Models. Thakur et al., 2021
URL: https://arxiv.org/abs/2104.08663
Date accessed: 2026-12-23.

Claims:
- 18 datasets. BM25 is a robust baseline; dense models often underperform other approaches zero-shot.

### [rrf] Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods. Cormack, Clarke, Büttcher, 2009
URL: https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf
Date accessed: 2026-12-23.

Claims:
- Scores by 1/(k + rank). k = 60 was near-optimal in pilots, and the choice was not critical.

### [azure-trim] Security filters for trimming results in Azure AI Search. Microsoft
URL: https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search
Date accessed: 2026-12-23.

Claims:
- The filter is an ordinary query filter; there is no authentication through it, and the application must apply it to every query.

### [pgvector] pgvector README, version 0.8.1
URL: https://github.com/pgvector/pgvector/blob/v0.8.1/README.md
Date accessed: 2026-12-23.

Claims:
- With approximate indexes, filtering happens after the index scan: at 10% matching and ef_search 40, about 4 rows remain. Iterative scans (0.8.0 on) keep scanning.

### [rag-fusion] RAG-Fusion: a New Take on Retrieval-Augmented Generation. Rackauckas, 2024
URL: https://arxiv.org/abs/2402.03367
Date accessed: 2026-12-23.

Claims:
- Generates several queries and joins results with reciprocal rank fusion.

### [self-rag] Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection. Asai et al., 2023
URL: https://arxiv.org/abs/2310.11511
Date accessed: 2026-12-23.

Claims:
- A model trained to retrieve on demand and to reflect on passages and its own output.

### [crag] Corrective Retrieval Augmented Generation. Yan et al., 2024
URL: https://arxiv.org/abs/2401.15884
Date accessed: 2026-12-23.

Claims:
- A lightweight evaluator scores retrieval; weak results trigger other actions, including web search.

### [graphrag] From Local to Global: A Graph RAG Approach to Query-Focused Summarization. Edge et al., 2024
URL: https://arxiv.org/abs/2404.16130
Date accessed: 2026-12-23.

Claims:
- For global questions over a whole corpus. Builds an entity graph and community summaries ahead of time.

### [ircot] Interleaving Retrieval with Chain-of-Thought Reasoning for Knowledge-Intensive Multi-Step Questions. Trivedi et al., 2022
URL: https://arxiv.org/abs/2212.10509
Date accessed: 2026-12-23.

Claims:
- Each reasoning step guides the next retrieval. Retrieval improved by up to 21 points, QA by up to 15 (GPT-3, four datasets).

### [ragas] RAGAS: Automated Evaluation of Retrieval Augmented Generation. Es et al., 2023
URL: https://arxiv.org/abs/2309.15217
Date accessed: 2026-12-23.

Claims:
- Reference-free metrics for faithful use of passages and for retrieval of relevant, focused context.

### [anth-citations] Citations. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/build-with-claude/citations
Date accessed: 2026-12-23.

Claims:
- Citations are guaranteed to contain valid pointers to the provided documents.

### [oai-sycophancy] Expanding on what we missed with sycophancy. OpenAI, 2025
URL: https://openai.com/index/expanding-on-sycophancy/
Date accessed: 2026-12-23.

Claims:
- Offline evals and A/B tests looked good; some expert testers felt the model was slightly off. Rolled out from April 24, rollback from April 28, taking about 24 hours. "This was the wrong call."

### [anth-postmortem] A postmortem of three recent issues. Anthropic, 2025
URL: https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues
Date accessed: 2026-12-23.

Claims:
- Misrouting affected about 0.8% of Sonnet 4 requests at first and 16% at the worst hour. Evals did not capture what users reported. Evals now also run continuously on production systems.

### [otel-genai] Semantic conventions for generative AI, version 1.38.0. OpenTelemetry
URL: https://github.com/open-telemetry/semantic-conventions/tree/v1.38.0/docs/gen-ai
Date accessed: 2026-12-23.

Claims:
- Operations include chat, invoke_agent and execute_tool. Status: Development. Input and output attributes are likely to contain sensitive information. The conventions have since moved to their own repository.

### [otel-sampling] Sampling. OpenTelemetry docs
URL: https://opentelemetry.io/docs/concepts/sampling/
Date accessed: 2026-12-23.

Claims:
- Tail sampling decides after seeing the trace, so it can always keep errors, slow traces or traces from a new release.

### [owasp-logging] Logging Cheat Sheet. OWASP
URL: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
Date accessed: 2026-12-23.

Claims:
- Keep out: passwords, access tokens, session ids, encryption keys, card and bank data, sensitive personal data.

### [lg-replay] Use time-travel. LangGraph docs
URL: https://docs.langchain.com/oss/python/langgraph/use-time-travel
Date accessed: 2026-12-23.

Claims:
- Nodes before the checkpoint are not re-executed; nodes after it are, including model calls.

### [lean-5whys] 5 Whys. Lean Enterprise Institute
URL: https://www.lean.org/lexicon-terms/5-whys/
Date accessed: 2026-12-23.

Claims:
- Ask why repeatedly to reach the root cause. The number five is not the point.

### [anth-deprecations] Model deprecations. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/about-claude/model-deprecations
Date accessed: 2026-12-23.

Claims:
- At least 60 days' notice before a publicly released model is retired; requests to retired models fail.

### [sre-canary] Canarying Releases. Google SRE Workbook
URL: https://sre.google/workbook/canarying-releases/
Date accessed: 2026-12-23.

Claims:
- A 20% error rate on a 5% canary gives 1% overall. Compare the canary with the control, not the total. Run one canary at a time.

### [sre-slo] Service Level Objectives. Google SRE Book
URL: https://sre.google/sre-book/service-level-objectives/
Date accessed: 2026-12-23.

Claims:
- Averages obscure a long tail of slow requests; use distributions and percentiles.

### [sre-overload] Handling Overload. Google SRE Book
URL: https://sre.google/sre-book/handling-overload/
Date accessed: 2026-12-23.

Claims:
- Up to three attempts per request, and a per-client retry ratio below 10%, which brings growth down from about 3x to 1.1x.

### [anth-errors] Errors. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/api/errors
Date accessed: 2026-12-23.

Claims:
- 429 is a rate limit; 529 means the API is temporarily overloaded. The SDK retries up to two times, three attempts in all.

### [anth-ratelimits] Rate limits. Anthropic Claude Platform docs
URL: https://platform.claude.com/docs/en/api/rate-limits
Date accessed: 2026-12-23.

Claims:
- A retry-after header gives the seconds to wait. By default, cache reads do not count towards input tokens per minute.

### [nng-times] Response Times: The 3 Important Limits. Nielsen Norman Group
URL: https://www.nngroup.com/articles/response-times-3-important-limits/
Date accessed: 2026-12-23.

Claims:
- 0.1 s feels instant, 1 s keeps the flow of thought, 10 s is the limit of attention; beyond that, show progress.
