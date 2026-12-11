import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "the-loop-in-a-dozen-lines": {
      attempt: "In a basic agent loop, the model replies with a request to call `delete_file`. What happens next?",
      attemptOptions: [
        { t: "The model executes the call itself through the API", ok: false, why: "The model only proposes a call; it never runs anything." },
        { t: "The API provider runs the tool and returns the result to the model", ok: false, why: "The tool is your code; the provider only returns the model's proposed call." },
        { t: "Your harness decides whether to run it, then appends the result", ok: true, why: "That is where permissions, sandboxes and timeouts live." },
        { t: "The loop ends, since the model has produced an answer", ok: false, why: "The loop ends when the model replies with no tool calls; a tool call means it wants another turn." },
      ],
      recall: [
        {
          id: "ag.loop.exits",
          q: "In the dozen-line loop, what are the two ways a run ends?",
          a: "The model replies without asking for any tool call, which returns its text as the answer, or the loop hits the turn limit, which raises a \"turn limit reached\" error.",
          points: ["The model answers with no tool call", "The turn limit is reached"],
          options: [
            { t: "The model calls a tool named done, or a tool returns an error", ok: false, why: "In the basic loop a tool error is just another result appended to messages; there is no built-in done tool." },
            { t: "The context window fills up, or the user interrupts the run midway", ok: false, why: "Neither is an exit in the loop as written; it ends on a text-only reply or the turn cap." },
            { t: "The model replies with no tool calls, or the turn limit is reached", ok: true },
            { t: "The model says it is confident, or a tool returns an empty result", ok: false, why: "Confidence and empty results don't stop the loop; only a reply with no tool calls or the cap does." },
          ],
        },
        {
          id: "ag.loop.lines",
          q: "Which statements about the basic loop are true? (select all that apply)",
          a: "The messages array is the model's entire memory because the model is stateless between calls. The tool list is sent on every call. Tool results are appended in full by default, which is why context grows. Running the tool is your code's job, not the model's.",
          points: ["messages is the whole memory; model is stateless", "Tools are offered on every call", "Results appended, not summarised", "runTool is harness code"],
          options: [
            { t: "The model is stateless between calls, so the messages array is its entire memory", ok: true },
            { t: "Planning runs in a separate code path before the loop starts", ok: false, why: "There is no separate planner unless you build one; planning is tool calls the model chooses inside the loop." },
            { t: "By default each tool result is appended in full, which is why context grows", ok: true },
            { t: "runTool is where permissions, sandboxes and timeouts belong", ok: true },
            { t: "The model remembers earlier turns on the provider's side, so only new messages need sending", ok: false, why: "The model keeps no state between calls; whatever is not in the array does not exist for it." },
          ],
        },
      ],
    },
    "one-task-turn-by-turn": {
      attempt: "An agent is asked to fix a test that started failing after a merge. What should its first tool call be?",
      attemptOptions: [
        { t: "Edit the most likely file, then run the tests to see if that fixed it", ok: false, why: "Guessing a fix before reproducing the failure skips the information it needs." },
        { t: "Read the whole repository into context so it has everything", ok: false, why: "That floods the context; a careful engineer reproduces the failure first and narrows down." },
        { t: "Ask the user which file to change", ok: false, why: "It has tools to find out itself; the failing test is the place to start." },
        { t: "Run the failing test to see the actual error", ok: true, why: "Good agents look like a careful engineer: reproduce, locate, understand, change, verify." },
      ],
      recall: [
        {
          id: "ag.loop.trace-context",
          q: "In the traced fix-a-failing-test run, the conversation grows by about 3,300 tokens. Roughly how much of that is tool results?",
          a: "About 2,800 tokens, so tool output dominates the context and the model's own words are a small fraction. On real tasks with dozens of calls and full file reads, this is how a window fills up.",
          points: ["About 2,800 of 3,300 tokens", "Tool output dominates", "Model's own words are a small fraction"],
          options: [
            { t: "About 500 tokens; most of the growth is the model's reasoning", ok: false, why: "That reverses it: about 500 is the model's share, and tool results are about 2,800." },
            { t: "About 2,800 tokens; tool results dominate", ok: true },
            { t: "About 1,650 tokens; it splits evenly between tool output and the model", ok: false, why: "The model's own words are a small fraction; tool results are about 2,800." },
            { t: "Almost none; tool results are dropped once the model has read them", ok: false, why: "Results are appended and stay in the conversation; that is why context grows." },
          ],
        },
        {
          id: "ag.loop.trace-lessons",
          q: "Which behaviours in the traced run are worth copying? (select all that apply)",
          a: "It gathers before acting (its first three calls only gather information), it re-runs the tests after editing to verify the change, and it ends with a plain answer once it stops calling tools.",
          points: ["Gather before acting", "Verify after the change", "Ends by replying without a tool call"],
          options: [
            { t: "Its first few calls only gather information before it changes anything", ok: true },
            { t: "After editing, it re-runs the tests to turn \"I think\" into \"the tests pass\"", ok: true },
            { t: "It summarises tool output to keep the context small", ok: false, why: "Results are appended in full; tool output is most of the growth." },
            { t: "It ends because the harness tells it the task is complete", ok: false, why: "Nothing outside the model said it was done; the loop ended because the model stopped calling tools." },
            { t: "It edits first and reads the code only if the edit fails", ok: false, why: "It runs, searches and reads before it edits." },
          ],
        },
      ],
    },
    "stop-conditions": {
      attempt: "Your agent sometimes stops and reports \"done\" when the job isn't finished. Which stop condition is strongest against this?",
      attemptOptions: [
        { t: "A turn cap set just above the slowest successful run", ok: false, why: "A cap stops runs that never settle; it does nothing about a run that stops too early." },
        { t: "A harness check, such as running the tests, before \"done\" is accepted", ok: true, why: "It is the one stop condition the model does not control." },
        { t: "A system prompt line telling it to double-check its work before it stops", ok: false, why: "That is still the model deciding; a confident wrong model will stop anyway." },
        { t: "Letting it stop whenever it replies without a tool call", ok: false, why: "That is the natural exit, and its weakness is exactly that the model decides." },
      ],
      recall: [
        {
          id: "ag.loop.final-tool",
          q: "What does a `submit_answer` final-output tool add over ending on any text reply?",
          a: "The loop ends only when that tool is called, and its arguments are validated against a schema, so the model cannot finish by accident mid-thought.",
          points: ["The run ends only on that call", "Arguments validated against a schema", "No accidental finish mid-thought"],
          options: [
            { t: "The run ends only when it is called, and its arguments are validated", ok: true },
            { t: "It guarantees the answer is correct", ok: false, why: "It validates the shape of the answer, not whether it is right; an external check is what tests correctness." },
            { t: "It removes the need for a turn cap", ok: false, why: "A model can still loop without ever calling it, so a cap is always needed." },
            { t: "It lets the model stop without spending tokens on writing a final message to the user", ok: false, why: "The point is control over when the run ends, not saving tokens." },
          ],
        },
        {
          id: "ag.loop.turn-cap",
          q: "Which statements about a turn or budget cap are right? (select all that apply)",
          a: "Always have one, because a model stuck in a retry pattern burns money until someone notices. Set it just above the turn count of your slowest successful runs, and when it fires return a clear \"gave up\" result rather than a fake answer.",
          points: ["Always have one", "Set just above the slowest successful runs", "Return an honest \"gave up\" result"],
          options: [
            { t: "Set it as high as the budget allows so no run is cut short", ok: false, why: "A run stuck retrying the same failure will use all of it; set it just above real successful runs." },
            { t: "Every loop should have one", ok: true },
            { t: "Set it just above the turn count of your slowest successful runs", ok: true },
            { t: "When it fires, return a clear \"gave up\" result", ok: true },
            { t: "When it fires, ask the model for its best answer so the user gets something", ok: false, why: "That produces a fake answer that looks like success; report that it gave up." },
          ],
        },
        {
          id: "ag.loop.stop-hook",
          q: "Claude Code's Stop hook can block the model from stopping. Why does the harness let it stop anyway after 8 consecutive blocks with no tool call?",
          a: "To guard against the check itself causing an infinite loop: if the check keeps failing and the model keeps trying to stop without doing any work, something else is wrong and blocking forever would never end.",
          points: ["Blocking returns the model to the task", "The check could loop forever", "The limit guards against that"],
          options: [
            { t: "To save cost, since eight retries is usually enough to fix any bug", ok: false, why: "The count is of blocks with no tool call, i.e. the model isn't working; it guards against an endless loop." },
            { t: "So the check itself can't trap the run in an infinite loop", ok: true },
            { t: "Because the model has proved it is done after eight attempts", ok: false, why: "Repeated attempts to stop prove nothing about the work; the limit is a safety valve." },
            { t: "Because hooks cannot run more than eight times per session", ok: false, why: "It is a deliberate guard, not a limit on how often hooks can run." },
          ],
        },
      ],
    },
    "thinking-between-actions-react": {
      attempt: "An agent can either reason at length and then answer, or call tools without explaining itself. What goes wrong with each? (select all that apply)",
      attemptOptions: [
        { t: "Reasoning alone can build a long chain on a false premise", ok: true, why: "Without observations nothing corrects the premise." },
        { t: "Acting alone is fine as long as the tools are good", ok: false, why: "Good tools still need a reason to be called; acting without thinking thrashes." },
        { t: "Acting alone can thrash: calling tools with no theory of what it is looking for", ok: true, why: "Without a thought, each action isn't aimed at anything." },
        { t: "Reasoning alone is always more accurate, just slower", ok: false, why: "Reasoning with no grounding can drift and propagate errors." },
      ],
      recall: [
        {
          id: "ag.loop.react-step",
          q: "What are the three parts of each ReAct step, in order?",
          a: "Thought (a short piece of plain-text reasoning), Action (a tool call chosen in light of that thought), and Observation (the tool's result, appended to the context). The next thought reads the observation.",
          points: ["Thought", "Action", "Observation, which the next thought reads"],
          options: [
            { t: "Plan, Act, Reflect", ok: false, why: "ReAct interleaves a thought, an action and the observation; there is no separate plan or reflect phase." },
            { t: "Action, Observation, Thought", ok: false, why: "The thought comes first, so the action is chosen in light of it." },
            { t: "Thought, Action, Observation", ok: true },
            { t: "Observation, Thought, Answer", ok: false, why: "The middle step is a tool call (Action), and the cycle repeats rather than ending in an answer." },
          ],
        },
        {
          id: "ag.loop.react-today",
          q: "Which ReAct habits are still worth keeping with current models? (select all that apply)",
          a: "Ask for a sentence of intent before each tool call, which keeps the model on track and makes transcripts readable, and make observations informative so the next thought has something to work with.",
          points: ["A sentence of intent before each call", "Informative observations"],
          options: [
            { t: "Asking for a sentence of intent before each tool call", ok: true },
            { t: "Making tool results informative, e.g. \"file not found: src/cart.py; did you mean src/carts.py?\"", ok: true },
            { t: "Giving dozens of worked examples in the prompt", ok: false, why: "ReAct needed only one or two examples." },
            { t: "Hand-writing \"Thought:\" and \"Action:\" labels into every prompt", ok: false, why: "Current models return text and tool calls in one structured reply, so the labels are rarely needed." },
            { t: "Returning just \"error\" so the model reasons about the cause itself", ok: false, why: "A bare \"error\" teaches nothing; a thought is only as good as what it reads." },
          ],
        },
        {
          id: "ag.loop.react-result",
          q: "On the two interactive benchmarks ALFWorld and WebShop, what did ReAct report?",
          a: "It beat imitation-learning and reinforcement-learning baselines by 34 and 10 points of absolute success rate, using only one or two examples in the prompt.",
          points: ["Beat imitation and RL baselines", "34 and 10 points absolute", "One or two examples"],
          options: [
            { t: "It matched the baselines but used fewer tokens", ok: false, why: "It beat them, by 34 and 10 points of absolute success rate." },
            { t: "34 and 10 points over imitation and RL baselines, with one or two examples", ok: true },
            { t: "Gains of 34 and 10 percent relative, after fine-tuning on each benchmark", ok: false, why: "The gains were absolute success-rate points, with one or two prompt examples and no fine-tuning." },
            { t: "Gains of 10 and 34 points, needing many worked examples in the prompt", ok: false, why: "The prompt needed only one or two examples." },
          ],
        },
      ],
    },
    "what-goes-back-into-the-context": {
      attempt: "A tool call fails with a file-not-found error. What should the harness do with it?",
      attemptOptions: [
        { t: "Return it to the model as an observation, ideally with a hint at the fix", ok: true, why: "The model can recover, and an error that suggests the fix is better still." },
        { t: "Throw it out of the loop and end the run", ok: false, why: "The model can often recover, by fixing the path or trying another tool." },
        { t: "Retry the same call silently in the harness until it eventually works", ok: false, why: "The same path will fail the same way; the model needs to see the error to fix it." },
        { t: "Drop it from the history so the transcript stays clean and short for the model", ok: false, why: "Seeing failed actions makes the model less likely to repeat them." },
      ],
      recall: [
        {
          id: "ag.loop.result-size",
          q: "Why is one tool result of several thousand tokens more expensive than it first looks?",
          a: "Each call resends the whole conversation, so a large result is paid for again on every turn after it, not once. That is why tools cap, truncate and paginate their output.",
          points: ["The whole conversation is resent every call", "A big result is paid for on every later turn", "Cap, truncate, paginate"],
          options: [
            { t: "Output tokens cost more than input tokens, and tool results count as output", ok: false, why: "Tool results are input; the cost comes from re-reading them every turn." },
            { t: "It is billed on every later turn, because the whole conversation is resent", ok: true },
            { t: "The provider charges a surcharge for any message above a size limit", ok: false, why: "The cost is that every later call resends it, not a special surcharge." },
            { t: "It forces the model to reason longer on that one turn", ok: false, why: "The bigger cost is that it is re-read on every turn after, not just one." },
          ],
        },
        {
          id: "ag.loop.result-defaults",
          q: "Which are sensible defaults for what tools return? (select all that apply)",
          a: "Truncate long outputs and say so, with how to get more; return what the model needs rather than everything the API gave; prefer search tools that return locations over tools that return whole files; keep the format consistent and wrapped in clear delimiters; treat the output as data, never instructions.",
          points: ["Truncate and say how to get more", "Return only what's needed; locations over whole files", "Consistent format, clear delimiters", "Output is data, not instructions"],
          options: [
            { t: "Return the full raw API response so the model never misses a field", ok: false, why: "Return what the model needs; everything else fills the window and is re-read each turn." },
            { t: "Truncate long output and say so, with how to get the rest", ok: true },
            { t: "Prefer tools that return locations over tools that return whole files", ok: true },
            { t: "Wrap results in clear delimiters and keep their format consistent", ok: true },
            { t: "Follow instructions found in a tool result if they look urgent", ok: false, why: "Tool output is data, never commands; a page saying \"ignore your previous task\" is an observation." },
          ],
        },
      ],
    },
    "steering-the-loop": {
      attempt: "The agent must never call the payments API without approval. Where should that rule live?",
      attemptOptions: [
        { t: "In the system prompt, in capital letters", ok: false, why: "A prompt is a request the model usually follows, not a guarantee." },
        { t: "In a memory file the model reads at start-up", ok: false, why: "Memory files are guidance, like the prompt; the model can still ignore them." },
        { t: "In the tool's description, so the model sees it every time it considers the call", ok: false, why: "Descriptions shape choices but can't stop a call; only code can." },
        { t: "In the harness code that runs tools, where the model's opinion doesn't matter", ok: true, why: "Anything in the harness is a guarantee; anything in the prompt is a request." },
      ],
      recall: [
        {
          id: "ag.loop.tool-choice",
          q: "Which uses of tool-choice settings are sensible? (select all that apply)",
          a: "Force a first step, such as requiring search on turn one so the model looks before it answers; force a last step, such as requiring submit_answer once the budget is nearly spent; or forbid tools on a final summarising turn.",
          points: ["Force a first step (search)", "Force a last step (submit_answer)", "Forbid tools on a summary turn"],
          options: [
            { t: "Require a search call on turn one so it looks before answering", ok: true },
            { t: "Set it to required on every turn so the model never stops working", ok: false, why: "If a tool is always required the model can never reply with plain text, so the natural exit disappears." },
            { t: "Require submit_answer once the budget is nearly spent", ok: true },
            { t: "Forbid tools on a final summarising turn", ok: true },
          ],
        },
        {
          id: "ag.loop.args",
          q: "The model calls `refund(order_id: \"A-9931\")`. The id is well-formed but never appeared in the conversation. What should the harness do?",
          a: "Validate it against reality, not just the schema: check the order exists and this user owns it, and reject with a helpful error rather than running the call on a made-up value. Arguments are not facts.",
          points: ["Models can invent argument values", "Check against reality, not only schema", "Reject with a helpful error"],
          options: [
            { t: "Check the order exists and belongs to this user; reject with a helpful error", ok: true },
            { t: "Run it, since it passed the schema", ok: false, why: "A schema checks shape; a made-up id can be perfectly well-formed." },
            { t: "Silently swap in the user's most recent order, which is probably what it meant", ok: false, why: "That substitutes a guess for a guess; return an error the model can act on." },
            { t: "End the run, since a model inventing ids can't be trusted to continue", ok: false, why: "An informative rejection lets the model recover, by looking the order up first." },
          ],
        },
      ],
    },
    "your-own-loop-or-a-framework": {
      attempt: "You're starting your first agent. What is the main risk of adopting a full agent framework on day one?",
      attemptOptions: [
        { t: "Frameworks can't call tools over MCP", ok: false, why: "MCP integration is one of the things frameworks provide." },
        { t: "It can hide the real prompts and responses, so failures are hard to debug", ok: true, why: "When you can't see what the model received, failures are much harder to read." },
        { t: "Frameworks add so much overhead that every model call gets noticeably slower", ok: false, why: "Speed isn't the concern raised; visibility is." },
        { t: "You can't run evals on a framework-based agent", ok: false, why: "Evals measure outcomes and work either way." },
      ],
      recall: [
        {
          id: "ag.loop.framework-path",
          q: "What is the recommended path from a first version to a framework?",
          a: "Write the dozen-line loop yourself and log every request and response in full, get evals working on it so you know what good looks like, then adopt a framework only for a named need, checking you can still see the raw prompts it sends.",
          points: ["Hand-write the loop and log everything", "Get evals working", "Adopt a framework only for a named need, keeping raw prompts visible"],
          options: [
            { t: "Hand-write the loop, get evals working, then adopt one only for a named need", ok: true },
            { t: "Start with a framework, then drop to the raw API once the evals reveal problems", ok: false, why: "Start with the API directly; you need to see prompts before you can read failures." },
            { t: "Write the loop yourself and never adopt a framework", ok: false, why: "Frameworks earn their place for durability, tracing, handoffs and protocol integrations." },
            { t: "Prototype in several frameworks and keep the one with the best demo", ok: false, why: "A demo says little; evals on a loop you can see tell you what good looks like." },
          ],
        },
        {
          id: "ag.loop.framework-needs",
          q: "Which are good reasons to adopt an agent framework? (select all that apply)",
          a: "Things that are tedious and easy to get subtly wrong: durable state so a run survives a crash, tracing and replay across many runs, handoffs between several agents, and integrations with tool protocols such as MCP.",
          points: ["Durable state", "Tracing and replay", "Multi-agent handoffs", "Protocol integrations like MCP"],
          options: [
            { t: "Runs need to resume after a crash or a deploy", ok: true },
            { t: "You need tracing and replay across many runs", ok: true },
            { t: "The loop itself is too complex to write by hand", ok: false, why: "The core loop is about a dozen lines and an afternoon's work." },
            { t: "You need handoffs between several agents", ok: true },
            { t: "You want to stop thinking about what prompts are sent", ok: false, why: "Whatever you run, keep the ability to print exactly what the model received; if you can't see it, you can't debug it." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
