import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "where-the-money-goes": {
      attempt: "In an agent that makes dozens of tool calls per task, which part of the token bill usually dominates?",
      attemptOptions: [
        { t: "Output, because output tokens are priced higher than input", ok: false, why: "The price per token is higher, but the agent writes so little that output adds far less." },
        { t: "Input, because every turn re-sends the whole conversation", ok: true, why: "Agents are dominated by what the model reads." },
        { t: "Roughly equal input and output, as in a chat app", ok: false, why: "Chat is dominated by what the model writes; agents by what it reads." },
        { t: "The tool definitions, which are only sent once per task", ok: false, why: "Tool definitions are re-sent every turn along with everything else, and the growing history soon dwarfs them." },
      ],
      recall: [
        {
          id: "ag.cost.ratio",
          q: "What input-to-output ratio and tool-call count does Manus report for a typical task?",
          a: "About 100:1 input to output, with a typical task averaging about 50 tool calls. Anthropic separately measured agents using about 4x the tokens of a chat interaction, and multi-agent systems about 15x.",
          points: ["About 100:1 input to output", "About 50 tool calls per task", "Agents about 4x chat tokens; multi-agent about 15x"],
          options: [
            { t: "About 100:1, with about 50 tool calls per task", ok: true },
            { t: "About 1:100, with about 50 tool calls in each task", ok: false, why: "Reversed: agents read far more than they write." },
            { t: "About 100:1, with about 15 tool calls per task", ok: false, why: "15x is Anthropic's multi-agent token multiple, not a call count; Manus reports about 50 calls." },
            { t: "About 4:1, with about 50 tool calls per task", ok: false, why: "4x is agents' tokens versus chat; Manus's input-to-output ratio is about 100:1." },
          ],
        },
        {
          id: "ag.cost.worked",
          q: "An agent starts with a 10k-token prompt, adds 3k tokens per turn, and runs 40 turns. How big is the last request, and about how much input does the task read in total?",
          a: "Turn 40 sends 10k plus 39 increments of 3k, which is 127k. Summed over all 40 turns that's about 2.7 million input tokens, about $5.50 at Sonnet 5.5's $2 per million, before any output.",
          points: ["Turn 40 is 127k", "Total is about 2.7 million input tokens", "About $5.50 at $2 per million"],
          options: [
            { t: "About 130k on the last turn and about 5.2 million tokens in total", ok: false, why: "Turn 1 is 10k, so turn 40 adds 39 increments (127k), and the total sums growing turns rather than 40 copies of the last one." },
            { t: "About 127k on the last turn and about 127k in total", ok: false, why: "Every turn re-sends the conversation, so all 40 requests are paid for." },
            { t: "About 10k on the last turn and about 400k in total", ok: false, why: "That assumes only the starting prompt is re-sent; the growing history is re-sent too." },
            { t: "About 127k on the last turn and about 2.7 million in total", ok: true },
          ],
        },
        {
          id: "ag.cost.levers",
          q: "Given that input dominates an agent's bill, which levers follow directly? (select all that apply)",
          a: "Make re-reading cheap, since most of each request is identical to the last, which is what prompt caching does. And make the tokens fewer or cheaper: shorter tool results, compaction, smaller models for easy steps, batch pricing. Parallelism attacks wall-clock time, not token count.",
          points: ["Make re-reading cheap: caching", "Fewer or cheaper tokens", "Parallelism is for wall-clock time, not tokens"],
          options: [
            { t: "Make re-reading the repeated prefix cheap with prompt caching", ok: true },
            { t: "Shorten the model's replies, since output is priced higher", ok: false, why: "The agent writes so little that output adds far less than input." },
            { t: "Run tool calls in parallel to cut the number of tokens", ok: false, why: "Parallelism cuts wall-clock time; the tokens stay roughly the same." },
            { t: "Make the tokens fewer or cheaper: shorter tool results, compaction, smaller models", ok: true },
          ],
        },
      ],
    },
    "prompt-caching": {
      attempt: "Each turn, your agent's request is the previous request plus one new tool result. With prompt caching on, which tokens get the discounted rate?",
      attemptOptions: [
        { t: "None, because the request changed", ok: false, why: "Only the tail changed; the prefix before it is identical and can be reused." },
        { t: "Only the system prompt, since that's what gets cached", ok: false, why: "The cached unit is a prefix that can run through tools, system and messages." },
        { t: "The whole request, including the new tool result", ok: false, why: "The new tokens haven't been processed before, so they can't be read from cache." },
        { t: "The unchanged prefix up to the cache breakpoint", ok: true, why: "A hit needs the prefix to be identical, and here it is." },
      ],
      recall: [
        {
          id: "ag.cost.cache-rules",
          q: "Which are true of prompt caching on Anthropic's API? (select all that apply)",
          a: "The cached unit is a prefix in the order tools, system prompt, messages; a hit needs it to be 100% identical, and caching never changes the output. Entries live 5 minutes by default, refreshed free on each use, with an optional 1-hour lifetime. Prompts below a minimum of 512 to 4,096 tokens, depending on model, aren't cached.",
          points: ["Prefix order: tools, system, messages", "100% identical; output unchanged", "5 minutes default, refreshed on use; 1 hour optional", "Minimum length 512 to 4,096 tokens"],
          options: [
            { t: "A hit needs the cached segment to be 100% identical", ok: true },
            { t: "Prompts of any length can be cached", ok: false, why: "Prompts below a minimum, between 512 and 4,096 tokens depending on model, are silently not cached." },
            { t: "Entries live 5 minutes by default, and each use refreshes the timer", ok: true },
            { t: "A cached read may give a slightly different output than an uncached one", ok: false, why: "Caching never changes the output." },
            { t: "The prefix runs in the order tools, then system prompt, then messages", ok: true },
          ],
        },
        {
          id: "ag.cost.cache-price",
          q: "What do cache writes and reads cost, and when does each lifetime pay for itself?",
          a: "As multiples of base input: a 5-minute write costs 1.25x, a 1-hour write 2x, and a read 0.1x on most models (0.05x on Opus 5.5 and Sonnet 5.5). A 5-minute entry pays for itself after one read; a 1-hour entry after two.",
          points: ["5-minute write 1.25x; 1-hour write 2x", "Read 0.1x (0.05x on Opus 5.5 and Sonnet 5.5)", "Break-even: one read for 5 minutes, two for 1 hour"],
          options: [
            { t: "Writes cost 2x for 5 minutes and 1.25x for 1 hour; reads 0.1x; each pays off after one read", ok: false, why: "Swapped: 1.25x for 5 minutes, 2x for 1 hour, and the 1-hour entry needs two reads." },
            { t: "Writes cost nothing extra; reads cost 0.1x; any reuse saves money", ok: false, why: "Writing an entry costs more than base input: 1.25x or 2x." },
            { t: "Writes 1.25x for 5 minutes and 2x for 1 hour; reads 0.1x; break-even after one and two reads", ok: true },
            { t: "Writes 1.25x for 5 minutes and 2x for 1 hour; reads at full base price", ok: false, why: "Reads cost 0.1x (0.05x on Opus 5.5 and Sonnet 5.5), which is why one or two reads break even." },
          ],
        },
        {
          id: "ag.cost.zero-hit",
          q: "In the chapter's cost model, why does a run with a 0% cache hit rate cost more than not caching at all?",
          a: "You pay the write premium (1.25x) for entries that nobody reads, so the run costs about 125% of the uncached price. The figure's model is not a measurement.",
          points: ["Writes cost a premium", "With no hits, nothing recovers it", "About 125% of uncached in the model"],
          options: [
            { t: "Because cached reads are slower to serve than uncached input", ok: false, why: "Cached tokens are cheaper and faster; the extra cost is the write premium." },
            { t: "Because a miss is charged at the 1-hour write rate", ok: false, why: "The model uses 5-minute writes at 1.25x; the point is that no read recovers them." },
            { t: "Because caching changes the output, forcing retries", ok: false, why: "Caching never changes the output." },
            { t: "Because every entry is written at a premium and never read", ok: true },
          ],
        },
      ],
    },
    "keeping-the-prefix-stable": {
      attempt: "Which change to an agent's prompt throws away the most cached prefix?",
      attemptOptions: [
        { t: "Appending a new message at the end", ok: false, why: "The whole earlier prompt is unchanged, so nearly all of it is reused." },
        { t: "Editing an old turn in the conversation", ok: false, why: "Everything before that turn is still reused." },
        { t: "Changing a tool definition", ok: true, why: "Tools come first, so a change there invalidates everything after it." },
        { t: "Adding a timestamp to the system prompt", ok: false, why: "Bad, but the tool definitions before it are still reused." },
      ],
      recall: [
        {
          id: "ag.cost.breakers",
          q: "Which of these silently break prompt caching? (select all that apply)",
          a: "Timestamps and request ids early in the prompt; non-deterministic serialisation such as JSON with varying key order; rewriting earlier turns; and adding or removing tools mid-task. Any one changed token invalidates the cache from that point on.",
          points: ["Dynamic values early in the prompt", "Unstable JSON key order", "Rewriting history", "Changing the tool list mid-task"],
          options: [
            { t: "A JSON tool result built from a map whose key order varies", ok: true },
            { t: "Appending each new message to the end of the conversation", ok: false, why: "Append-only is the cache-friendly pattern; the prefix is unchanged." },
            { t: "A request id near the top of the system prompt", ok: true },
            { t: "Serialising tool results with sorted keys", ok: false, why: "Sorting keys is the fix: it makes identical results byte-identical." },
            { t: "Re-summarising earlier turns in place", ok: true },
          ],
        },
        {
          id: "ag.cost.mask-tools",
          q: "Halfway through a task you want to stop the agent from using one tool. What's the cache-friendly way?",
          a: "Keep the tool definitions stable and restrict use instead: Manus masks tools it wants to disallow rather than removing them, and OpenAI suggests restricting with allowed_tools. Removing a definition rewrites the very top of the prompt and invalidates everything after it.",
          points: ["Don't change the tool list mid-task", "Mask or restrict instead", "Removing a tool rewrites the top of the prompt"],
          options: [
            { t: "Remove the tool's definition from the request", ok: false, why: "That rewrites the top of the prompt, so nothing after it is reused." },
            { t: "Keep the definition and mask or restrict the tool instead", ok: true },
            { t: "Add a line to the system prompt telling the agent not to use it", ok: false, why: "Editing the system prompt invalidates it and every message after it." },
            { t: "Send a fresh tool list each turn so the change looks normal", ok: false, why: "A changing tool list breaks the cache every turn." },
          ],
        },
        {
          id: "ag.cost.hit-drop",
          q: "Your per-run cache hit rate drops sharply right after a deploy. What's the likely cause?",
          a: "Someone put a timestamp, a random id or an unsorted map into the prompt. Logging the cached-token count per turn makes it visible, and it shows up on the bill before anyone notices it in latency.",
          points: ["A dynamic value or unstable serialisation entered the prompt", "Log cached tokens per turn", "Shows on the bill before latency"],
          options: [
            { t: "A timestamp, random id or unsorted map got into the prompt", ok: true },
            { t: "Traffic grew, so the cache is full", ok: false, why: "The usual cause is a prompt that's no longer byte-identical." },
            { t: "The model was upgraded and caches less", ok: false, why: "The chapter points to changes in the prompt bytes, not the model." },
            { t: "Requests got longer over time, pushing them past the cache's maximum", ok: false, why: "There's a minimum length for caching, not a maximum that long prompts exceed." },
          ],
        },
      ],
    },
    "cache-lifetime-and-traffic-shape": {
      attempt: "A scheduled job sends the same long prompt every 15 minutes, with the default 5-minute cache lifetime. What cache hit rate do you expect?",
      attemptOptions: [
        { t: "Close to 100%, because the prompt is identical", ok: false, why: "Identical doesn't help if the entry expired 10 minutes earlier." },
        { t: "Close to 100%, because each read refreshes the cache entry's timer", ok: false, why: "A read refreshes it, but there's no read within 5 minutes to do so." },
        { t: "Close to 0%, because each entry expires before the next run", ok: true, why: "A job every 15 minutes never hits a 5-minute cache." },
        { t: "Partial, since some runs land inside the window", ok: false, why: "Every gap is 15 minutes, so every run arrives after expiry." },
      ],
      recall: [
        {
          id: "ag.cost.idle",
          q: "Where do agents go idle long enough for a 5-minute cache entry to expire? (select all that apply)",
          a: "A human in the loop, such as an approval that waits 10 minutes; slow tools like a long test suite, a build or a crawl; a lead agent waiting on its subagents; and scheduled work that runs less often than the lifetime.",
          points: ["Human approvals", "Slow tools", "Waiting on subagents", "Scheduled work"],
          options: [
            { t: "A tight tool loop sending requests seconds apart", ok: false, why: "That keeps a 5-minute entry warm." },
            { t: "An approval prompt waiting for someone to come back from lunch", ok: true },
            { t: "A lead agent waiting while its subagents work", ok: true },
            { t: "Appending a long tool result to the conversation", ok: false, why: "Appending keeps the prefix intact and doesn't create idle time." },
            { t: "A long build or test suite between turns", ok: true },
          ],
        },
        {
          id: "ag.cost.lifetime-choice",
          q: "When does the optional 1-hour cache lifetime pay off?",
          a: "When traces show gaps between 5 minutes and an hour followed by more turns. A 1-hour write costs 2x base input against 1.25x and needs two reads to break even, so on a tight loop where the default never expires it's pure write cost.",
          points: ["Gaps between 5 minutes and an hour, then more turns", "Write 2x vs 1.25x; two reads to break even", "Pure waste on tight loops"],
          options: [
            { t: "Always, since a longer lifetime can only ever mean more cache hits", ok: false, why: "Its write costs 2x instead of 1.25x, which is wasted when the default never expires." },
            { t: "When requests come seconds apart, to be safe", ok: false, why: "Then the default is already warm and the longer lifetime is pure write cost." },
            { t: "When gaps of more than an hour separate turns", ok: false, why: "A 1-hour entry would also expire across those gaps." },
            { t: "When gaps of 5 minutes to an hour are followed by more turns", ok: true },
          ],
        },
        {
          id: "ag.cost.cache-key",
          q: "How should you use OpenAI's prompt_cache_key?",
          a: "To route related requests to the same cache: one key per conversation or per shared prefix, keeping each key to about 15 requests per minute. Not one global key.",
          points: ["Routes related requests together", "One key per conversation or shared prefix", "About 15 requests per minute per key"],
          options: [
            { t: "One per conversation or prefix, about 15 requests per minute each", ok: true },
            { t: "One global key for all traffic, to maximise sharing", ok: false, why: "Use one key per conversation or shared prefix, not a global one." },
            { t: "A fresh key per request, so stale entries are never reused", ok: false, why: "That stops related requests from ever sharing a cache." },
            { t: "One key per user, at about 15 requests per second each", ok: false, why: "The suggested limit is about 15 requests per minute, keyed by conversation or prefix." },
          ],
        },
      ],
    },
    "routing-to-smaller-models": {
      attempt: "You route easy requests to a small model at a tenth of the price and keep hard ones on the big model. Where do the quality failures come from?",
      attemptOptions: [
        { t: "Easy requests the router sends to the big model", ok: false, why: "Those are solved; they just cost more than they needed to." },
        { t: "Easy requests on the small model", ok: false, why: "Easy requests are what the small model is there to handle." },
        { t: "Evenly from both directions of router error", ok: false, why: "One direction costs money, the other costs quality." },
        { t: "Hard requests the router sends to the small model", ok: true, why: "Router mistakes in that direction silently lower quality." },
      ],
      recall: [
        {
          id: "ag.cost.route-order",
          q: "What sequence does OpenAI's guide suggest for introducing smaller models?",
          a: "Set up evals, hit your accuracy target with the most capable model, then replace it with smaller models where the evals allow. Start with quality and buy cost back.",
          points: ["Evals first", "Hit the target on the most capable model", "Then swap in smaller models where evals allow"],
          options: [
            { t: "Start on the smallest model and move up until accuracy is acceptable", ok: false, why: "The advice is the reverse: start with quality, then buy cost back." },
            { t: "Evals first, hit the target on the biggest model, then swap in smaller ones", ok: true },
            { t: "Route by prompt length: short prompts to small models, long ones to large models", ok: false, why: "Routing is by what the step needs, judged by evals, not by length." },
            { t: "Swap in smaller models first, then build evals to see what broke", ok: false, why: "Evals come first, so you can tell what a swap costs in quality." },
          ],
        },
        {
          id: "ag.cost.per-task",
          q: "Why should routing be judged on cost per completed task rather than cost per call? (select all that apply)",
          a: "A weaker model may take more turns, call tools more clumsily, or fail and retry, so cheaper calls can mean more calls. On BrowseComp, Anthropic found upgrading to Sonnet 4 helped more than doubling the token budget on Sonnet 3.7.",
          points: ["Weaker models may take more turns or retry", "Cheaper per call can mean more calls", "BrowseComp: a better model beat a doubled budget"],
          options: [
            { t: "A weaker model may take more turns, use tools clumsily, or fail and retry", ok: true },
            { t: "Smaller models always use fewer tokens per task", ok: false, why: "They may need more turns and retries, using more." },
            { t: "On BrowseComp, a better model helped more than doubling the token budget", ok: true },
            { t: "Per-call price is what the provider bills, so it's the true cost", ok: false, why: "What you pay for is finished work; extra calls and retries add up." },
          ],
        },
        {
          id: "ag.cost.price-gap",
          q: "Per million input tokens, Opus 5.5 costs $4 and Haiku 5.5 costs $0.10 for prompts up to 100k. How many times cheaper is Haiku 5.5?",
          a: "40 times: $4 divided by $0.10. Haiku 4.5, at $1, is 4 times cheaper than Opus 5.5. Gaps that large make routing the second biggest lever after caching.",
          points: ["$4 / $0.10 = 40x", "Haiku 4.5 at $1 is 4x cheaper", "Second biggest lever after caching"],
          options: [
            { t: "About 4 times", ok: false, why: "That's Haiku 4.5 at $1; Haiku 5.5 at $0.10 is 40 times cheaper." },
            { t: "About 10 times", ok: false, why: "$4 divided by $0.10 is 40." },
            { t: "About 40 times", ok: true },
            { t: "About 400 times", ok: false, why: "$4 divided by $0.10 is 40, not 400." },
          ],
        },
      ],
    },
    "parallel-calls-and-wall-clock-time": {
      attempt: "An agent runs five independent web searches one after another. You change it to run them all at once. What changes?",
      attemptOptions: [
        { t: "Token cost drops about fivefold, since the searches overlap", ok: false, why: "The tokens are roughly the same either way." },
        { t: "Both cost and wait time drop about fivefold", ok: false, why: "Only the wait changes, and it drops to the slowest search, not a fifth." },
        { t: "You wait for the slowest search, not the sum; tokens stay the same", ok: true, why: "Parallelism cuts wall-clock time, not token count." },
        { t: "Nothing, because the model still reads the results one at a time", ok: false, why: "The user waits for the slowest search rather than the sum of all five." },
      ],
      recall: [
        {
          id: "ag.cost.latency-model",
          q: "With a lead step L, n independent workers taking t₁..tₙ, and a synthesis step Y, what are sequential and parallel wall-clock times?",
          a: "Sequential is L + Σtᵢ + Y; parallel is L + max(tᵢ) + Y. The speedup is largest when workers take similar times, because one slow worker sets the pace for all. This is a model, not a measurement.",
          points: ["Sequential: L + sum of tᵢ + Y", "Parallel: L + max of tᵢ + Y", "One slow worker sets the pace"],
          options: [
            { t: "Sequential L + Σtᵢ + Y; parallel L + max(tᵢ) + Y", ok: true },
            { t: "Sequential L + Σtᵢ + Y; parallel (L + Σtᵢ + Y) / n", ok: false, why: "The workers don't share time evenly; you wait for the slowest one." },
            { t: "Sequential L + max(tᵢ) + Y; parallel L + Σtᵢ + Y", ok: false, why: "Reversed: sequential pays the sum, parallel pays the max." },
            { t: "Sequential L + Σtᵢ + Y; parallel max(L, tᵢ, Y)", ok: false, why: "The lead and synthesis steps still run before and after the workers." },
          ],
        },
        {
          id: "ag.cost.guardrail",
          q: "OpenAI's Agents SDK runs input guardrails in parallel with the agent by default. What's the catch?",
          a: "The agent may already have spent tokens or run tools before the guardrail trips. A blocking mode starts the agent only after the guardrail passes.",
          points: ["Lower latency by default", "The agent may already have spent tokens or run tools", "Blocking mode waits for the guardrail"],
          options: [
            { t: "The guardrail may miss inputs it would catch in blocking mode", ok: false, why: "It checks the same input; the issue is what the agent did before it tripped." },
            { t: "It doubles token cost on every request", ok: false, why: "The cost named is work the agent already did before the trip." },
            { t: "The guardrail can't run tools in parallel mode", ok: false, why: "The concern is the agent's actions, not the guardrail's." },
            { t: "The agent may have spent tokens or run tools before it trips", ok: true },
          ],
        },
        {
          id: "ag.cost.parallel-limits",
          q: "Where does parallelism stop helping or start hurting? (select all that apply)",
          a: "It only helps when pieces are truly independent. Anthropic's lead agent waits for all subagents to finish, which they name as a bottleneck, and going fully asynchronous brings state-consistency and error-propagation problems. Parallel workers also make implicit decisions that can conflict.",
          points: ["Pieces must be truly independent", "Waiting for all subagents is a bottleneck", "Fully async brings consistency and error problems", "Implicit decisions can conflict"],
          options: [
            { t: "When the pieces aren't really independent", ok: true },
            { t: "When the workers take similar amounts of time", ok: false, why: "That's when the speedup is largest." },
            { t: "When parallel workers make implicit decisions that conflict", ok: true },
            { t: "When a lead must wait for every subagent before moving on", ok: true },
            { t: "When the parallel calls use more tokens than sequential ones", ok: false, why: "Tokens are roughly the same either way." },
          ],
        },
      ],
    },
    "fewer-and-cheaper-tokens": {
      attempt: "Which of these are good fits for batch pricing? (select all that apply)",
      attemptOptions: [
        { t: "An overnight eval run", ok: true, why: "Nobody is waiting on it." },
        { t: "A live chat reply a customer is waiting for", ok: false, why: "Batch suits work without a waiting user." },
        { t: "A backfill over last month's records", ok: true, why: "No waiting user, so the discount is free money." },
        { t: "An agent step that blocks a user's request", ok: false, why: "Someone is waiting on it, so batch doesn't fit." },
      ],
      recall: [
        {
          id: "ag.cost.batch",
          q: "What does Anthropic's Batch API give you, and when should you use it?",
          a: "50% off input and output, and it stacks with caching. Use it for overnight evals, backfills and anything without a waiting user.",
          points: ["50% off input and output", "Stacks with caching", "For work without a waiting user"],
          options: [
            { t: "50% off input and output, stacking with caching, for work nobody waits on", ok: true },
            { t: "50% off input only, and it can't be combined with caching", ok: false, why: "It's off both input and output, and it stacks with caching." },
            { t: "50% off output only, for long generations", ok: false, why: "It's off both input and output." },
            { t: "50% off input and output, but only for prompts that fall under the cache minimum", ok: false, why: "No such limit applies; it stacks with caching and suits any work without a waiting user." },
          ],
        },
        {
          id: "ag.cost.token-sizes",
          q: "Which statements about token sizes and overheads are right? (select all that apply)",
          a: "A 10 kB web page is about 2,500 tokens and a 500 kB PDF about 125,000. A browser toolset adds about 6,600 tokens that are re-sent every turn. Claude 4.7 and later produce about 30% more tokens for the same text.",
          points: ["10 kB page about 2,500 tokens; 500 kB PDF about 125,000", "Toolsets add fixed overhead every turn", "Newer tokenizer: about 30% more tokens"],
          options: [
            { t: "A 500 kB PDF is about 125,000 tokens, so one careless fetch can fill a window", ok: true },
            { t: "Claude 4.7 and later produce about 30% fewer tokens for the same text", ok: false, why: "About 30% more, which is why per-token price comparisons across generations mislead." },
            { t: "A browser toolset adds about 6,600 tokens that are re-sent every turn", ok: true },
            { t: "Tool definitions are sent once per session, so their size hardly matters", ok: false, why: "They're re-sent each turn like everything else in the prefix." },
          ],
        },
        {
          id: "ag.cost.task-metrics",
          q: "Which numbers tell you which cost lever to pull next?",
          a: "Huyen's average steps per task, cost per task and time per action, plus cache hit rate.",
          points: ["Average steps per task", "Cost per task", "Time per action", "Cache hit rate"],
          options: [
            { t: "Cost per call, tokens per call, model price and window size", ok: false, why: "Per-call numbers mislead; measure per task." },
            { t: "Average steps per task, cost per task, time per action and cache hit rate", ok: true },
            { t: "Output tokens per task, cost per call, latency per call and window usage", ok: false, why: "Output is a small part of an agent's bill, and per-call numbers mislead." },
            { t: "Cache hit rate alone, since caching is the biggest lever", ok: false, why: "It's one of four; steps, cost per task and time per action point to other levers." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
