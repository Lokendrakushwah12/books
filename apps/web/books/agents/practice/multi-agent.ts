import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "when-one-agent-is-not-enough": {
      attempt: "A single agent with good tools handles a broad task badly. Which problems is splitting the work across several agents actually meant to solve? (select all that apply)",
      attemptOptions: [
        { t: "One context window fills with the leftovers of every earlier subtask", ok: true, why: "By subtask five the agent reasons over the debris of subtasks one to four, and quality drops long before the limit." },
        { t: "Independent investigations done one after another take too long", ok: true, why: "In sequence the time is the sum; split up it approaches the slowest one." },
        { t: "The model is not smart enough to plan the task at all", ok: false, why: "The lead is still one model planning the task; splitting manages context and time, not raw capability." },
        { t: "The agent has too few tools to reach the systems it needs", ok: false, why: "Missing tools is a tool problem. Subagents get tools from the same harness." },
        { t: "Its answers vary from run to run", ok: false, why: "More agents add more non-determinism, not less." },
      ],
      recall: [
        {
          id: "ag.multi.two-breaks",
          q: "Which two things break in a single agent that a multi-agent system is meant to fix? (select all that apply)",
          a: "The context fills up, because one window accumulates every search result, file and dead end, and quality drops long before the hard limit. And the clock runs long, because independent investigations done in sequence take the sum of their times.",
          points: ["Context fills with earlier subtasks' leftovers", "Quality drops before the hard limit", "Sequential work takes the sum of the times"],
          options: [
            { t: "The context window fills with every earlier subtask's results and dead ends", ok: true },
            { t: "Independent pieces done in sequence take far longer than the slowest one alone", ok: true },
            { t: "A single agent cannot call more than one tool per turn", ok: false, why: "That is not the problem the chapter names; the limits are the window and the wall clock." },
            { t: "A single agent cannot follow a plan with more than a few steps", ok: false, why: "Planning length isn't the issue; the clutter left in context and the sequential time are." },
            { t: "A single agent costs more tokens than any multi-agent system", ok: false, why: "The opposite is usually true: multi-agent runs typically spend more tokens." },
          ],
        },
        {
          id: "ag.multi.vs-workflow",
          q: "How does a multi-agent lead differ from the orchestrator-workers workflow pattern?",
          a: "In the workflow the split is fixed in code. In a multi-agent system the lead model decides at run time how many workers to start and what each one does.",
          points: ["Workflow: split fixed in code", "Multi-agent: the lead model decides the split at run time", "Number and job of each worker are chosen per task"],
          options: [
            { t: "The workflow uses one model call per worker, while a lead can only start one worker at a time", ok: false, why: "Leads can fan out in parallel; the difference is who decides the split." },
            { t: "The workers in a workflow share one context, while subagents each get their own", ok: false, why: "Workflow workers are separate calls too; isolation isn't what distinguishes them." },
            { t: "In the workflow the split is fixed in code; here the lead model decides it at run time", ok: true },
            { t: "There is no real difference; multi-agent is a new name for the same pattern", ok: false, why: "The shape is similar, but who decides the number and job of workers is a real difference." },
          ],
        },
      ],
    },
    "what-the-evidence-says-it-buys": {
      attempt: "A team reports its multi-agent research system beat a single strong-model agent on its internal eval. What most likely explains why it wins on search-heavy tasks?",
      attemptOptions: [
        { t: "Agents check each other's work and catch mistakes", ok: false, why: "The workers mostly gather independently; the main measured driver was how much got read." },
        { t: "It spends more tokens usefully, each worker filling its own window", ok: true, why: "On BrowseComp, token usage alone explained 80% of the variance in performance." },
        { t: "Several smaller subagent models are more accurate than one large model on its own", ok: false, why: "A stronger model was the lead; smaller models were workers. Model choice mattered, but not that way." },
        { t: "Splitting a question always makes each piece easier to answer", ok: false, why: "That holds for wide, independent research, not in general; pieces that must fit together get harder." },
      ],
      recall: [
        {
          id: "ag.multi.token-variance",
          q: "On BrowseComp, what explained most of the variance in the research system's performance?",
          a: "Token usage alone explained 80% of the variance; tokens plus number of tool calls plus model choice explained 95%. For search-heavy tasks, the system that reads more tends to answer better, and multi-agent lets total reading scale with the number of workers.",
          points: ["Tokens alone: 80% of variance", "Tokens + tool calls + model: 95%", "Multi-agent scales reading capacity with worker count"],
          options: [
            { t: "The number of subagents, which explained about 80% on its own", ok: false, why: "It was token usage, not agent count, that explained 80%." },
            { t: "Model choice alone, which explained about 95%", ok: false, why: "95% was tokens, tool calls and model choice together." },
            { t: "Token usage, which alone explained about 80%", ok: true },
            { t: "Prompt quality, which explained more than tokens did", ok: false, why: "The chapter reports token usage, tool calls and model choice as the explaining factors." },
          ],
        },
        {
          id: "ag.multi.evidence-limits",
          q: "Which caveats apply when reading the research system's \"beat a single agent by 90.2%\" result? (select all that apply)",
          a: "The eval is internal and can't be reproduced, the task is breadth-first read-heavy research with independent subtasks, and 90.2% is a gain on their own scoring, not a pass rate. Also, moving to a better model gained more than doubling the token budget on the older one.",
          points: ["Internal eval, not reproducible", "Research is wide, read-heavy, independent", "90.2% is relative on their scoring, not a pass rate", "A better model beat doubling tokens"],
          options: [
            { t: "The eval is internal, so nobody else can reproduce it", ok: true },
            { t: "The tasks were read-heavy research whose subtasks rarely depend on each other", ok: true },
            { t: "90.2% is an improvement on their own scoring, not a pass rate", ok: true },
            { t: "It shows multi-agent also wins on tasks whose pieces must fit together", ok: false, why: "The chapter says it says nothing about those tasks; that's where the case against comes in." },
            { t: "It shows more tokens always beat a better model", ok: false, why: "The same source found a better model gained more than doubling the token budget on the old one." },
          ],
        },
      ],
    },
    "what-it-costs-tokens-and-time": {
      attempt: "One agent does 5 subtasks in sequence, re-reading everything on each turn. An orchestrator instead briefs 5 fresh subagents. Which outcome is most reliable?",
      attemptOptions: [
        { t: "Fan-out always uses fewer tokens overall, since no worker has to re-read the others' notes", ok: false, why: "Only if each worker explores no more than its slice needs; in practice subagents search more." },
        { t: "Fan-out always uses more tokens and is never faster", ok: false, why: "Wall-clock speed is the one gain the chapter calls reliable." },
        { t: "Fan-out reliably finishes sooner; tokens depend on how much each worker explores", ok: true, why: "Time approaches the slowest subtask. Tokens depend on breadth and context per subtask, so you measure them." },
        { t: "Both cost the same, since the same total work gets done", ok: false, why: "Re-reads, briefs, summaries and extra exploration make the totals differ." },
      ],
      recall: [
        {
          id: "ag.multi.token-multiples",
          q: "Roughly how many tokens does a multi-agent system use compared with a chat interaction and a single agent?",
          a: "About 15x a chat interaction, against about 4x for a single agent, so roughly 3.75 times a single agent. The extra is mostly breadth: subagents search more because they can.",
          points: ["Single agent ~4x chat", "Multi-agent ~15x chat", "~3.75x a single agent, driven by breadth"],
          options: [
            { t: "About 4x chat, the same as a single agent", ok: false, why: "4x is the single agent; multi-agent is about 15x." },
            { t: "About 15x chat, roughly 3.75 times a single agent", ok: true },
            { t: "About 15x a single agent", ok: false, why: "15x is against chat, not against a single agent; 15 / 4 is about 3.75." },
            { t: "About 90% fewer than a single agent, because of parallelism", ok: false, why: "Up to 90% is the time cut on complex queries, not a token saving." },
          ],
        },
        {
          id: "ag.multi.breadth",
          q: "Why do subagents tend to spend more tokens than a single agent would on the same task? (select all that apply)",
          a: "Breadth: parallel capacity invites more queries, pages and checks than each slice strictly needs. A fresh subagent also regathers context the parent already had. Briefs and summaries add overhead. The extra searching is often the point, but it is spending, not saving.",
          points: ["Parallel capacity invites more searching", "Fresh workers regather context", "Briefs and summaries add tokens"],
          options: [
            { t: "Parallel capacity invites more queries, pages and checks than each slice needs", ok: true },
            { t: "A fresh subagent has to regather context the parent already had", ok: true },
            { t: "Briefs, summaries and repeated setup add tokens of their own", ok: true },
            { t: "Every subagent re-reads the full history of all the other subagents", ok: false, why: "The opposite: each starts from a short brief and nobody re-reads anyone else's notes." },
            { t: "Subagents cannot use prompt caching, so every read is full price", ok: false, why: "The chapter says nothing of the sort; its figure prices re-reads as cache hits." },
          ],
        },
      ],
    },
    "context-isolation-is-the-real-product": {
      attempt: "Your coding agent loses track of the task after long codebase searches. You don't need speed. Is a subagent still worth it?",
      attemptOptions: [
        { t: "No: without parallel work a subagent only adds overhead", ok: false, why: "Parallelism is optional; keeping the search mess out of the main thread is the real gain." },
        { t: "Yes: even a sequential subagent keeps the mess out of the lead's context", ok: true, why: "The lead gets a short summary, not the tens of thousands of tokens behind it." },
        { t: "No: a bigger context window solves the same problem more simply", ok: false, why: "Quality drops long before the hard limit, so a bigger window still fills with clutter." },
        { t: "Yes, but only if the subagent runs a cheaper model", ok: false, why: "Model choice is a separate decision; isolation is what helps here." },
      ],
      recall: [
        {
          id: "ag.multi.isolation",
          q: "What does a subagent hand back to the lead, and why is that the main value?",
          a: "After spending tens of thousands of tokens searching and discarding dead ends, it returns a condensed summary of roughly 1,000 to 2,000 tokens. The lead sees the conclusion, not the journey, so a single sequential subagent earns its keep even without parallelism.",
          points: ["Tens of thousands of tokens of work in", "~1,000–2,000 token summary out", "Lead sees the conclusion, not the journey", "Useful even without parallelism"],
          options: [
            { t: "Its full transcript, so the lead can check every step", ok: false, why: "That would put the mess back into the lead's context, defeating the point." },
            { t: "A 1,000 to 2,000 token summary: the conclusion, not the journey", ok: true },
            { t: "Nothing: it writes straight to the user so the lead's context stays empty", ok: false, why: "Subagents report to the lead, which combines results." },
            { t: "A summary as long as needed to keep every detail it found", ok: false, why: "Summaries are capped short, roughly 1,000 to 2,000 tokens; detail that must survive goes to storage." },
          ],
        },
        {
          id: "ag.multi.references",
          q: "A subagent produces a long generated file that must reach the lead intact. What should it return?",
          a: "Write the output to storage and return a lightweight reference such as a path or an id. Summaries are lossy; the lead loads the full output only if it needs it, the same just-in-time idea applied between agents.",
          points: ["Summaries are lossy", "Write the output to storage", "Return a path or id; lead loads it just in time"],
          options: [
            { t: "A careful summary of the file's contents, kept under the subagent's token cap", ok: false, why: "Summaries are lossy, and this output has to survive intact." },
            { t: "The whole file inline, since correctness matters more than context", ok: false, why: "That floods the lead's context with a payload it may never need to read." },
            { t: "A path or id to the file in storage, loaded by the lead only if needed", ok: true },
            { t: "The first and last thousand tokens of the file", ok: false, why: "Truncation still loses content; a reference keeps the whole output available." },
          ],
        },
        {
          id: "ag.multi.two-way",
          q: "Which statements about the cost of context isolation are true? (select all that apply)",
          a: "Isolation is two-way: the subagent doesn't see the lead's history, such as the user's earlier corrections or constraints found mid-conversation. Whatever it needs must be in the brief; anything left out it decides for itself, possibly differently from the lead.",
          points: ["Subagent doesn't see the lead's history", "Needed context must be in the brief", "Gaps get decided independently, possibly differently"],
          options: [
            { t: "The subagent doesn't see the user's earlier corrections unless the brief includes them", ok: true },
            { t: "Anything left out of the brief, the subagent decides for itself", ok: true },
            { t: "The subagent sees the lead's history, but the lead doesn't see the subagent's", ok: false, why: "Isolation runs both ways; the subagent starts from only its brief." },
            { t: "Copying the user's first message into the brief gives the subagent everything it needs", ok: false, why: "Constraints and choices made later in the conversation would still be missing." },
          ],
        },
      ],
    },
    "the-case-against-conflicting-decisions": {
      attempt: "You split \"build a small game\" across two parallel subagents: one draws the background, one draws the player sprite. What is the most likely problem?",
      attemptOptions: [
        { t: "It costs more tokens than doing it in one agent", ok: false, why: "Possibly, but the deeper problem is correctness: the pieces may not fit." },
        { t: "The pieces come back in styles and assumptions that don't match", ok: true, why: "Each worker makes unwritten design choices independently, and they disagree." },
        { t: "The two subagents overwrite each other's files", ok: false, why: "That's a coordination bug you can engineer away; mismatched design choices are not." },
        { t: "Nothing, as long as each brief repeats the original task word for word", ok: false, why: "The task's meaning was shaped over many turns the subagents never saw." },
        { t: "The lead can't tell which subagent finished first", ok: false, why: "Ordering is trivial to track; coherence is the real issue." },
      ],
      recall: [
        {
          id: "ag.multi.cognition",
          q: "What is the core of the argument against multi-agent systems by default? (select all that apply)",
          a: "A worker seeing only its instructions lacks the history that gave them meaning, and doing work means making choices nobody wrote down. Two workers making those choices separately sometimes choose differently, so the pieces don't fit. Copying the task into each brief doesn't fix it.",
          points: ["Workers lack the history behind their instructions", "Work involves unwritten choices", "Separate choices conflict; pieces don't fit"],
          options: [
            { t: "Workers lack the history of what was tried and decided before", ok: true },
            { t: "Separate workers make unwritten choices differently, so the pieces don't fit", ok: true },
            { t: "Multi-agent systems cost too many tokens to be worth it", ok: false, why: "The argument is about correctness, not cost." },
            { t: "Copying the full original task into every brief solves the problem", ok: false, why: "The task's meaning was shaped over turns the subagents never saw." },
            { t: "Subagents run on weaker models and make more mistakes", ok: false, why: "Model strength isn't the objection; independent, conflicting decisions are." },
          ],
        },
        {
          id: "ag.multi.read-write",
          q: "According to the chapter's rule, which subtask outputs fit parallel subagents?",
          a: "Facts, search results and read-only findings are a good fit. Independent artifacts with a fixed interface are possible with a strict spec. Pieces of one design that must cohere stay in one agent. Read in parallel, write in one place.",
          points: ["Read-only findings: good fit", "Independent artifacts with fixed interface: possible with strict spec", "Pieces of one design: keep in one agent"],
          options: [
            { t: "Read-only findings fit; one coherent design stays with one agent", ok: true },
            { t: "Any subtask, as long as each brief has a strict spec", ok: false, why: "A strict spec makes independent artifacts possible, but pieces of one design still belong in one agent." },
            { t: "Writing tasks fit best, since facts from different sources conflict", ok: false, why: "Backwards: facts rarely conflict in style or assumptions; design choices do." },
            { t: "Only tasks with fewer than five subtasks", ok: false, why: "The rule is about what the output is, not how many pieces there are." },
          ],
        },
      ],
    },
    "topologies-manager-handoff-debate": {
      attempt: "A support conversation starts with triage, then needs a refund specialist to carry on talking with the user. Which shape fits?",
      attemptOptions: [
        { t: "Manager: a central agent calls the specialist as a tool and relays its answers", ok: false, why: "Possible, but the central agent pays to relay every turn of a conversation the specialist should own." },
        { t: "Handoff: triage transfers the conversation to the specialist", ok: true, why: "One conversation, different expertise at different stages, control moving one way." },
        { t: "Debate: several agents propose answers and converge", ok: false, why: "Debate is for one hard question where accuracy matters more than cost." },
        { t: "Parallel workers: run triage and refund at the same time", ok: false, why: "The stages depend on each other; refund comes after triage decides." },
      ],
      recall: [
        {
          id: "ag.multi.topology-pick",
          q: "Which pairings of situation and topology does the chapter recommend? (select all that apply)",
          a: "One task needing breadth: a manager with parallel workers. One conversation needing different expertise at different stages: handoff. One hard question where accuracy matters more than cost: debate or simpler voting. Before any, try one agent with a base prompt and policy variables.",
          points: ["Breadth → manager with parallel workers", "Staged expertise in one conversation → handoff", "Hard high-value question → debate or voting", "Try one agent first"],
          options: [
            { t: "A broad research task: manager with parallel workers", ok: true },
            { t: "One conversation needing different specialists over time: handoff", ok: true },
            { t: "A hard question where accuracy beats cost: debate or voting", ok: true },
            { t: "Every turn of a chatbot: debate, since it improves accuracy", ok: false, why: "Debate multiplies cost by roughly agents times rounds, so it suits high-value single answers." },
            { t: "A breadth task: handoff, so each worker owns the conversation in turn", ok: false, why: "Handoff gives up control; breadth needs a manager assembling results." },
          ],
        },
        {
          id: "ag.multi.input-filter",
          q: "In a handoff, what does the input filter control, and why does it matter?",
          a: "How much history the receiving agent sees; one built-in filter strips all prior tool calls. It is the isolation trade-off in one parameter: too little and the specialist repeats questions, everything and you lose the point of a specialist.",
          points: ["Controls how much history the receiver sees", "Too little: specialist repeats questions", "Too much: loses the specialist's clean context"],
          options: [
            { t: "Which tools the receiving agent may call", ok: false, why: "Tool permissions are separate; the filter decides what history crosses." },
            { t: "How much history the receiving agent sees", ok: true },
            { t: "Which user messages are blocked as prompt injection", ok: false, why: "It's a context trade-off, not a security filter." },
            { t: "Whether control returns to the first agent afterwards", ok: false, why: "In a handoff control moves one way; the filter governs history, not return." },
          ],
        },
        {
          id: "ag.multi.debate-cost",
          q: "Roughly how does debate scale cost?",
          a: "By roughly the number of agents times the number of rounds, so it fits high-value single answers, not every turn.",
          points: ["Cost ≈ agents × rounds", "Suited to high-value single answers"],
          options: [
            { t: "By the number of agents, since rounds reuse the same context", ok: false, why: "Each round has every agent read the others and revise, so rounds multiply too." },
            { t: "By roughly agents times rounds", ok: true },
            { t: "Not at all, because agents share one model call", ok: false, why: "Each instance proposes and revises separately." },
            { t: "By rounds only, since agents run in parallel", ok: false, why: "Parallelism saves time, not tokens; every agent pays each round." },
          ],
        },
      ],
    },
    "briefs-effort-and-the-lead-s-job": {
      attempt: "Your research lead spawns dozens of subagents for \"what year was this vendor founded?\". What is the best fix?",
      attemptOptions: [
        { t: "Cap subagents at a hard limit in code and let the model pick below it", ok: false, why: "A cap limits damage but doesn't teach the lead what proportionate effort is." },
        { t: "Put an effort table in the lead's prompt", ok: true, why: "A model left alone won't size effort well; you tell it what proportionate means, e.g. about one agent and 3 to 10 calls for simple facts." },
        { t: "Switch the subagents to a cheaper model", ok: false, why: "Cheaper workers make the waste cheaper but keep the overspawning." },
        { t: "Remove the subagent tool for any question under a word count", ok: false, why: "Question length is a poor proxy for complexity." },
      ],
      recall: [
        {
          id: "ag.multi.brief",
          q: "Which belong in a good subagent brief? (select all that apply)",
          a: "An objective, an output format, which tools to use, and clear task boundaries (including what's out of scope), plus a stopping rule. Written like a ticket, not a one-line prompt; without a stopping rule a subagent keeps searching.",
          points: ["Objective and boundaries / out of scope", "Tools to use", "Output format", "Stopping rule"],
          options: [
            { t: "A clear objective and what is out of scope", ok: true },
            { t: "Which tools to use and the return format", ok: true },
            { t: "A stop condition, such as giving up after a set number of searches", ok: true },
            { t: "The lead's full conversation history, so nothing is missed", ok: false, why: "That defeats isolation; a brief carries what the worker needs, not everything." },
            { t: "Just a one-line task, so the subagent can use its own judgement", ok: false, why: "One-line briefs cause duplicated ground and gaps nobody covers." },
          ],
        },
        {
          id: "ag.multi.effort-table",
          q: "In the research system's effort guidance, how many subagents fit a comparison question?",
          a: "About 2 to 4 subagents with 10 to 15 calls each. Simple fact-finding gets about one agent and 3 to 10 calls; more than 10 subagents only for complex research.",
          points: ["Simple: ~1 agent, 3–10 calls", "Comparison: 2–4 subagents, 10–15 calls each", "Complex research: more than 10 subagents"],
          options: [
            { t: "About one agent making 3 to 10 tool calls in total", ok: false, why: "That's for simple fact-finding." },
            { t: "More than 10 subagents", ok: false, why: "That's reserved for complex research." },
            { t: "About 2 to 4 subagents with 10 to 15 calls each", ok: true },
            { t: "About 50 subagents, one per source", ok: false, why: "50 for simple queries was the early bug the guidance fixed." },
          ],
        },
        {
          id: "ag.multi.models-per-role",
          q: "Which model assignments does the chapter describe as standard? (select all that apply)",
          a: "The strongest model for the lead, which plans and synthesises; a cheaper model for simple subagent work; and read-only tools for a review-style subagent.",
          points: ["Strongest model for the lead", "Cheaper models for narrow worker jobs", "Read-only tools for reviewers"],
          options: [
            { t: "The strongest model for the lead, which plans and synthesises", ok: true },
            { t: "A cheaper model for simple subagent work", ok: true },
            { t: "Read-only tools for a review-style subagent", ok: true },
            { t: "The strongest model for workers, since they do the actual reading", ok: false, why: "Workers often do narrower jobs; planning and synthesis reward the strongest model." },
            { t: "The same model everywhere, so outputs stay consistent", ok: false, why: "Choosing per role is the standard move; consistency comes from briefs." },
          ],
        },
      ],
    },
    "running-it-in-production": {
      attempt: "A multi-agent run touching dozens of agents fails after hundreds of tool calls. What should happen?",
      attemptOptions: [
        { t: "Restart the whole run from scratch so state stays clean", ok: false, why: "That wastes the work and the money already spent." },
        { t: "Resume from a checkpoint with retry logic around the failed part", ok: true, why: "Checkpoints let a failed run continue from where it broke." },
        { t: "Return whatever partial results exist so far as if they were the final answer", ok: false, why: "A silently partial answer is worse than a resumed run." },
        { t: "Switch the whole system to asynchronous workers", ok: false, why: "Async addresses stalls, not failure recovery, and adds coordination problems." },
      ],
      recall: [
        {
          id: "ag.multi.sync",
          q: "What does the lead waiting synchronously for each batch of subagents cost?",
          a: "One slow worker stalls everything, and the lead can't redirect a worker that has gone off track. Async would fix it but makes coordination, state consistency and error propagation harder, so start synchronous.",
          points: ["One slow worker stalls the batch", "Lead can't redirect a worker mid-run", "Async costs coordination; start synchronous"],
          options: [
            { t: "Higher token cost, since the lead keeps re-reading its context while it waits", ok: false, why: "The cost is stalls and lack of steering, not tokens." },
            { t: "One slow worker stalls everything, and the lead can't redirect a stray one", ok: true },
            { t: "Workers' results arrive out of order and get mixed up", ok: false, why: "Waiting for the whole batch avoids ordering problems; it causes stalls." },
            { t: "Nothing important; it's the recommended end state", ok: false, why: "It's the recommended start, with known costs." },
          ],
        },
        {
          id: "ag.multi.ops",
          q: "Which production practices does the chapter recommend for multi-agent systems? (select all that apply)",
          a: "Checkpoints and retries so failures resume; the lead saving its plan to external memory so it survives truncation; shifting traffic gradually on deploys so mid-run agents aren't broken; tracing decision patterns across the whole tree; and evals that judge final output and end state, not the path.",
          points: ["Checkpoints and resume", "Plan in external memory", "Gradual traffic shift on deploys", "Trace the whole tree; judge outcomes"],
          options: [
            { t: "Save the lead's plan to external memory so it survives context truncation", ok: true },
            { t: "Shift traffic gradually from old to new versions on deploy", ok: true },
            { t: "Trace worker count, tools and time across the whole tree", ok: true },
            { t: "Grade whether agents followed the expected sequence of steps", ok: false, why: "Judge the final output and end state, not the path." },
            { t: "Deploy new prompts to all running agents at once for consistency", ok: false, why: "Mid-run agents hold state shaped by old prompts; a sudden switch breaks them." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Redesign a research agent that checks pricing changes at 5 vendors one after another: it takes about 30 minutes and its context is cluttered by the fifth vendor.",
    steps: [
      {
        q: "Why is splitting this task across agents justified here? (select all that apply)",
        options: [
          { t: "The context fills with earlier vendors' leftovers", ok: true, why: "By vendor five it reasons over the debris of the first four." },
          { t: "The five vendor checks are independent, so wall-clock time can approach the slowest one", ok: true, why: "In sequence the time is the sum; in parallel, close to the slowest." },
          { t: "Multi-agent will reliably cut the token bill", ok: false, why: "Fan-out often spends more tokens; time and clean context are the reliable gains." },
          { t: "A single model can't compare five vendors", ok: false, why: "The problem is context and time, not the model's ability to compare." },
        ],
      },
      {
        q: "Each subagent reads dozens of pages about its vendor. What should it return to the lead?",
        options: [
          { t: "Every page it read, so the lead can verify", ok: false, why: "That puts the mess back in the lead's context." },
          { t: "A short fixed-format summary; large tables go to storage by reference", ok: true, why: "The lead sees conclusions; intact outputs travel as a path or id." },
          { t: "Its full transcript, compressed by a second model", ok: false, why: "Still far more than the lead needs, and compression is lossy anyway." },
          { t: "Nothing back; each subagent writes its own section straight into the final report", ok: false, why: "That's parallel writing of one artifact, which invites conflicting choices." },
        ],
      },
      {
        q: "The final deliverable is one written comparison report. Who writes it?",
        options: [
          { t: "Each subagent writes its vendor's section in parallel to save time", ok: false, why: "Sections of one document carry style and framing choices that must agree." },
          { t: "The lead writes it from the workers' findings", ok: true, why: "Read in parallel, write in one place." },
          { t: "A debate among the subagents produces the report", ok: false, why: "Debate multiplies cost and suits one hard question, not assembling a report." },
          { t: "A separate writer subagent that sees only the original user request", ok: false, why: "It would lack the findings and the conversation's history; the lead has both." },
        ],
      },
      {
        q: "Which topology fits this system?",
        options: [
          { t: "Handoff from vendor agent to vendor agent", ok: false, why: "Handoff gives up control; nobody would assemble the comparison." },
          { t: "Manager: the lead calls vendor workers as tools and stays in charge", ok: true, why: "One task needing breadth, one place where the answer is assembled." },
          { t: "A debate among five agents that runs until they all agree on the prices", ok: false, why: "These are independent facts to gather, not one contested answer." },
          { t: "A single agent with a bigger context window", ok: false, why: "Quality drops before the limit, and it stays sequential." },
          { t: "Each worker hands off to the user directly", ok: false, why: "The user wants one comparison, not five separate conversations." },
        ],
      },
      {
        q: "Which belong in the brief the lead sends each vendor worker? (select all that apply)",
        options: [
          { t: "Objective and what's out of scope, e.g. this vendor only, changes in the target year", ok: true, why: "Clear boundaries stop overlap and gaps." },
          { t: "Tools to use and a return format such as a capped table", ok: true, why: "A defined shape makes the lead's job of combining easy." },
          { t: "A stop rule, such as reporting nothing found after a set number of searches", ok: true, why: "Without one, a subagent keeps searching." },
          { t: "The lead's entire conversation history", ok: false, why: "That defeats isolation; pass only what the worker needs." },
          { t: "Nothing beyond the vendor's name; the worker figures out the rest", ok: false, why: "One-line briefs leave workers to decide things the lead already decided." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
