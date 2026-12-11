import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "A service will create 100 million short links a day and keep them for 10 years. Before reading: estimate write and read requests per second and total storage, and say what those numbers tell you about the design.",
      recall: [
        {
          id: "url.estimates",
          q: "For 100 million new URLs a day, a 10:1 read ratio and about 100 bytes per record, what are write QPS, read QPS and 10-year storage?",
          a: "100 million divided by 86,400 seconds is about 1,160 writes per second, so about 11,600 reads per second. Ten years is 365 billion records, roughly 36.5 TB at 100 bytes each.",
          points: ["About 1,160 writes/s", "About 11,600 reads/s", "365 billion records, about 36.5 TB"],
          options: [
            { t: "About 1,160 writes/s, 11,600 reads/s and 36.5 TB", ok: true },
            { t: "About 11,600 writes/s, 116,000 reads/s and 365 TB", ok: false, why: "Ten times too high: 100 million over 86,400 seconds is about 1,160." },
            { t: "About 1,160 writes/s, 11,600 reads/s and 3.65 TB", ok: false, why: "365 billion records at 100 bytes is 36.5 TB." },
            { t: "About 116 writes/s, 1,160 reads/s and 36.5 TB", ok: false, why: "A day has 86,400 seconds, which gives about 1,160 writes/s." },
          ],
        },
        {
          id: "url.shape",
          q: "What does a read-heavy load of billions of tiny records push the design toward? (select all that apply)",
          a: "Read-heavy means the redirect path must be cheap, so cache aggressively and scale reads with replicas. Billions of tiny records mean the store must shard well, and the short code has to be long enough to cover the whole count.",
          points: ["Optimize the read path, cache heavily", "Shard for record count, not record size", "Code length must cover hundreds of billions"],
          options: [
            { t: "A cheap redirect path, with heavy caching and read replicas", ok: true },
            { t: "Sharding because of the record count, even though each record is small", ok: true },
            { t: "Codes long enough to cover hundreds of billions of records", ok: true },
            { t: "Optimizing the write path first, since every link starts with a write", ok: false, why: "Reads outnumber writes 10 to 1, so the redirect path dominates." },
            { t: "Skipping sharding, since 100-byte records fit easily on one machine", ok: false, why: "Hundreds of billions of rows and 36.5 TB is too much for one node." },
          ],
        },
      ],
    },
    "api": {
      attempt: "Sketch the two HTTP endpoints a URL shortener needs: what each takes, and what each returns.",
      recall: [
        {
          id: "url.endpoints",
          q: "Which statements describe the two endpoints of a URL shortener? (select all that apply)",
          a: "A POST that takes the long URL and returns the short URL, and a GET on the short code that responds with an HTTP redirect to the long URL.",
          points: ["POST with longUrl returns shortUrl", "GET on the short code", "Responds with a redirect, not a page"],
          options: [
            { t: "A POST takes the long URL and returns the short URL", ok: true },
            { t: "A GET on the short code handles each click", ok: true },
            { t: "The GET answers with an HTTP redirect to the long URL", ok: true },
            { t: "The GET returns an HTML page containing a link to the long URL", ok: false, why: "That adds a click and latency; a redirect sends the browser straight there." },
            { t: "A GET with the long URL in the query string creates the short link", ok: false, why: "Creation shouldn't be a GET; crawlers and prefetchers would create links." },
          ],
        },
      ],
    },
    "301-vs-302": {
      attempt: "When someone opens a short link, your server answers with a redirect. If browsers remembered that redirect, what would you save and what would you lose?",
      recall: [
        {
          id: "url.redirect-choice",
          q: "Which statements about returning 301 vs 302 from the redirect endpoint are correct? (select all that apply)",
          a: "A 301 is permanent, so browsers cache it and later clicks skip your server, which cuts load. A 302 is temporary, so every click comes back to you, which is what you need to count clicks for analytics.",
          points: ["301 is cached by the browser", "301 reduces server load", "302 sends every click through you", "302 enables click analytics"],
          options: [
            { t: "A 301 is cached by the browser, so repeat clicks skip your server", ok: true },
            { t: "A 301 lowers load on your servers", ok: true },
            { t: "A 302 sends every click through your server, which click analytics needs", ok: true },
            { t: "A 302 is cached by the browser, so it lowers load", ok: false, why: "302 is temporary; the browser comes back each time." },
            { t: "A 301 suits analytics best because it is permanent", ok: false, why: "After the first click a cached 301 never reaches you, so you can't count clicks." },
          ],
        },
      ],
    },
    "how-long-must-the-code-be": {
      attempt: "Codes use digits plus upper and lower case letters, and you need room for 365 billion of them. How would you work out the shortest length that fits?",
      recall: [
        {
          id: "url.code-length",
          q: "What is the minimum short-code length for 365 billion URLs with a 62-character alphabet?",
          a: "Find the smallest n where 62 to the power n is at least 365 billion. 62^6 is about 56.8 billion, too small; 62^7 is about 3.5 trillion, so 7 characters.",
          points: ["Solve 62^n >= number of records", "6 chars is about 56.8 billion, not enough", "7 chars is about 3.5 trillion, enough"],
          options: [
            { t: "7, since 62^7 is about 3.5 trillion while 62^6 is only about 56.8 billion", ok: true },
            { t: "6, since 62^6 is about 56.8 billion", ok: false, why: "56.8 billion is less than 365 billion." },
            { t: "8, since 62^7 is only about 365 billion and leaves no headroom", ok: false, why: "62^7 is about 3.5 trillion, roughly ten times what's needed." },
            { t: "10, since you need about 39 bits and each character holds about 4", ok: false, why: "A base-62 character holds about 6 bits, so 39 bits fit in 7 characters." },
          ],
        },
      ],
    },
    "two-ways-to-make-the-code": {
      attempt: "Think of two different ways to turn a long URL into a 7-character code. For each, what happens when two different long URLs would end up with the same code?",
      recall: [
        {
          id: "url.hash-approach",
          q: "How does the hash-and-truncate approach handle collisions? (select all that apply)",
          a: "Hash the long URL and keep the first 7 characters; if that code is already taken, append a fixed string and hash again. Every insert needs a lookup, so a Bloom filter answers the common not-taken case without hitting the database.",
          points: ["Hash, take the first 7 characters", "On collision, append a string and rehash", "Each insert needs an existence check", "Bloom filter makes not-taken checks cheap"],
          options: [
            { t: "Hash the long URL and keep the first 7 characters", ok: true },
            { t: "If the code is taken, append a fixed string and hash again", ok: true },
            { t: "A Bloom filter cheaply answers the common not-taken case", ok: true },
            { t: "Collisions can't happen because the hash is cryptographic", ok: false, why: "Keeping only 7 characters throws away most of the hash, so collisions do happen." },
            { t: "On a collision, give both long URLs the same existing code", ok: false, why: "That would send one user's link to someone else's destination." },
            { t: "A Bloom filter hit proves for certain the code is taken", ok: false, why: "Bloom filters give false positives; only a miss is certain." },
          ],
        },
        {
          id: "url.base62-tradeoff",
          q: "What is the main risk of using base-62 encoding of a unique ID as the short code?",
          a: "Base-62 of a unique ID never collides and is cheap, so it's the better fit when you already have a distributed ID generator. Its codes grow with the ID and are sequential, so the next code is guessable, which matters if links should stay private.",
          points: ["No collisions by construction", "Needs a distributed ID generator", "Length grows with the ID", "Sequential codes are guessable"],
          options: [
            { t: "Codes are sequential, so the next one is easy to guess", ok: true },
            { t: "Two URLs can end up with the same code", ok: false, why: "Unique IDs map to unique codes, so collisions can't happen." },
            { t: "Encoding is expensive compared with hashing", ok: false, why: "Base-62 conversion is a few divisions, cheaper than a hash." },
            { t: "Every code is a fixed 7 characters, wasting space on early links", ok: false, why: "Code length grows with the ID, so early codes are shorter." },
          ],
        },
      ],
    },
    "shortening-flow-base-62": {
      attempt: "Someone submits a long URL that was already shortened last month. What should the service do, and what are the steps for a URL it has never seen?",
      recall: [
        {
          id: "url.shorten-flow",
          q: "Which steps belong in the shortening flow when using base-62 IDs? (select all that apply)",
          a: "Check whether the long URL is already stored and if so return its existing code. Otherwise get a new unique ID, convert it to base 62, store the ID, code and long URL together, and return the code.",
          points: ["Look up the long URL first", "Existing: return its code", "New: get ID, base-62 encode, store the row"],
          options: [
            { t: "Look up the long URL first and return its existing code if found", ok: true },
            { t: "For a new URL, get a fresh unique ID", ok: true },
            { t: "Base-62 encode the ID and store the ID, code and long URL together", ok: true },
            { t: "Always mint a new code, since duplicate links are harmless", ok: false, why: "It wastes IDs and storage on the same destination; the flow reuses the existing code." },
            { t: "Check a Bloom filter for the code before storing it", ok: false, why: "That belongs to the hash scheme; a unique ID's code can't collide." },
          ],
        },
      ],
    },
    "redirect-flow": {
      attempt: "At 11,600 redirects a second, most clicks go to a small set of popular links. How would you serve a redirect so the database barely notices that traffic?",
      recall: [
        {
          id: "url.redirect-flow",
          q: "A redirect request misses the cache. What should happen next?",
          a: "The load balancer passes the request on; check a cache mapping code to long URL and redirect on a hit. On a miss, read the database, fill the cache, then redirect. If the code doesn't exist, return 404.",
          points: ["Cache lookup first", "Miss: read DB and populate cache", "Unknown code: 404"],
          options: [
            { t: "Read the database, fill the cache and redirect, or return 404 if the code doesn't exist", ok: true },
            { t: "Return 404 at once, since the cache holds every valid code", ok: false, why: "The cache only holds hot links; most codes live only in the database." },
            { t: "Redirect to the home page and load the cache in the background", ok: false, why: "The user wants their link; a valid code should still redirect correctly." },
            { t: "Read the database and redirect, but skip caching to save memory", ok: false, why: "The next click on that link would hit the database again." },
          ],
        },
        {
          id: "url.cache-why",
          q: "Why does a cache absorb most of a shortener's read load? (select all that apply)",
          a: "Click traffic is heavily skewed: a few hot links get most clicks, so a modest cache holds them and serves nearly every request. Codes can't be edited, so cached entries never go stale.",
          points: ["Clicks concentrate on a few hot links", "Small cache covers most traffic", "Immutable codes mean no invalidation"],
          options: [
            { t: "Clicks are heavily skewed toward a few hot links", ok: true },
            { t: "A modest cache holding those links serves nearly every request", ok: true },
            { t: "Codes can't be edited, so cached entries never go stale", ok: true },
            { t: "The cache holds every code ever created, so the database is never read", ok: false, why: "At tens of terabytes that isn't realistic; skew is what makes a small cache work." },
            { t: "Entries expire every few seconds, so cached data stays fresh", ok: false, why: "Mappings never change, so short expiry only adds misses." },
          ],
        },
      ],
    },
    "wrap-up": {
      attempt: "Your shortener is live. List what you'd add to protect it from abuse, to let it scale, and to count clicks without slowing down redirects.",
      recall: [
        {
          id: "url.scale-out",
          q: "How do you scale a URL shortener's web tier and database?",
          a: "Keep the web tier stateless so you can add servers freely. Use read replicas for the read load and shard by short code to spread the billions of records.",
          points: ["Stateless web tier scales horizontally", "Read replicas for read traffic", "Shard by short code for size"],
          options: [
            { t: "Stateless web servers added freely, read replicas for reads, and sharding by short code", ok: true },
            { t: "Sticky sessions on the web tier and one large primary for all reads and writes", ok: false, why: "There's no session state, and one node can't hold hundreds of billions of rows." },
            { t: "Stateless web servers and sharding by a hash of the long URL", ok: false, why: "Redirects look up by code, so every redirect would have to ask all shards." },
            { t: "Stateless web servers and sharding by creation date", ok: false, why: "New links get the most clicks, so date sharding piles hot traffic onto one shard." },
          ],
        },
        {
          id: "url.analytics-abuse",
          q: "Which choices count clicks without slowing redirects and stop floods of link creation? (select all that apply)",
          a: "Return a 302 so every click reaches you, and push a click event to a queue asynchronously rather than writing it inline. Rate-limit the create endpoint per client.",
          points: ["302 so clicks reach the server", "Log clicks to a queue, off the hot path", "Rate-limit creation per client"],
          options: [
            { t: "Return a 302 so every click reaches the server", ok: true },
            { t: "Push click events to a queue instead of writing them inline", ok: true },
            { t: "Rate-limit the create endpoint per client", ok: true },
            { t: "Write each click to the database before sending the redirect", ok: false, why: "That puts a write on the hot path and slows every redirect." },
            { t: "Return a 301 and count clicks from server logs", ok: false, why: "Browsers cache a 301, so repeat clicks never show up in your logs." },
            { t: "Rate-limit the redirect endpoint per short code", ok: false, why: "That breaks popular links; the abuse is in creation, not in following links." },
          ],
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
