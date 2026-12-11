import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "context-is-everything-the-model-sees": {
      attempt: "Late in a long session, an agent loop asks the model for its next step. What does the model have to work with?",
      attemptOptions: [
        { t: "Only this call's tokens, plus a running memory of earlier calls kept on the provider's side", ok: false, why: "A model call has no memory of earlier calls. Whatever isn't re-sent doesn't exist for it." },
        { t: "Every token ever produced in the session, including tool results that were cleared earlier", ok: false, why: "A cleared tool result is gone from the bundle, so the model can no longer see it." },
        { t: "Only what this call sends: instructions, tools, the conversation and the tool results still kept", ok: true, why: "That bundle is the model's entire world for the step." },
        { t: "The system prompt and the newest message, with earlier turns absorbed into the model during the session", ok: false, why: "Nothing is absorbed between calls. Earlier turns count only if they are sent again." },
      ],
      recall: [
        {
          id: "ag.ctx.bundle",
          q: "Which of these are in the bundle the model sees on a given step? (select all that apply)",
          a: "The system prompt and any project instructions, the tool definitions, the conversation so far (user messages and the model's own earlier replies and tool calls), and every tool result that has not been removed.",
          points: ["System prompt and project instructions", "Tool definitions", "The conversation, including the model's own earlier turns", "Tool results that haven't been removed"],
          options: [
            { t: "The tool definitions", ok: true },
            { t: "A tool result that was replaced with a stub, in its original full form", ok: false, why: "Once it is removed, the full result is no longer sent, so the model can't see it." },
            { t: "The model's own earlier replies and tool calls", ok: true },
            { t: "Reasoning from earlier calls that the provider keeps between requests", ok: false, why: "Calls are stateless. Earlier reasoning counts only if it is in the conversation that gets re-sent." },
            { t: "The system prompt and any project instructions", ok: true },
          ],
        },
        {
          id: "ag.ctx.principle",
          q: "What is Anthropic's guiding principle for context engineering?",
          a: "Find the smallest set of high-signal tokens that maximises the chance of the outcome you want. 'Smallest' matters because no token is free: each one costs money and latency, and it can make the model worse at using the tokens that matter.",
          points: ["Smallest set of high-signal tokens", "Maximise the chance of the desired outcome", "Every token costs money, latency and attention"],
          options: [
            { t: "Fill the window with everything relevant, since more context never hurts a capable model", ok: false, why: "Adding a token is never free, and it can make the model worse at using the tokens that matter." },
            { t: "Write the prompt once and polish it, because that is the part of the bundle you control", ok: false, why: "That is prompt engineering. In an agent most of the bundle is written by the loop, so the work happens every turn." },
            { t: "Keep context under a fixed share of the window, whatever the task needs", ok: false, why: "The principle is about signal per token, not a fixed fill level." },
            { t: "Find the smallest set of high-signal tokens that maximises the chance of the outcome", ok: true },
          ],
        },
        {
          id: "ag.ctx.vs-prompt",
          q: "Why is context engineering different from prompt engineering in an agent?",
          a: "In an agent most of the bundle is not written by you but by the loop: tool output, file contents, search results and the model's own reasoning. So instead of polishing a paragraph once, you decide on every turn what is in the window and what is not.",
          points: ["Most tokens are written by the loop, not by you", "Tool output, files, search results, the model's reasoning", "The decision is made every turn, not once"],
          options: [
            { t: "Most of the bundle is written by the loop, so the window has to be curated every turn", ok: true },
            { t: "Context engineering is prompt engineering applied to longer system prompts", ok: false, why: "It covers the whole set of tokens at inference time, not only the prompt you wrote." },
            { t: "Agents ignore the system prompt after the first few turns, so only tool output matters", ok: false, why: "The system prompt is re-sent every turn and stays part of the bundle." },
            { t: "Agents keep state between calls, so the job is managing that state rather than the prompt", ok: false, why: "Calls are stateless. The bundle sent each turn is all the model has." },
          ],
        },
      ],
    },
    "the-window-is-a-budget": {
      attempt: "An agent session runs twice as many turns as usual, and each turn adds about the same number of tokens. Roughly how does the total input the model reads change?",
      attemptOptions: [
        { t: "It roughly doubles, since there are twice as many turns", ok: false, why: "Every turn re-sends all the earlier ones, so later turns are bigger as well as more numerous." },
        { t: "It stays about the same, because the model already read the early turns", ok: false, why: "The model keeps no state between calls, so it reads them again each turn." },
        { t: "It roughly quadruples, because each turn re-sends everything before it", ok: true, why: "Total input grows with the square of the session length." },
        { t: "It grows about eightfold, because each turn's tokens are re-read cubically", ok: false, why: "Each turn is linear in turn number, so the sum is quadratic, not cubic." },
      ],
      recall: [
        {
          id: "ag.ctx.resend",
          q: "With a fixed part S and Δ tokens added per turn, how does an agent's context and total input grow?",
          a: "Every request re-sends the whole conversation, so context at turn t is about S + t·Δ (linear) and the total input over T turns is about T·S + Δ·T(T+1)/2 (quadratic). This is algebra from the re-send premise, not a measured result.",
          points: ["Every request re-sends the whole conversation", "Context per turn grows linearly", "Total input grows with the square of session length", "A model, not a measurement"],
          options: [
            { t: "Context grows linearly per turn; total input grows with the square of turns", ok: true },
            { t: "Context stays near S per turn, because only the new Δ is sent each time", ok: false, why: "The model keeps no state, so turn 30 pays to read turns 1 to 29 again." },
            { t: "Context grows quadratically per turn, and total input grows cubically", ok: false, why: "Each turn adds a fixed Δ, so context per turn is linear and only the total is quadratic." },
            { t: "Both grow linearly, since each turn adds the same Δ tokens to the request it sends", ok: false, why: "Summing a linearly growing context over T turns gives a T² term." },
          ],
        },
        {
          id: "ag.ctx.levers",
          q: "Which levers pay off on every remaining turn of a session? (select all that apply)",
          a: "Shrink S, the fixed part, with fewer and tighter tools and instructions, and shrink Δ, what each turn adds, with smaller tool results. Caching discounts the repeated prefix but does not remove the growth, and a bigger window only moves the limit.",
          points: ["Shrink S: fewer, tighter tools and instructions", "Shrink Δ: smaller tool results", "Caching discounts but doesn't remove growth"],
          options: [
            { t: "Return smaller tool results, so each turn adds fewer tokens", ok: true },
            { t: "Move to a model with a larger window, which removes the budget problem", ok: false, why: "Window sizes keep growing, but the budget logic doesn't change." },
            { t: "Use fewer, tighter tool definitions and instructions", ok: true },
            { t: "Turn on prompt caching, which removes the quadratic growth", ok: false, why: "Caching discounts the repeated prefix heavily but does not remove the growth." },
          ],
        },
        {
          id: "ag.ctx.window-full",
          q: "An agent starts with 12k fixed tokens, adds 4k per turn, and has a 200k window. Without intervention, about when is the window full?",
          a: "Around turn 47: 12k + 47 × 4k is 200k. After that the agent cannot continue unless something like compaction replaces the history.",
          points: ["12k + t × 4k reaches 200k at about t = 47", "Then the agent cannot continue", "Compaction keeps it going with a sawtooth"],
          options: [
            { t: "Around turn 50, since 200k divided by 4k is 50", ok: false, why: "That ignores the 12k fixed part, which uses up three turns' worth of budget." },
            { t: "Around turn 17, since 200k divided by 12k is about 17", ok: false, why: "The 12k is paid once per call, not added again each turn; each turn adds 4k." },
            { t: "Around turn 47, since 12k plus 47 turns of 4k is 200k", ok: true },
            { t: "Never, because the oldest turns drop out automatically", ok: false, why: "Nothing drops out on its own. Without compaction or pruning the window fills and the agent stops." },
          ],
        },
      ],
    },
    "context-rot": {
      attempt: "You move an agent from a 200k window to a 1M window and let it keep far more old tool output. What do you expect? (select all that apply)",
      attemptOptions: [
        { t: "Its recall of what's in context gets gradually worse as the token count rises", ok: true, why: "Context rot is a gradual slide, not a cliff." },
        { t: "A constraint the user gave early drifts into the middle, where recall is weakest", ok: true, why: "Items at the start or end are recalled best; the middle is where they get lost." },
        { t: "Accuracy holds steady until the window is nearly full, then drops sharply", ok: false, why: "There is no cliff at a particular size. Recall slides as tokens are added." },
        { t: "Long-context models are immune to where in the input a fact sits", ok: false, why: "The position effect held even for models built for long contexts." },
        { t: "Each turn costs more, because more is re-sent", ok: true, why: "A full window is re-read on every call." },
      ],
      recall: [
        {
          id: "ag.ctx.rot-why",
          q: "Which reasons does Anthropic give for context rot? (select all that apply)",
          a: "Attention is a finite budget: a transformer relates every token to every other, about n² pairs, so each new token spreads attention thinner. And long sequences are rarer in training, so models are less practised at them.",
          points: ["Attention is finite: about n² pairwise relationships", "Each token thins attention for the rest", "Long inputs are rarer in training"],
          options: [
            { t: "Models see far fewer very long sequences in training than short ones", ok: true },
            { t: "The model silently truncates anything past a fixed internal length", ok: false, why: "There is no cliff at a particular size; recall degrades gradually." },
            { t: "Every token relates to every other, so each new token spreads attention thinner", ok: true },
            { t: "Older tokens are compressed by the provider to save memory", ok: false, why: "Nothing is compressed for you; the problem is how attention spreads over everything that's there." },
          ],
        },
        {
          id: "ag.ctx.middle",
          q: "In a long agent session, which information is most at risk of being forgotten?",
          a: "What the agent learned along the way: the half-finished plan, a constraint from turn 4. The task sits at the start and the latest tool result at the end, so mid-session material drifts into the middle, where 'Lost in the Middle' found recall weakest.",
          points: ["Task at the start, latest result at the end", "Mid-session facts drift into the middle", "Recall is often best at the start or end and drops in the middle"],
          options: [
            { t: "The task description, because it is the oldest thing in the context", ok: false, why: "The start of the input is one of the positions recalled best." },
            { t: "The latest tool result, because it hasn't been attended to yet", ok: false, why: "The end of the input is also a strong position for recall." },
            { t: "A constraint the user mentioned on turn 4, now in the middle", ok: true },
            { t: "None in particular; only total length matters, not position", ok: false, why: "Position matters as well as size; items in the middle were recalled significantly worse." },
          ],
        },
        {
          id: "ag.ctx.decay-rate",
          q: "How fast does recall decay as context grows, and what should you do about it?",
          a: "Neither source gives a decay rate, and it varies by model and task, so measure it on your own tasks. Treat the window as a ceiling, not a target, and expect long sessions to degrade before they hit any limit.",
          points: ["No published decay rate; it varies by model and task", "Measure on your own tasks", "Window size is a ceiling, not a target"],
          options: [
            { t: "It halves every time the context doubles, so budget for that", ok: false, why: "No decay rate is given; this rule is invented." },
            { t: "It doesn't decay until 90% of the window is used, so stay below that", ok: false, why: "Recall slides gradually; long sessions degrade before they hit any limit." },
            { t: "Only older models decay; current 1M-window models hold recall flat", ok: false, why: "The position effect held even for models built for long contexts." },
            { t: "No rate is given; it varies by model and task, so measure your own", ok: true },
          ],
        },
      ],
    },
    "ordering-what-goes-where": {
      attempt: "You add the current date and time to the very top of your agent's system prompt so it always knows today's date. What happens?",
      attemptOptions: [
        { t: "Every call misses the prompt cache, because the prompt changes at the start", ok: true, why: "Anything dynamic belongs at the end, never above the conversation." },
        { t: "Nothing much; it's a handful of tokens", ok: false, why: "It changes the first bytes of the prompt on every call, which defeats the prompt cache." },
        { t: "Only the first call of each session misses the cache", ok: false, why: "The timestamp changes on every call, so every call misses." },
        { t: "Recall improves, because the start of the context is the part the model attends to well", ok: false, why: "Position helps facts you need; a timestamp up top mostly costs you the cache." },
      ],
      recall: [
        {
          id: "ag.ctx.layout",
          q: "What is the default layout of an agent's context, from first to last?",
          a: "Tools and system prompt (fixed for the session, nothing dynamic), then project or user instructions (stable per session), then the conversation and tool results appended in order and never rewritten, then the current goal and plan restated at the end. The first three serve cache stability; the last serves attention.",
          points: ["Most stable first: tools and system prompt", "Then project/user instructions", "Then append-only conversation and tool results", "Goal and plan restated at the end"],
          options: [
            { t: "Goal and plan, tools and system prompt, project instructions, conversation", ok: false, why: "A goal that changes as work goes on would break the cache at the top, and the end is where attention is best." },
            { t: "Tools and system prompt, project instructions, conversation, goal restated at the end", ok: true },
            { t: "Project instructions, conversation, tools and system prompt, goal restated at the end", ok: false, why: "The most stable parts go first; tools and system prompt are fixed for the whole session." },
            { t: "Tools and system prompt, goal and plan, project instructions, conversation", ok: false, why: "A plan that's rewritten as work goes on breaks the cache for everything below it and sits far from the end." },
          ],
        },
        {
          id: "ag.ctx.recitation",
          q: "On a long task, an agent keeps a todo.md and rewrites it as it ticks items off. What does that do for the context?",
          a: "Each rewrite puts the overall goal and remaining steps back at the end of the context, where the model attends well, instead of leaving them buried at the start. It costs only a short list per rewrite and a file tool, making it the cheapest drift fix.",
          points: ["Puts the goal and remaining steps at the end", "The end is where attention is strong", "Cheap: a short list per rewrite and a file tool"],
          options: [
            { t: "It keeps the plan in the system prompt, where the model treats it as an instruction", ok: false, why: "The rewrite is a tool action appended to the conversation, so the plan lands at the end, not in the system prompt." },
            { t: "It lets the harness delete the earlier conversation safely", ok: false, why: "Recitation is about attention; it doesn't make the history disposable." },
            { t: "It caches the plan so it doesn't have to be re-sent", ok: false, why: "It works the opposite way: it re-sends the plan, at the end, on purpose." },
            { t: "It puts the goal and remaining steps at the end, where attention is strong", ok: true },
          ],
        },
        {
          id: "ag.ctx.patterns",
          q: "An agent reviewing a batch of resumes falls into a rut and keeps repeating the same actions. What's going on, and what's the fix?",
          a: "Models imitate what they see. Twenty nearly identical action-observation pairs pull the model into continuing the pattern even when it should change course. Manus's fix is small, structured variation in how actions and observations are phrased.",
          points: ["Models imitate patterns in their own context", "Near-identical action-observation pairs invite repetition", "Fix: small, structured variation in phrasing"],
          options: [
            { t: "It copies the repeated pattern; vary how actions and results are phrased", ok: true },
            { t: "The temperature is set too high; lower it so the agent stops wandering between actions", ok: false, why: "The rut comes from the model copying near-identical pairs in its context, not from sampling settings." },
            { t: "The goal has drifted; restate it at the top of the system prompt", ok: false, why: "The cause is imitation of the repeated pairs, and dynamic content at the top would also break the cache." },
            { t: "The window is full; switch to a larger window", ok: false, why: "Nothing here is about size; the pattern in the context is what the model copies." },
          ],
        },
      ],
    },
    "the-system-prompt-at-the-right-altitude": {
      attempt: "Your support agent mishandles a refund for an EU customer whose order is under 30 days old. What's the best change to the system prompt?",
      attemptOptions: [
        { t: "Add an if-then rule for exactly this case: EU, refund, under 30 days", ok: false, why: "That's the too-low failure: brittle, and it costs attention on every turn whether it applies or not." },
        { t: "Add a line telling the agent to be careful and use good judgement with refunds", ok: false, why: "That's the too-high failure: it tells the model nothing it didn't already assume." },
        { t: "Add a short, concrete instruction or a canonical example that shows the right handling", ok: true, why: "Concrete enough to guide, general enough to let the model reason about cases you didn't list." },
        { t: "Rewrite the prompt as a full decision tree covering every refund case", ok: false, why: "A wall of rules is brittle; real inputs fall between them." },
      ],
      recall: [
        {
          id: "ag.ctx.altitude",
          q: "In which two opposite directions does a system prompt fail, and what is the target?",
          a: "Too low is a wall of if-then rules, brittle and costly in attention on every turn. Too high is vague exhortation like 'be helpful', which tells the model nothing. The target is in between: concrete enough to guide behaviour, general enough to let the model reason about cases you didn't list.",
          points: ["Too low: brittle if-then rules", "Too high: vague exhortation", "Target: concrete but general"],
          options: [
            { t: "Too many rules and too vague; aim for concrete guidance that still generalises", ok: true },
            { t: "Too short and too long; the target is a fixed length tuned to the window", ok: false, why: "The failures are about specificity, not length." },
            { t: "Too strict and too lenient; aim for rules that allow some exceptions", ok: false, why: "The failures are a wall of rules and vague exhortation; adding exceptions to rules is still the too-low failure." },
            { t: "Too few rules and too many examples; aim for exhaustive edge-case rules", ok: false, why: "The advice is the opposite: prefer a few canonical examples to a long list of edge-case rules." },
          ],
        },
        {
          id: "ag.ctx.prompt-practice",
          q: "Which practices does Anthropic recommend when writing a system prompt or project instruction file? (select all that apply)",
          a: "Start minimal on the best model, add instructions only for failures you've actually seen, and prefer a few canonical examples to long edge-case rule lists, in clear sections. Keep instruction files short: only what the agent can't work out from the code, plus anything you've had to correct twice.",
          points: ["Start minimal on the best model; add for observed failures", "Few canonical examples over many rules", "Clear sections", "Instruction files: short, only what code can't tell, things corrected twice"],
          options: [
            { t: "Start with an exhaustive rule list, then trim what doesn't seem to matter", ok: false, why: "Start minimal and add only in response to failures you've observed." },
            { t: "Start minimal on the best model, then add instructions for failures you've actually seen", ok: true },
            { t: "In an instruction file, include what the agent can't infer from the code", ok: true },
            { t: "Develop the prompt on the cheapest model so it's robust everywhere", ok: false, why: "The advice is to start on the best model." },
            { t: "Prefer a few diverse, canonical examples to a long list of edge-case rules", ok: true },
          ],
        },
        {
          id: "ag.ctx.enforce",
          q: "A rule must hold every single time, such as never touching a certain directory. Where does it belong?",
          a: "In the harness, as a hook or a rule. Anything in the prompt is advice the model usually follows but isn't guaranteed to follow.",
          points: ["Prompts are advice, not guarantees", "Must-hold rules go in the harness", "Hooks or rules enforce them"],
          options: [
            { t: "In the project instruction file, in capitals so it stands out", ok: false, why: "Instruction files are read by the model, which usually follows them but isn't guaranteed to." },
            { t: "At both the top and the end of the system prompt, so it's in a strong position", ok: false, why: "Position helps recall, but prose in a prompt is still not enforcement." },
            { t: "Repeated in every user message so it's never out of view", ok: false, why: "Still advice, and it costs attention on every turn." },
            { t: "In the harness, enforced by a hook or a rule", ok: true },
          ],
        },
      ],
    },
    "just-in-time-retrieval": {
      attempt: "Your agent works in a large codebase. How should code get into its context?",
      attemptOptions: [
        { t: "Preload a summary of the whole codebase and every file that might be relevant", ok: false, why: "Simple but wasteful: it fills the window with material the agent may never need." },
        { t: "Preload nothing at all, not even the task, and let the agent search for everything", ok: false, why: "Small, always-relevant material like the task and key constraints is still worth preloading." },
        { t: "Paste the likely files into the system prompt once, so they get cached", ok: false, why: "That's still preloading: a stale snapshot that fills the window whether or not it's used." },
        { t: "Keep a short map and paths in context; read files with tools when needed", ok: true, why: "A little up front, everything else behind a reference." },
      ],
      recall: [
        {
          id: "ag.ctx.jit-refs",
          q: "What does it mean to keep references in context instead of content?",
          a: "The context holds something small, such as a file path, URL, search query or record id, so the agent knows what exists and where. It uses a tool to load the content only at the moment it becomes relevant.",
          points: ["A reference is small: path, URL, query, id", "The agent sees what exists and where", "A tool loads the content when it's needed"],
          options: [
            { t: "Store content in a vector database and insert the top matches every turn", ok: false, why: "That still pushes content in each turn; references let the agent decide when to read." },
            { t: "Keep a path, URL or id in context, and load the content when needed", ok: true },
            { t: "Keep the content but cite where it came from, for provenance", ok: false, why: "The point is to leave the content out until it's needed, not to label it." },
            { t: "Summarise every document up front and keep only the summaries", ok: false, why: "That's preloading in a compressed form; a reference loads nothing until the agent asks." },
          ],
        },
        {
          id: "ag.ctx.restorable",
          q: "Why is it safe to drop a web page's content from the window if its URL stays?",
          a: "The compression is restorable: the agent can always fetch the page again. Throwing away information you can't recover is lossy; throwing away a copy while the reference stays is just caching. That is what makes aggressive pruning safe.",
          points: ["The agent can fetch it again from the reference", "Recoverable drop = caching, not loss", "Makes aggressive pruning safe"],
          options: [
            { t: "Because web pages are usually irrelevant after one read", ok: false, why: "They may be needed again; it's safe because they can be fetched again, not because they're useless." },
            { t: "Because the model remembers pages it has already read", ok: false, why: "The model keeps nothing between calls; only the URL in context lets it get the page back." },
            { t: "Because the URL lets the agent fetch it again when needed", ok: true },
            { t: "Because the prompt cache keeps a copy of any content dropped from the window", ok: false, why: "The cache only reuses an identical prefix; it doesn't hold content you removed." },
          ],
        },
        {
          id: "ag.ctx.jit-costs",
          q: "Which are real costs of just-in-time retrieval compared with preloading? (select all that apply)",
          a: "Extra tool calls and round trips before the agent can act; the agent must know what to look for, and bad searches miss things; and it's harder to predict exactly what the model saw. In exchange, the window holds only what the task touched and data is fresh at read time.",
          points: ["Extra tool calls and round trips", "Bad searches miss things", "Harder to predict what the model saw"],
          options: [
            { t: "Extra tool calls and round trips before the agent can act", ok: true },
            { t: "Data is staler than a preloaded snapshot", ok: false, why: "The reverse: retrieval reads fresh data at the moment it's needed." },
            { t: "The agent must know what to look for, and a bad search misses things", ok: true },
            { t: "It can't handle sources bigger than the context window", ok: false, why: "It scales to sources far bigger than any window; that's one of its gains." },
            { t: "It's harder to predict exactly what the model saw", ok: true },
          ],
        },
      ],
    },
    "pruning-what-s-already-there": {
      attempt: "Twenty turns into a run, the context is crowded with old file reads and two failed commands with their error messages. Which steps make sense? (select all that apply)",
      attemptOptions: [
        { t: "Replace the old file reads with short stubs; the agent can read them again by path", ok: true, why: "Tool-result clearing keeps the record of the action and drops the weight." },
        { t: "Remove the failed commands and errors so the history looks clean", ok: false, why: "Errors are what stop the model from trying the same thing again." },
        { t: "Clear each result the turn after it's used, so the context is always minimal", ok: false, why: "Every edit to earlier context breaks the cache from that point; many small edits can cost more than they save." },
        { t: "Do the clearing in one batch at a natural boundary", ok: true, why: "Batching pays the cache cost once instead of every turn." },
        { t: "Keep the failed commands and their errors in context", ok: true, why: "Seeing what went wrong prevents repeats." },
      ],
      recall: [
        {
          id: "ag.ctx.clearing",
          q: "Which statements about pruning old tool results are right? (select all that apply)",
          a: "Once a tool's output has been used, replace the bulky result with a short stub. That keeps the record that the action happened while dropping the weight; the agent can re-read by path. Keep failed actions and their errors, because they stop the model from repeating them.",
          points: ["Replace a used result with a short stub", "Keeps the record that the action happened", "Re-read by path if needed", "Keep failures and errors"],
          options: [
            { t: "Clearing swaps a used result for a stub that records the action happened", ok: true },
            { t: "Clearing deletes the tool call and its result, as if it never ran", ok: false, why: "The stub keeps the record of the action; only the bulky output goes." },
            { t: "Failed actions and their error messages should stay in context", ok: true },
            { t: "Errors should be cleared first, since they are the noisiest output", ok: false, why: "A history that hides failures invites the model to try the same thing again." },
          ],
        },
        {
          id: "ag.ctx.batch-prune",
          q: "Why should pruning be batched rather than done a little every turn?",
          a: "Every edit to earlier context breaks the prompt cache from that point on. Pruning in many small edits can cost more than it saves, so clear many old results at once at a natural boundary.",
          points: ["Each edit breaks the cache from that point", "Many small edits can cost more than they save", "Clear many at once at a natural boundary"],
          options: [
            { t: "Because the model gets confused when its context changes often", ok: false, why: "The cost named is the prompt cache, not confusion." },
            { t: "Because tool results can only be cleared at session boundaries, not mid-session", ok: false, why: "They can be cleared at any time; batching is about paying the cache cost less often." },
            { t: "Because small prunes don't free enough tokens to matter", ok: false, why: "The problem isn't the size of the saving; it's the cache cost of each edit." },
            { t: "Because each edit to earlier context breaks the cache from there", ok: true },
          ],
        },
        {
          id: "ag.ctx.subagent",
          q: "A search task would burn tens of thousands of tokens to find one fact. How can it stay out of the main agent's window?",
          a: "Run it in a separate context: a subagent may use tens of thousands of tokens and return a condensed summary of about 1,000 to 2,000. The main agent's window only ever sees the summary.",
          points: ["Do the work in a separate context", "Subagent returns about 1,000 to 2,000 tokens", "Main window sees only the summary"],
          options: [
            { t: "Run it in the main agent, then clear the results afterwards", ok: false, why: "The tokens still passed through the main window, and clearing them later costs a cache break." },
            { t: "Hand it to a subagent, which returns a summary of about 1,000 to 2,000 tokens", ok: true },
            { t: "Hand it to a subagent, which returns its full transcript for the main agent to read", ok: false, why: "That puts the tens of thousands of tokens straight back into the main window." },
            { t: "Compact the main agent's history before the search starts", ok: false, why: "Compaction summarises history; it doesn't stop the search output from entering the window." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
