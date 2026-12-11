import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-the-numbers": {
      attempt: "The same model gets very different SWE-bench scores under two different agent setups. What most plausibly explains the gap?",
      attemptOptions: [
        { t: "The harness: its tools, their interface and descriptions", ok: true, why: "SWE-agent's gains came from its interface, and rewriting tool descriptions alone took a model to the top of SWE-bench Verified." },
        { t: "Random noise between runs; the setups are effectively equal", ok: false, why: "The documented gaps come from interface and tool changes, not from chance." },
        { t: "Different hardware making one setup's model think faster", ok: false, why: "Speed doesn't change which issues get resolved; what the model sees through its tools does." },
        { t: "One setup quietly saw the benchmark's tests in training", ok: false, why: "Possible in principle, but the chapter's evidence points at the harness, with the model held fixed." },
        { t: "Longer system prompts, since more instructions always help", ok: false, why: "The lever named is the agent-computer interface and tool descriptions, not prompt length." },
      ],
      recall: [
        {
          id: "ag.code.done",
          q: "Which belong in the definition of 'done' for a coding agent? (select all that apply)",
          a: "The output is a diff that applies cleanly, the project's own checks pass, and those checks include a test that fails without the fix. Success is measured by running tests, not by reading the explanation.",
          points: ["Output is a diff, not prose", "The project's own checks pass", "A test that fails without the fix is among them"],
          options: [
            { t: "A diff that applies cleanly to the checked-out repo", ok: true },
            { t: "The project's own checks pass after the change", ok: true },
            { t: "The checks include a test that fails without the fix", ok: true, why: "Otherwise a green suite can mean the bug simply has no test." },
            { t: "A clear written explanation the reviewer agrees with", ok: false, why: "Success is measured by running tests, not by reading the explanation." },
            { t: "The branch is pushed and deployed so the fix is live", ok: false, why: "The blast radius stops at the repo: it may not push, deploy or reach production." },
          ],
        },
        {
          id: "ag.code.halflife",
          q: "A frontier model finishes 320-minute tasks about half the time (Claude Opus 4.5, as of Jan 2026). What does that mean for the design?",
          a: "Hour-scale tasks are within reach, but at 50% success, so the design must catch its own failures rather than trust the agent's word that it finished.",
          points: ["Hour-scale tasks are feasible", "Only at about 50% success", "So the design must catch its own failures"],
          options: [
            { t: "Hour-scale tasks are in reach, but the design must catch the failed half", ok: true },
            { t: "Tasks over an hour should be refused until success rates reach 100%", ok: false, why: "They're within reach now; the answer is to detect failures, not to refuse the work." },
            { t: "Reliability is solved; the remaining half are vague issues nobody could fix", ok: false, why: "50% is a model limit on long tasks, not just bad issues, so failures have to be caught." },
            { t: "Only short tasks should be measured, since long ones are too noisy to grade", ok: false, why: "Long tasks are graded the same way, by running tests; the point is to plan for failure." },
          ],
        },
        {
          id: "ag.code.vague",
          q: "Issue text handed to a coding agent is often vague. How should the design treat that?",
          a: "As a real property of the task, not noise. Underspecified issues are one reason OpenAI gives for the original SWE-bench underrating models.",
          points: ["Vagueness is part of the task", "Underspecified issues made the original SWE-bench underrate models"],
          options: [
            { t: "As noise to strip out before the agent starts, so it sees a clean spec", ok: false, why: "Real issues arrive vague; a design that assumes a clean spec fails on real input." },
            { t: "As a real property of the task that the agent has to cope with", ok: true },
            { t: "As a sign the issue is out of scope, so the agent should refuse it", ok: false, why: "Vague issues are the normal case, not an exception to refuse." },
            { t: "As irrelevant, since benchmarks show vague issues don't affect scores", ok: false, why: "OpenAI names underspecified issues as one reason the original SWE-bench underrates models." },
          ],
        },
      ],
    },
    "the-loop-and-the-tools": {
      attempt: "Your coding agent needs a tool to change code. Which edit interface would you give it?",
      attemptOptions: [
        { t: "Replace one exact snippet that must match once", ok: true, why: "It fails if it matches zero or two places: no counting, no rewriting whole files, and a missed match is a cheap, clear error." },
        { t: "Replace lines start to end by line number", ok: false, why: "Line numbers drift after every edit and force the model to count." },
        { t: "Rewrite the whole file with all of its new contents", ok: false, why: "That costs output tokens and silently drops lines." },
        { t: "Regex replace across every match in the file", ok: false, why: "Matching many places is exactly what an edit should refuse; it hides which one changed." },
        { t: "Let the model run sed through the shell tool", ok: false, why: "That's the same line-and-pattern fragility with no clear error when it misses." },
      ],
      recall: [
        {
          id: "ag.code.edittool",
          q: "Why edit by exact string replacement rather than by line number or whole-file rewrite? (select all that apply)",
          a: "Line numbers drift after every edit and force the model to count; whole-file rewrites cost output tokens and silently drop lines; a failed exact match is a cheap, clear error.",
          points: ["Line numbers drift and force counting", "Whole-file rewrites cost tokens and drop lines", "A failed match is a cheap, clear error"],
          options: [
            { t: "Line numbers drift after every edit and make the model count", ok: true },
            { t: "Whole-file rewrites cost output tokens and silently drop lines", ok: true },
            { t: "A failed match comes back as a cheap, clear error to fix", ok: true },
            { t: "It lets one call change every place a snippet appears at once", ok: false, why: "The tool fails if the snippet matches two places; that refusal is the point." },
            { t: "It runs faster on disk than writing out a file or line range", ok: false, why: "The gain is in what the model gets right, not in disk speed." },
          ],
        },
        {
          id: "ag.code.outputcap",
          q: "A test run prints thousands of lines of log. What should the run tool hand back to the model?",
          a: "The failures and a count, not the log. Cap tool output: Claude Code defaults to 25,000 tokens per tool response (as of Sep 2025).",
          points: ["Return failures and a count", "Cap tool output", "Claude Code's default cap is 25,000 tokens per response"],
          options: [
            { t: "The full log, so the model never misses a clue", ok: false, why: "A noisy log fills the context; output should be capped." },
            { t: "Only the exit code, to keep the context small", ok: false, why: "An exit code says it failed but not what to fix." },
            { t: "The failures and a count, under an output cap", ok: true },
            { t: "A model-written summary of the log in prose", ok: false, why: "The tool should return the failures themselves, not another model's paraphrase." },
          ],
        },
        {
          id: "ag.code.onethread",
          q: "Why does the chapter keep code edits in one thread and give subagents questions, not edits? (select all that apply)",
          a: "Edits carry implicit decisions, and parallel writers make conflicting ones. One thread means every edit knows every earlier edit and there's one history to read; investigation noise can go to read-only subagents.",
          points: ["Edits carry implicit decisions", "Parallel writers make conflicting ones", "One thread keeps one history; subagents get questions"],
          options: [
            { t: "Edits carry implicit decisions that parallel writers would make differently", ok: true },
            { t: "Each edit is then made knowing every earlier edit in the task", ok: true },
            { t: "Subagents can't run tools, so they can only answer questions", ok: false, why: "Subagents can run tools; the reason is conflicting decisions, not capability." },
            { t: "One thread is always faster than splitting the change up", ok: false, why: "It's slower on large changes that could be split; that's a cost the chapter accepts." },
            { t: "Read-only subagents can absorb investigation noise from the main thread", ok: true },
          ],
        },
      ],
    },
    "context-and-memory": {
      attempt: "A repository is far bigger than the context window. How should the agent get code into context?",
      attemptOptions: [
        { t: "A short instructions file up front, then search code on demand", ok: true, why: "That's the hybrid: what can't be inferred is loaded up front, the rest is fetched when needed." },
        { t: "Load the whole repository into a 1M-token window", ok: false, why: "A repo is far bigger than the window, and everything loaded dilutes attention." },
        { t: "Write a summary of every file up front and load the summaries", ok: false, why: "That pays for every file on every task, most of which the task never touches." },
        { t: "Only the instructions file; the model should work from that alone", ok: false, why: "The instructions file holds what the code can't tell you; the code itself still has to be read." },
      ],
      recall: [
        {
          id: "ag.code.instrfile",
          q: "What belongs in the instructions file (CLAUDE.md, AGENTS.md)? (select all that apply)",
          a: "What the model can't infer from the code: the test command, an odd build step, the directory never to touch. Keep it short, since every line is paid for on every task; add a line after correcting the agent on the same thing twice.",
          points: ["Only what can't be inferred from the code", "Short, since every line costs on every task", "Add a line after the second correction"],
          options: [
            { t: "The test command", ok: true },
            { t: "An odd build step the code doesn't reveal", ok: true },
            { t: "A description of what every module does", ok: false, why: "The model can read that from the code; every extra line is paid for on every task." },
            { t: "A directory the agent must never touch", ok: true },
            { t: "Each correction, added the first time you make it", ok: false, why: "The rule of thumb is to add a line after correcting the same thing twice." },
          ],
        },
        {
          id: "ag.code.compaction",
          q: "When Claude Code compacts a full window, what does it keep (as of Sep 2025)? (select all that apply)",
          a: "Architectural decisions, unresolved bugs and the five most recently accessed files. Detailed instructions given early in a chat can be lost, so durable rules belong in the instructions file.",
          points: ["Architectural decisions", "Unresolved bugs", "The five most recently accessed files", "Early chat instructions may be lost"],
          options: [
            { t: "Architectural decisions made so far", ok: true },
            { t: "Bugs that are still unresolved", ok: true },
            { t: "The five most recently accessed files", ok: true },
            { t: "Every detailed instruction given early in the chat", ok: false, why: "Those can be lost in the summary, which is why durable rules go in the instructions file." },
            { t: "The full text of every tool result", ok: false, why: "Compaction exists to drop bulk like that; it keeps decisions, bugs and recent files." },
          ],
        },
        {
          id: "ag.code.jsonlist",
          q: "Across sessions, Anthropic kept the task list in JSON with a pass flag per item. Why JSON rather than Markdown?",
          a: "Models were less likely to rewrite JSON wrongly than Markdown, and the agent was only allowed to flip each item's pass flag.",
          points: ["Models rewrite JSON wrongly less often than Markdown", "The agent may only flip the pass flag"],
          options: [
            { t: "JSON uses fewer tokens than the same list in Markdown", ok: false, why: "Token count isn't the reason given; how reliably the model edits it is." },
            { t: "Models rewrote JSON wrongly less often than Markdown", ok: true },
            { t: "CI tools can only parse JSON, not Markdown", ok: false, why: "The list is for the agent across sessions; the reason is edit reliability." },
            { t: "JSON lets the agent add and reword items more freely", ok: false, why: "The opposite: the agent was only allowed to flip each item's pass flag." },
          ],
        },
      ],
    },
    "deep-dive-making-it-check-its-own-work": {
      attempt: "What is the most common way a coding agent fails?",
      attemptOptions: [
        { t: "It claims 'done' before the work is done", ok: true, why: "Anthropic names early victory and untested 'complete' features as the recurring failures." },
        { t: "It makes an edit with a syntax error", ok: false, why: "A typecheck or build catches that cheaply; the common failure is the false claim of done." },
        { t: "It edits the wrong file", ok: false, why: "That happens, but the chapter names the premature 'done' as the most common failure." },
        { t: "It loops forever calling the same tool", ok: false, why: "Turn caps handle loops; the common failure is stopping too early, not too late." },
        { t: "It refuses tasks it could have completed", ok: false, why: "The failure Anthropic names is the opposite: claiming success it hasn't earned." },
      ],
      recall: [
        {
          id: "ag.code.failingtest",
          q: "Why have the agent write a test that reproduces the issue, watch it fail, and only then fix?",
          a: "Without it, 'all tests pass' can mean the bug has no test. A new failing test proves the issue is reproduced, so its passing proves the fix.",
          points: ["Green can mean the bug has no test", "Watching it fail proves the test reproduces the issue"],
          options: [
            { t: "It raises coverage numbers, which reviewers check before merging", ok: false, why: "The point is proving the fix, not a coverage metric." },
            { t: "Otherwise a green suite can mean the bug has no test", ok: true },
            { t: "Writing the test first makes the model's fix shorter", ok: false, why: "The value is a check on correctness, not shorter code." },
            { t: "The existing suite already covers it; the new test is for style", ok: false, why: "If the suite covered the bug it would already be failing; often it doesn't." },
          ],
        },
        {
          id: "ag.code.stophook",
          q: "How do you make 'run the tests before finishing' guaranteed in Claude Code? (select all that apply)",
          a: "Use a hook, not a prompt: a prompt is usually followed, a hook runs every time. A Stop hook that exits with code 2 sends the agent back to work, and the harness overrides it after 8 consecutive blocks without a tool call so it can't loop forever.",
          points: ["Hooks run every time; prompts are only usually followed", "Stop hook exit code 2 sends the agent back", "Overridden after 8 consecutive blocks without a tool call"],
          options: [
            { t: "Use a hook, since a hook runs every time and a prompt is only usually followed", ok: true },
            { t: "A Stop hook exiting with code 2 sends the agent back to work", ok: true },
            { t: "Write 'ALWAYS run the tests' in the system prompt in capitals", ok: false, why: "A prompt is usually followed, with no guarantee; only a hook runs every time." },
            { t: "The harness overrides the hook after 8 consecutive blocks without a tool call", ok: true },
            { t: "The hook can block indefinitely until the tests finally go green", ok: false, why: "The harness overrides it after 8 consecutive blocks without a tool call, so it can't loop forever." },
          ],
        },
        {
          id: "ag.code.gatecost",
          q: "What are real costs of making tests a hard stop gate? (select all that apply)",
          a: "Slow suites stretch every task, flaky tests trap the agent in retries, and a narrow suite lets a wrong fix through as green. Tests are a strong grader, not a perfect one.",
          points: ["Slow suites stretch every task", "Flaky tests trap retries", "Narrow suites pass wrong fixes"],
          options: [
            { t: "Flaky tests trap the agent in retries", ok: true },
            { t: "It only works in a terminal, not in CI", ok: false, why: "It works the same in a terminal and in CI; that's one of its gains." },
            { t: "A narrow suite lets a wrong fix through as green", ok: true },
            { t: "Slow suites stretch every task", ok: true },
            { t: "A reviewer subagent can't help, since it only reports real problems", ok: false, why: "A reviewer covers some of the gap, but asked to find problems it always finds some, so tell it to skip style." },
          ],
        },
      ],
    },
    "deep-dive-long-tasks-across-sessions": {
      attempt: "A feature will take days, far more than one context window. What makes the agent reliable across sessions?",
      attemptOptions: [
        { t: "Leaving the repo committed, tested and described after each session", ok: true, why: "State lives in the repo, where any fresh session can read it in a minute." },
        { t: "Carrying the model's memory forward with a longer window", ok: false, why: "The harness deliberately doesn't try to carry memory forward." },
        { t: "Compacting repeatedly so one session can run until the feature is done", ok: false, why: "In Anthropic's tests, looping across windows with compaction still fell short of a working app." },
        { t: "Letting each session build as much as it can before the window fills", ok: false, why: "That's the failure: half-built, undocumented code left for the next session." },
      ],
      recall: [
        {
          id: "ag.code.initworker",
          q: "Which statements describe Anthropic's initializer-and-worker design? (select all that apply)",
          a: "The same agent with different first prompts. The initializer runs once and writes a setup script, a progress file, a first commit and a feature list of over 200 items, all failing. Each worker session picks one failing feature, implements it, tests it end to end, commits and updates the progress note.",
          points: ["Same agent, different first prompts", "Initializer: setup script, progress file, first commit, 200+ failing features", "Worker: one feature per session, tested end to end, committed"],
          options: [
            { t: "The initializer writes a feature list of over 200 items, all marked failing", ok: true },
            { t: "Initializer and worker are different, specialised models", ok: false, why: "They're the same agent with different first prompts." },
            { t: "Each worker session picks one failing feature, tests it end to end and commits", ok: true },
            { t: "Workers batch several features per session to save start-up time", ok: false, why: "One feature per session is the rule, so a full window never leaves half-built code." },
            { t: "The initializer also writes a setup script and a progress file", ok: true },
          ],
        },
        {
          id: "ag.code.sessionstart",
          q: "Why does every worker session run a basic end-to-end test before touching anything new?",
          a: "To catch a broken tree left by the previous session before new work hides it.",
          points: ["Catches a broken tree from the previous session", "Before new work hides the breakage"],
          options: [
            { t: "To warm the prompt cache before the real work starts", ok: false, why: "The test checks the code's state; it has nothing to do with caching." },
            { t: "To catch a broken tree before new work hides it", ok: true },
            { t: "To measure how long the suite takes and size the session", ok: false, why: "It's a check of what the last session left, not a timing run." },
            { t: "To decide which feature to flip to passing in the list", ok: false, why: "Features are flipped after they're implemented and tested, not at session start." },
          ],
        },
      ],
    },
    "evals-and-safety": {
      attempt: "You want an eval for your coding agent on your codebase. Where should the tasks come from?",
      attemptOptions: [
        { t: "20 to 50 of your own closed issues and their tests", ok: true, why: "Use the fixing PR's tests. Benchmarks tell you about models; your eval tells you about your harness on your code." },
        { t: "SWE-bench Verified, since it's already cleaned up", ok: false, why: "Benchmarks tell you about models, not about your harness on your code." },
        { t: "Synthetic issues the model writes against your repo", ok: false, why: "Real closed issues with real tests are the source; ideally ones your setup failed." },
        { t: "A few thousand issues so that small changes show up", ok: false, why: "Start with 20 to 50; a big set isn't needed to catch a broken tool." },
      ],
      recall: [
        {
          id: "ag.code.evalrun",
          q: "Which belong in running a coding-agent eval task? (select all that apply)",
          a: "Reset the repo to the parent commit, run the agent, then run the hidden tests; grade the final repo state, not the transcript. Run each task several times and log turns, tool calls, tokens and tool errors.",
          points: ["Reset to parent commit, run, then hidden tests", "Grade the final repo state", "Several trials per task", "Log turns, tool calls, tokens, errors"],
          options: [
            { t: "Reset the repo to the fixing PR's parent commit before the run", ok: true },
            { t: "Grade the final repo state with the hidden tests", ok: true },
            { t: "Grade how sound the agent's reasoning reads in the transcript", ok: false, why: "The outcome is the final repo state, not the transcript; read transcripts to diagnose, not to grade." },
            { t: "Run each task several times, since one run hides flakiness", ok: true },
            { t: "Skip logging tokens and tool calls; only pass or fail matters", ok: false, why: "Logging turns, tool calls, tokens and tool errors per task is how you find what broke." },
          ],
        },
        {
          id: "ag.code.twenty",
          q: "With 20 eval tasks, what can you reliably learn?",
          a: "Only large regressions, such as a broken tool. The confidence interval is too wide to choose between two similar models.",
          points: ["The interval is wide at 20 tasks", "Large regressions show up", "Not enough to separate similar models"],
          options: [
            { t: "Which of two similar models is better on your code", ok: false, why: "At 20 tasks the interval is too wide for that." },
            { t: "Large regressions, such as a broken tool", ok: true },
            { t: "Nothing; evals under a few hundred tasks are pure noise", ok: false, why: "20 tasks are enough to show big effects like a broken tool." },
            { t: "The exact pass rate to within a point or two", ok: false, why: "The interval at 20 tasks is wide; precision needs far more cases." },
          ],
        },
        {
          id: "ag.code.sandbox",
          q: "Which statements about coding-agent safety are true? (select all that apply)",
          a: "The sandbox is the boundary, not the prompt. Blocking a web-fetch tool doesn't stop curl unless the OS sandbox is on. File checkpoints can't undo a database write, an API call or a deploy. Repo secrets, public issue text and network access together are the lethal trifecta, so remove a leg, usually outbound network, for unattended runs.",
          points: ["The sandbox, not the prompt, is the boundary", "Tool blocks don't stop shell equivalents", "Checkpoints can't undo external effects", "Remove a trifecta leg for unattended runs"],
          options: [
            { t: "Blocking the web-fetch tool doesn't stop curl unless the OS sandbox is on", ok: true },
            { t: "File checkpoints make any action undoable, including deploys", ok: false, why: "They undo edits, not a database write, an API call or a deploy; those need permission prompts." },
            { t: "For unattended runs, remove a trifecta leg, usually outbound network", ok: true },
            { t: "A clear system-prompt rule against network access is a sufficient boundary", ok: false, why: "The sandbox is the boundary, not the prompt." },
            { t: "Issue text and comments should be treated as untrusted input", ok: true },
          ],
        },
      ],
    },
    "what-i-d-build-first": {
      attempt: "You have two weeks to build a coding agent. What do you build first?",
      attemptOptions: [
        { t: "The sandbox: repo mounted read-write, no network, no credentials", ok: true, why: "Nothing else is safe to test without it." },
        { t: "The eval of 20 past issues", ok: false, why: "It comes last in the list; running anything needs the sandbox first." },
        { t: "A read-only explorer subagent", ok: false, why: "Subagents are deliberately postponed until transcripts show the main thread drowning." },
        { t: "An agent framework so the loop is ready-made", ok: false, why: "The plain loop runs on the API directly, no framework, so every prompt and response is visible." },
        { t: "The multi-session harness with a progress file", ok: false, why: "Postponed until tasks start exceeding one context window." },
      ],
      recall: [
        {
          id: "ag.code.postpone",
          q: "Which does the chapter deliberately postpone in the first two weeks? (select all that apply)",
          a: "Subagents (until transcripts show the main thread drowning in search output), the multi-session harness (until tasks exceed one window) and cheaper models (until the strongest model hits the quality bar).",
          points: ["Subagents", "Multi-session harness", "Cheaper models"],
          options: [
            { t: "Subagents", ok: true },
            { t: "The stop gate", ok: false, why: "It's step 5: typecheck plus tests as a hook, so the agent can't finish red." },
            { t: "The multi-session harness", ok: true },
            { t: "Cheaper models", ok: true },
            { t: "The instructions file", ok: false, why: "It's step 4, written for one real repo with the test command in it." },
          ],
        },
        {
          id: "ag.code.cheaper",
          q: "When should you try a smaller, cheaper model?",
          a: "After prototyping with the strongest model and hitting the quality bar; then try smaller ones against the eval.",
          points: ["Prototype with the strongest model", "Hit the quality bar first", "Compare smaller models on the eval"],
          options: [
            { t: "From the start, then upgrade only where it fails", ok: false, why: "Start strong so you learn what's possible, then step down." },
            { t: "After the strongest meets the quality bar on the eval", ok: true },
            { t: "Whenever the token bill crosses a budget line", ok: false, why: "The trigger is meeting the quality bar, and the test is the eval, not the bill." },
            { t: "Never; coding needs the strongest model on every call", ok: false, why: "Smaller models are worth trying once the eval can show whether they hold up." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design an agent that takes an issue and a checked-out repo and returns a diff that passes the project's checks, running both beside a developer and unattended in CI, when a frontier model finishes 320-minute tasks only about half the time.",
    steps: [
      {
        q: "What counts as done? (select all that apply)",
        options: [
          { t: "A diff that applies cleanly", ok: true, why: "The output is a diff, not prose." },
          { t: "The project's own checks pass, including a test that fails without the fix", ok: true, why: "Without that test, a green suite can mean the bug has no test." },
          { t: "The agent's summary says the fix is complete", ok: false, why: "The most common failure is saying 'done' when it isn't; done must be checked." },
          { t: "The fix is pushed and deployed", ok: false, why: "The agent may write in the repo, but not push, deploy or reach production." },
        ],
      },
      {
        q: "Which tool design choices belong in the first version? (select all that apply)",
        options: [
          { t: "Edit by exact snippet replacement that fails on zero or two matches", ok: true, why: "No line counting, no dropped lines, and a clear error on a miss." },
          { t: "Require absolute paths", ok: true, why: "Anthropic's agent kept making relative-path mistakes after changing directory." },
          { t: "Return full, uncapped tool output so nothing is hidden", ok: false, why: "Cap output; a noisy test run should return the failures and a count." },
          { t: "A small set: search, ranged read, edit, run", ok: true, why: "Four tools are enough to start; the model sees the repo only through them." },
          { t: "Parallel writer subagents for each file the change touches", ok: false, why: "Parallel writers make conflicting implicit decisions; give subagents questions." },
        ],
      },
      {
        q: "How does the repo get into the agent's context?",
        options: [
          { t: "A short instructions file, then search code on demand", ok: true, why: "Load what can't be inferred; fetch the rest when needed." },
          { t: "Load the full repo into the window, then compact as it fills", ok: false, why: "A repo is far bigger than the window." },
          { t: "A long instructions file describing every module", ok: false, why: "Every line is paid for on every task; keep only what the code can't tell you." },
          { t: "Keep durable rules in the chat so compaction carries them", ok: false, why: "Early chat instructions can be lost in compaction; durable rules go in the file." },
        ],
      },
      {
        q: "How do you stop the agent declaring victory early?",
        options: [
          { t: "Tell it in the prompt to always run the tests", ok: false, why: "Usually followed, with no guarantee." },
          { t: "A stop hook: no stopping until typecheck and tests pass", ok: true, why: "A hook runs every time; done becomes a fact the harness checks." },
          { t: "A reviewer subagent that must approve, told to find any problem", ok: false, why: "A reviewer asked to find problems always finds some; it supplements tests, not replaces them." },
          { t: "Trust its claim but cap it at a fixed number of turns", ok: false, why: "A turn cap stops runaway loops; it doesn't verify the work." },
        ],
      },
      {
        q: "For unattended CI runs, what is the safety boundary? (select all that apply)",
        options: [
          { t: "A sandbox with write access inside the workspace only", ok: true, why: "The sandbox is the boundary, not the prompt." },
          { t: "No outbound network and no credentials by default", ok: true, why: "That removes a leg of the lethal trifecta." },
          { t: "Block the web-fetch tool; that stops all outbound traffic", ok: false, why: "curl still reaches the same host unless the OS sandbox is on." },
          { t: "File checkpoints, so any action can be rolled back", ok: false, why: "Checkpoints can't undo a database write, an API call or a deploy." },
          { t: "Treat issue text and comments as untrusted input", ok: true, why: "Public issues are one leg of the trifecta and a channel for injection." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
