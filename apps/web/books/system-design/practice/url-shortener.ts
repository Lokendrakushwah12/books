import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "A service will create 100 million short links a day and keep them for 10 years. Before reading: estimate write and read requests per second and total storage, and say what those numbers tell you about the design.",
      recall: [
        {
          id: "url.estimates",
          q: "Estimate write QPS, read QPS and 10-year storage for 100 million new URLs a day with a 10:1 read ratio and about 100 bytes per record.",
          a: "100 million divided by 86,400 seconds is about 1,160 writes per second, so about 11,600 reads per second. Ten years is 365 billion records, roughly 36.5 TB at 100 bytes each.",
          points: ["About 1,160 writes/s", "About 11,600 reads/s", "365 billion records, about 36.5 TB"],
        },
        {
          id: "url.shape",
          q: "What does the workload's shape (read-heavy, tiny records, huge count) push you toward in the design?",
          a: "Read-heavy means the redirect path must be cheap, so cache aggressively and scale reads with replicas. Billions of tiny records mean the store must shard well, and the short code has to be long enough to cover the whole count.",
          points: ["Optimize the read path, cache heavily", "Shard for record count, not record size", "Code length must cover hundreds of billions"],
        },
      ],
    },
    "api": {
      attempt: "Sketch the two HTTP endpoints a URL shortener needs: what each takes, and what each returns.",
      recall: [
        {
          id: "url.endpoints",
          q: "Describe the two endpoints of a URL shortener and what each responds with.",
          a: "A POST that takes the long URL and returns the short URL, and a GET on the short code that responds with an HTTP redirect to the long URL.",
          points: ["POST with longUrl returns shortUrl", "GET on the short code", "Responds with a redirect, not a page"],
        },
      ],
    },
    "301-vs-302": {
      attempt: "When someone opens a short link, your server answers with a redirect. If browsers remembered that redirect, what would you save and what would you lose?",
      recall: [
        {
          id: "url.redirect-choice",
          q: "When would you return a 301 and when a 302 from the redirect endpoint?",
          a: "A 301 is permanent, so browsers cache it and later clicks skip your server, which cuts load. A 302 is temporary, so every click comes back to you, which is what you need to count clicks for analytics.",
          points: ["301 is cached by the browser", "301 reduces server load", "302 sends every click through you", "302 enables click analytics"],
        },
      ],
    },
    "how-long-must-the-code-be": {
      attempt: "Codes use digits plus upper and lower case letters, and you need room for 365 billion of them. How would you work out the shortest length that fits?",
      recall: [
        {
          id: "url.code-length",
          q: "How do you find the minimum short-code length for 365 billion URLs with a 62-character alphabet, and what is the answer?",
          a: "Find the smallest n where 62 to the power n is at least 365 billion. 62^6 is about 56.8 billion, too small; 62^7 is about 3.5 trillion, so 7 characters.",
          points: ["Solve 62^n >= number of records", "6 chars is about 56.8 billion, not enough", "7 chars is about 3.5 trillion, enough"],
        },
      ],
    },
    "two-ways-to-make-the-code": {
      attempt: "Think of two different ways to turn a long URL into a 7-character code. For each, what happens when two different long URLs would end up with the same code?",
      recall: [
        {
          id: "url.hash-approach",
          q: "How does the hash-and-truncate approach handle collisions, and what makes its collision check affordable?",
          a: "Hash the long URL and keep the first 7 characters; if that code is already taken, append a fixed string and hash again. Every insert needs a lookup, so a Bloom filter answers the common not-taken case without hitting the database.",
          points: ["Hash, take the first 7 characters", "On collision, append a string and rehash", "Each insert needs an existence check", "Bloom filter makes not-taken checks cheap"],
        },
        {
          id: "url.base62-tradeoff",
          q: "Compare base-62 encoding of a unique ID with hashing. When is base-62 the better fit, and what is its main risk?",
          a: "Base-62 of a unique ID never collides and is cheap, so it's the better fit when you already have a distributed ID generator. Its codes grow with the ID and are sequential, so the next code is guessable, which matters if links should stay private.",
          points: ["No collisions by construction", "Needs a distributed ID generator", "Length grows with the ID", "Sequential codes are guessable"],
        },
      ],
    },
    "shortening-flow-base-62": {
      attempt: "Someone submits a long URL that was already shortened last month. What should the service do, and what are the steps for a URL it has never seen?",
      recall: [
        {
          id: "url.shorten-flow",
          q: "Walk through the shortening flow when using base-62 IDs.",
          a: "Check whether the long URL is already stored and if so return its existing code. Otherwise get a new unique ID, convert it to base 62, store the ID, code and long URL together, and return the code.",
          points: ["Look up the long URL first", "Existing: return its code", "New: get ID, base-62 encode, store the row"],
        },
      ],
    },
    "redirect-flow": {
      attempt: "At 11,600 redirects a second, most clicks go to a small set of popular links. How would you serve a redirect so the database barely notices that traffic?",
      recall: [
        {
          id: "url.redirect-flow",
          q: "Walk through serving a redirect request, including the miss and unknown-code cases.",
          a: "The load balancer passes the request on; check a cache mapping code to long URL and redirect on a hit. On a miss, read the database, fill the cache, then redirect. If the code doesn't exist, return 404.",
          points: ["Cache lookup first", "Miss: read DB and populate cache", "Unknown code: 404"],
        },
        {
          id: "url.cache-why",
          q: "Why does a cache absorb most of a shortener's read load?",
          a: "Click traffic is heavily skewed: a few hot links get most clicks, so a modest cache holds them and serves nearly every request. Codes can't be edited, so cached entries never go stale.",
          points: ["Clicks concentrate on a few hot links", "Small cache covers most traffic", "Immutable codes mean no invalidation"],
        },
      ],
    },
    "wrap-up": {
      attempt: "Your shortener is live. List what you'd add to protect it from abuse, to let it scale, and to count clicks without slowing down redirects.",
      recall: [
        {
          id: "url.scale-out",
          q: "How do you scale the web tier and the database of a URL shortener?",
          a: "Keep the web tier stateless so you can add servers freely. Use read replicas for the read load and shard by short code to spread the billions of records.",
          points: ["Stateless web tier scales horizontally", "Read replicas for read traffic", "Shard by short code for size"],
        },
        {
          id: "url.analytics-abuse",
          q: "How do you count clicks without slowing redirects, and how do you stop one client from flooding link creation?",
          a: "Return a 302 so every click reaches you, and push a click event to a queue asynchronously rather than writing it inline. Rate-limit the create endpoint per client.",
          points: ["302 so clicks reach the server", "Log clicks to a queue, off the hot path", "Rate-limit creation per client"],
        },
      ],
    },
  },
  drill: {
    brief: "Design a URL shortener: 100 M new links a day, about 10 reads per write, links kept 10 years, codes as short as possible from [0-9a-zA-Z].",
    steps: [
      "Requirements and numbers: estimate write QPS, read QPS and total storage over 10 years, and say what the shape of the load implies.",
      "API: define the endpoints for creating a short link and following one, and what each returns.",
      "High-level components: draw the path for creating a link and for redirecting one, naming the services, cache and stores.",
      "Deep dive: how do you generate the short code? Decide its length and compare at least two generation schemes on collisions, length and guessability.",
      "Failures: what happens when the cache, the ID generator or a database shard fails, or a client floods the create endpoint, and how do you handle each?",
    ],
    rubric: [
      "Estimates roughly 1,160 writes/s, 11,600 reads/s and about 36.5 TB over 10 years",
      "Two endpoints: POST to shorten, GET that responds with a redirect",
      "Chooses 301 vs 302 deliberately: 301 cuts load, 302 enables click analytics",
      "Derives a 7-character code from 62^n >= 365 billion",
      "Compares hash-plus-collision-check (with a Bloom filter) against base-62 of a unique ID",
      "Returns the existing code when the same long URL is shortened again",
      "Cache in front of the database on the redirect path, with 404 for unknown codes",
      "Stateless web tier, read replicas, sharding by code, and rate-limiting creation",
    ],
  },
} satisfies ChapterPractice
