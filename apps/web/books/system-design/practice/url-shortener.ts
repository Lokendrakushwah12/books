import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "A service creates 100 million short links a day, keeps them for 10 years, and serves about 10 reads per write. Which estimate is closest?",
      attemptOptions: [
        { t: "About 1,200 writes/s, 12,000 reads/s, and roughly 365 billion records", ok: true, why: "100 M over 86,400 s is about 1,160/s, and 100 M x 365 x 10 is 365 billion." },
        { t: "About 100,000 writes/s, 1 million reads/s, and roughly 1 billion records", ok: false, why: "A day has 86,400 seconds, so 100 M a day is only about 1,160/s." },
        { t: "About 1,200 writes/s, 12,000 reads/s, and roughly 36 billion records", ok: false, why: "Ten years of 100 M a day is 365 billion, not 36." },
        { t: "About 12,000 writes/s, 1,200 reads/s, and roughly 365 billion records", ok: false, why: "Reads outnumber writes 10 to 1, not the other way round." },
      ],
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
      attempt: "Which endpoints belong in a URL shortener's API? (select all that apply)",
      attemptOptions: [
        { t: "A POST that takes the long URL and returns the short URL", ok: true, why: "Creating a link needs the long URL in and the short one back." },
        { t: "A GET on the short code that answers with an HTTP redirect to the long URL", ok: true, why: "Browsers follow redirects on their own, so the link just works." },
        { t: "A GET on the short code that returns the long URL as JSON", ok: false, why: "A browser opening a link won't act on JSON; it needs a redirect." },
        { t: "A PUT that changes where an existing short code points", ok: false, why: "Codes are fixed in this design, which keeps it and its caching simple." },
      ],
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
      attempt: "If browsers cached your redirect (a permanent 301) instead of asking you each time (a temporary 302), what changes? (select all that apply)",
      attemptOptions: [
        { t: "Repeat clicks skip your server, cutting its load", ok: true, why: "The browser goes straight to the long URL from its cache." },
        { t: "You can no longer count every click", ok: true, why: "Clicks served from the browser cache never reach you." },
        { t: "The very first click gets faster", ok: false, why: "The first click always has to reach your server; caching only helps repeats." },
        { t: "You no longer need to store the mapping", ok: false, why: "New visitors still need your server to look the code up." },
      ],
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
      attempt: "Codes use digits plus upper and lower case letters, and you need room for 365 billion of them. What is the shortest length that fits?",
      attemptOptions: [
        { t: "7, since 62 to the 7th is about 3.5 trillion", ok: true, why: "It is the smallest length whose count of codes passes 365 billion." },
        { t: "6, since 62 to the 6th is plenty", ok: false, why: "62 to the 6th is about 56.8 billion, well short of 365 billion." },
        { t: "12, the number of digits in 365 billion", ok: false, why: "Each position has 62 choices, not 10, so far fewer positions are needed." },
        { t: "32, to match the length of an MD5 hash", ok: false, why: "Length is set by how many codes you need, not by any hash." },
      ],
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
      attempt: "You can hash the long URL and keep 7 characters, or convert a unique ID to base 62. Which statements are true? (select all that apply)",
      attemptOptions: [
        { t: "Hashing can give two different URLs the same code, so you must check and retry", ok: true, why: "Cutting a hash to 7 characters makes collisions a real case." },
        { t: "Base-62 of a unique ID can never collide", ok: true, why: "Distinct numbers always convert to distinct codes." },
        { t: "Base-62 codes of IDs are hard to guess", ok: false, why: "Sequential IDs give sequential codes, so the next one is easy to guess." },
        { t: "Hashing needs a distributed ID generator", ok: false, why: "The hash comes from the URL itself; no ID is involved." },
      ],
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
      attempt: "Someone submits a long URL that was already shortened last month. What should the service do?",
      attemptOptions: [
        { t: "Look it up and return the existing short code", ok: true, why: "It saves a code and a row, and the user gets a working link." },
        { t: "Make a fresh code so each submitter has their own", ok: false, why: "That wastes codes and storage for the same destination." },
        { t: "Reject the request as a duplicate", ok: false, why: "The user just wants a short link, and you already have one." },
        { t: "Replace the old code with a new one", ok: false, why: "Codes never change here, and replacing it would break links already shared." },
      ],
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
      attempt: "At 11,600 redirects a second, most clicks go to a small set of popular links. Which steps keep the database quiet? (select all that apply)",
      attemptOptions: [
        { t: "Keep a short code to long URL cache in memory and check it first", ok: true, why: "Popular links are served without touching the database." },
        { t: "On a cache miss, read the database and put the result in the cache", ok: true, why: "The next click on that link becomes a cache hit." },
        { t: "Add a database index on the long URL column", ok: false, why: "Redirects look up by short code, not by long URL." },
        { t: "Load every link into the cache at startup", ok: false, why: "Hundreds of billions of records won't fit, and only the hot ones need to." },
      ],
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
      attempt: "Your shortener is live and you want click counts without slowing redirects down. Which approach fits?",
      attemptOptions: [
        { t: "Answer with a 302 and drop a click event on a queue to count later", ok: true, why: "Every click reaches you, and the counting happens off the hot path." },
        { t: "Answer with a 301 and count clicks from the server logs", ok: false, why: "Browsers cache a 301, so repeat clicks never show up in your logs." },
        { t: "Increment a counter row in the database before sending each redirect", ok: false, why: "It adds a write to every redirect and turns popular links into hot rows." },
        { t: "Ask the destination page to report the click back", ok: false, why: "You don't control the sites your links point to." },
      ],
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
      {
        q: "Numbers: assuming about 100 bytes per stored link, what are write QPS, read QPS and storage over 10 years?",
        options: [
          { t: "~1,160 writes/s, ~11,600 reads/s, ~36.5 TB", ok: true, why: "100 M / 86,400 s is ~1,160; times 10 for reads; 100 M x 365 x 10 x 100 B is ~36.5 TB." },
          { t: "~11,600 writes/s, ~116,000 reads/s, ~36.5 TB", ok: false, why: "Off by 10x: 100 M a day is about 1,160 per second, not 11,600." },
          { t: "~69,000 writes/s, ~690,000 reads/s, ~36.5 TB", ok: false, why: "That divides by the 1,440 minutes in a day, not the 86,400 seconds." },
          { t: "~1,160 writes/s, ~11,600 reads/s, ~3.65 TB", ok: false, why: "3.65 TB is one year of links; the brief keeps them 10 years." },
          { t: "~1,160 writes/s, ~11,600 reads/s, ~36.5 PB", ok: false, why: "Wrong unit: 365 billion x 100 bytes is 36.5 TB, a thousand times less than a PB." },
        ],
      },
      {
        q: "API: which of these belong in the design? (select all that apply)",
        options: [
          { t: "POST /shorten taking the long URL and returning the short URL", ok: true, why: "Creating a link is a write that hands back the new code." },
          { t: "GET /{code} answering with an HTTP redirect to the long URL", ok: true, why: "Short links are opened by plain browsers, which follow a redirect on their own." },
          { t: "Use a 302 redirect if the product needs to count every click", ok: true, why: "A 302 isn't cached by the browser, so every click comes back through your server." },
          { t: "Use a 301 redirect to count clicks, since permanent redirects get logged", ok: false, why: "A 301 is cached by the browser, so repeat clicks never reach you; it cuts load, not adds data." },
          { t: "GET /{code} returns the long URL as JSON and the client navigates", ok: false, why: "A link pasted in an email or chat is opened by a browser that won't run your client code." },
        ],
      },
      {
        q: "Redirect path: a request for short.ly/abc1234 arrives. What happens next?",
        options: [
          { t: "Look up the code in a cache; on a miss read the DB and fill the cache; if it's nowhere, return 404", ok: true, why: "A few hot links get most clicks, so the cache absorbs almost all reads; unknown codes are a plain 404." },
          { t: "Read the DB every time; a primary-key lookup is cheap enough", ok: false, why: "Each lookup is cheap, but the same hot links repeat endlessly; a cache saves the DB that work." },
          { t: "Look up the cache; on a miss return 404, since every link is cached when created", ok: false, why: "365 billion links won't fit in memory, and most are rarely clicked." },
          { t: "Put the request on a queue and redirect when a worker picks it up", ok: false, why: "The user is waiting for the redirect; going async only adds latency." },
          { t: "Decode the long URL straight from the code by reversing the hash", ok: false, why: "Hashes are one-way and the code is a truncated hash or an ID, so you must look it up." },
        ],
      },
      {
        q: "Short code: which statements are true? (select all that apply)",
        options: [
          { t: "7 characters is enough: 62^7 is ~3.5 trillion, above the ~365 billion links in 10 years", ok: true, why: "Pick the smallest n with 62^n above the total link count." },
          { t: "6 characters is enough: 62^6 is ~56.8 billion", ok: false, why: "56.8 billion is below the ~365 billion links you'll store." },
          { t: "Base-62 of a unique ID never collides, but codes are sequential and guessable", ok: true, why: "Unique IDs can't repeat, and the next code is easy to predict." },
          { t: "Hashing the URL and keeping 7 characters can't collide, since MD5 is collision-resistant", ok: false, why: "Truncating to 7 characters throws away that resistance; collisions happen and must be checked." },
          { t: "Hash-and-truncate needs a 'taken?' check on every insert; a Bloom filter makes it cheap", ok: true, why: "A Bloom filter answers 'definitely not taken' without a DB read for most inserts." },
        ],
      },
      {
        q: "Failures and abuse: which are sound choices? (select all that apply)",
        options: [
          { t: "Rate-limit link creation per client", ok: true, why: "Stops one client from flooding the create path and burning codes." },
          { t: "Keep the web tier stateless so any server can be replaced behind the load balancer", ok: true, why: "No server holds state, so losing one loses nothing." },
          { t: "Read replicas, and shard the DB by short code", ok: true, why: "Replicas spread the heavy reads; sharding by code spreads data and load evenly." },
          { t: "If the cache goes down, return 404 until it is warm again", ok: false, why: "The DB still has every link; fall back to it rather than break working links." },
          { t: "Shard by creation date, one shard per year", ok: false, why: "All new writes land on the current year's shard, making it a hot spot." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
