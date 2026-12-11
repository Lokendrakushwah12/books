import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-the-numbers": {
      attempt: "On BrowseComp, Anthropic looked at what explains differences in a research agent's performance. What explained the largest share by itself?",
      attemptOptions: [
        { t: "How many tokens the agent used", ok: true, why: "Token usage alone explained 80% of the variance." },
        { t: "Which model ran the agent", ok: false, why: "Model choice adds to the picture, but tokens alone explained 80%." },
        { t: "How many tool calls it made", ok: false, why: "Tool calls, tokens and model together explained 95%; tokens alone already 80%." },
        { t: "How carefully the system prompt was worded", ok: false, why: "Prompt wording isn't one of the measured factors; token usage dominated." },
        { t: "Whether it used multiple agents at all", ok: false, why: "Multi-agent mostly helps by spending more tokens; tokens are the underlying factor." },
      ],
      recall: [
        {
          id: "ag.res.reqs",
          q: "Which requirements does the chapter pin down for a research agent? (select all that apply)",
          a: "A structured report where every claim links to a source; read-only, which removes most of the safety surface; minutes of latency, with a budget; and effort that scales with the question.",
          points: ["Cited report; an unsourced claim is a defect", "Read-only", "Minutes, with a budget", "Effort scales with the question"],
          options: [
            { t: "A report in which a claim without a source is a defect", ok: true },
            { t: "Read-only: it searches and reads, never posts, emails or buys", ok: true },
            { t: "Answers in seconds, like a chat turn", ok: false, why: "Users accept minutes for depth, though not an open-ended wait, so set a budget." },
            { t: "The same effort on every question, for predictable cost", ok: false, why: "A fact lookup and a market survey need very different amounts of work." },
            { t: "Latency in minutes, but within a set budget", ok: true },
          ],
        },
        {
          id: "ag.res.tokens",
          q: "Compared with a chat turn, roughly how many tokens do a single research agent and a multi-agent system use (as of Jun 2025)?",
          a: "About 4x for one agent and about 15x for a multi-agent system.",
          points: ["About 4x for a single agent", "About 15x for multi-agent"],
          options: [
            { t: "About 4x for one agent, about 15x for multi-agent", ok: true },
            { t: "About 15x for one agent, about 4x for multi-agent", ok: false, why: "Reversed: splitting work across agents spends more tokens, not fewer." },
            { t: "About 2x for one agent, about 4x for multi-agent", ok: false, why: "Too low: a single agent already uses about 4x." },
            { t: "About the same for both, since the work is the same", ok: false, why: "Each worker reads in its own context, so multi-agent spends far more." },
          ],
        },
        {
          id: "ag.res.pdf",
          q: "Thirty fetched 10 kB web pages or one 500 kB PDF: which puts more raw text into context?",
          a: "The PDF. A 10 kB page is about 2,500 tokens, so thirty pages are about 75,000; a 500 kB PDF is about 125,000 tokens on its own.",
          points: ["10 kB page ≈ 2,500 tokens", "30 pages ≈ 75,000 tokens", "500 kB PDF ≈ 125,000 tokens"],
          options: [
            { t: "The thirty pages, about 750,000 tokens against 125,000", ok: false, why: "A 10 kB page is about 2,500 tokens, so thirty is about 75,000, not 750,000." },
            { t: "About the same, since both total roughly 300 kB", ok: false, why: "Thirty 10 kB pages are 300 kB; the PDF is 500 kB, about 125,000 tokens." },
            { t: "The PDF, about 125,000 tokens against about 75,000", ok: true },
            { t: "The pages, since each fetch adds a fixed overhead", ok: false, why: "The size of the text dominates; one careless PDF costs more than all thirty pages." },
          ],
        },
      ],
    },
    "the-loop-and-the-tools": {
      attempt: "A research agent starts a new question. What should its first searches look like?",
      attemptOptions: [
        { t: "Short, general queries first, then specific ones", ok: true, why: "Broad queries map the territory, then narrow; a specific first query often returns little and teaches nothing." },
        { t: "The most specific query possible, to get straight to the answer", ok: false, why: "That tends to return little and teaches the agent nothing about what exists." },
        { t: "Every planned query at once, then read all the results", ok: false, why: "The model should think after each result about what it learned and what's missing." },
        { t: "The user's question pasted in verbatim, then refine from there", ok: false, why: "Long, specific queries come later; start short and general." },
      ],
      recall: [
        {
          id: "ag.res.toolshape",
          q: "Which describe the research agent's tools as the chapter designs them? (select all that apply)",
          a: "web_search returns titles, URLs and short snippets, never full pages; fetch returns cleaned, truncated main text with the URL echoed back; tools can offer a concise and a detailed format (72 against 206 tokens in Anthropic's example).",
          points: ["Search returns snippets, never pages", "Fetch: cleaned, truncated, URL echoed", "Offer concise and detailed formats"],
          options: [
            { t: "Search returns titles, URLs and snippets, never full pages", ok: true },
            { t: "Fetch returns raw HTML so no detail is lost", ok: false, why: "Fetch returns cleaned main text, truncated to a token limit." },
            { t: "Fetch truncates the text and echoes the URL back", ok: true },
            { t: "Search should return full pages so the agent needn't fetch", ok: false, why: "Each tool returns the smallest useful thing; opening everything defeats the point." },
            { t: "Offer a concise and a detailed response format", ok: true, why: "In Anthropic's example the concise one took 72 tokens against 206." },
          ],
        },
        {
          id: "ag.res.scaling",
          q: "Under Anthropic's scaling rule, how much effort goes into a direct comparison question?",
          a: "2 to 4 subagents with 10 to 15 calls each. Fact-finding gets 1 agent and 3 to 10 calls; complex research gets more than 10 subagents.",
          points: ["Fact-finding: 1 agent, 3–10 calls", "Comparison: 2–4 subagents, 10–15 calls each", "Complex: more than 10 subagents"],
          options: [
            { t: "1 agent with 3 to 10 tool calls", ok: false, why: "That's the rule for fact-finding." },
            { t: "2 to 4 subagents with 10 to 15 calls each", ok: true },
            { t: "More than 10 subagents", ok: false, why: "That's reserved for complex research." },
            { t: "Whatever the model judges best in the moment", ok: false, why: "Effort has to be told, not inferred; early versions spawned 50 subagents for simple queries." },
          ],
        },
        {
          id: "ag.res.cap",
          q: "The scaling rule is already in the prompt. Why also add a hard cap in code?",
          a: "The prompt sets intent; the cap guarantees a ceiling on spend. Early versions of Anthropic's system spawned 50 subagents for simple queries.",
          points: ["Prompt sets intent", "Code guarantees a ceiling", "Early versions spawned 50 subagents on simple queries"],
          options: [
            { t: "The prompt sets intent; only code guarantees a ceiling", ok: true },
            { t: "Caps make the model plan better because it knows the limit", ok: false, why: "The cap is a guarantee on cost, not a planning aid." },
            { t: "It's redundant; a clear prompt rule is enough on its own", ok: false, why: "Prompts are followed most of the time; the cap holds every time." },
            { t: "Providers reject requests above a fixed number of tool calls", ok: false, why: "The cap is your own spend control, not a provider limit." },
          ],
        },
      ],
    },
    "context-and-memory": {
      attempt: "A worker has read a page and pulled out the useful facts. What should stay in its context about that page?",
      attemptOptions: [
        { t: "The facts and URL, since the page can be refetched", ok: true, why: "Keep references, not pages." },
        { t: "The whole page, in case a later step needs it", ok: false, why: "The content can always be fetched again, so the reference is enough." },
        { t: "A model summary of the page, without the URL", ok: false, why: "Without the URL the claim can't be cited or re-checked." },
        { t: "Nothing; the facts go straight into the final report", ok: false, why: "The report writer needs the reference to cite and check the claim." },
      ],
      recall: [
        {
          id: "ag.res.layers",
          q: "Which pairings of context and contents match the chapter? (select all that apply)",
          a: "A worker holds raw search results and page text for one sub-question. The lead holds the plan, worker summaries and the source list for the whole task. Storage holds full findings, fetched text and the plan beyond the task.",
          points: ["Worker: raw text, one sub-question", "Lead: plan, summaries, sources, whole task", "Storage: full findings and plan, beyond the task"],
          options: [
            { t: "Worker: raw results and page text, for one sub-question", ok: true },
            { t: "Lead: full fetched page text, so it can write the report", ok: false, why: "The lead sees summaries; the writer pulls full text from storage only for claims it cites." },
            { t: "Lead: the plan, worker summaries and source list, for the whole task", ok: true },
            { t: "Storage: full findings, fetched text and the plan, beyond the task", ok: true },
            { t: "Worker: kept alive for the whole task to answer follow-ups", ok: false, why: "A worker context is disposable: it lives for one sub-question." },
          ],
        },
        {
          id: "ag.res.plan",
          q: "Windows are now around 1M tokens. Why does the lead still save its research plan to external memory?",
          a: "Compaction can drop the plan, and a file cannot. Anthropic first did it because contexts beyond 200,000 tokens were truncated in their system.",
          points: ["Compaction can drop the plan", "A file can't", "Originally because of 200,000-token truncation"],
          options: [
            { t: "Compaction can drop the plan; a file can't", ok: true },
            { t: "It no longer needs to; that was only for 200,000-token windows", ok: false, why: "The reason still holds: compaction can lose the plan." },
            { t: "So workers can edit the plan directly", ok: false, why: "Workers get briefs from the lead; the file protects the plan from compaction." },
            { t: "To cut cost, since stored text isn't billed", ok: false, why: "The reason is durability, not billing." },
          ],
        },
        {
          id: "ag.res.edges",
          q: "Where should the question and open sub-questions sit in a long research context?",
          a: "At the edges: the question and plan near the top, and the open sub-questions restated near the end before each synthesis step. Models use the start and end of long input better than the middle.",
          points: ["Models use start and end best", "Question and plan at the top", "Restate open sub-questions near the end"],
          options: [
            { t: "In the middle, surrounded by the evidence they relate to", ok: false, why: "The middle is where models use information least." },
            { t: "Once at the top; repeating them wastes tokens", ok: false, why: "Restating near the end before synthesis is the point, like Manus rewriting its todo list." },
            { t: "At the top, and restated near the end before synthesis", ok: true },
            { t: "Only at the end, where the newest tokens get most attention", ok: false, why: "Both edges matter; the plan belongs near the top too." },
          ],
        },
      ],
    },
    "deep-dive-the-lead-and-its-workers": {
      attempt: "Multi-agent setups are risky for a coding agent. Why do they win clearly for research? (select all that apply)",
      attemptOptions: [
        { t: "The work splits into sub-questions that share no decisions", ok: true, why: "Deletes in database A and deletes in database B are independent." },
        { t: "Workers only read, so they can't make clashing changes", ok: true, why: "Cognition's warning mostly applies to agents that build things." },
        { t: "Breadth is the bottleneck, so parallel token spend buys quality", ok: true, why: "If tokens explain most of the variance, spending them in parallel helps without waiting." },
        { t: "It uses fewer tokens than one agent doing the same reading", ok: false, why: "It uses more: roughly 15x a chat turn against about 4x for one agent." },
        { t: "Workers can coordinate freely mid-task to avoid overlap", ok: false, why: "Overlap is avoided by precise briefs, and the lead starts synchronous, not chatty." },
      ],
      recall: [
        {
          id: "ag.res.shape",
          q: "Which numbers describe the orchestrator-workers shape in the chapter? (select all that apply)",
          a: "The lead spawns 3 to 5 subagents in parallel, each running 3 or more tool calls in parallel, which cut research time by up to 90% on complex queries. Each worker hands back a condensed summary of 1,000 to 2,000 tokens.",
          points: ["3–5 subagents in parallel", "3+ parallel tool calls each", "Up to 90% less research time", "1,000–2,000-token summaries"],
          options: [
            { t: "The lead spawns 3 to 5 subagents in parallel", ok: true },
            { t: "Each worker hands back its full context to the lead", ok: false, why: "It hands back a condensed summary of 1,000 to 2,000 tokens." },
            { t: "Research time fell by up to 90% on complex queries", ok: true },
            { t: "Workers summarise in 1,000 to 2,000 tokens", ok: true },
            { t: "Workers make one tool call at a time to keep order", ok: false, why: "Each worker runs 3 or more tool calls in parallel." },
          ],
        },
        {
          id: "ag.res.brief",
          q: "What should the lead's brief to each worker contain? (select all that apply)",
          a: "Write it like a ticket: the objective, the expected output format, which tools and sources to use, and where its scope ends. The brief is the whole of the worker's context.",
          points: ["Objective", "Output format", "Tools and sources", "Where scope ends"],
          options: [
            { t: "The objective", ok: true },
            { t: "The expected output format", ok: true },
            { t: "Just the topic, like 'research database A'", ok: false, why: "Vague briefs produce overlap and gaps between workers." },
            { t: "Which tools and sources to use, and where its scope ends", ok: true },
            { t: "The lead's full history, so the worker has every detail", ok: false, why: "Each worker should start with a clean, focused context." },
          ],
        },
        {
          id: "ag.res.sync",
          q: "When should the lead move from synchronous rounds to asynchronous workers?",
          a: "Only when latency, not quality, is the complaint. Async workers cost coordination, state consistency and errors that spread between agents.",
          points: ["Start synchronous", "Async only when latency is the problem", "Async costs coordination, consistency, error spread"],
          options: [
            { t: "From the start, since waiting on the slowest worker is pure waste", ok: false, why: "Async brings coordination, state consistency and spreading errors; pay that only when needed." },
            { t: "Once quality stops improving with more workers", ok: false, why: "Async addresses latency, not quality." },
            { t: "Only when latency, not quality, is the complaint", ok: true },
            { t: "Never; Anthropic found synchronous rounds strictly better", ok: false, why: "They name synchronous execution as their bottleneck, just one with costly fixes." },
          ],
        },
      ],
    },
    "deep-dive-sources-citations-and-untrusted-pages": {
      attempt: "The writer composes the report freely, then attaches links. Over time the links stop supporting the claims. What's the fix?",
      attemptOptions: [
        { t: "A separate pass matching each claim to a stored passage", ok: true, why: "Claims with no supporting passage are dropped or flagged." },
        { t: "Ask the writer model to be more careful about its citations", ok: false, why: "Free composition with links attached afterwards is what causes the drift." },
        { t: "Cite only the top search result for each claim", ok: false, why: "Being the top result doesn't mean it supports the claim." },
        { t: "Check that every link still loads", ok: false, why: "A working link can still fail to support the claim." },
      ],
      recall: [
        {
          id: "ag.res.farms",
          q: "Anthropic's system preferred SEO content farms. Which statements about that failure are true? (select all that apply)",
          a: "Human testers caught it, not the automated grading, because it looks fine to a model. The fix is source preferences in the worker prompt (official docs, primary data, papers) plus a person reading reports regularly.",
          points: ["Found by people, not the rubric", "Encode source preferences in worker prompts", "Have a person read reports regularly"],
          options: [
            { t: "Human testers caught it, not the automated grading", ok: true },
            { t: "The citation-accuracy rubric item caught it automatically", ok: false, why: "It was found by people; the failure looks fine to a model." },
            { t: "Encode source preferences such as official docs and papers in the worker prompt", ok: true },
            { t: "Have a person read reports regularly", ok: true },
            { t: "Blocking any domain with ads removes the problem", ok: false, why: "The chapter's fix is stated source preferences plus human reading, not an ad filter." },
          ],
        },
        {
          id: "ag.res.trifecta",
          q: "Fetched pages can carry injected instructions. How does the design keep a trifecta leg missing? (select all that apply)",
          a: "Workers that read the open web get no private tools; internal-document search runs in separate workers that never fetch URLs; the report renders links as plain text or only to fetched domains. A guardrail that catches 95% is a failing grade.",
          points: ["Open-web workers get no private tools", "Internal search in workers that never fetch", "Links plain or only to fetched domains", "95% is a failing grade"],
          options: [
            { t: "Web-reading workers get no private tools", ok: true },
            { t: "Internal-document search runs in workers that never fetch URLs", ok: true },
            { t: "With no send tool, data has no way out", ok: false, why: "Any tool that makes an HTTP request, or a rendered link or image, can carry data out." },
            { t: "A guardrail that catches 95% of injections is enough", ok: false, why: "Willison's point: 95% is a failing grade in web security." },
            { t: "Report links are plain text or only to domains actually fetched", ok: true },
          ],
        },
      ],
    },
    "evals-and-operations": {
      attempt: "You're building a research agent's first eval. How many test questions do you start with?",
      attemptOptions: [
        { t: "About 20 real queries", ok: true, why: "Early changes have large effects, and 20 cases are enough to show them." },
        { t: "A few thousand, so small effects are visible", ok: false, why: "Early on, effects are large; you need more cases only as they shrink." },
        { t: "None until the system is mature", ok: false, why: "Anthropic started with about 20 real queries early." },
        { t: "About 20 synthetic queries the model writes", ok: false, why: "Start small and real." },
      ],
      recall: [
        {
          id: "ag.res.ci",
          q: "At a 50% pass rate, roughly how wide is the 95% interval with 20 eval cases?",
          a: "About plus or minus 22 points, from the standard-error formula. That's fine for the large early effects, not for small ones later.",
          points: ["About ±22 points", "Fine for large early effects", "More cases as effects shrink"],
          options: [
            { t: "About plus or minus 2 points", ok: false, why: "That needs thousands of cases, not 20." },
            { t: "About plus or minus 22 points", ok: true },
            { t: "About plus or minus 50 points", ok: false, why: "Too wide: the standard-error formula gives about 22 at n = 20." },
            { t: "About plus or minus 10 points", ok: false, why: "That's closer to what about 100 cases give." },
          ],
        },
        {
          id: "ag.res.judge",
          q: "Which describe how to grade research reports with an LLM judge? (select all that apply)",
          a: "One rubric call scoring factual accuracy, citation accuracy, completeness, source quality and tool efficiency, returning 0.0 to 1.0 and pass/fail. Grade the final report, not the path. Calibrate against human labels in batches of 25 to 50, using precision and recall when most reports pass.",
          points: ["One rubric call, five criteria", "Grade the report, not the path", "Calibrate on human labels, 25–50 per batch", "Precision and recall, not raw agreement"],
          options: [
            { t: "One rubric call with a 0.0 to 1.0 score and a pass/fail", ok: true },
            { t: "Grade the sequence of tool calls against an ideal path", ok: false, why: "Two good runs can take very different routes; grade the final report." },
            { t: "Calibrate the judge against human labels in batches of 25 to 50", ok: true },
            { t: "Raw agreement with humans is the right calibration metric", ok: false, why: "When most reports pass, use precision and recall; raw agreement looks good by default." },
            { t: "Score citation accuracy separately from factual accuracy", ok: true },
          ],
        },
        {
          id: "ag.res.ops",
          q: "Research runs are long and stateful. Which operating practices does the chapter recommend? (select all that apply)",
          a: "Checkpoint after each worker round and resume from the last one, with retries around flaky fetches; deploy gradually while old runs finish on old code (a rainbow deployment); monitor patterns rather than reading users' questions.",
          points: ["Checkpoint per worker round, resume", "Rainbow deployments", "Monitor patterns, not questions"],
          options: [
            { t: "Restart failed runs from scratch, since runs take only minutes", ok: false, why: "A crash shouldn't restart a run; checkpoint and resume." },
            { t: "Checkpoint after each worker round and resume from the last", ok: true },
            { t: "Roll new versions out gradually while old runs finish on old code", ok: true },
            { t: "Read users' questions to see what's failing", ok: false, why: "Monitor patterns (tools, workers, tokens) rather than reading users' questions." },
            { t: "Monitor which tools, how many workers and how many tokens", ok: true },
          ],
        },
      ],
    },
    "what-i-d-build-first": {
      attempt: "What's the first version of a research agent you build?",
      attemptOptions: [
        { t: "One agent: search, fetch, effort rules, a hard tool-call cap", ok: true, why: "Fact-finding needs one agent and a handful of calls; let the eval show when breadth runs out." },
        { t: "A lead with parallel workers, since multi-agent wins for research", ok: false, why: "Workers come only once the eval shows the single agent running out of breadth." },
        { t: "Private-data tools so it can search internal systems from day one", ok: false, why: "Postponed: they open the lethal trifecta." },
        { t: "Cross-session memory of past research", ok: false, why: "Postponed; each addition brings a failure mode." },
      ],
      recall: [
        {
          id: "ag.res.whenparallel",
          q: "When do parallel workers get added?",
          a: "Once the eval shows the single agent running out of breadth on comparison questions; then measure the gain against the roughly 15x token bill.",
          points: ["When the eval shows breadth running out", "On comparison questions", "Weigh against the ~15x token bill"],
          options: [
            { t: "From day one, since they cut research time by up to 90%", ok: false, why: "Start single; add workers when the eval shows a need." },
            { t: "When the eval shows one agent running out of breadth", ok: true },
            { t: "When users complain the reports are too short", ok: false, why: "The trigger is the eval, measured against the token bill." },
            { t: "Once the token bill drops enough to afford them", ok: false, why: "The trigger is a measured breadth shortfall; then weigh the gain against the 15x cost." },
          ],
        },
        {
          id: "ag.res.postpone",
          q: "Which does the chapter postpone? (select all that apply)",
          a: "Asynchronous workers, cross-session memory of past research and private-data tools. Each adds a failure mode, and private-data tools open the trifecta.",
          points: ["Async workers", "Cross-session memory", "Private-data tools"],
          options: [
            { t: "Asynchronous workers", ok: true },
            { t: "The citation pass", ok: false, why: "It's step 4, run before the report is returned." },
            { t: "Cross-session memory of past research", ok: true },
            { t: "A source store for fetched passages", ok: false, why: "It's step 3, so citations can be checked later." },
            { t: "Private-data tools", ok: true },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design an agent that answers open questions like 'how do the three biggest vector databases handle deletes?' with a cited report within minutes, when web search costs $10 per 1,000 searches and a 500 kB PDF is about 125,000 tokens.",
    steps: [
      {
        q: "Four workers each make 15 tool calls, half of them searches. Roughly what do search fees cost?",
        options: [
          { t: "About $0.30", ok: true, why: "60 calls, 30 of them searches, at $10 per 1,000 is $0.30." },
          { t: "About $0.60", ok: false, why: "That counts all 60 calls as searches; only half are." },
          { t: "About $3.00", ok: false, why: "Off by 10x: 30 searches at $0.01 each is $0.30." },
          { t: "About $0.15", ok: false, why: "That's two workers' worth; there are four." },
        ],
      },
      {
        q: "What should the search and fetch tools return? (select all that apply)",
        options: [
          { t: "Search: titles, URLs and short snippets, never full pages", ok: true, why: "A result list is enough to decide what to open." },
          { t: "Fetch: cleaned main text, truncated to a token limit, URL echoed", ok: true, why: "This one tool decides context cost more than anything else." },
          { t: "Fetch: the full document, whatever its size", ok: false, why: "One careless PDF fetch costs more than thirty pages." },
          { t: "Search: the full text of the top five results", ok: false, why: "Opening everything defeats the point of a result list." },
        ],
      },
      {
        q: "The question compares three databases. How much effort should it get?",
        options: [
          { t: "1 agent and 3 to 10 calls", ok: false, why: "That's for fact-finding, not a comparison." },
          { t: "2 to 4 subagents, 10 to 15 calls each, under a hard cap", ok: true, why: "The comparison rule, with a code cap to guarantee the ceiling." },
          { t: "More than 10 subagents", ok: false, why: "That's for complex research." },
          { t: "Let the model decide with no rule", ok: false, why: "Early versions spawned 50 subagents for simple queries." },
        ],
      },
      {
        q: "What does each worker hand back to the lead?",
        options: [
          { t: "Its full context, so nothing is lost", ok: false, why: "That piles every page into the one context that has to write the answer." },
          { t: "A 1,000 to 2,000-token summary plus a reference to full findings in storage", ok: true, why: "The lead reads summaries; the writer pulls full text only for cited claims." },
          { t: "Only the final answer, with no sources", ok: false, why: "Claims need sources to be cited and checked." },
          { t: "The raw search results for the lead to re-read", ok: false, why: "Raw results belong in the disposable worker context." },
        ],
      },
      {
        q: "Fetched pages may contain injected instructions. Which design choices keep a trifecta leg missing? (select all that apply)",
        options: [
          { t: "Workers that read the open web get no private tools", ok: true, why: "That removes the private-data leg from the exposed worker." },
          { t: "Report links render as plain text or only to fetched domains", ok: true, why: "A rendered link or image can carry data out." },
          { t: "A classifier that catches 95% of injections", ok: false, why: "95% is a failing grade in web security." },
          { t: "Internal-document search in separate workers that never fetch URLs", ok: true, why: "Private data and outbound reach never meet." },
          { t: "Removing every send tool, since that blocks exfiltration", ok: false, why: "Any HTTP-making tool can carry data out." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
