import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "A search box suggests the top 5 popular queries after every keystroke. With 10 M daily users doing 10 searches of about 20 characters each, roughly how many suggestion requests per second does the backend serve on average?",
      attemptOptions: [
        { t: "About 24,000, because every typed character sends its own request", ok: true, why: "10 M x 10 x 20 spread over 86,400 seconds comes to about 24,000 per second." },
        { t: "About 1,200, because each finished search is one request", ok: false, why: "That counts searches, but suggestions are fetched per keystroke, so it is 20 times too low." },
        { t: "About 100, because the browser caches nearly every keystroke", ok: false, why: "Caching helps repeat prefixes, but you size the backend for the keystroke rate first." },
        { t: "About 200,000, because every user may be typing at once", ok: false, why: "Daily users are spread across the day; averaging over 86,400 seconds gives far less." },
      ],
      recall: [
        {
          id: "ac.qps",
          q: "Autocomplete serves 10 M daily users doing 10 searches of about 20 characters each. Which statements about its load and latency are right? (select all that apply)",
          a: "Each character sends a request, so 10 M users times 10 searches times 20 characters over 86,400 seconds is about 24,000 per second, roughly 48,000 at peak. Each keystroke has about 100 ms end to end.",
          points: ["One request per character typed", "About 24k QPS, ~48k peak", "~100 ms per keystroke"],
          options: [
            { t: "Every typed character triggers its own request, so keystrokes, not searches, drive the rate", ok: true },
            { t: "Average load is about 24,000 requests per second, around 48,000 at peak", ok: true },
            { t: "Each keystroke gets roughly 100 ms end to end", ok: true },
            { t: "Load is about 1,200 requests per second, since only completed searches hit the server", ok: false, why: "That counts searches instead of keystrokes and is 20 times too low." },
            { t: "A 1 second budget per keystroke is fine because users are still typing", ok: false, why: "Suggestions that lag a full second behind typing feel broken; the budget is about 100 ms." },
          ],
        },
        {
          id: "ac.scope",
          q: "Which scoping decisions keep the autocomplete problem tractable? (select all that apply)",
          a: "Match prefixes only, rank by historical query frequency, return the top 5, and stick to lowercase English with no spell check.",
          points: ["Prefix matching only", "Top 5 by historical frequency", "Lowercase English, no spell check"],
          options: [
            { t: "Only match queries that start with the typed prefix", ok: true },
            { t: "Rank by how often each query was searched historically and return the top 5", ok: true },
            { t: "Limit to lowercase English and skip spell checking", ok: true },
            { t: "Match the typed text anywhere inside a query, not just at the start", ok: false, why: "Substring matching breaks the prefix tree approach and makes lookups far more expensive." },
            { t: "Personalize suggestions per user from day one", ok: false, why: "Per-user ranking multiplies storage and is out of scope for the baseline design." },
          ],
        },
      ],
    },
    "two-services": {
      attempt: "You could keep every query and its count in a SQL table and run LIKE 'prefix%' ORDER BY count on each keystroke. How should the work be split instead? (select all that apply)",
      attemptOptions: [
        { t: "Count query frequencies in a separate gathering step that can run offline", ok: true, why: "Aggregating counts is heavy but does not need to happen while the user waits." },
        { t: "Have a query service that only answers prefixes from data built ahead of time", ok: true, why: "Keeping the serving path read-only is what makes it fast enough per keystroke." },
        { t: "Keep the SQL query but move it to a much bigger database server", ok: false, why: "Each keystroke would still scan and sort many rows, which does not scale to tens of thousands per second." },
        { t: "Update the frequency counts inside the same request that serves each keystroke", ok: false, why: "Mixing writes into the hot read path slows every lookup; counting belongs offline." },
      ],
      recall: [
        {
          id: "ac.split",
          q: "Why split autocomplete into a data gathering service and a query service?",
          a: "Aggregating query frequencies is heavy but can run offline, while answering a prefix must be very fast. Separating them lets the serving path just read a prebuilt structure.",
          points: ["Gathering aggregates frequencies, can be offline", "Query service must be fast", "Serving reads a precomputed result"],
          options: [
            { t: "Counting query frequencies is heavy but can run offline, so the serving path only reads a prebuilt structure", ok: true },
            { t: "So the query service can update frequencies on each keystroke while gathering handles reads", ok: false, why: "That's reversed: the query path should only read, and writes happen offline." },
            { t: "Because the two services need different programming languages", ok: false, why: "Language is not the reason; the split is about offline heavy work versus fast reads." },
            { t: "To keep the query service strongly consistent with the latest searches", ok: false, why: "The design deliberately accepts stale results so serving can be fast." },
          ],
        },
        {
          id: "ac.sql",
          q: "Why doesn't a SQL LIKE 'prefix%' ORDER BY frequency query work for autocomplete at scale?",
          a: "It scans and sorts many matching rows on every keystroke. That's fine on tiny data but far too slow at tens of thousands of requests per second.",
          points: ["Scans and sorts matches per keystroke", "OK only for tiny data", "Too slow at 24k+ QPS"],
          options: [
            { t: "It scans and sorts many matching rows on every keystroke, which is fine for small data but too slow at tens of thousands of requests per second", ok: true },
            { t: "SQL databases cannot index text columns at all", ok: false, why: "B-tree indexes do help prefix LIKE; the problem is scanning and sorting all matches each time." },
            { t: "LIKE with a trailing wildcard always returns wrong results", ok: false, why: "The results are correct; the issue is cost per request, not correctness." },
            { t: "The query is fast, but SQL connections can't handle more than about 100 QPS", ok: false, why: "Connection limits aren't the core issue; per-query scan and sort work is." },
            { t: "Frequencies can't be stored in a relational column", ok: false, why: "A count column is trivial; ranking all matches per keystroke is what's expensive." },
          ],
        },
      ],
    },
    "the-trie": {
      attempt: "You store queries in a prefix tree and a user types a single letter. What makes returning the top 5 fast? (select all that apply)",
      attemptOptions: [
        { t: "Store each node's own top 5 completions on the node itself", ok: true, why: "Then a lookup just reads one list instead of searching below the node." },
        { t: "Cap the prefix length so reaching the node takes bounded time", ok: true, why: "People rarely type very long queries, so a cap of about 50 characters costs little." },
        { t: "Walk the subtree under that letter and sort what you find", ok: false, why: "A one letter prefix sits above a huge subtree, so walking and sorting it is the slow part." },
        { t: "Keep the top 5 lists only on leaf nodes to save memory", ok: false, why: "Lookups land on the prefix node, not a leaf, so the list has to live there." },
      ],
      recall: [
        {
          id: "ac.naive-trie",
          q: "Why is a naive top-k lookup in a trie slow for short prefixes? (select all that apply)",
          a: "After walking to the prefix node you must traverse its whole subtree to find every completion and then sort them. A one or two letter prefix has an enormous subtree.",
          points: ["Walk to prefix node: O(p)", "Traverse subtree: O(c)", "Sort: O(c log c), huge for short prefixes"],
          options: [
            { t: "After reaching the prefix node you have to walk its entire subtree to find completions", ok: true },
            { t: "All completions then need sorting by frequency, which costs O(c log c)", ok: true },
            { t: "A one or two letter prefix sits above an enormous subtree", ok: true },
            { t: "Walking down to the prefix node itself is the expensive step", ok: false, why: "Reaching the node is only O(p) for prefix length p; the subtree is what's huge." },
            { t: "Short prefixes are slow because they collide in the trie's hash table", ok: false, why: "A trie isn't hash based here; the cost is traversing and sorting the subtree." },
          ],
        },
        {
          id: "ac.topk-cache",
          q: "How do you make trie lookup constant time, and what does it cost? (select all that apply)",
          a: "Cap prefix length at around 50 characters so finding the node is bounded, and store the top 5 list at every node so lookup is a single read. The cost is much more memory and expensive updates, since a frequency change ripples up to the root.",
          points: ["Cap prefix length", "Cache top k at every node", "Cost: memory", "Cost: updates ripple to ancestors"],
          options: [
            { t: "Cap the prefix length, around 50 characters, so finding the node is bounded", ok: true },
            { t: "Store the top 5 completions at every node so a lookup is one read", ok: true },
            { t: "It uses much more memory, since every node carries its own list", ok: true },
            { t: "A frequency change has to propagate to the cached lists of all ancestors", ok: true },
            { t: "Store the top 5 only at leaf nodes to save memory", ok: false, why: "Leaves hold full queries; the lookup lands on the prefix node, so that's where the list must be." },
            { t: "It speeds up updates, because each node now knows its best children", ok: false, why: "Caching makes updates more expensive, since every ancestor's list may change." },
          ],
        },
      ],
    },
    "data-gathering-done-offline": {
      attempt: "Updating the prefix tree on every search would cost too much. How should fresh search activity reach the servers?",
      attemptOptions: [
        { t: "Log queries, roll them up per time window, rebuild the tree on a schedule and load it into memory", ok: true, why: "Batching the work offline keeps serving cheap and the tree reasonably fresh." },
        { t: "Have each search write its count straight into the live serving tree", ok: false, why: "Every count change ripples up through cached ancestor lists, which is too slow per search." },
        { t: "Have the query service count matching queries in the raw logs per request", ok: false, why: "Scanning logs at request time is far too slow for a 100 ms budget." },
        { t: "Let each server rebuild its own tree from the raw logs whenever it restarts", ok: false, why: "Rebuilding from raw logs is slow; a stored tree lets servers reload quickly and consistently." },
      ],
      recall: [
        {
          id: "ac.pipeline",
          q: "Which steps belong in the pipeline that turns raw searches into a served trie? (select all that apply)",
          a: "Analytics logs record every query, aggregators roll them up per time window, workers build a fresh trie on a schedule, and the trie is stored in a trie DB and loaded into an in-memory trie cache for serving.",
          points: ["Append-only analytics logs", "Aggregate per window (often weekly)", "Workers rebuild the trie", "Trie DB plus in-memory cache"],
          options: [
            { t: "Analytics logs record every query in append-only form", ok: true },
            { t: "Aggregators roll the logs up into counts per time window, often weekly", ok: true },
            { t: "Workers rebuild a fresh trie on a schedule and store it in a trie DB", ok: true },
            { t: "Servers answer from an in-memory trie cache loaded from the trie DB", ok: true },
            { t: "Each search increments counts directly in the live serving trie", ok: false, why: "Per-search updates ripple to every ancestor; the design batches them offline instead." },
            { t: "The query service reads aggregated counts from the logs at request time", ok: false, why: "Reading logs per request would be far too slow; serving reads the prebuilt trie." },
          ],
        },
        {
          id: "ac.trie-db",
          q: "What are reasonable ways to persist the trie? (select all that apply)",
          a: "Serialize the whole trie as a snapshot in a document store, or store it in a key-value store where each prefix is a key and the node's data is the value.",
          points: ["Document store snapshot", "KV store: prefix as key, node data as value"],
          options: [
            { t: "Serialize the whole trie as a snapshot into a document store", ok: true },
            { t: "Use a key-value store where each prefix is the key and the node's data is the value", ok: true },
            { t: "Store it only in the in-memory cache, since it can be rebuilt from logs", ok: false, why: "Rebuilding from raw logs on every restart is slow; the trie DB exists so caches can reload quickly." },
            { t: "Keep one SQL row per query and rebuild the trie per request", ok: false, why: "That brings back the per-keystroke scan the trie was meant to avoid." },
            { t: "Write it to the analytics log alongside the queries", ok: false, why: "Logs are append-only raw input, not a store for the built structure." },
          ],
        },
      ],
    },
    "query-service": {
      attempt: "Your servers already answer from an in-memory prefix tree. Which further changes cut latency or load? (select all that apply)",
      attemptOptions: [
        { t: "Let the browser cache results per prefix for about an hour", ok: true, why: "Suggestions for a prefix change rarely, so many keystrokes never reach the server." },
        { t: "Fetch suggestions with background requests so the page never reloads", ok: true, why: "A small async request per keystroke is far cheaper than reloading the page." },
        { t: "Log only a sample of queries instead of every one", ok: true, why: "Frequency rankings stay accurate from a sample while processing drops a lot." },
        { t: "Send no-cache headers so users always get the newest suggestions", ok: false, why: "The tree only changes on rebuild, so skipping the cache adds load for no fresher answers." },
        { t: "Move the tree into one shared SQL database so all servers read the same copy", ok: false, why: "That puts a network round trip and a query back on every keystroke." },
      ],
      recall: [
        {
          id: "ac.speedups",
          q: "Which tricks reduce latency and load on the query service? (select all that apply)",
          a: "Send AJAX requests so the page never reloads, let the browser cache results per prefix for about an hour since they rarely change, and sample only 1 in N queries into the logs to cut processing.",
          points: ["AJAX, no page reload", "Browser caching with max-age", "Log sampling 1 in N"],
          options: [
            { t: "Use AJAX requests so the page never reloads", ok: true },
            { t: "Let the browser cache results per prefix for around an hour", ok: true },
            { t: "Log only 1 in N queries to cut processing", ok: true },
            { t: "Disable browser caching so users always get fresh suggestions", ok: false, why: "Suggestions change slowly, so caching cuts load with almost no downside." },
            { t: "Fetch suggestions only after the user presses Enter", ok: false, why: "That removes the point of autocomplete, which is suggesting while typing." },
          ],
        },
      ],
    },
    "trie-operations": {
      attempt: "A suggestion turns out to be offensive and must disappear now, but the next prefix tree rebuild is days away. What should you do?",
      attemptOptions: [
        { t: "Put a filter in front of the cache that drops it at once, then remove it in the next rebuild", ok: true, why: "The filter works immediately and the rebuild cleans up the data later." },
        { t: "Start an emergency full rebuild and wait for it to finish", ok: false, why: "A rebuild takes far too long to be the immediate fix." },
        { t: "Delete the query from the logs so its count falls to zero", ok: false, why: "That only changes future builds; the live tree keeps serving it." },
        { t: "Edit the node and every ancestor's cached list in place on all servers", ok: false, why: "In-place edits ripple up the tree on every server, which is slow and easy to get wrong." },
      ],
      recall: [
        {
          id: "ac.update",
          q: "Why prefer rebuilding the whole trie on a schedule over updating nodes in place?",
          a: "Changing one query's frequency means updating the top k lists of all its ancestors, which is slow. Replacing the trie on a schedule, such as weekly, is simpler and cheaper.",
          points: ["In-place updates ripple to ancestors", "Whole rebuild on a schedule", "Simpler and cheaper"],
          options: [
            { t: "One frequency change means updating the top k lists of every ancestor, so a scheduled rebuild is simpler and cheaper", ok: true },
            { t: "In-place updates are impossible because tries are immutable data structures", ok: false, why: "Tries can be mutated; it's just expensive because of the cached lists." },
            { t: "Rebuilding gives fresher results than in-place updates", ok: false, why: "Rebuilds are less fresh, often weekly; the win is simplicity and cost." },
            { t: "In-place updates only touch the leaf, so they're cheap but lose accuracy", ok: false, why: "Updates touch all ancestors, which is exactly why they're slow." },
          ],
        },
        {
          id: "ac.delete",
          q: "A suggestion is found to be harmful and must vanish now. What should you do?",
          a: "Put a filter layer in front of the cache that drops banned suggestions at once, then physically remove them in the next rebuild.",
          points: ["Filter layer in front of the cache", "Takes effect immediately", "Removed from the trie on next rebuild"],
          options: [
            { t: "Add a filter layer in front of the cache that drops it immediately, then remove it in the next rebuild", ok: true },
            { t: "Trigger an emergency full trie rebuild and wait for it to finish", ok: false, why: "A rebuild takes too long to be the immediate fix; the filter works at once." },
            { t: "Delete it from the analytics logs so its count drops to zero", ok: false, why: "That only affects future builds; the live trie keeps serving it." },
            { t: "Tell browsers to clear their caches", ok: false, why: "You can't force that, and the server would still return the suggestion." },
          ],
        },
      ],
    },
    "scaling-storage": {
      attempt: "The prefix tree no longer fits on one machine. How should you choose where to split it?",
      attemptOptions: [
        { t: "Look at the historical query distribution and assign ranges so each shard holds about the same data", ok: true, why: "Prefixes are very uneven, so balanced ranges come from real data, not the alphabet." },
        { t: "Give each first letter its own shard, 26 in total", ok: false, why: "Far more queries start with some letters than others, so shards end up badly skewed." },
        { t: "Hash the full query string to pick a shard", ok: false, why: "A prefix lookup would then need to ask every shard, losing the locality the tree relies on." },
        { t: "Shard by the user who typed the query", ok: false, why: "Suggestions are global, so every lookup would fan out to all shards." },
      ],
      recall: [
        {
          id: "ac.shard",
          q: "The trie is too big for one server. How should you shard it?",
          a: "Sharding by first letter is uneven because far more queries start with some letters than others. Analyse the historical distribution and have a shard map manager assign ranges so each shard holds about the same amount of data.",
          points: ["First-letter sharding is skewed", "Use historical distribution", "Shard map manager assigns balanced ranges"],
          options: [
            { t: "Use the historical query distribution so a shard map manager assigns ranges that each hold about the same amount of data", ok: true },
            { t: "Shard by first letter, giving 26 shards of roughly equal size", ok: false, why: "Far more queries start with some letters than others, so first-letter shards are badly skewed." },
            { t: "Hash the full query string to pick a shard", ok: false, why: "A prefix lookup would then have to ask every shard, losing locality." },
            { t: "Shard by the user who searched", ok: false, why: "Suggestions are global, so every lookup would fan out to all shards." },
          ],
        },
      ],
    },
    "wrap-up": {
      attempt: "Breaking news hits and everyone searches a brand-new phrase, but your prefix tree is rebuilt weekly. What gets it into suggestions within minutes? (select all that apply)",
      attemptOptions: [
        { t: "Give recent queries more weight than older ones", ok: true, why: "A fresh spike then outranks long-standing queries quickly." },
        { t: "Use stream processing to update counts in near real time", ok: true, why: "Tools like Kafka or Flink process new searches as they arrive instead of waiting for the batch." },
        { t: "Split data by time window so recent activity is handled on its own", ok: true, why: "A small recent window can be processed often without touching the full history." },
        { t: "Rebuild the whole tree every minute instead of every week", ok: false, why: "A full rebuild is far too heavy to run that often." },
        { t: "Turn off browser caching for all suggestions", ok: false, why: "That adds load everywhere but does nothing until the new phrase is in the tree." },
      ],
      recall: [
        {
          id: "ac.trending",
          q: "How do you surface trending queries that a weekly rebuild would miss? (select all that apply)",
          a: "Shard by time windows, weight recent queries more heavily, and use stream processing such as Kafka or Flink to update quickly instead of waiting for the batch rebuild.",
          points: ["Weekly rebuild misses breaking news", "Weight recent queries more", "Stream processing for near real-time"],
          options: [
            { t: "Weight recent queries more heavily than older ones", ok: true },
            { t: "Shard data by time windows so recent activity can be processed separately", ok: true },
            { t: "Use stream processing such as Kafka or Flink for near real-time updates", ok: true },
            { t: "Rebuild the full trie every few seconds instead of weekly", ok: false, why: "Full rebuilds are too heavy to run that often; streaming handles the fresh part." },
            { t: "Raise the browser cache lifetime so trending terms stick around longer", ok: false, why: "Longer caching makes suggestions staler, the opposite of what's needed." },
          ],
        },
        {
          id: "ac.pattern",
          q: "Where does the log, aggregate, build, serve-from-memory pattern fit? (select all that apply)",
          a: "Search indexes, recommendation lists and leaderboards use it. It fits whenever the answer can be minutes stale, so you build it offline and serve it from memory.",
          points: ["Search indexes, recommendations, leaderboards", "Right when answers may be minutes stale", "Build offline, serve from memory"],
          options: [
            { t: "Search indexes, recommendation lists and leaderboards", ok: true },
            { t: "Cases where the answer can be minutes stale", ok: true },
            { t: "Building the result offline and serving it from memory", ok: true },
            { t: "Bank balances that must reflect every transaction instantly", ok: false, why: "Precomputed, possibly stale results are wrong where exact current state matters." },
            { t: "Inventory checks right before charging a customer", ok: false, why: "That needs a fresh, consistent read, not an offline snapshot." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design search autocomplete: top 5 popular completions per keystroke within ~100 ms, 10 M DAU, about 24k QPS average and 48k at peak.",
    steps: [
      {
        q: "Each of the 10 M daily users runs 10 searches of ~20 characters, and every typed character sends one request. How many requests is that per day?",
        options: [
          { t: "About 2 billion", ok: true, why: "10 M × 10 × 20 = 2 × 10^9; divided by 86,400 s that's the ~24k QPS in the brief." },
          { t: "About 100 million", ok: false, why: "Counts searches, not keystrokes; each search fires ~20 requests." },
          { t: "About 20 billion", ok: false, why: "Off by 10x; check the multiplication." },
          { t: "About 200 million", ok: false, why: "Off by 10x low; drops a factor of 10 somewhere." },
        ],
      },
      {
        q: "The browser calls the server on every keystroke. Which choices cut load without hurting results? (select all that apply)",
        options: [
          { t: "Let the browser cache each prefix's results for about an hour", ok: true, why: "Popular completions for a prefix barely change in an hour, so repeats never reach the server." },
          { t: "Send the request as AJAX so the page doesn't reload", ok: true, why: "Only the small suggestion list moves, keeping each keystroke cheap and fast." },
          { t: "Log only 1 in N queries for the frequency counts", ok: true, why: "Rankings come from large counts, so a sample gives the same top 5 at a fraction of the processing." },
          { t: "Mark responses no-cache so users always see the latest ranking", ok: false, why: "Rankings change slowly; turning off caching multiplies load for no visible gain." },
          { t: "Return every completion for the prefix and let the browser rank them", ok: false, why: "Short prefixes match millions of queries; the payload would be huge." },
        ],
      },
      {
        q: "How should new searches feed into the suggestions users see?",
        options: [
          { t: "Log queries, aggregate counts offline, rebuild the trie on a schedule, and serve it from memory", ok: true, why: "Keeps the read path tiny and fast; suggestions being hours or a week stale is acceptable." },
          { t: "Update the trie's counts on every search as it happens", ok: false, why: "At this write rate, and with top lists to fix up along each path, live updates would swamp the serving path." },
          { t: "Keep a (query, frequency) SQL table and run LIKE 'prefix%' ORDER BY frequency LIMIT 5", ok: false, why: "Works for tiny data, but scanning and sorting matches at 24k QPS won't fit 100 ms." },
          { t: "Scan the raw search logs per keystroke and count matches", ok: false, why: "Raw logs are huge; counting at query time is hopeless for a 100 ms budget." },
        ],
      },
      {
        q: "In a trie, how do you return the top 5 for any prefix in constant time?",
        options: [
          { t: "Cap prefix length (~50 chars) and store each node's top 5 list on the node itself", ok: true, why: "Finding the node is bounded and the answer is precomputed; the cost is much more memory and slower updates." },
          { t: "Walk to the prefix node, collect every completion below it, and sort by frequency", ok: false, why: "That's O(c log c); a one-letter prefix has millions of completions." },
          { t: "Keep a hash map from full query to frequency and pick the top 5 at query time", ok: false, why: "A hash map can't find all keys sharing a prefix without scanning everything." },
          { t: "Keep a heap at the root holding the globally most popular queries", ok: false, why: "The global top queries mostly won't match the typed prefix." },
        ],
      },
      {
        q: "Which fixes for growth, bad suggestions and news fit? (select all that apply)",
        options: [
          { t: "A filter layer in front of the cache hides an offensive suggestion at once; the next rebuild removes it", ok: true, why: "Waiting for a rebuild is too slow, and editing the trie in place is costly." },
          { t: "When one trie won't fit, shard by ranges set from historical query distribution, tracked by a shard map", ok: true, why: "Gives each shard roughly equal data, unlike splitting naively by letter." },
          { t: "Catch breaking news with short time windows and stream processing that weights recent queries", ok: true, why: "A weekly rebuild can't see something that started an hour ago." },
          { t: "Shard by first letter, one shard per letter", ok: false, why: "Far more queries start with 's' than 'x', so shards end up badly uneven." },
          { t: "Rebuild the full trie immediately whenever a bad suggestion is reported", ok: false, why: "A full rebuild takes too long and costs too much to run per report." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
