import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "what-a-harness-is": {
      attempt: "Two teams run the same model on the same benchmark and get noticeably different scores. What is the most likely reason?",
      attemptOptions: [
        { t: "They wrapped it in different harnesses: loops, tools, context and prompts", ok: true, why: "The model only turns text into text; the code around it shapes what it can do, so you always measure model and harness together." },
        { t: "Sampling randomness: rerun both a few times and the gap closes", ok: false, why: "Noise exists, but swapping the scaffold alone has been shown to move measured results, so the gap is often real." },
        { t: "One team used a stale copy of the weights", ok: false, why: "Possible, but nothing points to it; the code around the model is the far more common difference." },
        { t: "The benchmark is unreliable, so scores across teams can't be compared at all", ok: false, why: "The benchmark can be fine; the teams were simply evaluating different systems, since the harness is part of the agent." },
      ],
      recall: [
        {
          id: "ag.harness.definition",
          q: "Which of these jobs belong to the harness rather than the model? (select all that apply)",
          a: "The model only turns text into text. The harness runs the loop, executes tools, decides what goes into the context, asks for permission and saves state.",
          points: ["Model: text in, text out", "Harness: loop and tool execution", "Harness: context, permissions, saved state"],
          options: [
            { t: "Running the loop and executing the tools the model asks for", ok: true },
            { t: "Deciding what goes into the context window on each turn", ok: true },
            { t: "Asking the user for permission and saving session state", ok: true },
            { t: "Choosing which tool call to propose next", ok: false, why: "Proposing the next action is the model's text output; the harness decides whether and how to run it." },
            { t: "Nothing much: the harness is a thin wrapper that passes messages through", ok: false, why: "The chapter argues the opposite: the harness changes results and should be treated as product code." },
          ],
        },
        {
          id: "ag.harness.matters",
          q: "Which pieces of evidence show that the harness changes an agent's results? (select all that apply)",
          a: "METR saw some models' measured time horizons change when it switched scaffolds (Vivaria to Inspect). SWE-agent's custom agent-computer interface reached 12.5% on SWE-bench, arguing agents need interfaces built for them. Manus rebuilt its framework four times. So you evaluate a model plus a harness, never a model alone.",
          points: ["Switching scaffolds moved METR's measured time horizons", "SWE-agent: interface design for agents, 12.5% on SWE-bench", "Evaluate model and harness together; version and test the harness"],
          options: [
            { t: "Switching evaluation scaffolds changed some models' measured time horizons at METR", ok: true },
            { t: "SWE-agent built an interface designed for agents and reached 12.5% on SWE-bench", ok: true },
            { t: "Manus rebuilt its agent framework four times", ok: true },
            { t: "Benchmarks now fix the harness, so only the model varies between submissions", ok: false, why: "The chapter's point is that results depend on the harness; you are always evaluating the pair." },
            { t: "Harness changes matter only for small models; frontier models are unaffected", ok: false, why: "The chapter makes no such split, and its advice is to treat any harness as versioned, tested product code." },
          ],
        },
      ],
    },
    "the-loop-and-its-exits": {
      attempt: "Your agent loop stops only when the model replies with no tool calls. What can go wrong? (select all that apply)",
      attemptOptions: [
        { t: "It can loop forever when the model keeps calling tools", ok: true, why: "Without a maximum number of turns nothing ends a run that never stops asking for tools." },
        { t: "It keeps burning budget after a fatal error", ok: true, why: "An error is its own exit; without it the loop carries on spending." },
        { t: "The model can declare itself done while the tests still fail", ok: true, why: "If only the model decides, nothing checks the claim; a stop hook can send it back to work." },
        { t: "Nothing: a reply without tool calls is the only reliable way to know the task is done", ok: false, why: "It is one of four exits, and the model's own sense of done is not a guarantee." },
      ],
      recall: [
        {
          id: "ag.harness.exits",
          q: "Which are the exit conditions a production run loop needs? (select all that apply)",
          a: "OpenAI's guide lists four: the model calls a final-output tool, the model replies with no tool calls, an error occurs, or the maximum number of turns is reached. Leave one out and the agent stops mid-task, loops forever, or burns budget after a fatal error.",
          points: ["Final-output tool call", "Reply with no tool calls", "Error", "Max turns, reported as giving up"],
          options: [
            { t: "The model calls a final-output tool", ok: true },
            { t: "The model replies with no tool calls", ok: true },
            { t: "An error occurs", ok: true },
            { t: "A maximum number of turns is reached", ok: true },
            { t: "The context window fills up", ok: false, why: "Near the limit the harness compacts inside the loop and carries on; a full window is not an exit." },
            { t: "A tool call is denied by the permission check", ok: false, why: "A denial goes back to the model as a result so it can adapt; the loop continues." },
          ],
        },
        {
          id: "ag.harness.stophook-escape",
          q: "In Claude Code, how does the harness keep a stop hook from trapping the agent forever?",
          a: "A stop hook can reject 'I'm done' and send the agent back with feedback, but Claude Code overrides the hook after 8 consecutive blocks with no tool call in between, so a broken hook cannot hold the agent forever.",
          points: ["Stop hook can reject the stop and give feedback", "Overridden after 8 consecutive blocks", "Only blocks with no tool call in between count"],
          options: [
            { t: "It overrides the hook after 8 consecutive blocks with no tool call in between", ok: true },
            { t: "It times the hook out after 8 seconds and treats the stop as accepted", ok: false, why: "The escape counts consecutive blocks, not seconds." },
            { t: "It lets the hook block only once per session", ok: false, why: "The hook can send the agent back repeatedly; only a run of blocks without any tool call trips the override." },
            { t: "It relies on max turns alone, so the hook has no special limit", ok: false, why: "The chapter describes a specific override for the stop hook so a buggy check can't trap the agent." },
          ],
        },
        {
          id: "ag.harness.loop-lines",
          q: "Which statements about a production harness loop are true? (select all that apply)",
          a: "The permission check sits between the model's proposed call and its execution. Compaction happens inside the loop. Hitting max turns is an explicit give-up the caller can see, not a silent truncation.",
          points: ["Model proposes, harness disposes", "Compaction inside the loop", "Giving up is a visible outcome"],
          options: [
            { t: "Permissions are checked between the model's request and the tool running", ok: true },
            { t: "Compaction runs inside the loop, not as a separate job", ok: true },
            { t: "Reaching max turns should be reported as giving up, not passed off as an answer", ok: true },
            { t: "On max turns, return the last reply as if it were the final answer", ok: false, why: "That hides the failure; the caller should see the agent gave up." },
            { t: "Permissions are best checked once at session start for all tools", ok: false, why: "The check happens per call, between what the model proposes and what runs." },
          ],
        },
      ],
    },
    "the-tool-registry": {
      attempt: "You connect several MCP servers and the agent now has a long list of tools. What does that cost you? (select all that apply)",
      attemptOptions: [
        { t: "Every tool definition is sent and paid for on every turn", ok: true, why: "Definitions sit in the prompt, so a large set costs tokens on each request." },
        { t: "A big toolset can crowd out the task itself in the context", ok: true, why: "Space taken by definitions is space the task doesn't get." },
        { t: "Adding or removing tools mid-run can break the prompt cache", ok: true, why: "Tool definitions sit at the top of the prompt, so changing them invalidates what was cached." },
        { t: "Nothing, as long as the model is told to ignore the tools it doesn't need", ok: false, why: "Ignored tools are still sent and billed on every turn." },
      ],
      recall: [
        {
          id: "ag.harness.lazy-tools",
          q: "How can a harness keep many tools available without paying for all their definitions on every turn, and what is the catch?",
          a: "Show a short index and load full definitions on demand, as Claude Code does for MCP tools via a tool search step (just-in-time retrieval for the toolset). The catch is caching: changing the loaded tool list rewrites the top of the prompt and invalidates the cache, which is why Manus keeps all tools in place and masks the disallowed ones by name prefix.",
          points: ["Short index, load definitions on demand", "Changing the tool list breaks the cache", "Alternative: keep tools fixed and mask by prefix"],
          options: [
            { t: "Load definitions on demand via tool search, but changing the list can break the cache", ok: true },
            { t: "Load definitions on demand; caching is unaffected because tools sit outside the prompt", ok: false, why: "Tool definitions sit at the top of the prompt, so changing them rewrites it and breaks the cache." },
            { t: "Shorten every description to one word; there is no real catch", ok: false, why: "Vague descriptions hurt tool choice, and the chapter's answer is on-demand loading, not starving descriptions." },
            { t: "Remove and re-add tools each step to match the plan; masking is only for security", ok: false, why: "Swapping tools each step is exactly what breaks the cache; Manus masks tools to avoid that." },
          ],
        },
        {
          id: "ag.harness.tool-output",
          q: "Which are sound harness rules for tool results? (select all that apply)",
          a: "Cap result size (Claude Code caps tool responses at 25,000 tokens by default) and keep typical results far smaller with pagination, filtering and truncation that says how to get more. When a tool fails, return the error to the model as a tool result instead of crashing; Manus keeps failed actions and stack traces in context so the model doesn't repeat them.",
          points: ["Cap result size (25,000 tokens by default in Claude Code)", "Paginate/filter/truncate with a note", "Errors go back as results, kept in context"],
          options: [
            { t: "Cap the size of any one result, and aim for results far smaller than the cap", ok: true },
            { t: "When truncating, add a note saying how to fetch more", ok: true },
            { t: "Return a tool's error to the model as a result instead of crashing the loop", ok: true },
            { t: "Strip failed actions from context so they don't confuse the model", ok: false, why: "Manus keeps them on purpose: the failures help the model avoid repeating the mistake." },
            { t: "Let large results through whole, since compaction will clean up afterwards", ok: false, why: "One huge result can refill the window right after compaction and cause thrashing; bound it at the source." },
          ],
        },
      ],
    },
    "permissions-and-the-sandbox": {
      attempt: "You deny your agent's web-fetch tool for a domain. The agent can also run shell commands. Is the domain now unreachable?",
      attemptOptions: [
        { t: "No: it can still run curl to that domain unless an OS-level sandbox blocks it", ok: true, why: "A tool rule only covers that tool; a sandbox covers every process the agent starts." },
        { t: "Yes: the harness checks every call, so the deny rule covers all network access", ok: false, why: "The rule is attached to one tool; a shell command is a different tool that the rule doesn't see." },
        { t: "Yes, as long as auto mode's classifier is switched on", ok: false, why: "A classifier can be wrong, so anything that must never happen needs a hard rule or sandbox, not judgement." },
        { t: "No, but only because models ignore deny rules when they are confident", ok: false, why: "The harness enforces the rule; the gap is that the rule only covers one tool." },
      ],
      recall: [
        {
          id: "ag.harness.two-layers",
          q: "What is the difference between a permission rule and a sandbox, and why do you want both?",
          a: "A permission rule is checked by the harness and covers a specific tool; a sandbox is enforced by the operating system and covers every process the agent starts. A web-fetch deny rule doesn't stop curl unless the sandbox is on, so the layers cover each other's gaps.",
          points: ["Rule: harness-checked, per tool", "Sandbox: OS-enforced, every process", "Example: web-fetch rule vs curl"],
          options: [
            { t: "Harness checks a rule per tool; the OS enforces a sandbox on every process; each covers the other's gaps", ok: true },
            { t: "A sandbox is checked by the harness per tool; a rule is enforced by the OS, so the sandbox alone is enough", ok: false, why: "That is reversed: rules are harness checks, sandboxes are OS boundaries, and you want both." },
            { t: "They are the same thing under different names; pick whichever your harness supports", ok: false, why: "They act at different layers, which is why a tool deny rule doesn't stop curl but a sandbox does." },
            { t: "A rule protects remote APIs and deploys; a sandbox protects local files only", ok: false, why: "Remote side effects are outside any local sandbox, but rules don't cover them by magic either; rules are per tool." },
          ],
        },
        {
          id: "ag.harness.sandbox-limits",
          q: "Which statements about permission modes and sandboxes are true? (select all that apply)",
          a: "Claude Code has four permission modes (manual, accept edits, plan, auto with a classifier); Codex has read-only, workspace-write (its local default) and danger-full-access sandboxes. A classifier can be wrong, so anything that must never happen belongs in a deny rule or hook. Remote side effects like APIs and deploys are outside any local sandbox.",
          points: ["Modes span human-approves-all to software-approves-most", "Codex default: workspace-write", "Never-happen rules go in deny rules or hooks", "Remote side effects escape the local sandbox"],
          options: [
            { t: "Codex's default sandbox for local work is workspace-write", ok: true },
            { t: "Anything that must never happen belongs in a deny rule or hook, not auto mode's judgement", ok: true },
            { t: "API calls and deploys are outside any local sandbox", ok: true },
            { t: "Auto mode's classifier is reliable enough to replace deny rules", ok: false, why: "A classifier can be wrong; hard guarantees need deterministic rules." },
            { t: "A sandbox makes everything inside its boundary safe, so scope barely matters", ok: false, why: "Anything inside the boundary is fair game, so it must be scoped tightly." },
          ],
        },
      ],
    },
    "hooks-making-things-happen-every-time": {
      attempt: "Your agent sometimes force-pushes even though the instruction file says 'NEVER force-push' in capitals. What is the best fix?",
      attemptOptions: [
        { t: "A before-tool hook that blocks the command and tells the model to push a new branch", ok: true, why: "A hook runs every time; the explanation lets the model adapt instead of retrying blindly." },
        { t: "Repeat the rule in the system prompt and the instruction file, with stronger wording", ok: false, why: "Prompt text is read with no guarantee; wording it more strongly doesn't make it a guarantee." },
        { t: "A before-tool hook that blocks it and returns just 'denied'", ok: false, why: "It blocks, but a bare 'denied' leaves the model guessing and retrying." },
        { t: "Switch to a larger model that follows instructions more closely", ok: false, why: "Better following is still following; a rule that can't slip belongs in code the harness runs." },
      ],
      recall: [
        {
          id: "ag.harness.prompt-vs-hook",
          q: "Which of these are enforced by the harness every time, rather than read by the model with no guarantee? (select all that apply)",
          a: "Hooks, deny rules and managed settings are executed by the harness every time. Prompts, CLAUDE.md files and skills are read by the model, which usually follows them but sometimes doesn't. A rule that can't slip belongs in harness configuration.",
          points: ["Guaranteed: hooks, deny rules, managed settings", "Not guaranteed: prompts, CLAUDE.md, skills", "Prompt for judgement, hooks for guarantees"],
          options: [
            { t: "Hooks", ok: true },
            { t: "Deny rules", ok: true },
            { t: "Managed settings", ok: true },
            { t: "A CLAUDE.md instruction file", ok: false, why: "It is loaded every session, but the model reads it with no guarantee it will follow it." },
            { t: "A skill describing the required procedure", ok: false, why: "Skills are read by the model like prompts; nothing forces the steps to happen." },
          ],
        },
        {
          id: "ag.harness.hook-uses",
          q: "Which are sensible hooks at the points the chapter names? (select all that apply)",
          a: "Before a tool: block writes outside the project or force-pushes. After a tool: run the formatter, redact secrets from output. On stop: run the tests and reject the stop if they fail (Claude Code's stop hook does this by exiting with code 2). On session start: load the progress file and recent git log.",
          points: ["Before tool: block dangerous calls", "After tool: format, redact secrets", "On stop: run tests, exit code 2 rejects", "Session start: load progress and git log"],
          options: [
            { t: "After a tool: redact secrets from its output before the model sees them", ok: true },
            { t: "On stop: run the tests and reject the stop with the failure if they fail", ok: true },
            { t: "On session start: load the progress file and recent git log", ok: true },
            { t: "Before a tool: ask the model whether the call is safe and trust its answer", ok: false, why: "That puts the guarantee back in the model's judgement; a hook is deterministic code." },
            { t: "On stop: exit with code 0 to send the agent back to work", ok: false, why: "In Claude Code it is exit code 2 that rejects the stop and returns the failure." },
          ],
        },
      ],
    },
    "context-sessions-and-checkpoints": {
      attempt: "Early in a long chat you gave the agent a detailed rule. Hours later, after compaction, it stops following it. Where should the rule have gone?",
      attemptOptions: [
        { t: "In the project instruction file", ok: true, why: "Compaction can drop detailed early instructions; lasting rules belong in the instruction file, which is loaded into every session." },
        { t: "Repeated in the chat every hour so it stays recent", ok: false, why: "It works by accident and costs tokens; the instruction file is the place for rules that must last." },
        { t: "In a checkpoint, so the rule can be rolled back to", ok: false, why: "Checkpoints snapshot edited files for rollback; they don't put rules into the context." },
        { t: "Nowhere: turn off compaction for long sessions", ok: false, why: "Without compaction the window fills and the run can't continue." },
      ],
      recall: [
        {
          id: "ag.harness.compaction",
          q: "Which statements about compaction in Claude Code are true? (select all that apply)",
          a: "Near the limit the harness summarises and continues. It keeps architectural decisions, unresolved bugs and the five most recently accessed files; detailed early instructions can be lost. If one huge tool output refills the window right after compaction, it gives up after a few attempts instead of compacting forever.",
          points: ["Keeps decisions, unresolved bugs, 5 most recent files", "Early detailed instructions can be lost", "Thrashing: gives up after a few attempts"],
          options: [
            { t: "It keeps architectural decisions, unresolved bugs and the five most recently accessed files", ok: true },
            { t: "Detailed instructions from early in the chat can be lost", ok: true },
            { t: "If a huge output refills the window right away, it gives up after a few attempts", ok: true },
            { t: "It keeps every file the session has touched, so nothing needs re-reading", ok: false, why: "Only the five most recently accessed files are kept." },
            { t: "It compacts repeatedly until the window fits, however many attempts that takes", ok: false, why: "That is the thrashing loop the harness avoids by giving up after a few tries." },
          ],
        },
        {
          id: "ag.harness.checkpoints",
          q: "Checkpoints let you roll back an agent's work. What can't they undo, and what governs that instead?",
          a: "Checkpoints snapshot edited local files. Remote side effects such as database writes, API calls and deploys can't be checkpointed, so they are governed by permissions instead. Local state is undoable, remote state is not, and the harness should treat them differently.",
          points: ["Checkpoints cover local edited files", "Remote side effects can't be rolled back", "Permissions govern remote actions"],
          options: [
            { t: "Remote side effects like database writes and deploys; permissions govern those", ok: true },
            { t: "Shell commands that edit local files in the workspace; the sandbox governs those", ok: false, why: "Edited local files are exactly what checkpoints snapshot." },
            { t: "Nothing: a checkpoint captures the full state of every system the agent touched", ok: false, why: "It only snapshots local files; a sent API call or deploy has already happened." },
            { t: "The conversation history; compaction governs that", ok: false, why: "Sessions are stored as JSONL and can be resumed or forked; the unrecoverable part is remote side effects." },
          ],
        },
        {
          id: "ag.harness.memory-file",
          q: "Claude Code's auto-memory file contributes only its first 200 lines or 25KB at session start. What follows for what you put in instruction files?",
          a: "Every line is paid for on every task, so keep them short: include what the agent can't infer from the code and anything you had to correct twice.",
          points: ["Loaded every session, paid every task", "Only what can't be inferred from code", "Anything corrected twice"],
          options: [
            { t: "Keep it short: what it can't infer from the code and what you corrected twice", ok: true },
            { t: "Fill it up to the limit, since loaded lines cost nothing after the first task", ok: false, why: "Every line is paid for on every task." },
            { t: "Put a summary of the codebase's structure, so the agent never has to read files", ok: false, why: "That is what the agent can infer from the code; it wastes the budget." },
            { t: "Put only rules that must never be broken, since the file is enforced every time", ok: false, why: "The file is read by the model with no guarantee; must-never rules belong in hooks or deny rules." },
          ],
        },
      ],
    },
    subagents: {
      attempt: "Why hand a codebase-wide search to a subagent instead of doing it in the main agent?",
      attemptOptions: [
        { t: "To keep intermediate search output out of the main context", ok: true, why: "The main benefit is context hygiene: the parent gets a short summary, not the exploration." },
        { t: "Because it is always faster", ok: false, why: "A fresh subagent must rebuild context and can be slower than doing the work inline." },
        { t: "Because it saves tokens overall", ok: false, why: "Subagents mostly cost tokens; what they save is the main agent's context." },
        { t: "So the parent sees every file the search touched in full detail", ok: false, why: "The parent sees only the returned summary; that is the point and also the cost." },
      ],
      recall: [
        {
          id: "ag.harness.subagent-what",
          q: "What is a subagent, and what does its parent get back?",
          a: "A second model run with its own fresh context, started by the main agent through a tool call. It does a side task and returns only a summary; Anthropic describes subagents spending tens of thousands of tokens exploring and returning a condensed 1,000 to 2,000 tokens.",
          points: ["Separate model run, fresh context", "Started via a tool call", "Returns only a condensed summary (1,000–2,000 tokens)"],
          options: [
            { t: "A separate model run with a fresh context that returns only a condensed summary", ok: true },
            { t: "A thread that shares the parent's context and streams every step back to it", ok: false, why: "It has its own fresh context; the parent sees only the summary." },
            { t: "A cheaper model that replaces the main agent once the task gets long", ok: false, why: "It handles a side task and returns; the main agent keeps going." },
            { t: "A copy of the main agent with its full history, so it can pick up where the parent left off", ok: false, why: "It starts knowing nothing and must regather context." },
          ],
        },
        {
          id: "ag.harness.subagent-costs",
          q: "Which are real costs or useful controls for subagents? (select all that apply)",
          a: "Costs: tokens, time to regather context, and lost nuance, since the parent sees only the summary and workers that can't see each other's choices produce parts that don't fit. Controls: a per-subagent tool list (read-only for a reviewer), a per-subagent model (cheaper for search), and passing artifacts by reference.",
          points: ["Costs: tokens, regathering time, lost nuance", "Per-subagent tools and model", "Artifacts by reference"],
          options: [
            { t: "The parent sees only the summary, so choices made inside the subagent can be lost", ok: true },
            { t: "Give a reviewer subagent read-only tools", ok: true },
            { t: "Have subagents write outputs to storage and pass back references", ok: true },
            { t: "Subagents work best for writing code in parallel from day one", ok: false, why: "Start with read-only investigation; hold off on parallel writers until evals show the merged result holds together." },
            { t: "Every subagent should use the strongest model, since it works without supervision", ok: false, why: "Simple search and summarisation can use a cheaper model." },
          ],
        },
      ],
    },
    "building-your-own-harness": {
      attempt: "You are building a small harness from scratch. Which should come first?",
      attemptOptions: [
        { t: "The loop with all its exits plus a log of every request and response", ok: true, why: "You can't improve an agent whose runs you can't read." },
        { t: "Subagents, so the main context stays small from the start", ok: false, why: "Subagents come last, once you know which side tasks bloat the context." },
        { t: "A well-tuned system prompt", ok: false, why: "Build the loop, the log and the boundaries before you tune the prompt." },
        { t: "An agent framework, so you never have to look at the raw prompts yourself", ok: false, why: "Frameworks can hide the actual prompts and responses; start with the model API, and read a framework's code if you adopt one." },
      ],
      recall: [
        {
          id: "ag.harness.build-order",
          q: "Which statements about the order for building a harness are true? (select all that apply)",
          a: "Loop with all four exits and an event log; a small tool registry with size caps and errors as results; a sandbox and deny list (start read-only) before touching anything real; a stop hook that runs your checks; context management; resumable sessions then checkpoints; subagents last.",
          points: ["Loop, exits and log first", "Sandbox and deny list before anything real, start read-only", "Stop hook runs the checks", "Subagents last"],
          options: [
            { t: "The sandbox and deny list come before the agent touches anything real, starting read-only", ok: true },
            { t: "A stop hook should stop the agent from finishing while the tests fail", ok: true },
            { t: "Subagents come last, once you know which side tasks bloat the context", ok: true },
            { t: "Compaction comes first, since long runs fail without it", ok: false, why: "Context management comes after the loop, tools, boundaries and stop hook, and starts with an instruction file." },
            { t: "Checkpoints come before resumable sessions", ok: false, why: "The order is sessions you can resume, then checkpoints." },
          ],
        },
        {
          id: "ag.harness.three-questions",
          q: "Before letting an agent run unattended, which three questions does Claude Code's documentation suggest, and which harness part answers each?",
          a: "What does it need to know (context and instruction files), can it check its own work (the stop hook and tests), and what is it allowed to touch (permissions and sandbox).",
          points: ["Know → context and instruction files", "Check own work → stop hook and tests", "Allowed to touch → permissions and sandbox"],
          options: [
            { t: "What it needs to know, if it can check its work, what it may touch: context, tests, sandbox", ok: true },
            { t: "How long it may run, how much it may spend, and who reviews it: max turns, budget, a human", ok: false, why: "The chapter's three questions are about knowledge, self-checking and reach." },
            { t: "What it needs to know, which model to use, and which framework: context, model choice, SDK", ok: false, why: "Self-checking and permissions are the missing two; model and framework aren't on the list." },
            { t: "What it may touch, what it must never do, and who approves: sandbox, prompt rules, a reviewer", ok: false, why: "Must-never rules belong in hooks, not prompts, and the list includes what it needs to know and whether it can check its work." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Build a harness for a coding agent that will run unattended overnight in one repo with a test suite, dozens of external MCP tools, tool outputs that can exceed 25,000 tokens, and access to a deploy command.",
    steps: [
      {
        q: "Loop: which exits must the run loop have? (select all that apply)",
        options: [
          { t: "The model replies with no tool calls, or calls a final-output tool", ok: true, why: "These are the two ways the model can signal it is finished." },
          { t: "An error occurs", ok: true, why: "Without it the agent keeps burning budget after a fatal error." },
          { t: "A maximum number of turns, reported to the caller as giving up", ok: true, why: "Without it the agent can loop all night; and the give-up must be visible, not passed off as an answer." },
          { t: "The context window fills up", ok: false, why: "That triggers compaction inside the loop, not an exit." },
          { t: "Any denied tool call ends the run so nothing unsafe can happen", ok: false, why: "A denial goes back to the model as a result so it can try another way." },
        ],
      },
      {
        q: "Tools: the external tools' definitions are large and some outputs are huge. What do you do? (select all that apply)",
        options: [
          { t: "Load tool definitions on demand behind a tool search, keeping the always-loaded set small and stable", ok: true, why: "Every definition costs tokens every turn; a short index plus just-in-time loading avoids that." },
          { t: "Cap each result's size and paginate or truncate with a note on how to get more", ok: true, why: "One huge result can crowd out the task or cause compaction thrashing." },
          { t: "Return tool errors to the model as results instead of crashing the loop", ok: true, why: "The model can use the error to avoid repeating the mistake." },
          { t: "Swap the loaded tools at every step to match what the plan needs next", ok: false, why: "Changing the tool list rewrites the top of the prompt and breaks the cache; mask instead." },
          { t: "Let large outputs through and rely on compaction to clean up", ok: false, why: "A huge output can refill the window right after compaction, and the harness gives up after a few attempts." },
        ],
      },
      {
        q: "Safety: the agent can run shell commands and must never deploy overnight. How do you enforce that?",
        options: [
          { t: "A deny rule or before-tool hook on deploy, plus a workspace-scoped OS sandbox", ok: true, why: "A must-never rule needs deterministic enforcement, and the sandbox covers commands no tool rule anticipated." },
          { t: "A line in the instruction file saying never to deploy", ok: false, why: "The model reads it with no guarantee; must-never rules belong in hooks or deny rules." },
          { t: "Auto mode, so the classifier blocks deploys as risky", ok: false, why: "A classifier can be wrong; anything that must never happen belongs in a deny rule or hook." },
          { t: "A sandbox alone, since it covers every process", ok: false, why: "A deploy is a remote side effect; anything the agent can reach from inside the boundary is fair game, and remote effects sit outside a local sandbox." },
          { t: "Checkpoints, so any deploy that happens overnight can be rolled back in the morning", ok: false, why: "Remote side effects like deploys can't be checkpointed; they must be governed by permissions." },
        ],
      },
      {
        q: "Finishing: how do you stop the agent declaring success with failing tests?",
        options: [
          { t: "A stop hook that rejects the stop with the test failures, with an override after repeated blocks", ok: true, why: "The check runs every time, the model sees why, and an escape (Claude Code: 8 consecutive blocks) stops a broken hook trapping it." },
          { t: "Tell the agent in the prompt to always run the tests before finishing", ok: false, why: "That is a suggestion; the model usually follows it and sometimes doesn't." },
          { t: "A stop hook that rejects every stop with a bare 'denied' until the tests pass, with no limit on blocks", ok: false, why: "A bare denial leaves the model guessing, and with no escape a buggy hook can hold it forever." },
          { t: "Run the tests in the morning and discard the run if they fail", ok: false, why: "It catches the problem, but the agent had all night to fix it and never got the feedback." },
        ],
      },
      {
        q: "Long runs: the night is longer than one context window. What should the harness add? (select all that apply)",
        options: [
          { t: "Put lasting rules in the instruction file, since compaction can lose early detailed instructions", ok: true, why: "The instruction file is loaded every session; chat instructions can be summarised away." },
          { t: "A progress file and git log that a session-start routine reads back", ok: true, why: "A notes file survives a crash or a new session, unlike compaction alone." },
          { t: "Sessions stored as an append-only log that can be resumed", ok: true, why: "The simplest format that supports resume, replay and audit." },
          { t: "Parallel subagents writing code from the start to finish faster", ok: false, why: "Start subagents with read-only investigation; hold off on parallel writers until evals show the merge holds." },
          { t: "Rely on compaction alone, since it is automatic and loses nothing important", ok: false, why: "Compaction loses detail the summariser judged unimportant; combine it with a notes file." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
