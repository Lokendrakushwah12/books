import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-to-pin-down": {
      attempt: "Your public API gets hammered by one customer's buggy retry loop. Which are good reasons to cap request rates? (select all that apply)",
      attemptOptions: [
        { t: "Stop accidental floods from taking the service down", ok: true, why: "Most floods are bugs, not attacks, and they hurt just as much." },
        { t: "Keep costs bounded when requests trigger paid downstream calls", ok: true, why: "Every request that reaches a paid API costs money." },
        { t: "Stop one noisy client from starving everyone else", ok: true, why: "A cap per client keeps shared capacity available to the rest." },
        { t: "Make each allowed request faster", ok: false, why: "A limiter adds a check; it protects capacity rather than speeding requests up." },
        { t: "Replace the need for authentication", ok: false, why: "Throttling limits volume; it doesn't tell you who is calling." },
      ],
      recall: [
        {
          id: "rl.why",
          q: "Which of these are good reasons for a service to put a rate limiter in front of itself? (select all that apply)",
          a: "To stop abuse and accidental floods (a DoS or a runaway retry loop), to cap cost when requests trigger paid downstream calls, and to protect shared capacity so one noisy client can't starve the rest.",
          points: ["Abuse / DoS, including accidental floods", "Cost control on paid downstream calls", "Fairness: one client can't starve others"],
          options: [
            { t: "Blunt attacks and accidental floods, like a client stuck in a retry loop", ok: true },
            { t: "Keep spend bounded when each request triggers a paid third-party call", ok: true },
            { t: "Stop one heavy client from eating the capacity everyone else shares", ok: true },
            { t: "Reduce the latency of each individual request that gets through", ok: false, why: "A limiter adds a check per request; it protects capacity, it doesn't make allowed requests faster." },
            { t: "Replace authentication, since unknown callers can simply be throttled", ok: false, why: "Throttling limits volume, not identity; you still need auth to know who is calling." },
          ],
        },
        {
          id: "rl.failopen",
          q: "The rate limiter's store goes down. What should the limiter do by default?",
          a: "Usually allowed (fail open). The limiter is a protection layer; if its failure rejects everything, a limiter outage becomes a full site outage. Fail closed only where letting traffic through is worse than an outage, such as login brute-force protection.",
          points: ["Fail open by default", "Otherwise a limiter outage takes the whole service down", "Exception: security-critical limits may fail closed"],
          options: [
            { t: "Let requests through (fail open), so a limiter outage doesn't become a full outage", ok: true, why: "Security-critical limits such as login attempts are the usual exception and may fail closed." },
            { t: "Reject every request until the store is back, since limits can't be enforced", ok: false, why: "That turns a failure in a protection layer into downtime for everyone." },
            { t: "Keep retrying the store on each request until it answers, then decide", ok: false, why: "Retrying a dead dependency on every request adds latency and load exactly when things are broken." },
            { t: "Queue all requests until the counters can be read again", ok: false, why: "Unbounded queueing hides the outage and exhausts memory; it is still an outage for users." },
          ],
        },
      ],
    },
    "where-to-put-it": {
      attempt: "You have 20 API servers behind a load balancer and want a per-user limit of 100 requests a minute. Where does the check usually go?",
      attemptOptions: [
        { t: "In middleware or an API gateway that every request passes through", ok: true, why: "One shared choke point sees all traffic, and gateways often do this already." },
        { t: "Inside each API server, each keeping its own count", ok: false, why: "Each server sees only its slice, so a user could get far more than 100 through." },
        { t: "In the client library your customers use", ok: false, why: "Clients can be modified or forged, so the limit is easy to skip." },
        { t: "In the database, checked on every query", ok: false, why: "That spends the resource you are protecting, and many requests never touch the database." },
      ],
      recall: [
        {
          id: "rl.where",
          q: "Which statements about placing the limit in the client, in each server, or in a gateway/middleware are true? (select all that apply)",
          a: "Client-side can be bypassed, so it is only a courtesy. Per-server counters are simple but each server sees a slice of traffic, so the real limit becomes limit × servers. A gateway or shared middleware sees every request and is the usual place, especially if you already run one.",
          points: ["Client limits can be forged", "Per-server counts multiply the effective limit by server count", "Gateway/middleware sees all traffic; reuse an existing one"],
          options: [
            { t: "A client-side limit is only a courtesy, because a caller can skip or modify it", ok: true },
            { t: "With per-server counters, the real limit grows to roughly the limit times the number of servers", ok: true },
            { t: "A gateway or shared middleware sees all traffic, so it is the usual home, especially if one already exists", ok: true },
            { t: "Per-server counters are exact as long as the load balancer uses round robin", ok: false, why: "Round robin spreads a user's requests across servers, so each one only sees a slice and the limit multiplies." },
            { t: "Client-side limits are the strongest option since they stop requests before they hit the network", ok: false, why: "Anything in the client is under the caller's control and can be bypassed." },
          ],
        },
      ],
    },
    "the-algorithms": {
      attempt: "You allow 10 requests per user per calendar minute, resetting the count at the top of each minute. Which statements about this scheme are true? (select all that apply)",
      attemptOptions: [
        { t: "A user can get about 20 requests through in a couple of seconds around a minute boundary", ok: true, why: "10 at the end of one window and 10 at the start of the next are all allowed." },
        { t: "It needs only one small counter per user, so it is cheap", ok: true, why: "A count and a window start are all it stores." },
        { t: "It guarantees no more than 10 requests in any 60-second span", ok: false, why: "It only bounds each calendar minute, not windows that straddle the reset." },
        { t: "Storing a timestamp for every request would fix the edge spike at no extra cost", ok: false, why: "It does fix it, but storing every timestamp costs a lot of memory." },
      ],
      recall: [
        {
          id: "rl.tokenbucket",
          q: "Which statements correctly describe the token bucket and its two knobs? (select all that apply)",
          a: "A bucket holds up to N tokens and refills at R tokens per second; each request spends one, and an empty bucket means rejection. Capacity N sets the largest burst allowed at once; refill rate R sets the sustained average.",
          points: ["Requests spend tokens; empty bucket rejects", "Capacity = maximum burst", "Refill rate = long-run average"],
          options: [
            { t: "Each request uses up a token, and a request that finds the bucket empty is rejected", ok: true },
            { t: "The bucket's capacity decides how big a burst can pass at once", ok: true },
            { t: "The refill rate decides the average rate allowed over a long period", ok: true },
            { t: "The capacity sets the long-run average, and the refill rate sets the burst size", ok: false, why: "That is reversed: capacity bounds the burst, refill rate bounds the sustained average." },
            { t: "Requests that find no token wait in the bucket and drain at a fixed rate", ok: false, why: "That describes a leaky bucket; a token bucket rejects when it is out of tokens." },
          ],
        },
        {
          id: "rl.fixedwindow",
          q: "What is the edge problem of a fixed-window counter, and which algorithm fixes it cheaply?",
          a: "Counts reset at window boundaries, so a full quota at the end of one window plus a full quota at the start of the next lets 2× the limit through within a few seconds. A sliding-window counter weights the previous window's count by how much it overlaps the rolling window, smoothing the spike with almost no extra memory.",
          points: ["Boundary reset allows up to 2× in a short span", "Sliding window counter blends previous window by overlap", "Cheap: two counters, approximate but close"],
          options: [
            { t: "Up to twice the limit can pass around a window boundary; a sliding-window counter blends the previous window's count to fix it", ok: true },
            { t: "Counts can drift over many windows; a sliding-window log storing every timestamp fixes it cheaply", ok: false, why: "Fixed windows reset cleanly, and a timestamp log is exact but costs memory per request, so it is not the cheap fix." },
            { t: "Up to twice the limit can pass at a boundary; switching to a leaky bucket is the cheap fix", ok: false, why: "A leaky bucket changes the behaviour to a constant drain rate and adds a queue, which is more than the boundary fix needs." },
            { t: "Requests early in a window are unfairly rejected; making the window longer fixes it", ok: false, why: "A longer window keeps the same boundary spike, just with a bigger quota on either side." },
          ],
        },
        {
          id: "rl.leaky",
          q: "When would you pick a leaky bucket over a token bucket?",
          a: "When the downstream needs a steady, constant rate (for example a fragile legacy system or a fixed-throughput worker). A leaky bucket queues and drains at a fixed rate; a token bucket lets bursts through.",
          points: ["Downstream needs a constant rate", "Leaky bucket smooths, token bucket allows bursts", "Cost: bursts queue up and recent requests may drop"],
          options: [
            { t: "When the downstream must see a steady, constant rate, such as a fragile legacy system", ok: true, why: "The cost is that bursts queue up and newer requests may be dropped when the queue fills." },
            { t: "When clients send short bursts that you want to let through quickly", ok: false, why: "Letting bursts through is what a token bucket does; a leaky bucket smooths them out." },
            { t: "When you need the lowest memory use per user", ok: false, why: "A leaky bucket keeps a queue, so it usually needs more state than a token bucket's two numbers." },
            { t: "When limits must be exact across many servers without a shared store", ok: false, why: "Neither algorithm removes the need for shared state in a distributed setup." },
          ],
        },
      ],
    },
    "high-level-design": {
      attempt: "A limiter backed by a shared store decides to reject a request. What should the throttled client get back? (select all that apply)",
      attemptOptions: [
        { t: "An HTTP 429 Too Many Requests status", ok: true, why: "It tells the client it was throttled, not that something broke." },
        { t: "A header saying how many seconds to wait before retrying", ok: true, why: "Clients can back off for the right time instead of guessing." },
        { t: "Headers with the limit and how many requests remain", ok: true, why: "Well-behaved clients can slow down before they hit the wall." },
        { t: "An HTTP 500 error", ok: false, why: "That signals a server bug, and many clients retry it straight away." },
        { t: "Nothing: just drop the connection quietly", ok: false, why: "The client can't tell throttling from an outage, so it will likely retry harder." },
      ],
      recall: [
        {
          id: "rl.redis-path",
          q: "Under a fixed-window rule backed by Redis, which steps does the middleware take for one request? (select all that apply)",
          a: "Build a key from the rule and client (e.g. user:42:login), INCR it, set an EXPIRE equal to the window on first use, compare the count with the limit: over it returns 429, otherwise forward the request.",
          points: ["Key from rule + client id", "Atomic INCR", "EXPIRE sets the window", "Over limit → 429, else forward"],
          options: [
            { t: "Build the counter key from the rule and the client id", ok: true },
            { t: "Increment the counter atomically with INCR", ok: true },
            { t: "Set an expiry equal to the window length when the key is first created", ok: true },
            { t: "Return 429 when the count is over the limit, otherwise pass the request on", ok: true },
            { t: "GET the counter, add one in the middleware, then SET it back", ok: false, why: "Read-then-write from separate instances loses increments; INCR does it atomically on the store." },
            { t: "Delete the key after every request so the next one starts from zero", ok: false, why: "That throws away the count; expiry at the end of the window is what resets it." },
          ],
        },
        {
          id: "rl.headers",
          q: "Which should a throttled response include so the client can behave well? (select all that apply)",
          a: "Status 429 plus headers for the limit, the remaining requests in the window, and how long to wait before retrying (Retry-After).",
          points: ["HTTP 429", "Limit and remaining", "Retry-After"],
          options: [
            { t: "The status code 429 Too Many Requests", ok: true },
            { t: "Headers giving the limit and how many requests remain in the window", ok: true },
            { t: "A Retry-After header saying how long to wait", ok: true },
            { t: "Status 503 Service Unavailable, since the server is refusing work", ok: false, why: "503 says the server is unhealthy; 429 tells the client its own rate is the problem." },
            { t: "Status 403 Forbidden, so the client stops retrying entirely", ok: false, why: "403 means not allowed at all; a throttled client may retry later, which 429 conveys." },
          ],
        },
      ],
    },
    "distributed-problems": {
      attempt: "Two limiter instances both read a counter of 3 at the same instant and both write 4. What is the usual fix?",
      attemptOptions: [
        { t: "Make the read and update a single atomic step in the store, such as an atomic increment or a script", ok: true, why: "Nothing can slip in between the read and the write, and no lock is needed." },
        { t: "Take a distributed lock around every check", ok: false, why: "It works but adds slow round trips to every request." },
        { t: "Use sticky sessions so each user always hits the same limiter instance", ok: false, why: "Fragile when instances come and go, and counts still aren't shared." },
        { t: "Let each instance keep its own count and add them up every few minutes", ok: false, why: "The total is only known after the fact, so the limit is enforced late." },
      ],
      recall: [
        {
          id: "rl.race",
          q: "Read-then-write counters break under concurrency. What is the best fix that avoids locks?",
          a: "Two instances read the same value and each write value + 1, losing an increment. Make the update atomic on the store: INCR, or a Lua script / transaction that reads, checks and updates in one step.",
          points: ["Lost update from concurrent read-modify-write", "Atomic operation on the store (INCR / Lua)", "Locks work but add latency"],
          options: [
            { t: "Do the update atomically on the store, with INCR or a Lua script that reads, checks and writes in one step", ok: true, why: "The bug is a lost update when two instances read the same value; atomic ops remove the gap." },
            { t: "Add a short random delay before each write so instances rarely collide", ok: false, why: "Jitter makes collisions rarer, not impossible, and adds latency to every request." },
            { t: "Cache the counter locally in each instance and sync it to the store every second", ok: false, why: "Local copies drift apart between syncs, so instances still overcount allowed requests." },
            { t: "Use a read replica for the read and the primary for the write", ok: false, why: "Replica lag makes the read even staler, so more increments are lost." },
          ],
        },
        {
          id: "rl.central",
          q: "Which are real benefits or costs of using one central Redis counter for the limiter? (select all that apply)",
          a: "Every limiter sees the same accurate count with atomic ops and free cleanup via TTL. It costs a network hop per request, makes Redis a critical dependency (so fail open), and across regions you either replicate with lag or accept per-region limits.",
          points: ["Shared, accurate counts", "Extra hop per request", "Critical dependency → fail open", "Multi-region forces a consistency tradeoff"],
          options: [
            { t: "All limiter instances share one accurate count, and TTLs clean up old keys for free", ok: true },
            { t: "Each request pays an extra network round trip to the store", ok: true },
            { t: "Redis becomes a critical dependency, which is why the limiter should usually fail open", ok: true },
            { t: "Across regions you must accept replication lag or settle for per-region limits", ok: true },
            { t: "It removes the need for atomic operations, since only one store holds the count", ok: false, why: "Many instances still hit that one store concurrently, so updates must still be atomic." },
          ],
        },
      ],
    },
    "beyond-http": {
      attempt: "Your nightly job calls a third-party API that starts returning 429. What should the job do on its side? (select all that apply)",
      attemptOptions: [
        { t: "Retry with exponential backoff plus random jitter", ok: true, why: "Growing, randomized waits stop the job from piling on while the API recovers." },
        { t: "Throttle its own calls with a client-side limiter", ok: true, why: "Staying under the limit avoids most 429s in the first place." },
        { t: "Cache responses it has already fetched instead of asking again", ok: true, why: "Calls you don't make can't be throttled." },
        { t: "Retry immediately in a tight loop until a call succeeds", ok: false, why: "Instant retries add load exactly when the API is asking for less." },
        { t: "Spread the work across more parallel workers to finish sooner", ok: false, why: "More concurrent calls hit the limit harder and earlier." },
      ],
      recall: [
        {
          id: "rl.backoff",
          q: "Which are good ways for a client to react to 429 responses? (select all that apply)",
          a: "Respect Retry-After, otherwise retry with exponential backoff. Jitter randomises the delay so many clients that failed together don't all retry at the same instant and cause a new spike.",
          points: ["Honor Retry-After", "Exponential backoff", "Jitter prevents synchronized retry storms"],
          options: [
            { t: "Wait as long as the Retry-After header says before trying again", ok: true },
            { t: "Without Retry-After, retry with delays that grow exponentially", ok: true },
            { t: "Add random jitter to the delay so clients that failed together don't retry in lockstep", ok: true },
            { t: "Retry immediately at a fixed short interval until a request succeeds", ok: false, why: "Constant fast retries keep the server overloaded and stretch out the throttling." },
            { t: "Open more parallel connections so each one stays under the limit", ok: false, why: "Limits are usually per client or key, so more connections just hit the same limit faster." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
