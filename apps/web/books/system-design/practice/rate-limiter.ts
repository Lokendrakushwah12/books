import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-to-pin-down": {
      attempt: "Your public API gets hammered by one customer's buggy retry loop. Before reading: list every reason you'd want to cap requests, and say what should happen if the thing doing the capping itself crashes.",
      recall: [
        {
          id: "rl.why",
          q: "Give the three reasons a service puts a rate limiter in front of itself.",
          a: "To stop abuse and accidental floods (a DoS or a runaway retry loop), to cap cost when requests trigger paid downstream calls, and to protect shared capacity so one noisy client can't starve the rest.",
          points: ["Abuse / DoS, including accidental floods", "Cost control on paid downstream calls", "Fairness: one client can't starve others"],
        },
        {
          id: "rl.failopen",
          q: "The rate limiter's store goes down. Should requests be allowed or rejected, and why?",
          a: "Usually allowed (fail open). The limiter is a protection layer; if its failure rejects everything, a limiter outage becomes a full site outage. Fail closed only where letting traffic through is worse than an outage, such as login brute-force protection.",
          points: ["Fail open by default", "Otherwise a limiter outage takes the whole service down", "Exception: security-critical limits may fail closed"],
        },
      ],
    },
    "where-to-put-it": {
      attempt: "You have 20 API servers behind a load balancer and want a per-user limit of 100 requests a minute. Where would you put the check, and what breaks if each server keeps its own count?",
      recall: [
        {
          id: "rl.where",
          q: "Compare putting the limit in the client, in each server, and in a gateway/middleware.",
          a: "Client-side can be bypassed, so it is only a courtesy. Per-server counters are simple but each server sees a slice of traffic, so the real limit becomes limit × servers. A gateway or shared middleware sees every request and is the usual place, especially if you already run one.",
          points: ["Client limits can be forged", "Per-server counts multiply the effective limit by server count", "Gateway/middleware sees all traffic; reuse an existing one"],
        },
      ],
    },
    "the-algorithms": {
      attempt: "Invent a way to allow at most 10 requests per minute per user. Then find the worst case: how many requests could slip through in a short span with your scheme?",
      recall: [
        {
          id: "rl.tokenbucket",
          q: "Explain the token bucket and what each of its two knobs controls.",
          a: "A bucket holds up to N tokens and refills at R tokens per second; each request spends one, and an empty bucket means rejection. Capacity N sets the largest burst allowed at once; refill rate R sets the sustained average.",
          points: ["Requests spend tokens; empty bucket rejects", "Capacity = maximum burst", "Refill rate = long-run average"],
        },
        {
          id: "rl.fixedwindow",
          q: "What is the edge problem of a fixed-window counter, and which algorithm fixes it cheaply?",
          a: "Counts reset at window boundaries, so a full quota at the end of one window plus a full quota at the start of the next lets 2× the limit through within a few seconds. A sliding-window counter weights the previous window's count by how much it overlaps the rolling window, smoothing the spike with almost no extra memory.",
          points: ["Boundary reset allows up to 2× in a short span", "Sliding window counter blends previous window by overlap", "Cheap: two counters, approximate but close"],
        },
        {
          id: "rl.leaky",
          q: "When would you pick a leaky bucket over a token bucket?",
          a: "When the downstream needs a steady, constant rate (for example a fragile legacy system or a fixed-throughput worker). A leaky bucket queues and drains at a fixed rate; a token bucket lets bursts through.",
          points: ["Downstream needs a constant rate", "Leaky bucket smooths, token bucket allows bursts", "Cost: bursts queue up and recent requests may drop"],
        },
      ],
    },
    "high-level-design": {
      attempt: "Sketch the request path for a limiter backed by a shared store. What exact operations happen on the store for each request, and what does the client get told when it's throttled?",
      recall: [
        {
          id: "rl.redis-path",
          q: "Walk through what the middleware does with Redis for one request under a fixed-window rule.",
          a: "Build a key from the rule and client (e.g. user:42:login), INCR it, set an EXPIRE equal to the window on first use, compare the count with the limit: over it returns 429, otherwise forward the request.",
          points: ["Key from rule + client id", "Atomic INCR", "EXPIRE sets the window", "Over limit → 429, else forward"],
        },
        {
          id: "rl.headers",
          q: "What should a throttled response tell the client so it can behave well?",
          a: "Status 429 plus headers for the limit, the remaining requests in the window, and how long to wait before retrying (Retry-After).",
          points: ["HTTP 429", "Limit and remaining", "Retry-After"],
        },
      ],
    },
    "distributed-problems": {
      attempt: "Two limiter instances both read a counter of 3 at the same instant and both write 4. How would you make that impossible without a lock?",
      recall: [
        {
          id: "rl.race",
          q: "Why do read-then-write counters break under concurrency, and how do you fix it without locks?",
          a: "Two instances read the same value and each write value + 1, losing an increment. Make the update atomic on the store: INCR, or a Lua script / transaction that reads, checks and updates in one step.",
          points: ["Lost update from concurrent read-modify-write", "Atomic operation on the store (INCR / Lua)", "Locks work but add latency"],
        },
        {
          id: "rl.central",
          q: "What does a central Redis counter buy you, and what does it cost?",
          a: "Every limiter sees the same accurate count with atomic ops and free cleanup via TTL. It costs a network hop per request, makes Redis a critical dependency (so fail open), and across regions you either replicate with lag or accept per-region limits.",
          points: ["Shared, accurate counts", "Extra hop per request", "Critical dependency → fail open", "Multi-region forces a consistency tradeoff"],
        },
      ],
    },
    "beyond-http": {
      attempt: "Your nightly job calls a third-party API that starts returning 429. What should the job do on its side so it doesn't make things worse?",
      recall: [
        {
          id: "rl.backoff",
          q: "How should a client react to 429s, and why add jitter?",
          a: "Respect Retry-After, otherwise retry with exponential backoff. Jitter randomises the delay so many clients that failed together don't all retry at the same instant and cause a new spike.",
          points: ["Honor Retry-After", "Exponential backoff", "Jitter prevents synchronized retry storms"],
        },
      ],
    },
  },
} satisfies ChapterPractice
