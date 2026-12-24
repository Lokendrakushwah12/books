import type { Choice } from "../practice-types"

/** Predict-first questions on figures and tradeoff boxes, keyed by gate id. */
export const predicts: Record<string, Choice> = {
  "fig:2.1": {
    q: "In this trace, an agent fixes a failing checkout test. What ends the loop?",
    options: [
      { t: "The harness sees the tests pass and stops the run", ok: false, why: "Nothing outside the model says \"you are done\" here; the harness only runs the tools the model asks for." },
      { t: "The model replies with a plain answer and no tool call", ok: true, why: "A reply with no tool calls is the loop's natural exit, and the last turn of the trace is exactly that." },
      { t: "The turn limit is reached", ok: false, why: "A turn cap is the backstop for runs that never settle; this one ends on its own well before any cap." },
      { t: "A separate planner marks the task complete", ok: false, why: "There is no separate planner unless you build one; planning and checking happen as tool calls inside the one loop." },
    ],
  },
  "fig:3.1": {
    q: "Each step of an agent's task succeeds 95% of the time and nothing checks the steps. Roughly how often does a 20-step task finish with no mistakes?",
    options: [
      { t: "About 95%, the same as one step", ok: false, why: "The task needs every step to work, so the per-step rate is multiplied 20 times, not kept." },
      { t: "About 36%", ok: true, why: "0.95 to the power 20 is about 36%; at 95% per step, half of tasks fail past only 13 steps." },
      { t: "About 0%, because 20 steps at 5% failure add up to 100%", ok: false, why: "Failure chances don't add; success chances multiply, which leaves a bit over one run in three." },
      { t: "About 75%, since most single steps go fine", ok: false, why: "Most single steps do go fine, but all 20 must; multiplying 0.95 twenty times lands far lower." },
    ],
  },
  "fig:3.2": {
    q: "An agent solves a task on 70% of tries. Run it 8 times: how likely is it that every one of the 8 runs succeeds?",
    options: [
      { t: "About 70%, the same as one try", ok: false, why: "Every run must succeed, so 0.7 is multiplied by itself 8 times." },
      { t: "Essentially 100%", ok: false, why: "That is pass@8, the chance that at least one run works; all eight working is a different question." },
      { t: "Under 6%", ok: true, why: "pass^8 is 0.7 to the power 8, under 6%, while pass@8 is essentially 100%: same agent, opposite stories." },
      { t: "About 35%, half the per-try rate", ok: false, why: "pass^k falls exponentially with k, not linearly; by 8 tries it is far below half of 70%." },
    ],
  },
  "fig:5.1": {
    q: "System prompt and tools take 12k tokens, each turn adds 4k, the window is 200k and nothing is compacted. When is the window full, and how does the total input re-read grow with session length?",
    options: [
      { t: "Full at turn 47; total input grows with the square of the turns", ok: true, why: "12k plus 4k a turn reaches 200k at turn 47, and since every turn re-reads all earlier ones, doubling the length roughly quadruples the input." },
      { t: "Full at turn 47; total input grows in proportion to the turns", ok: false, why: "The context per turn grows linearly, but each turn re-sends all of it, so the total is a sum of growing terms: quadratic." },
      { t: "Not for well over a hundred turns; total input grows with the square of the turns", ok: false, why: "12k + 4k × 47 is already about 200k, so the agent can't continue past turn 47." },
      { t: "Full at turn 47; caching makes total input stop growing", ok: false, why: "Caching discounts the repeated prefix heavily but does not remove the growth." },
    ],
  },
  "fig:9.1": {
    q: "Cached reads cost 10% of normal input and cache writes 125%. A 40-turn run starts at 10k tokens and adds 3k per turn, with a 90% hit rate. Roughly what does it cost compared with no cache?",
    options: [
      { t: "About 10%, the cached read price", ok: false, why: "The new tail of each turn is written at 125%, and 10% of turns miss and rewrite everything." },
      { t: "About 26%", ok: true, why: "Most of each request is read at 10%; misses and new tokens at 125% bring the run to about 26% of the uncached price." },
      { t: "About 90%: only the new 3k each turn is saved", ok: false, why: "It is the other way round: the long repeated prefix is what gets cheap, and only the new tail pays full price." },
      { t: "More than uncached, because writes cost 125%", ok: false, why: "That happens only below the break-even hit rate of about 23%; at 0% hits the run costs 125%." },
    ],
  },
  "fig:9.2": {
    q: "A 79k-token prompt is cached as tools, then system prompt, then messages. If you put the current time at the top of the system prompt, how much of it can be served from cache on the next turn?",
    options: [
      { t: "97%: only the new message is paid in full", ok: false, why: "That is the append-only case; a changed token near the top invalidates everything after it." },
      { t: "22%: what came before the history", ok: false, why: "That is editing an old turn. The timestamp sits earlier, in the system prompt, so even less survives." },
      { t: "10%: only the tool definitions", ok: true, why: "The cache matches up to the first changed token. Tools come before the system prompt, so they are all that is reused." },
      { t: "None of it", ok: false, why: "That is what changing a tool definition does, since tools come first; the timestamp leaves the tools intact." },
    ],
  },
  "fig:9.3": {
    q: "70% of requests are easy. A small model costs a tenth as much, solves every easy request and 30% of hard ones. With a router that's right 90% of the time, roughly what share of the big-model-only cost do you pay?",
    options: [
      { t: "About 10%: everything goes at the small model's price", ok: false, why: "Hard requests still go to the big model at full price, and so do easy ones the router misjudges." },
      { t: "About 41%, while solving about 97.9% of requests", ok: true, why: "Most easy traffic gets the tenth price; router mistakes cost money on easy requests and quality on hard ones." },
      { t: "About 75%, since routers waste most of the saving", ok: false, why: "Cost falls almost in proportion to the easy traffic sent to the small model; 90% accuracy keeps most of that." },
      { t: "The same: router mistakes cancel the saving", ok: false, why: "Misrouting easy requests only makes those few cost full price; the bulk still runs at a tenth." },
    ],
  },
  "fig:11.1": {
    q: "An agent can read your email and summarise web pages you paste into it, but has no tool that makes requests or sends anything. If a web page contains injected instructions, can it steal your email?",
    options: [
      { t: "Yes: injected text can make an agent do anything", ok: false, why: "It can only use the capabilities it has. Without an outbound channel, what it reads has nowhere to go." },
      { t: "No: it can be misled, but there is nowhere to send what it finds", ok: true, why: "Theft needs all three legs: private data, untrusted content and a way out. Remove one and the chain breaks." },
      { t: "Only if the injection gets past a filter", ok: false, why: "A filter isn't what protects it here; the missing outbound leg does, whatever the phrasing." },
      { t: "No, because injection can't affect an agent that only reads", ok: false, why: "Injected text can still mislead it or waste its time; it just can't leak data." },
    ],
  },
  "fig:12.1": {
    q: "A 200-step agent job has a 1% chance of crashing at each step, and a crash restarts it from scratch. Roughly how many steps does it run, on average, to finish once?",
    options: [
      { t: "About 200, because crashes are rare", ok: false, why: "Surviving all 200 steps in one go happens only about 13% of the time, so most attempts are wasted." },
      { t: "About 400: one failed attempt plus one good one", ok: false, why: "With a 13% chance of finishing per attempt you expect many failed attempts, not one." },
      { t: "About 646, more than three times the useful work", ok: true, why: "Expected work explodes with length; checkpointing every 10 steps cuts it to about 211." },
      { t: "Over a million", ok: false, why: "That happens for much longer jobs or higher crash rates; at 1% and 200 steps it is in the hundreds." },
    ],
  },
  "fig:14.1": {
    q: "An orchestrator splits a research task across 5 subagents running in parallel. Compared with one agent doing the 5 parts in sequence, does it finish faster, use fewer tokens, or both?",
    options: [
      { t: "Both: faster and fewer tokens", ok: false, why: "Subagents explore wider than their slice needs, and briefs and summaries add tokens; at the defaults that outweighs the saved re-reads." },
      { t: "Faster, but more tokens: about 8 minutes instead of 30, at about 1.4 times the input", ok: true, why: "Wall clock is close to the slowest subtask, while breadth, briefs and summaries push tokens above the single agent." },
      { t: "Fewer tokens, but no faster", ok: false, why: "Parallel workers finish in roughly the time of one subtask plus coordination, so time is the reliable win." },
      { t: "Neither: coordination overhead cancels both", ok: false, why: "Coordination adds a couple of minutes and some tokens; it doesn't erase the parallel speedup." },
    ],
  },
  "fig:16.1": {
    q: "Your agent passes 35 of 50 eval tasks (70%). After a prompt change it passes 37 of 50 (74%). Is that evidence the change helped?",
    options: [
      { t: "Yes: 4 points better is 4 points better", ok: false, why: "A pass rate from 50 tasks is an estimate with an interval of about ±13 points; a 4-point move is noise." },
      { t: "No: the 95% interval is about ±13 points, so 4 points sits inside the noise", ok: true, why: "At 70% on 50 tasks the true rate is somewhere around 57% to 83%; the smallest reliable difference is about 26 points." },
      { t: "Yes, as long as the run is repeated once and agrees", ok: false, why: "Two unpaired runs of 50 still can't detect a 5-point change; that would take over 1,300 tasks per version." },
      { t: "No, and a 50-task suite can't detect any change", ok: false, why: "Small suites do catch large effects, such as a broken tool or a prompt that makes the agent refuse everything." },
    ],
  },

  // Part 1: foundations
  "tradeoff:Strict schema vs free text": {
    q: "Holding the model's answer to a strict schema: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Code can read the result without guessing", ok: true, why: "The fields and their types are known before you parse." },
      { t: "Proof that the values are true", ok: false, why: "A schema checks shape. A real-looking order id can still be wrong, so look it up." },
      { t: "Made-up values when there's no way to say \"unknown\"", ok: true, why: "If a field is required and the source lacks it, the model still has to write something." },
      { t: "No more need to check the stop reason", ok: false, why: "A refusal or the token limit can still end the reply before it's complete." },
    ],
  },
  "tradeoff:One shared memory vs one per customer": {
    q: "Giving each customer a separate memory store: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "A bad query can't reach another customer", ok: true, why: "The other customer's facts aren't in the store being searched." },
      { t: "Lessons spread between customers by themselves", ok: false, why: "That's what a shared store does. Here, general lessons need their own reviewed store." },
      { t: "Deleting an account becomes one operation", ok: true, why: "Everything belonging to that customer sits in one place." },
      { t: "Fewer stores to run", ok: false, why: "There are more, and each has to be kept running and moved when the design changes." },
    ],
  },
  "fig:7.1": {
    q: "Passage A is 1st in the word search and missing from the meaning search. Passage B is 3rd in both. Joined by rank with the usual constant of 60, which comes first?",
    options: [
      { t: "A, because a first place beats any number of third places", ok: false, why: "A gets 1/61 = 0.0164 from one list and nothing from the other. With a constant of 60, first and third are worth almost the same." },
      { t: "B, because it scores in both lists", ok: true, why: "B gets 1/63 twice, which is 0.0317. That is nearly double A's 1/61 = 0.0164." },
      { t: "They tie", ok: false, why: "A has 0.0164 and B has 0.0317. Being in both lists nearly doubles the score." },
      { t: "Neither: a passage missing from one list can't be ranked", ok: false, why: "A missing passage just gets nothing from that list. It still keeps its score from the other." },
    ],
  },
  "tradeoff:Agent looks for itself vs a prepared index": {
    q: "Building an index instead of letting the agent look for itself: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "One fast lookup, even over millions of passages", ok: true, why: "The slow work was done ahead of time. An agent looking for itself takes several turns." },
      { t: "It always has the current version of every file", ok: false, why: "That is the gain of looking. An index is a copy, and you have to keep it up to date." },
      { t: "Bad matches that look as confident as good ones", ok: true, why: "The index returns the closest passages whether or not they answer the question." },
      { t: "You can see exactly what was searched and why", ok: false, why: "That comes with looking, where each search is a step you can read." },
    ],
  },
  "tradeoff:Small chunks vs large chunks": {
    q: "Cutting documents into small chunks instead of large ones: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Sharper matches", ok: true, why: "Each embedding is about one thing, so it isn't a blur of several topics." },
      { t: "Passages that make sense by themselves", ok: false, why: "That is what large chunks give. A small one may lose the heading or name that explains it." },
      { t: "Answers that can end up split across two chunks", ok: true, why: "The smaller the pieces, the more often an answer crosses a border." },
      { t: "Room for more separate facts in the same space", ok: true, why: "Each result takes less of the window, so more of them fit." },
    ],
  },
  "tradeoff:Hybrid search vs meaning only": {
    q: "Adding keyword search beside search by meaning: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Exact codes and names are found", ok: true, why: "Keyword search rewards the rare exact word that an embedding treats as noise." },
      { t: "A set of training data to tune how the lists are joined", ok: false, why: "Joining by rank needs no tuning or training data." },
      { t: "A second index to build and keep in step", ok: true, why: "Each search has its own index, and both must follow every change in the documents." },
      { t: "Badly cut chunks stop mattering", ok: false, why: "Both searches return the same chunks. Hybrid search still can't fix a bad one." },
    ],
  },
  "tradeoff:Adding a reranking step": {
    q: "Adding a reranking step: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Passages the first search missed are brought back", ok: false, why: "A reranker only sees what the first search found. It can reorder that list, not add to it." },
      { t: "A score that can tell you nothing good was found", ok: true, why: "You can put a floor under it and return \"no good match\"." },
      { t: "Quicker searches, since fewer passages are sent", ok: false, why: "Every search takes longer, because a slower second pass runs after the first." },
      { t: "The right passage moves up, so you can send fewer", ok: true, why: "It reads the question and passage together, so its order is better than the first search's." },
    ],
  },
  "tradeoff:Agent decides how to search vs a fixed pipeline": {
    q: "Letting the agent decide how to search, instead of a fixed pipeline: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "It can recover when the first search misses", ok: true, why: "It reads the results, sees they are poor and searches again with other words." },
      { t: "The same cost and time for every question", ok: false, why: "That is the fixed pipeline's gain. An agent takes as many turns as it decides to." },
      { t: "It may stop too early or search in circles", ok: true, why: "The agent decides when it has enough, and it can get that wrong." },
      { t: "Each step can be tested on its own", ok: false, why: "That is true of a fixed pipeline, where the steps are known ahead of time." },
    ],
  },
  "fig:17.1": {
    q: "A release fails 15% of runs instead of 10%. You send it 5% of traffic. What failure rate does your overall dashboard show?",
    options: [
      { t: "15%, the new version's own rate", ok: false, why: "Only 5% of runs use the new version. The other 95% still fail at 10%." },
      { t: "12.5%, halfway between the two", ok: false, why: "That would need half the traffic on each version. Here the split is 95 to 5." },
      { t: "10.25%, a little above 10%", ok: true, why: "95% of runs fail at 10% and 5% fail at 15%, which makes 10.25%. The total hides the canary, so compare the two versions side by side." },
      { t: "0.75%, which is 5% of 15%", ok: false, why: "That counts only the canary's failures. The old version's failures are on the dashboard too." },
    ],
  },
  "tradeoff:Recording full text vs shape only": {
    q: "Recording the full text of every run: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "You can see exactly why a step went wrong", ok: true, why: "The words show what the agent read and wrote. Shape alone leaves some failures unexplained." },
      { t: "Masking makes the copy safe to share with the whole team", ok: false, why: "Masking always misses something. Keep the words to a few people, and log each access." },
      { t: "A second copy of private data to protect and delete", ok: true, why: "The traces now hold what your customers wrote, often in a tool more people can open." },
      { t: "A leak exposes no more than shape would", ok: false, why: "It exposes far more. Shape holds tool names, times and counts, not what people said." },
    ],
  },
  "tradeoff:One version for everything vs changing parts freely": {
    q: "Giving the model, prompt, tools and code one version: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Any bad run points to one exact release", ok: true, why: "The run carries one id, and that id names every part that was in use." },
      { t: "Small prompt fixes reach users faster", ok: false, why: "They get slower. Even a one-word fix waits for the pipeline." },
      { t: "Users get the same mix that the evals ran on", ok: true, why: "The parts are tested together and released together." },
      { t: "Nobody has to own the release any more", ok: false, why: "Someone must own it, and keep the pipeline fast so people don't go round it." },
    ],
  },
  "tradeoff:A small canary vs a large one": {
    q: "Choosing a small canary over a large one: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "A disaster reaches few people", ok: true, why: "Only a small share of traffic is on the new version when it breaks." },
      { t: "A quicker answer on moderate problems", ok: false, why: "It is slower. Fewer runs on the new version means more days before you can tell." },
      { t: "Good coverage of rare kinds of request", ok: false, why: "Rare cases may not turn up at all in a small share. A large canary sees more of them." },
      { t: "Moderate problems take a long time to show", ok: true, why: "At 500 runs a day and a 5% share, a rise from 10% to 15% takes about two weeks to confirm." },
    ],
  },
  "tradeoff:Streaming the answer vs waiting for the checks": {
    q: "Streaming the answer before the checks have run: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "People can start reading straight away", ok: true, why: "The words appear as they're written, so there is no wait for the full answer." },
      { t: "People can stop a wrong answer early", ok: true, why: "They see it going wrong and can press stop before it finishes." },
      { t: "A failed check can still take the text back", ok: false, why: "It may already have been read. Text on the screen can't be taken back." },
      { t: "Nobody sees text that fails a check", ok: false, why: "That is what you get by waiting. Streaming shows the version before the check." },
    ],
  },
  "tradeoff:Moving up the autonomy slider": {
    q: "Moving up the autonomy slider: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "It handles inputs you didn't foresee", ok: true, why: "The model chooses the path at run time, so one system covers a wider task surface." },
      { t: "Cost and latency vary per request", ok: true, why: "An agent's cost is a distribution with a long tail, not a fixed number." },
      { t: "It gets easier to test, since the model covers the edge cases", ok: false, why: "Workflows are tested step by step; agents must be tested on outcomes over many runs, and untested paths run in production." },
      { t: "Mistakes get cheaper to undo", ok: false, why: "Higher notches add write tools, so mistakes leave marks and can chain before anyone sees them." },
    ],
  },
  "tradeoff:Agent versus a plain function for routine tasks": {
    q: "Using an agent instead of a plain function for a routine task: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "It copes with messy, varied inputs", ok: true, why: "That is the agent's real gain, and it needs no code change when rules drift a little." },
      { t: "Judgement where none was wanted", ok: true, why: "The file-renaming agent skipped files that \"looked like duplicates\"; the task didn't need judgement." },
      { t: "Lower running cost once it's built", ok: false, why: "An agent costs many times what a function does, in money and latency, on every run." },
      { t: "Easier to explain why it did something", ok: false, why: "A workflow's path is in the code; an agent's is in a transcript that changes run to run." },
    ],
  },
  "tradeoff:Letting the model decide when it's done": {
    q: "Letting the model decide when it's done: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Simplicity: no extra machinery", ok: true, why: "The loop just ends when a reply has no tool calls." },
      { t: "Confident early stops that look like success", ok: true, why: "A model that is wrong about being finished stops with confidence; long-running sessions declared victory early." },
      { t: "A guarantee that the result was checked", ok: false, why: "Nothing in the basic loop compares the result with the goal; that needs an external check such as a stop hook." },
      { t: "No need for a turn cap", ok: false, why: "A run that never settles still needs a cap, or a stuck retry pattern burns money." },
    ],
  },
  "tradeoff:Hand-written loop versus an agent framework": {
    q: "Hand-written loop vs agent framework: which of these are true? (select all that apply)",
    options: [
      { t: "Hand-written: every prompt and call is visible", ok: true, why: "You log every request and response yourself, which is why Anthropic suggests starting with the API directly." },
      { t: "Framework: hidden prompts make failures harder to read", ok: true, why: "When you can't see what the model received, failures are much harder to debug." },
      { t: "Hand-written: durability, tracing and handoffs come for free", ok: false, why: "Those are the framework's gains; by hand you build persistence and tracing yourself." },
      { t: "Framework: upgrades never change behaviour", ok: false, why: "Upgrades can change behaviour under you, which is one of the framework's listed costs." },
    ],
  },
  "tradeoff:Retrying a failed step automatically": {
    q: "Retrying a failed step automatically: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Transient faults such as timeouts disappear", ok: true, why: "Retrying a flaky call with backoff in the harness fixes it without bothering the model." },
      { t: "Side effects can happen twice", ok: true, why: "Retrying \"charge card\" after a timeout may charge twice unless the tool is idempotent." },
      { t: "A misunderstanding gets fixed by asking again with the same context", ok: false, why: "Same input tends to give the same mistake; after two failed corrections, clear the context and rewrite the prompt." },
      { t: "Tools that fail too often become easy to spot", ok: false, why: "Retries hide them: if 30% of calls to one tool need a retry, the tool is broken and should be fixed." },
    ],
  },
  "tradeoff:One long autonomous run versus checked chunks": {
    q: "One long autonomous run vs checked chunks: which of these are true? (select all that apply)",
    options: [
      { t: "Checked chunks: a failure costs one chunk, not the whole run", ok: true, why: "Each short piece is verifiable, so a broken one is redone alone." },
      { t: "Checked chunks: you must define the boundaries and hand state across them", ok: true, why: "That orchestration is the price of chunking." },
      { t: "One long run: its error rate doesn't depend on its length", ok: false, why: "Errors compound with every step, so success falls off as the run gets longer." },
      { t: "Checked chunks: less orchestration code than one long run", ok: false, why: "One long run is the option with less orchestration code; that is its gain." },
    ],
  },

  // Part 2: building blocks
  "tradeoff:Workflow-shaped tools vs endpoint wrappers": {
    q: "Workflow-shaped tools instead of one tool per endpoint: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Fewer steps for the model to plan, so fewer compounding errors", ok: true, why: "A deterministic sequence moved into code is off the model's plate entirely." },
      { t: "Each tool encodes an assumption about how it will be used", ok: true, why: "A novel task may need a capability no tool exposes." },
      { t: "Maximum flexibility for tasks nobody planned", ok: false, why: "That is what endpoint wrappers give, at the cost of making the model do all the chaining." },
      { t: "Bigger tool results, with more of the window spent on intermediate data", ok: false, why: "The opposite: a search_contacts that returns three matches beats paging through every contact." },
    ],
  },
  "tradeoff:All tools up front vs tool search": {
    q: "Keeping every tool definition loaded up front, instead of behind a tool search: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "No extra step to discover a tool", ok: true, why: "Every tool is visible on every turn." },
      { t: "A stable prefix that caches well", ok: true, why: "The definitions never change mid-run, so the top of the prompt stays cached." },
      { t: "Definitions cost tokens every turn, used or not", ok: true, why: "A toolset is a recurring tax paid on each request." },
      { t: "It scales well as the catalogue grows", ok: false, why: "It scales poorly: many servers' definitions alone can crowd the window and confuse the model." },
    ],
  },
  "tradeoff:Large context window vs curated small context": {
    q: "Large context window vs curated small context: which of these are true? (select all that apply)",
    options: [
      { t: "Large: fewer decisions about what to drop", ok: true, why: "The agent can see everything it has touched." },
      { t: "Small: you must build retrieval and pruning, and may drop something needed", ok: true, why: "Curating is work, and it can be wrong." },
      { t: "Large: recall stays sharp as long as you're under the limit", ok: false, why: "Context rot is a gradual slide with no cliff; recall degrades as the token count rises." },
      { t: "Small: key facts get lost in the middle", ok: false, why: "Lost-in-the-middle is a cost of the large context, where facts drift into the middle as the session grows." },
    ],
  },
  "tradeoff:Just-in-time retrieval vs preloading context": {
    q: "Just-in-time retrieval instead of preloading: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "The window holds only what the task touched", ok: true, why: "References stay in context; content loads when the agent decides it needs it." },
      { t: "Fresh data at read time, not a stale snapshot", ok: true, why: "The agent reads the source when it needs it." },
      { t: "Extra tool calls before the agent can act", ok: true, why: "Each fetch is a round trip, and bad searches miss things." },
      { t: "It's easier to predict exactly what the model saw", ok: false, why: "It's harder: what loaded depends on what the agent chose to fetch." },
    ],
  },
  "tradeoff:Memory always loaded vs memory behind a search tool": {
    q: "Memory always loaded vs memory behind a search tool: which of these are true? (select all that apply)",
    options: [
      { t: "Always loaded: the agent can't forget to look", ok: true, why: "It's in the context on every turn, simple and predictable." },
      { t: "Behind search: relevant memories can be missed silently", ok: true, why: "The agent must think to search and pick good queries." },
      { t: "Always loaded: the cost stays flat as memory grows", ok: false, why: "It costs tokens on every turn and grows over time, which is why harnesses cap what they load." },
      { t: "Behind search: it costs tokens on every turn", ok: false, why: "Search scales to large stores at little cost per turn; the per-turn cost belongs to always-loaded memory." },
    ],
  },
  "tradeoff:Compacting in place vs starting a fresh session from notes": {
    q: "Compacting in place vs a fresh session from notes: which of these are true? (select all that apply)",
    options: [
      { t: "Compaction is automatic and needs no task restructuring", ok: true, why: "The harness summarises near the limit and carries on." },
      { t: "Compaction can silently drop early instructions", ok: true, why: "A detailed request from the start may not survive the summary, so lasting rules belong in an instruction file." },
      { t: "A fresh session is only as good as the notes left behind", ok: true, why: "It starts with a clean window and only what was written down." },
      { t: "Compaction keeps the prompt cache warm", ok: false, why: "Rewriting history breaks prefix reuse, so the turn after a compaction pays full price for its input." },
    ],
  },
  "tradeoff:Upfront plan versus step-by-step ReAct": {
    q: "Writing a plan up front instead of deciding step by step: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "The plan can be validated against tools and constraints before any side effect", ok: true, why: "Unknown tools and bad arguments are cheap, deterministic checks against the registry." },
      { t: "An extra call before work starts", ok: true, why: "Planning is one more round trip, plus validation." },
      { t: "Once validated, a plan never needs revising", ok: false, why: "Plans go stale when early results surprise you, so you need a re-plan path." },
      { t: "The more detailed the plan, the better", ok: false, why: "Over-detailed plans lock in guesses made with the least information." },
    ],
  },
  "tradeoff:Voting over k sampled reasoning paths": {
    q: "Voting over k sampled reasoning paths: which of these are true? (select all that apply)",
    options: [
      { t: "The agreement rate doubles as a cheap confidence signal", ok: true, why: "Disagreement among samples is visible for free." },
      { t: "k times the tokens, and k times the latency unless run in parallel", ok: true, why: "Same prompt, k calls." },
      { t: "It helps even when a single sample is right less than half the time", ok: false, why: "At 40% per sample, the majority is wrong more often than one sample." },
      { t: "It works on free-form prose and multi-file code changes", ok: false, why: "Voting needs a comparable final answer: a number, a label, a choice." },
    ],
  },
  "tradeoff:One-hour prompt cache lifetime": {
    q: "Choosing the one-hour cache lifetime: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "The cache survives human approvals, slow tools and subagent waits", ok: true, why: "Gaps between 5 minutes and an hour no longer expire the prefix." },
      { t: "Writes cost 2x base input instead of 1.25x", ok: true, why: "So it needs two reads, not one, to break even." },
      { t: "It breaks even after a single read", ok: false, why: "That is the 5-minute entry; the 1-hour entry needs two reads." },
      { t: "It pays most on tight loops with requests seconds apart", ok: false, why: "There the default never expires, so the longer lifetime is pure write cost." },
    ],
  },
  "tradeoff:Small-model routing for agent steps": {
    q: "Routing agent steps to a smaller model: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "A large cost cut when most steps are easy", ok: true, why: "Easy traffic runs at the small model's price." },
      { t: "Router mistakes silently lower quality on hard requests", ok: true, why: "Hard requests sent to the small model are the failures." },
      { t: "Cheaper per call always means cheaper per task", ok: false, why: "A weaker model may take more turns or fail and retry; measure cost per completed task." },
      { t: "One fewer model to evaluate", ok: false, why: "It adds a second model whose prompts you must keep working and evaluate." },
    ],
  },

  // Part 3: the harness
  "tradeoff:Harness-managed compaction versus a notes file": {
    q: "Harness-managed compaction vs a notes file: which of these are true? (select all that apply)",
    options: [
      { t: "Compaction is automatic and needs no cooperation from the model", ok: true, why: "The harness does it inside the loop." },
      { t: "A notes file survives anything, including a crash or a new session", ok: true, why: "It lives outside the context and the process." },
      { t: "A notes file only helps if the agent writes it and reads it back", ok: true, why: "It is a habit the agent must keep, unlike compaction." },
      { t: "Compaction keeps every detail, just in fewer tokens", ok: false, why: "It loses whatever the summariser judged unimportant." },
    ],
  },
  "tradeoff:Sandboxed autonomy versus approval prompts": {
    q: "A sandbox instead of approval prompts: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "The OS boundary holds even when the model is tricked or wrong", ok: true, why: "The operating system enforces it for every process the agent starts." },
      { t: "Remote side effects such as APIs and deploys are outside any local sandbox", ok: true, why: "Those still need permissions or approval." },
      { t: "It works the same on every OS with no setup", ok: false, why: "Setup differs per OS (Seatbelt on macOS, Bubblewrap on Linux) and breaks some legitimate tools." },
      { t: "Anything inside the boundary is safe to touch", ok: false, why: "Anything inside is fair game for the agent, so scope it tightly." },
    ],
  },
  "tradeoff:Injection classifiers as a security boundary": {
    q: "Using an injection classifier as your security boundary: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Cheap to add, and it catches lazy and known attacks", ok: true, why: "That is why it's worth having as one layer." },
      { t: "Any catch rate below 100% loses to repeated attempts", ok: true, why: "At 95% per attempt, 20 tries get through at least once about 64% of the time." },
      { t: "At 95% caught, the agent is secure", ok: false, why: "Willison calls 95% a failing grade in web security; attackers get as many tries as they like." },
      { t: "In parallel mode it stops the agent before any tool runs", ok: false, why: "Parallel guardrails can trip after the agent has already spent tokens or run tools; blocking mode costs latency." },
    ],
  },
  "tradeoff:Data-flow policies around the model (CaMeL)": {
    q: "Data-flow policies around the model, CaMeL-style: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Guarantees that hold however an injection is phrased", ok: true, why: "It asks whether data may flow to a tool, which has the same answer for any phrasing." },
      { t: "Some legitimate tasks are refused", ok: true, why: "On AgentDojo it solved 77% of tasks against 84% undefended." },
      { t: "You must remove one leg of the trifecta", ok: false, why: "It keeps private data, untrusted input and outbound tools in one agent." },
      { t: "No policies to write or maintain", ok: false, why: "You must write and maintain capability policies, as code you can test." },
    ],
  },
  "tradeoff:Synchronous checkpoints after every agent step": {
    q: "Synchronous checkpoints after every step: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "A crash never loses a completed step", ok: true, why: "State is saved before the next step starts." },
      { t: "A storage write on the critical path of every step", ok: true, why: "It is the slowest durability mode." },
      { t: "Storage stays constant however long the run", ok: false, why: "Stored checkpoints grow with every step unless old ones are pruned." },
      { t: "It's the fastest durability mode", ok: false, why: "exit is fastest, then async; sync is slowest but loses nothing." },
    ],
  },
  "tradeoff:Approval gates on high-risk agent actions": {
    q: "Approval gates on high-risk actions: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "An irreversible mistake needs a person to agree first", ok: true, why: "And there is a clear audit trail of who approved what." },
      { t: "Runs stall for hours waiting on people", ok: true, why: "Approvals are slow, which is why the pause must be durable." },
      { t: "Approvers rubber-stamp when asked too often", ok: true, why: "Gate only the top risk tier, or the prompts stop being read." },
      { t: "The simplest version, blocking the process until someone approves, works fine", ok: false, why: "Approvals take hours and processes restart; checkpoint, end the process, and resume on the decision." },
    ],
  },

  // Part 4: orchestration
  "tradeoff:Splitting one prompt into a gated chain": {
    q: "Splitting one prompt into a gated chain: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Gates catch bad output before it propagates", ok: true, why: "A bad extraction stops at the gate instead of becoming plausible wrong output." },
      { t: "Latency is the sum of every step", ok: true, why: "Steps run in series." },
      { t: "Lower latency than the one big prompt", ok: false, why: "More calls in series means more time, not less." },
      { t: "Context flows between steps automatically", ok: false, why: "It is lost between steps unless you pass it on deliberately." },
    ],
  },
  "tradeoff:Voting over k samples of the same call": {
    q: "Voting over k samples of the same call: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Random one-off errors cancel out", ok: true, why: "Different samples make different random mistakes." },
      { t: "k times the tokens for each voted call", ok: true, why: "The cost is direct." },
      { t: "Correlated errors cancel too", ok: false, why: "Samples from one model share blind spots, so those errors don't cancel." },
      { t: "Any output format can be voted on", ok: false, why: "It needs a combinable answer format." },
    ],
  },
  "tradeoff:Model-graded revision loops": {
    q: "A model-graded revision loop (evaluator-optimizer): which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Higher quality on tasks with clear criteria", ok: true, why: "And the implicit standard becomes an explicit rubric." },
      { t: "Each round adds a full generate and evaluate pass", ok: true, why: "Rounds times two calls." },
      { t: "The loop ends on its own, so no round cap is needed", ok: false, why: "An evaluator that is never satisfied burns tokens forever; cap it and return the best so far." },
      { t: "A model evaluator is stronger than a test suite or compiler", ok: false, why: "The strongest evaluators are not models at all; use a model for what code can't check." },
    ],
  },
  "tradeoff:Fanning a research task out to parallel subagents": {
    q: "Fanning a research task out to parallel subagents: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Wall clock close to the slowest subtask, not the sum", ok: true, why: "Time is the reliable win." },
      { t: "Workers can't see each other's decisions", ok: true, why: "Isolation is two-way; whatever a worker needs must be in its brief." },
      { t: "It reliably saves tokens", ok: false, why: "Briefs, summaries and wider searching add tokens; whether it saves any is something you measure." },
      { t: "Fewer moving parts to trace and debug", ok: false, why: "More agents means more to trace, retry and debug." },
    ],
  },
  "tradeoff:Handoff vs manager orchestration": {
    q: "Handoff vs manager orchestration: which of these are true? (select all that apply)",
    options: [
      { t: "Handoff: the specialist sees a clean, filtered history", ok: true, why: "The input filter decides how much history it gets." },
      { t: "Handoff: control is gone once transferred", ok: true, why: "Agent B carries on with the user; A doesn't get it back." },
      { t: "Manager: the lead's context grows with every worker's result", ok: true, why: "Results come back to the one agent that assembles the answer." },
      { t: "Manager: no central agent paying to relay every turn", ok: false, why: "That is a handoff gain; a manager is exactly a central agent that relays." },
    ],
  },
  "tradeoff:MCP server vs in-process tools": {
    q: "An MCP server instead of in-process tools: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Write the integration once and use it from any MCP host", ok: true, why: "Agents times systems becomes agents plus systems." },
      { t: "Another process to deploy, monitor and authenticate", ok: true, why: "Plus a network hop and serialisation on every call." },
      { t: "Third-party servers become safe to plug in", ok: false, why: "They bring third-party trust problems; descriptions are untrusted unless the server is." },
      { t: "Badly designed tools get better", ok: false, why: "A protocol standardises plumbing; it leaves each tool's quality unchanged." },
    ],
  },

  // Part 5: making it good
  "tradeoff:Code graders vs LLM judges for agent evals": {
    q: "Code graders vs LLM judges: which of these are true? (select all that apply)",
    options: [
      { t: "Code: deterministic, free and safe to run on every commit", ok: true, why: "It doesn't drift or cost tokens." },
      { t: "Judge: has biases and needs calibration against humans", ok: true, why: "Position, verbosity and self-enhancement biases, among others." },
      { t: "Code: handles free-form answers in unexpected forms well", ok: false, why: "Code is brittle and rejects valid answers in a form it didn't expect." },
      { t: "Judge: adds no variance of its own", ok: false, why: "A judge costs tokens and adds its own variance." },
    ],
  },
  "tradeoff:More trials per task vs more tasks": {
    q: "More trials per task vs more tasks: which of these are true? (select all that apply)",
    options: [
      { t: "More trials measure consistency (pass^k) directly", ok: true, why: "And they reuse tasks you already have." },
      { t: "More trials can't fix a suite missing whole categories", ok: true, why: "Only more tasks cover more of the real input space." },
      { t: "More trials cost nothing extra per task", ok: false, why: "They multiply run cost per task." },
      { t: "Lowering temperature is a cheaper substitute for more trials", ok: false, why: "That measures a configuration you don't ship and hides the inconsistency you need to see." },
    ],
  },

  // Part 6: systems
  "tradeoff:Coding agent: one thread instead of parallel writers": {
    q: "A coding agent with one thread instead of parallel writers: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Every edit is made knowing every earlier edit", ok: true, why: "Parallel writers make conflicting implicit decisions; one thread can't." },
      { t: "One context window holds the whole task, so it needs compaction", ok: true, why: "And it is slower on large changes that could be split." },
      { t: "A merge step to reconcile clashing choices", ok: false, why: "One thread has no merge step; that is the cost of parallel writers." },
      { t: "No subagents of any kind", ok: false, why: "Read-only subagents still keep investigation noise out; give them questions, not edits." },
    ],
  },
  "tradeoff:Coding agent: tests as a hard stop gate": {
    q: "Tests as a hard stop gate for a coding agent: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "The early-victory failure is caught mechanically", ok: true, why: "A green build becomes a precondition of done, not a promise." },
      { t: "Flaky tests trap the agent in retries", ok: true, why: "And slow suites stretch every task." },
      { t: "A green suite proves the fix is right", ok: false, why: "A narrow suite lets a wrong fix through as green; tests are a strong grader, not a perfect one." },
      { t: "It only works in CI, not in a terminal", ok: false, why: "It works the same in a terminal and in CI." },
    ],
  },
  "tradeoff:Research agent: parallel reader subagents": {
    q: "A research agent with parallel reader subagents: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Far more reading per minute of wall clock", ok: true, why: "Each worker starts with a clean, focused context, and the lead sees only summaries." },
      { t: "Roughly 15x the tokens of a chat turn", ok: true, why: "Against about 4x for a single agent." },
      { t: "The lead never waits on anyone", ok: false, why: "A synchronous lead waits on the slowest worker in each round." },
      { t: "Vague briefs are harmless because workers only read", ok: false, why: "Vague briefs cause overlap and gaps, even for readers." },
    ],
  },
  "tradeoff:Support agent: human approval for high-value refunds": {
    q: "Human approval for high-value refunds: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "A wrong large refund needs two mistakes, not one", ok: true, why: "The model and the approver would both have to get it wrong." },
      { t: "Finance can change the threshold without a deploy", ok: true, why: "The threshold lives in config." },
      { t: "The customer waits for a person", ok: true, why: "And staff must cover the approval queue." },
      { t: "The lower the threshold, the better, with no downside", ok: false, why: "A threshold set too low turns the agent into a form." },
    ],
  },
  "tradeoff:Support agent: launching read-only first": {
    q: "Launching a support agent read-only first: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "No money moves until the eval suite exists", ok: true, why: "Real conversations also seed the action eval set." },
      { t: "The headline saving arrives later", ok: true, why: "Actions still need a person until the second launch." },
      { t: "Customers no longer wait for a person on actions", ok: false, why: "They still wait for a person on every action." },
      { t: "One launch instead of two", ok: false, why: "It means two launches instead of one." },
    ],
  },
}
