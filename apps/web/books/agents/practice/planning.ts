import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "why-an-agent-needs-to-think-first": {
      attempt: "Why does letting a model write out intermediate steps before its answer often help on hard questions?",
      attemptOptions: [
        { t: "It makes the model try harder, putting more compute into each token", ok: false, why: "Every token gets the same fixed amount of computation; you get more compute only by writing more tokens." },
        { t: "It mainly makes the answer easier for a human to follow, not more accurate", ok: false, why: "The written steps are extra computation, not decoration." },
        { t: "The tokens it writes first are extra computation done before it commits", ok: true, why: "It can't pause and think silently; writing is how it works things out." },
        { t: "It lets the model look things up while it reasons", ok: false, why: "Reasoning alone adds no new information; it adds computation over what's already there." },
      ],
      recall: [
        {
          id: "ag.plan.fixed-compute",
          q: "Why does a model need room to think in text?",
          a: "It writes one token at a time, left to right, and every token gets the same fixed computation. It can't pause and sketch a plan, so if the answer must appear in the first few tokens it commits before doing the work. Tokens written before the answer are extra computation.",
          points: ["One token at a time, fixed compute per token", "Can't pause to think silently", "Earlier tokens are extra computation"],
          options: [
            { t: "Because it writes one token at a time with fixed compute each, and can't pause to work things out", ok: true },
            { t: "Because it reasons silently first, and writing that out lets a human audit the reasoning afterwards", ok: false, why: "There is no silent pass; the writing is the work." },
            { t: "Because longer outputs are rewarded during training", ok: false, why: "The reason given is fixed compute per token, not training incentives." },
            { t: "Because the first tokens of any output are randomly sampled and unreliable", ok: false, why: "The problem is committing before the work is done, not randomness in early tokens." },
          ],
        },
        {
          id: "ag.plan.failures",
          q: "How do agent planning failures usually look, and how are they caught?",
          a: "Not as nonsense but as something plausible that quietly breaks a constraint, such as seating 40 of 50 people and reporting success, or blowing through a $5,000 budget. Neither shows in the final message; both show if the plan is written down and checked against the constraints before anything runs.",
          points: ["Plausible output that breaks a constraint", "Invisible in the final message", "Caught by checking a written plan before running"],
          options: [
            { t: "As obvious nonsense, which a quick read of the final message catches", ok: false, why: "They rarely produce nonsense; the problem is plausible output." },
            { t: "As plausible output that quietly breaks a constraint, caught by checking a written plan first", ok: true },
            { t: "As crashes in tool calls, caught by the tool's error messages", ok: false, why: "The examples complete 'successfully'; nothing errors." },
            { t: "As plausible output that breaks a constraint, caught by asking the model afterwards if it succeeded", ok: false, why: "The planner reported success while seating 40 of 50 people; its own report isn't a check." },
          ],
        },
        {
          id: "ag.plan.technique-costs",
          q: "Which pairings of planning technique and what it costs are right? (select all that apply)",
          a: "Chain of thought costs more output tokens in one call, and self-consistency costs k calls. Tree of thoughts costs many calls plus an evaluator. Reflection costs extra calls after a failure, while plan-then-act turns the plan into data the harness can check.",
          points: ["Chain of thought: more output, one call", "Self-consistency: k calls", "Tree of thoughts: many calls plus an evaluator", "Reflection: extra calls after a failure"],
          options: [
            { t: "Self-consistency: k calls, then a vote", ok: true },
            { t: "Chain of thought: k calls and an evaluator", ok: false, why: "Chain of thought is one call with more output tokens." },
            { t: "Tree of thoughts: many calls plus an evaluator", ok: true },
            { t: "Reflection: one extra call before every step", ok: false, why: "Reflection's extra calls come after a failure, not before every step." },
            { t: "Chain of thought: more output tokens in a single call", ok: true },
          ],
        },
      ],
    },
    "chain-of-thought": {
      attempt: "Most of your agent's steps reformat data or call one tool with obvious arguments. Should you ask it to reason step by step on every call?",
      attemptOptions: [
        { t: "Yes; reasoning always improves accuracy", ok: false, why: "For lookups and formatting it adds tokens and latency for no gain." },
        { t: "Yes; output tokens are cheaper than input, so it costs little", ok: false, why: "Output is the expensive side: five times the input price on the cited models." },
        { t: "Yes; the reasoning tokens are generated in parallel, so latency is unchanged", ok: false, why: "Output tokens are generated one at a time, so reasoning adds latency." },
        { t: "No; spend it on real intermediate steps or costly actions", ok: true, why: "Output tokens are the expensive side of the bill and they add latency." },
      ],
      recall: [
        {
          id: "ag.plan.cot-why",
          q: "Why does chain of thought improve multi-step answers? (select all that apply)",
          a: "Each intermediate step is conditioned on the ones before it, so one big jump becomes a series of small jumps the model usually gets right. The written steps also act as working memory: the model can refer back to a number it computed earlier.",
          points: ["Each step conditioned on earlier ones", "Small jumps instead of one big one", "Written steps act as working memory"],
          options: [
            { t: "It splits one hard jump into a series of small jumps the model usually gets right", ok: true },
            { t: "It gives the model access to facts it wasn't given", ok: false, why: "It adds computation over what's there, not new information." },
            { t: "The written steps act as working memory the model can refer back to", ok: true },
            { t: "It switches the model into a different, more careful mode of computation", ok: false, why: "Each token still gets the same fixed computation; the gain comes from writing more tokens." },
          ],
        },
        {
          id: "ag.plan.cot-cost",
          q: "What does chain of thought cost?",
          a: "Output tokens, the expensive side of the bill: output costs five times input on the Opus 5.5 and Sonnet 5.5 price lists. Output is also generated one token at a time, so reasoning adds latency the user waits for.",
          points: ["Paid in output tokens", "Output is five times input on the cited models", "Adds latency: tokens come one at a time"],
          options: [
            { t: "Input tokens, which are cheap, and no extra latency", ok: false, why: "Reasoning is written by the model, so it's output, and output adds latency." },
            { t: "Extra calls, one per reasoning step", ok: false, why: "Chain of thought happens within one call." },
            { t: "Output tokens, priced the same as input, with no extra latency", ok: false, why: "Output is five times input on the cited models, and it adds latency." },
            { t: "Output tokens at five times input, plus latency", ok: true },
          ],
        },
        {
          id: "ag.plan.interleaved",
          q: "In an agent loop, when does reasoning pay off most?",
          a: "Right after new evidence arrives, before the agent commits to an action based on it. That's interleaved thinking: the model reasons again after each tool result, which is chain of thought woven into the ReAct loop.",
          points: ["Reasoning happens between tool calls", "Reason again after each tool result", "Before committing to an action"],
          options: [
            { t: "Once at the start of the task, before any tool calls", ok: false, why: "In an agent, reasoning happens between tool calls, not just before the first one." },
            { t: "Only at the very end, just before writing the final answer", ok: false, why: "By then the actions have already been taken." },
            { t: "Equally at every step, whatever just happened", ok: false, why: "The moment of most value is right after new evidence arrives." },
            { t: "Right after a tool result arrives, before acting on it", ok: true },
          ],
        },
      ],
    },
    "self-consistency-sample-and-vote": {
      attempt: "A yes/no decision step gets the right answer 40% of the time on its own. You sample it five times and take the majority. If samples are independent, what happens?",
      attemptOptions: [
        { t: "Accuracy rises to about 84%, as voting smooths out individual errors", ok: false, why: "That's what voting gives at 70% single-sample accuracy, not 40%." },
        { t: "It gets worse: the majority is wrong more often than one sample", ok: true, why: "Voting amplifies whichever way a single sample leans; below one half it leans wrong." },
        { t: "Accuracy stays at 40%, since every sample is equally good", ok: false, why: "Voting changes accuracy; whether up or down depends on which side of one half you start." },
        { t: "Accuracy rises a little, since more samples always help", ok: false, why: "More samples help only when each is right more than half the time." },
      ],
      recall: [
        {
          id: "ag.plan.sc-how",
          q: "How does self-consistency work?",
          a: "Sample several reasoning paths at a non-zero temperature, then take the final answer most of them agree on. Different paths make different mistakes, while correct paths tend to converge.",
          points: ["Sample several paths at non-zero temperature", "Majority vote on the final answer", "Correct paths tend to converge"],
          options: [
            { t: "Sample several paths at non-zero temperature and take the most common final answer", ok: true },
            { t: "Run the same prompt k times at temperature zero and keep the answer all runs share", ok: false, why: "At temperature zero the samples would be the same; diversity needs non-zero temperature." },
            { t: "Ask the model to rate several answers and keep the highest rated", ok: false, why: "That's a judge, not a vote; self-consistency counts final answers." },
            { t: "Keep the reasoning path with the most steps, since it did the most work", ok: false, why: "Length isn't the selection rule; agreement on the answer is." },
          ],
        },
        {
          id: "ag.plan.sc-limits",
          q: "Which are real limits of voting over sampled paths? (select all that apply)",
          a: "It costs k times the tokens and, unless run in parallel, k times the latency, and it makes things worse when single-sample accuracy is below one half. It needs a comparable final answer, so it's useless for free-form prose. Real samples are correlated, so the gain is likely smaller than the simple model predicts.",
          points: ["k times the tokens, and latency unless parallel", "Hurts below one-half single-sample accuracy", "Needs a comparable final answer", "Correlated samples shrink the gain"],
          options: [
            { t: "It needs a separate evaluator model to judge the samples", ok: false, why: "No new infrastructure: same prompt, k calls, count the answers." },
            { t: "It needs a final answer you can compare, such as a number or a label", ok: true },
            { t: "It works best on open-ended prose, where samples differ most", ok: false, why: "Free-form prose has no obvious majority, so voting is useless there." },
            { t: "It makes things worse when a single sample is right less than half the time", ok: true },
            { t: "Samples from one model share blind spots, so the gain is likely smaller than the simple model says", ok: true },
          ],
        },
        {
          id: "ag.plan.sc-gains",
          q: "The self-consistency paper reported +17.9% on GSM8K and +3.9% on ARC-challenge. How should you read those numbers?",
          a: "The abstract doesn't say whether they are absolute points or relative gains, so read them as large on maths and smaller elsewhere, not as exact deltas.",
          points: ["Unclear if absolute or relative", "Large on maths, smaller elsewhere", "Not exact deltas"],
          options: [
            { t: "As absolute percentage points added to accuracy", ok: false, why: "The abstract doesn't say they're absolute." },
            { t: "As relative improvements over the baseline", ok: false, why: "The abstract doesn't say they're relative either." },
            { t: "As large on maths and smaller elsewhere, not exact deltas", ok: true },
            { t: "As what you'll see on your own task once you use five samples", ok: false, why: "They're from specific benchmarks, and real samples are correlated; measure on your own task." },
          ],
        },
      ],
    },
    "search-tree-of-thoughts": {
      attempt: "Which task is tree-of-thoughts search best suited to?",
      attemptOptions: [
        { t: "A puzzle where a bad partial path is easy to spot", ok: true, why: "That's exactly where search beats a single pass." },
        { t: "Drafting a long customer email in a friendly tone", ok: false, why: "There's no cheap way to score a partial email or a clear dead end to back out of." },
        { t: "Running a production database migration", ok: false, why: "A half-migrated database can't be copied and backtracked cheaply." },
        { t: "Looking up a single customer record by its id", ok: false, why: "A single lookup has no intermediate steps to search over." },
      ],
      recall: [
        {
          id: "ag.plan.tot-what",
          q: "What does tree of thoughts add over chain of thought, and what was its headline result?",
          a: "It treats each intermediate step as a node, generates several candidate next steps, has the model evaluate which look promising, and explores with lookahead and backtracking. On Game of 24, GPT-4 solved 4% of problems with chain of thought and 74% with tree of thoughts.",
          points: ["Several candidates per step", "Model evaluates partial states", "Lookahead and backtracking", "Game of 24: 4% to 74%"],
          options: [
            { t: "Candidate steps, model evaluation and backtracking; 4% rose to 74% on Game of 24", ok: true },
            { t: "Candidate steps, model evaluation and backtracking; 74% with chain of thought fell to 4% with search", ok: false, why: "Reversed: chain of thought solved 4%, tree of thoughts 74%." },
            { t: "A majority vote over full reasoning paths; 4% rose to 74% on Game of 24", ok: false, why: "Voting over full paths is self-consistency; tree of thoughts searches over partial steps." },
            { t: "Longer single reasoning chains; 4% rose to 74% on Game of 24", ok: false, why: "Chain of thought commits to one path; the gain came from branching and backtracking." },
          ],
        },
        {
          id: "ag.plan.tot-rare",
          q: "Why is full tree-of-thoughts search rare in production agents? (select all that apply)",
          a: "Cost multiplies with breadth and depth, at least one generation and one evaluation call per node. It needs a usable evaluator, or the search is random. And real environments are hard to branch: you can only backtrack cheaply in a sandbox you can snapshot.",
          points: ["Cost multiplies with breadth and depth", "Needs a usable evaluator", "Real environments are hard to branch"],
          options: [
            { t: "Each node needs at least a generation call and an evaluation call", ok: true },
            { t: "It can only search over text, so it can't be used with tools", ok: false, why: "Its pieces work with tools, as in try-test-revert; the limits are cost, an evaluator and branching." },
            { t: "A sent email or half-migrated database can't be copied and backtracked", ok: true },
            { t: "It never beats chain of thought on hard problems", ok: false, why: "On Game of 24 it went from 4% to 74%." },
            { t: "If the model can't judge partial states, the search is random", ok: true },
          ],
        },
        {
          id: "ag.plan.tot-survives",
          q: "A coding agent tries a fix, runs the tests and reverts if they fail. What is it doing in search terms?",
          a: "Depth-first search with the test suite as the evaluator. The full algorithm is rare, but its pieces show up wherever there's a cheap, reliable check for partial progress.",
          points: ["Depth-first search", "Test suite is the evaluator", "Borrow search when a cheap reliable check exists"],
          options: [
            { t: "Self-consistency, with the tests as the vote", ok: false, why: "There's no vote over parallel samples; it tries one path and backs out." },
            { t: "Breadth-first search over every possible fix", ok: false, why: "It goes deep on one fix and backtracks, rather than expanding all of them." },
            { t: "Reflexion, since it learns a written lesson from each failure", ok: false, why: "Reflexion writes and stores a verbal lesson; reverting on a failed test is search." },
            { t: "Depth-first search, with the test suite as the evaluator", ok: true },
          ],
        },
      ],
    },
    "plan-then-act": {
      attempt: "Before your agent runs a multi-step task with side effects, it writes a plan as structured data. What can the harness usefully check before anything runs? (select all that apply)",
      attemptOptions: [
        { t: "That every step names a tool that exists", ok: true, why: "A cheap, deterministic check against the tool registry." },
        { t: "That every step's arguments match the tool's schema", ok: true, why: "Also checkable against the registry, before any side effect." },
        { t: "That the plan will succeed once it meets the real environment", ok: false, why: "No check before running can promise that; plans need a re-plan path." },
        { t: "That the model is confident in its plan", ok: false, why: "Confidence isn't a check; validity against tools and constraints is." },
        { t: "That the plan respects the task's stated constraints", ok: true, why: "Failures like a blown budget are visible once the plan is written down." },
      ],
      recall: [
        {
          id: "ag.plan.plan-metrics",
          q: "Which planning metrics does Chip Huyen suggest tracking? (select all that apply)",
          a: "The share of plans that are valid, how many tries it takes to get one valid plan, and how many steps call a tool that doesn't exist, use invalid parameters, or use valid parameters with wrong values. All are cheap, deterministic checks against your tool registry.",
          points: ["Share of valid plans", "Tries to reach a valid plan", "Steps with unknown tools, invalid or wrong-valued parameters"],
          options: [
            { t: "How many steps call a tool that doesn't exist", ok: true },
            { t: "The average length of a plan in tokens", ok: false, why: "Length isn't one of the suggested metrics." },
            { t: "The share of plans that are valid", ok: true },
            { t: "How confident the model says it is in each plan", ok: false, why: "Self-reported confidence isn't a deterministic check." },
            { t: "How many tries it takes to get one valid plan", ok: true },
          ],
        },
        {
          id: "ag.plan.keep-plan",
          q: "A plan in early conversation history drifts out of view as context fills. Which production fixes keep it in reach? (select all that apply)",
          a: "Write it to external storage, as Anthropic's research lead did because context past 200,000 tokens was truncated. Or recite it: Manus has the agent rewrite a todo.md, pushing current goals to the end of the context where the model attends best.",
          points: ["Save it to external storage", "Recite it by rewriting a todo file", "The end of the context gets the best attention"],
          options: [
            { t: "Save the plan to external storage outside the context", ok: true },
            { t: "Keep it only in the first user message, where it started", ok: false, why: "That's where it drifts out of view as the context fills." },
            { t: "Have the agent rewrite a todo file, pushing the goals to the end of the context", ok: true },
            { t: "Switch to a larger window so the plan never gets truncated", ok: false, why: "A larger window delays truncation but the plan still drifts out of view." },
          ],
        },
        {
          id: "ag.plan.plan-costs",
          q: "Which are costs of planning up front instead of step-by-step ReAct? (select all that apply)",
          a: "An extra call before work starts, plans that go stale when early results surprise you (so you need a re-plan path), and over-detailed plans that lock in guesses made with the least information. In return the plan can be validated, progress is visible and resumable, and it's easier to show a human.",
          points: ["An extra call up front", "Plans go stale; need a re-plan path", "Over-detailed plans lock in early guesses"],
          options: [
            { t: "Progress is harder to resume after a crash", ok: false, why: "The reverse: a written plan makes progress visible and resumable." },
            { t: "Plans go stale when early results surprise you, so you need a re-plan path", ok: true },
            { t: "An extra call before work starts", ok: true },
            { t: "It's harder to show a human for approval", ok: false, why: "A written plan is easier to show a human, not harder." },
            { t: "Over-detailed plans lock in guesses made with the least information", ok: true },
          ],
        },
      ],
    },
    "reflection-and-reflexion": {
      attempt: "You add 'Now review your work and fix any problems' after every step of an agent that writes marketing copy, with no tests or validators. What's the likely result?",
      attemptOptions: [
        { t: "A large quality gain, like Reflexion's results on coding", ok: false, why: "Reflexion worked on coding because there was a test to fail; here there's no signal." },
        { t: "No real effect on cost, since each review is short", ok: false, why: "Every reflection is at least one more call, adding cost and latency." },
        { t: "Mostly cost: with no signal it approves itself or invents problems", ok: true, why: "A reviewer told to find problems will always report something." },
        { t: "It reliably catches problems a person would have flagged", ok: false, why: "Without a check to reflect against, self-critique isn't reliable." },
      ],
      recall: [
        {
          id: "ag.plan.reflexion",
          q: "What is Reflexion, and what did it reach on HumanEval?",
          a: "A learning loop without weight changes: after a failed attempt, the agent writes a short verbal lesson, stores it in episodic memory and reads those lessons on the next attempt. It reached 91% pass@1 on HumanEval against 80% for GPT-4, the previous state of the art.",
          points: ["Verbal lesson after a failure", "Stored in episodic memory, read next attempt", "No weight changes", "91% vs 80% on HumanEval"],
          options: [
            { t: "Fine-tuning on failed attempts; 91% against 80% on HumanEval", ok: false, why: "Reflexion changes no weights; it stores written lessons." },
            { t: "Written lessons from failures, stored and re-read on the next try; 80% against 91% for GPT-4", ok: false, why: "Reversed: Reflexion reached 91%, GPT-4 80%." },
            { t: "Written lessons from failures, stored and re-read on the next try; 91% against 80%", ok: true },
            { t: "A review step after every attempt, successful or not; 91% against 80%", ok: false, why: "The lesson is written after a failed attempt, grounded in that failure." },
          ],
        },
        {
          id: "ag.plan.signal",
          q: "Which of these make reflection worth its cost? (select all that apply)",
          a: "A real failure signal to reflect on, such as a failing test, a tool error or a validator rejection, and triggering reflection after that signal rather than after every step. Without a signal, self-critique becomes the model approving its own output or inventing problems.",
          points: ["Grounded in a real signal: test, tool error, validator", "Triggered by a failure, not every step", "No signal means mostly cost"],
          options: [
            { t: "Triggering it when a test fails, a tool errors or a validator rejects output", ok: true },
            { t: "Telling the reviewer to find problems so it doesn't just approve", ok: false, why: "A reviewer told to find problems will always report something." },
            { t: "Letting the agent judge whether the whole task is complete", ok: false, why: "That's the worst version: sessions declared the project done too early." },
            { t: "Grounding the lesson in a real error rather than the model's opinion", ok: true },
          ],
        },
        {
          id: "ag.plan.self-done",
          q: "Anthropic's long-running harness saw later sessions declare the project done too early and mark features complete without testing. What fixed it?",
          a: "An external check: browser automation that actually exercised each feature, instead of letting the agent judge its own completion.",
          points: ["The agent judging its own completion is the failure", "Fix was external", "Browser automation exercised each feature"],
          options: [
            { t: "Browser automation that actually exercised each feature", ok: true },
            { t: "A stricter prompt telling it not to stop early", ok: false, why: "The fix was external; prompting the same judge doesn't change who judges." },
            { t: "A second model reviewing the finished code for completeness", ok: false, why: "A reviewer without a real signal tends to approve or invent problems." },
            { t: "More reflection steps at the end of each session", ok: false, why: "Reflection needs a signal; the fix supplied one by running the features." },
          ],
        },
      ],
    },
    "choosing-how-much-reasoning-to-buy": {
      attempt: "You're starting a new agent and want better accuracy. What should you add first?",
      attemptOptions: [
        { t: "Self-consistency with several samples on every step", ok: false, why: "Voting multiplies calls; save it for steps your traces show fail single-shot." },
        { t: "Tree search over each decision", ok: false, why: "The most expensive option, and it needs a cheap evaluator and cheap backtracking." },
        { t: "Let the model reason between tool calls", ok: true, why: "The cheap end and the ReAct default; add more only as evals justify." },
        { t: "A reflection step after every action", ok: false, why: "Reflection pays after a failure signal, not after every step." },
      ],
      recall: [
        {
          id: "ag.plan.default-stack",
          q: "In what order does the default stack add reasoning techniques?",
          a: "First let the model reason between tool calls; then, for longer tasks, have it write a structured plan, validate it and keep it in a file it re-reads. Next, wire real checks into the loop and let it reflect when they fail. Only then consider voting or search, on the specific steps where traces show single-shot errors.",
          points: ["Reason between tool calls", "Structured, validated plan in a file", "Real checks and reflection on failure", "Voting or search last, only where traces show errors"],
          options: [
            { t: "Voting, then a structured plan, then reflection, then reasoning between calls", ok: false, why: "Voting is the most expensive and comes last, not first." },
            { t: "Reflection on every step, then a plan, then voting, then search", ok: false, why: "Reflection comes after real checks are wired in, and is triggered by failures." },
            { t: "Reasoning between calls, a validated plan, checks with reflection, then voting", ok: true },
            { t: "A validated plan, reasoning between calls, search, then reflection", ok: false, why: "Reasoning between calls is the default starting point; search comes last." },
          ],
        },
        {
          id: "ag.plan.needs",
          q: "Which pairings of technique and what it needs are right? (select all that apply)",
          a: "Chain of thought needs nothing, and self-consistency needs a comparable final answer. Tree search needs a cheap check on partial states and cheap backtracking. Plan-then-act needs a tool registry to validate against, and reflection needs a real failure signal.",
          points: ["Self-consistency: comparable answer", "Tree search: cheap partial check, cheap backtracking", "Plan-then-act: a tool registry", "Reflection: a real failure signal"],
          options: [
            { t: "Plan-then-act: a test suite to run the plan against", ok: false, why: "It needs a tool registry to validate the plan against." },
            { t: "Self-consistency: a final answer that can be compared", ok: true },
            { t: "Reflection: a real failure signal", ok: true },
            { t: "Chain of thought: a cheap evaluator for each step", ok: false, why: "Chain of thought needs nothing extra." },
            { t: "Tree search: a cheap check on partial states, and cheap backtracking", ok: true },
          ],
        },
        {
          id: "ag.plan.real-lever",
          q: "Where do most production planning gains come from?",
          a: "From making the plan inspectable and the checks real, not from cleverer prompting. A plan the harness can validate and a test the agent can fail beat another round of the model thinking harder.",
          points: ["Inspectable plans", "Real checks the agent can fail", "Not cleverer prompting"],
          options: [
            { t: "Cleverer reasoning prompts that make the model think harder", ok: false, why: "That's the lever the chapter says matters less." },
            { t: "Using the largest model on every step", ok: false, why: "Effort can vary by step; the bigger gain is inspectable plans and real checks." },
            { t: "Sampling more reasoning paths and voting", ok: false, why: "Voting is a late addition, only on steps where traces show errors." },
            { t: "Plans the harness can validate, and checks that can fail", ok: true },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
