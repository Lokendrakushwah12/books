import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "A search box should suggest the top 5 popular queries after every keystroke. With 10 M daily users doing 10 searches of about 20 characters each, estimate the request rate and the time you can spend on each one.",
      recall: [
        {
          id: "ac.qps",
          q: "How do you estimate autocomplete QPS, and what is the latency budget?",
          a: "Each character sends a request, so 10 M users times 10 searches times 20 characters over 86,400 seconds is about 24,000 per second, roughly 48,000 at peak. Each keystroke has about 100 ms end to end.",
          points: ["One request per character typed", "About 24k QPS, ~48k peak", "~100 ms per keystroke"],
        },
        {
          id: "ac.scope",
          q: "Which scoping decisions keep the problem tractable?",
          a: "Match prefixes only, rank by historical query frequency, return the top 5, and stick to lowercase English with no spell check.",
          points: ["Prefix matching only", "Top 5 by historical frequency", "Lowercase English, no spell check"],
        },
      ],
    },
    "two-services": {
      attempt: "You could store every query with its count in a SQL table and run a LIKE query per keystroke. Why does that fall apart, and how would you split the work instead?",
      recall: [
        {
          id: "ac.split",
          q: "Why split autocomplete into a data gathering service and a query service?",
          a: "Aggregating query frequencies is heavy but can run offline, while answering a prefix must be very fast. Separating them lets the serving path just read a prebuilt structure.",
          points: ["Gathering aggregates frequencies, can be offline", "Query service must be fast", "Serving reads a precomputed result"],
        },
        {
          id: "ac.sql",
          q: "Why doesn't a SQL LIKE 'prefix%' ORDER BY frequency query work at scale?",
          a: "It scans and sorts many matching rows on every keystroke. That's fine on tiny data but far too slow at tens of thousands of requests per second.",
          points: ["Scans and sorts matches per keystroke", "OK only for tiny data", "Too slow at 24k+ QPS"],
        },
      ],
    },
    "the-trie": {
      attempt: "You store queries in a prefix tree. A user types a single letter. How much of the tree would you have to visit to find the top 5, and how could you avoid visiting it at all?",
      recall: [
        {
          id: "ac.naive-trie",
          q: "Why is naive top-k lookup in a trie slow for short prefixes?",
          a: "After walking to the prefix node you must traverse its whole subtree to find every completion and then sort them. A one or two letter prefix has an enormous subtree.",
          points: ["Walk to prefix node: O(p)", "Traverse subtree: O(c)", "Sort: O(c log c), huge for short prefixes"],
        },
        {
          id: "ac.topk-cache",
          q: "How do you make lookup constant time, and what does it cost?",
          a: "Cap prefix length at around 50 characters so finding the node is bounded, and store the top 5 list at every node so lookup is a single read. The cost is much more memory and expensive updates, since a frequency change ripples up to the root.",
          points: ["Cap prefix length", "Cache top k at every node", "Cost: memory", "Cost: updates ripple to ancestors"],
        },
      ],
    },
    "data-gathering-done-offline": {
      attempt: "Updating the trie on every search would cost too much. Design a pipeline that turns raw search activity into a fresh trie the servers can use.",
      recall: [
        {
          id: "ac.pipeline",
          q: "Walk through how query data becomes a served trie.",
          a: "Analytics logs record every query, aggregators roll them up per time window, workers build a fresh trie on a schedule, and the trie is stored in a trie DB and loaded into an in-memory trie cache for serving.",
          points: ["Append-only analytics logs", "Aggregate per window (often weekly)", "Workers rebuild the trie", "Trie DB plus in-memory cache"],
        },
        {
          id: "ac.trie-db",
          q: "What are two ways to persist the trie?",
          a: "Serialize the whole trie as a snapshot in a document store, or store it in a key-value store where each prefix is a key and the node's data is the value.",
          points: ["Document store snapshot", "KV store: prefix as key, node data as value"],
        },
      ],
    },
    "query-service": {
      attempt: "Your servers already answer from an in-memory trie. Name ways to cut latency or load further, starting from the browser.",
      recall: [
        {
          id: "ac.speedups",
          q: "What tricks reduce latency and load on the query service?",
          a: "Send AJAX requests so the page never reloads, let the browser cache results per prefix for about an hour since they rarely change, and sample only 1 in N queries into the logs to cut processing.",
          points: ["AJAX, no page reload", "Browser caching with max-age", "Log sampling 1 in N"],
        },
      ],
    },
    "trie-operations": {
      attempt: "A suggestion turns out to be offensive and must disappear now, but the next trie rebuild is days away. What would you do?",
      recall: [
        {
          id: "ac.update",
          q: "Why prefer rebuilding the whole trie over updating nodes in place?",
          a: "Changing one query's frequency means updating the top k lists of all its ancestors, which is slow. Replacing the trie on a schedule, such as weekly, is simpler and cheaper.",
          points: ["In-place updates ripple to ancestors", "Whole rebuild on a schedule", "Simpler and cheaper"],
        },
        {
          id: "ac.delete",
          q: "How do you remove a harmful suggestion immediately?",
          a: "Put a filter layer in front of the cache that drops banned suggestions at once, then physically remove them in the next rebuild.",
          points: ["Filter layer in front of the cache", "Takes effect immediately", "Removed from the trie on next rebuild"],
        },
      ],
    },
    "scaling-storage": {
      attempt: "The trie no longer fits on one machine. If you split it by first letter, what goes wrong, and how would you pick the split points instead?",
      recall: [
        {
          id: "ac.shard",
          q: "How should you shard a trie that is too big for one server?",
          a: "Sharding by first letter is uneven because far more queries start with some letters than others. Analyse the historical distribution and have a shard map manager assign ranges so each shard holds about the same amount of data.",
          points: ["First-letter sharding is skewed", "Use historical distribution", "Shard map manager assigns balanced ranges"],
        },
      ],
    },
    "wrap-up": {
      attempt: "Breaking news happens and everyone starts searching a brand-new phrase, but your trie is rebuilt weekly. How would you get it into suggestions within minutes?",
      recall: [
        {
          id: "ac.trending",
          q: "How do you surface trending queries that a weekly rebuild would miss?",
          a: "Shard by time windows, weight recent queries more heavily, and use stream processing such as Kafka or Flink to update quickly instead of waiting for the batch rebuild.",
          points: ["Weekly rebuild misses breaking news", "Weight recent queries more", "Stream processing for near real-time"],
        },
        {
          id: "ac.pattern",
          q: "Where else does the log, aggregate, build, serve-from-memory pattern apply, and when is it the right choice?",
          a: "Search indexes, recommendation lists and leaderboards use it. It fits whenever the answer can be minutes stale, so you build it offline and serve it from memory.",
          points: ["Search indexes, recommendations, leaderboards", "Right when answers may be minutes stale", "Build offline, serve from memory"],
        },
      ],
    },
  },
  drill: {
    brief: "Design search autocomplete: top 5 popular completions per keystroke within ~100 ms, 10 M DAU, about 24k QPS average and 48k at peak.",
    steps: [
      "Pin down the requirements and numbers: matching rules, ranking, QPS from users and keystrokes, latency budget, data growth.",
      "Define the API the browser calls per keystroke and what it returns, including caching headers.",
      "Draw the high-level components, separating data gathering from the query path.",
      "Deep dive: how do you return the top 5 for any prefix in constant time, and what does that cost?",
      "What fails or goes stale (a trie too big for one box, an offensive suggestion, breaking news) and how do you handle it?",
    ],
    rubric: [
      "QPS estimate from users, searches and characters, with a ~100 ms budget",
      "Separate offline data gathering and a fast query service",
      "Trie with prefix length capped and top k cached at every node",
      "Logs, aggregation and scheduled trie rebuilds rather than per-search updates",
      "Trie DB plus in-memory trie cache for serving",
      "Browser caching, AJAX and log sampling to cut load",
      "Filter layer for removing harmful suggestions immediately",
      "Sharding by historical distribution via a shard map manager, plus a path for trending queries",
    ],
  },
} satisfies ChapterPractice
