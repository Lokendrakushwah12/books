import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "when-a-task-outlives-one-run": {
      attempt: "A coding agent runs across many sessions to build an app and keeps falling short. What is the most likely root cause?",
      attemptOptions: [
        { t: "Each session starts fresh, and nothing durable carries the work between them", ok: true, why: "The failures come from a stateless process doing durable work, not from the model." },
        { t: "The model is not capable enough; a bigger model would finish in one go", ok: false, why: "A frontier model looping across context windows still fell short; the gap is state, not capability." },
        { t: "The context window is too small; compaction would fix it", ok: false, why: "Compaction alone was found not to be enough." },
        { t: "The prompt is too vague; a more detailed spec prevents it", ok: false, why: "These failure modes are not something you can prompt away." },
        { t: "The agent is being interrupted too often; run it on one machine without restarts", ok: false, why: "Crashes, deploys, rate limits and people will interrupt long work anyway; the fix is surviving them." },
      ],
      recall: [
        {
          id: "ag.lr.failure-modes",
          q: "Which failure modes did Anthropic see when an agent worked across many context windows? (select all that apply)",
          a: "One-shotting (trying to build everything at once and running out of context mid-feature), premature victory (a later session sees lots of code and declares done), and unverified done (features marked complete without an end-to-end test).",
          points: ["One-shotting leaves half-built work", "Premature victory", "Done without an end-to-end test"],
          options: [
            { t: "Trying to build everything at once and running out of context mid-feature", ok: true },
            { t: "A later session seeing lots of code and declaring the job finished", ok: true },
            { t: "Marking features complete without an end-to-end test", ok: true },
            { t: "The model refusing to continue work it did not start itself", ok: false, why: "Not one of the three; sessions happily continue, the problem is they misjudge where things stand." },
            { t: "Sessions overwriting each other's work because they ran at the same time", ok: false, why: "The described sessions run one after another; the issue is lost memory between them, not concurrency." },
          ],
        },
        {
          id: "ag.lr.four-fixes",
          q: "Which mechanisms does the chapter borrow from distributed systems for long agent runs? (select all that apply)",
          a: "Checkpoints so a failure costs minutes, idempotency because resuming repeats some steps, a retry policy that retries transient errors and stops on the rest, and durable pauses for a human without holding a process open.",
          points: ["Checkpoints", "Idempotent steps", "Retry transient, stop on the rest", "Pause for a human without a live process"],
          options: [
            { t: "Saving progress so a failure costs minutes, not the whole run", ok: true },
            { t: "Making steps safe to repeat, because resuming runs some twice", ok: true },
            { t: "Retrying transient failures and stopping on the others", ok: true },
            { t: "Keeping the agent's process alive until a human approves the next step", ok: false, why: "The chapter pauses for a human without holding a process open." },
            { t: "Relying on the model's own notes as the single source of run state", ok: false, why: "This chapter is about state the harness owns, outside the process, not notes the model reads." },
          ],
        },
      ],
    },
    "checkpoint-or-start-over": {
      attempt: "A 200-step job crashes with a 1% chance per step and restarts from step one on any crash. Roughly how much work does it take on average to finish once?",
      attemptOptions: [
        { t: "About 646 steps, more than three times the useful work", ok: true, why: "It survives all 200 only about 13% of the time, so failed attempts pile up." },
        { t: "About 202 steps, since a 1% crash rate over 200 steps is only 2 extra", ok: false, why: "That treats each failure as costing one step; a failure throws away every step done so far." },
        { t: "About 400 steps, double the job length", ok: false, why: "Too low: finishing needs surviving all 200 in a row, which happens only ~13% of the time." },
        { t: "About 211 steps", ok: false, why: "That is the figure with a checkpoint every 10 steps, not with restarts from scratch." },
      ],
      recall: [
        {
          id: "ag.lr.survival",
          q: "Why does expected work grow much faster than job length when there are no checkpoints?",
          a: "The job must survive all n steps in a row, with probability (1 − f)^n, which falls off exponentially. Each failed attempt wastes the steps it got through, so longer jobs need many more, longer failed attempts.",
          points: ["Finish probability is (1 − f)^n", "Falls exponentially with n", "Every failure wastes all steps so far"],
          options: [
            { t: "Success needs all n steps in a row, (1 − f)^n, and a failure loses all work so far", ok: true },
            { t: "Each crash adds a fixed restart cost, so work grows linearly with the number of steps", ok: false, why: "The waste per crash is all progress so far, and success odds shrink exponentially, so it is far worse than linear." },
            { t: "Longer jobs have a higher per-step crash chance", ok: false, why: "The model keeps f constant per step; length alone causes the blow-up." },
            { t: "Failures cluster in long jobs, so one outage takes out many steps", ok: false, why: "Clustering is a real-world caveat, but the model assumes independent failures and still blows up." },
          ],
        },
        {
          id: "ag.lr.interval",
          q: "With a checkpoint every 10 steps on the 200-step, 1%-per-step job, which statements hold under the figure's assumptions? (select all that apply)",
          a: "Each 10-step segment survives about 90% of the time, expected total work drops to about 211 steps (about 6% overhead), and the only waste is the steps since the last save, so overhead stays near 1x even for long jobs. This assumes independent failures and free, reliable checkpoints.",
          points: ["Segment survives ~90%", "~211 steps, ~6% overhead", "Loss capped at steps since last save", "Assumes free checkpoints, independent failures"],
          options: [
            { t: "Each 10-step segment survives about 90% of the time", ok: true },
            { t: "Expected total work falls to about 211 steps, roughly 6% overhead", ok: true },
            { t: "The loss per crash is capped at the steps since the last save", ok: true },
            { t: "The 211 figure is a production measurement from Anthropic's research system", ok: false, why: "It is the authors' own arithmetic under the figure's assumptions, not a measurement." },
            { t: "Overhead still grows exponentially with job length, just more slowly", ok: false, why: "With checkpoints overhead stays close to 1x even for very long jobs." },
          ],
        },
      ],
    },
    "what-to-save": {
      attempt: "You are adding resume to an agent. Which of these must live outside the process? (select all that apply)",
      attemptOptions: [
        { t: "The plan and which parts are done", ok: true, why: "A fresh process can't continue without knowing where it is." },
        { t: "Results of tool calls already made, and ids of external work in flight", ok: true, why: "Without them the agent repeats calls or loses track of pending work." },
        { t: "The conversation, or a compacted summary of it", ok: true, why: "It is part of the run state the next step depends on." },
        { t: "Full copies of every large tool output inside the transcript", ok: false, why: "Store large outputs as files or blobs and keep a reference; inline copies bloat every checkpoint." },
        { t: "Nothing beyond the final answer, since the model can re-derive the rest", ok: false, why: "Re-deriving means redoing work and repeating side effects." },
      ],
      recall: [
        {
          id: "ag.lr.feature-list",
          q: "Why did Anthropic's long-running harness keep its 200+ features in a JSON list that sessions could only change via a `passes` field?",
          a: "All features start failing and only the status field is writable, so a session cannot declare the job done while entries still fail, which blocks premature victory. JSON was chosen because the model was less likely to wrongly rewrite it than a Markdown list.",
          points: ["Machine-checkable definition of done", "Only `passes` writable; all start failing", "Blocks premature victory", "JSON less likely to be rewritten than Markdown"],
          options: [
            { t: "A done-list the agent can't fake; JSON was wrongly rewritten less than Markdown", ok: true },
            { t: "JSON loads faster into the context window than Markdown", ok: false, why: "The reason given is that the model was less likely to wrongly rewrite JSON, not speed." },
            { t: "It lets each new session freely reorder and edit the feature list as the plan evolves", ok: false, why: "The point is the opposite: only `passes` can change, so the definition of done stays fixed." },
            { t: "It replaces git, so no commits are needed between sessions", ok: false, why: "Git was kept as the checkpoint log alongside the feature list." },
          ],
        },
        {
          id: "ag.lr.save-where",
          q: "Which statements about where checkpoint state lives are true? (select all that apply)",
          a: "LangGraph keys checkpoints by thread_id and uses them for resume, human-in-the-loop, rewinding and fault tolerance; in-memory savers lose everything on restart, so production needs Postgres or SQLite. For a coding agent the repo is the state and git is the checkpoint log. Large outputs go to storage with a reference passed back.",
          points: ["thread_id-keyed checkpoints serve several features", "In-memory savers lose state on restart", "Git as checkpoint log", "Large outputs stored by reference"],
          options: [
            { t: "An in-memory checkpointer is fine in production as long as the host rarely restarts", ok: false, why: "LangGraph's docs warn in-memory savers lose everything on restart; use a database-backed saver." },
            { t: "For a coding agent, git commits can serve as the checkpoint log the next session reads", ok: true },
            { t: "One checkpoint mechanism can power resume, human-in-the-loop and rewinding", ok: true },
            { t: "Subagents should pass large outputs back via storage plus a lightweight reference", ok: true },
            { t: "Checkpoints should hold only the model's text, since tool results can be re-fetched", ok: false, why: "Results of tool calls already made are part of the minimum run state." },
          ],
        },
      ],
    },
    "durability-modes-and-what-a-checkpoint-costs": {
      attempt: "Your agent's steps are cheap model calls with no side effects. Which checkpoint timing is usually the right default?",
      attemptOptions: [
        { t: "Save in the background while the next step runs", ok: true, why: "A crash loses at most one cheap step, and saves stay off the critical path." },
        { t: "Save synchronously after each step, before the next one starts", ok: false, why: "Safe, but you pay a write on every step to protect steps that are cheap to redo." },
        { t: "Save only when the run finishes", ok: false, why: "A crash mid-run loses the whole run." },
        { t: "Don't save at all, since the steps are cheap", ok: false, why: "Cheap steps still add up; with no saves a long run's finish odds collapse." },
      ],
      recall: [
        {
          id: "ag.lr.modes",
          q: "Match LangGraph's durability modes to their risk. Which statements are correct? (select all that apply)",
          a: "sync persists before the next step starts: slowest, nothing lost. async persists in the background while the next step runs: faster, a crash can lose the most recent step. exit persists only when the graph exits: fastest, a crash mid-run loses the whole run.",
          points: ["sync: before next step, nothing lost", "async: background, may lose latest step", "exit: only at end, crash loses whole run"],
          options: [
            { t: "`sync` saves before the next step starts and loses nothing on a crash", ok: true },
            { t: "`async` saves in the background and a crash can lose the most recent step", ok: true },
            { t: "`exit` saves only when the graph exits, so a mid-run crash loses the whole run", ok: true },
            { t: "`async` is the safe choice for a step that charged a card", ok: false, why: "Losing the record of a charge means repeating it on resume; that case wants a synchronous write." },
            { t: "`exit` is slowest because it writes the whole history at once", ok: false, why: "`exit` is the fastest mode; it writes rarely." },
          ],
        },
        {
          id: "ag.lr.when-save",
          q: "Saves are not free. Where are the natural checkpoint boundaries? (select all that apply)",
          a: "Always right after a tool call with side effects, at the end of each plan item, and before any human approval. You trade write cost per step against expected rework per crash, and prune old checkpoints on long threads.",
          points: ["Right after side-effecting tool calls", "End of each plan item", "Before human approval", "Prune old checkpoints"],
          options: [
            { t: "Right after any tool call with side effects", ok: true },
            { t: "At the end of each plan item", ok: true },
            { t: "Before any human approval", ok: true },
            { t: "Only on a fixed timer, regardless of what the step did", ok: false, why: "A timer ignores whether a side effect just happened, which is exactly when a save matters most." },
            { t: "Keep every checkpoint forever so any point can be replayed", ok: false, why: "Stored checkpoints grow with every step; prune older ones to milestones on long threads." },
          ],
        },
      ],
    },
    "side-effects-and-idempotency": {
      attempt: "Step 12 issues a 40 refund, the API succeeds, and the process crashes before the checkpoint after step 12 is written. On resume, what happens?",
      attemptOptions: [
        { t: "It restarts from step 11's checkpoint and refunds again, so the customer gets 80", ok: true, why: "The harness repeats a step that was not safe to repeat." },
        { t: "Nothing, because the payment API remembers the refund", ok: false, why: "Only if you passed an idempotency key; without one the API acts again." },
        { t: "The checkpoint rolls back the refund automatically", ok: false, why: "Checkpoints cover harness state; they cannot undo remote side effects." },
        { t: "The model notices the earlier refund in the conversation history and skips the repeat", ok: false, why: "The conversation was restored from before step 12, so the refund isn't in it." },
      ],
      recall: [
        {
          id: "ag.lr.idem-key",
          q: "How should an idempotency key for a side-effecting call be derived, and why?",
          a: "From the run id and the logical step id in the harness (e.g. run_9f2:step_12), passed with the call so the service returns the original result on a repeat. Not from the model's text, because after a resume the model may pick slightly different arguments for the same intent.",
          points: ["Run id + logical step id", "Service stores key and returns original result", "Not from model text, which can change on resume"],
          options: [
            { t: "From run id and step id, since a resumed model may phrase the call differently", ok: true },
            { t: "From a hash of the model's tool-call arguments, so any two identical calls get deduplicated", ok: false, why: "A regenerated plan may use slightly different arguments for the same intent, giving a new key and a duplicate action." },
            { t: "From a fresh random id on each attempt, to avoid collisions", ok: false, why: "A new key per attempt makes every retry look new, which defeats deduplication." },
            { t: "From the current timestamp, so the service can spot near-duplicate calls", ok: false, why: "The retry happens at a different time, so the key differs and the action repeats." },
          ],
        },
        {
          id: "ag.lr.idem-techniques",
          q: "Which statements about guarding side effects are true? (select all that apply)",
          a: "Idempotency keys let the service return the original result. Check-then-act is weaker because check and act can race. Recording intent before acting means an intent with no result is retried with the same key. Prefer reversible actions: a repeated draft is clutter, a repeated send is an incident.",
          points: ["Keys dedupe at the receiver", "Check-then-act can race", "Record intent, retry with same key", "Prefer reversible actions"],
          options: [
            { t: "Check-then-act is as strong as an idempotency key", ok: false, why: "It is weaker: the check and the act can race." },
            { t: "On resume, a recorded intent with no result means retry with the same key", ok: true },
            { t: "Creating a draft is safer to repeat than sending a message", ok: true },
            { t: "Claude Code's checkpoints also roll back database writes and deploys", ok: false, why: "Its docs say remote side effects can't be checkpointed and are governed by permissions instead." },
          ],
        },
      ],
    },
    "retries-and-failure-handling": {
      attempt: "A tool call returns `file not found`. Who should handle it?",
      attemptOptions: [
        { t: "The model: return the error so it can fix the call", ok: true, why: "A clear error is information the agent can act on." },
        { t: "The harness: retry the same call with backoff", ok: false, why: "Retrying a bad input gives the same error; backoff is for transient failures." },
        { t: "A human: escalate immediately", ok: false, why: "Escalation is for a stuck model or high-risk actions, not one fixable bad call." },
        { t: "Nobody: hide the error so it doesn't distract the model", ok: false, why: "Keeping failures in context helps the model avoid repeating them." },
      ],
      recall: [
        {
          id: "ag.lr.failure-classes",
          q: "Which pairings of failure and response are right? (select all that apply)",
          a: "Transient infrastructure errors (429, 503, timeouts): the harness retries with backoff and jitter below the model. Bad tool input: return the error to the model. Model stuck repeating an action: stop, summarise, escalate. Environment change such as a deploy: resume on the original version or migrate deliberately.",
          points: ["Transient: harness retries with backoff", "Bad input: error to the model", "Stuck: stop and escalate", "Deploy: pin version or migrate"],
          options: [
            { t: "A 503 from a provider: the harness retries with backoff and jitter, unseen by the model", ok: true },
            { t: "An invalid argument: return the error to the model", ok: true },
            { t: "The same failing action repeated: retry it more times with longer backoff", ok: false, why: "That is the model stuck; more retries won't help. Stop, summarise and escalate." },
            { t: "A deploy mid-run: resume on the version the run started with, or migrate deliberately", ok: true },
            { t: "A 429 rate limit: pass it to the model so it can decide to wait", ok: false, why: "Transient errors belong to the harness, below the model." },
          ],
        },
        {
          id: "ag.lr.loop-cap",
          q: "How do you stop a long run from looping forever on a failure?",
          a: "Cap retries per step and per run and make \"I am stuck\" a legitimate exit; exceeding failure thresholds is a standard trigger for handing over to a human. Claude Code's Stop hook can send the agent back to work, but after 8 consecutive blocks without a tool call the harness overrides it.",
          points: ["Cap retries per step and per run", "Stuck is a legitimate exit", "Failure threshold triggers human handover", "Claude Code overrides after 8 blocks"],
          options: [
            { t: "Cap retries per step and run; \"I am stuck\" is a valid exit to a human", ok: true },
            { t: "Let the model decide when to stop, since it knows when it is making progress", ok: false, why: "A stuck model repeats the same action; the limit has to sit in the harness." },
            { t: "Cap total wall-clock time only; retry counts don't matter", ok: false, why: "The chapter caps retries per step and per run; a time limit alone lets one step burn the whole budget." },
            { t: "Retry indefinitely with exponential backoff, since the wait keeps cost low", ok: false, why: "Backoff fits transient errors; a model stuck in a loop never recovers by waiting." },
          ],
        },
      ],
    },
    "pausing-for-a-human": {
      attempt: "A thousand agent runs each need a manager's approval that may take hours. How should a run wait?",
      attemptOptions: [
        { t: "Checkpoint the call, exit, and resume in a new process after the decision", ok: true, why: "The same saved state that gives fault tolerance gives durable pauses." },
        { t: "Keep the agent process running and blocked until someone clicks Approve", ok: false, why: "That leaves a thousand idle processes that die on any restart." },
        { t: "Poll for the approval in a loop inside the agent", ok: false, why: "Still holds a live process for hours and wastes compute." },
        { t: "Skip the approval after a timeout and proceed", ok: false, why: "Turns a safety gate into a delay; the risky action runs anyway." },
      ],
      recall: [
        {
          id: "ag.lr.hitl-triggers",
          q: "Per OpenAI's guide, which are the two standard triggers for human intervention?",
          a: "Exceeding failure thresholds, such as retry or action limits, and high-risk actions: sensitive, irreversible or high-stakes ones like cancelling orders or large payments.",
          points: ["Failure thresholds exceeded", "High-risk actions (irreversible, high-stakes)"],
          options: [
            { t: "Exceeding failure thresholds, and high-risk actions", ok: true },
            { t: "Low model confidence, and long run duration", ok: false, why: "Neither is named; the triggers are failure thresholds and high-risk actions." },
            { t: "Any tool call, and any final answer", ok: false, why: "Approving everything makes approvers rubber-stamp; gates are for high-risk steps." },
            { t: "High token cost so far, and exceeding failure thresholds", ok: false, why: "Cost is not one of the two; the other trigger is high-risk actions." },
          ],
        },
        {
          id: "ag.lr.approval-design",
          q: "Which make a good approval request? (select all that apply)",
          a: "Show the exact action with arguments, not a paraphrase; allow edits, not just yes or no; record who decided what in the run state; and set an expiry, re-checking preconditions before executing a late approval.",
          points: ["Exact action and arguments", "Editable decision", "Decision recorded in run state", "Expiry and precondition re-check"],
          options: [
            { t: "Show the exact call with its arguments", ok: true },
            { t: "Let the approver edit the action, such as changing 400 to 40", ok: true },
            { t: "Record the decision in the run state", ok: true },
            { t: "Show the model's plain-language summary instead of raw arguments, to save the approver time", ok: false, why: "A paraphrase can hide what will actually run; show the exact action." },
            { t: "Keep proposals valid forever so no approval is wasted", ok: false, why: "An approval days later may act on stale data; set an expiry and re-check preconditions." },
          ],
        },
      ],
    },
    "resuming-well": {
      attempt: "A fresh session picks up a long coding run from a good checkpoint. What should it do before starting new work?",
      attemptOptions: [
        { t: "Read the progress file and git log, pick the next failing feature, and smoke-test the app", ok: true, why: "A checkpoint restores state, not understanding; the smoke test catches a broken app before you build on it." },
        { t: "Start on the next feature at once, since the checkpoint already restored everything it needs", ok: false, why: "The new session has an empty context and must orient itself first." },
        { t: "Re-run every previous step to rebuild its context", ok: false, why: "That redoes finished work and repeats side effects." },
        { t: "Ask the model to summarise what it remembers from last time", ok: false, why: "A new session has no memory of the last; it must read the files." },
      ],
      recall: [
        {
          id: "ag.lr.smoke-test",
          q: "Why does the start routine run a basic end-to-end test before any new work?",
          a: "If the last session left the app broken, you want to know before building on top of it. It also guards against premature victory and unverified done by checking real behaviour rather than trusting notes.",
          points: ["Catches breakage left by the last session", "Before building on top", "Checks behaviour, not notes"],
          options: [
            { t: "To find out whether the last session left the app broken before building on it", ok: true },
            { t: "To warm caches so the session runs faster", ok: false, why: "The point is verification, not speed." },
            { t: "To regenerate the feature list from the running app", ok: false, why: "The feature list is fixed; only its `passes` field changes." },
            { t: "Because browser automation catches every problem, including native alert dialogs", ok: false, why: "Browser automation helped markedly, but things like native alert dialogs stayed invisible to it." },
          ],
        },
        {
          id: "ag.lr.resume-checklist",
          q: "Which belong on the chapter's checklist for a resumable long-running agent? (select all that apply)",
          a: "One unit of work per session ending in a clean, committed state; a progress file written for a stranger; a done-list the agent can't fake; a smoke test at the start of every session; and run metadata (harness version, model, start time, retry counts) in every checkpoint.",
          points: ["One unit per session", "Progress file for a stranger", "Unfakeable done-list", "Smoke test each session", "Run metadata in checkpoints"],
          options: [
            { t: "One feature, ticket or batch per session, ending clean and committed", ok: true },
            { t: "Harness version, model, start time and retry counts in every checkpoint", ok: true },
            { t: "A special architecture with separate initializer and coding agents", ok: false, why: "They were the same agent with different initial prompts; resumability came from the files." },
            { t: "As much work per session as the context window allows", ok: false, why: "That is the one-shotting failure; one unit of work per session." },
            { t: "A progress file written as if for a stranger", ok: true },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design the harness for a refund agent whose runs take about 200 steps, crash about 1% of the time per step, sometimes call `issue_refund`, and occasionally propose large refunds that need a manager's sign-off.",
    steps: [
      {
        q: "Without saved progress, a run restarts from step one on any crash. How bad is that, and what do you do?",
        options: [
          { t: "~13% survive all 200 steps (~646 steps of work); checkpoint every 10 for ~211", ok: true, why: "0.99^200 is ~13%; 10-step segments survive ~90% each, about 6% overhead." },
          { t: "Fine: a 1% crash rate means about 2 lost steps per run, so skip checkpoints", ok: false, why: "A crash loses everything so far, not one step; finishing needs surviving all 200 in a row." },
          { t: "~13% survival, so wrap the job in retries of whole runs until one finally succeeds", ok: false, why: "That is the 646-step expected cost; retries without checkpoints are the problem, not the fix." },
          { t: "Split each run across more processes so each crash is cheaper", ok: false, why: "Without saved state, more processes still restart from scratch." },
        ],
      },
      {
        q: "What does each checkpoint have to contain? (select all that apply)",
        options: [
          { t: "The conversation or a compacted summary, the plan and which parts are done", ok: true, why: "A fresh process needs these to continue." },
          { t: "Results of tool calls made and ids of external work in flight", ok: true, why: "Otherwise resumes repeat calls or lose pending work." },
          { t: "Run metadata: harness version, model, start time, retry counts", ok: true, why: "Lets old runs finish on old code and makes traces debuggable." },
          { t: "Full inline copies of every large tool output", ok: false, why: "Store large outputs as blobs and keep a reference; inline copies bloat every save and resume." },
          { t: "Nothing; keep state in process memory and write it at the end", ok: false, why: "That is the `exit` mode: a crash mid-run loses the whole run." },
        ],
      },
      {
        q: "Which durability mode do you use, and where do you force a save?",
        options: [
          { t: "`async` for cheap steps, with a sync save right after any `issue_refund`", ok: true, why: "Losing a cheap step is fine; losing the record of a refund means repeating it." },
          { t: "`exit` everywhere, since it's fastest", ok: false, why: "A crash mid-run loses the whole run." },
          { t: "`async` everywhere, including after refunds", ok: false, why: "A crash can lose the latest step, and if that step was a refund, resume does it again." },
          { t: "`sync` after every single step, and keep every checkpoint forever just in case", ok: false, why: "Safe but costly, and storage grows with every step unless pruned." },
        ],
      },
      {
        q: "The process crashes right after `issue_refund` succeeds but before the save. How do you stop a double refund? (select all that apply)",
        options: [
          { t: "Pass an idempotency key derived from the run id and step id, like `run_9f2:step_12`", ok: true, why: "The payment API returns the original result on a repeat." },
          { t: "Record the intent with its key before calling; on resume, an intent with no result retries with the same key", ok: true, why: "Never starts fresh, so the key dedupes the repeat." },
          { t: "Derive the key from the model's tool-call arguments", ok: false, why: "After a resume the model may phrase the same intent differently, giving a new key." },
          { t: "Rely on the checkpoint to roll the refund back", ok: false, why: "Checkpoints cannot undo remote side effects." },
          { t: "Check whether a refund exists, then act, and treat that as fully safe", ok: false, why: "It helps, but check and act can race; it is weaker than a key." },
        ],
      },
      {
        q: "A large refund needs a manager, who may take hours. How does the run wait and resume?",
        options: [
          { t: "Checkpoint the exact proposed call, end the process, notify the manager with an editable request and expiry; a new process applies the decision", ok: true, why: "Durable pause reuses the checkpoint, and an expiry plus precondition re-check avoids acting on stale data." },
          { t: "Block the process until the manager clicks Approve", ok: false, why: "Approvals take hours and processes restart; paused runs become idle processes." },
          { t: "Send the model's summary of the refund and accept yes or no only", ok: false, why: "Show the exact action and allow edits, like 400 to 40." },
          { t: "Auto-approve after a timeout so runs don't stall", ok: false, why: "That makes the gate meaningless for the high-risk actions it exists for." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
