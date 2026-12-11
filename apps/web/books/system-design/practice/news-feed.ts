import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements": {
      attempt: "You open an app and see recent posts from the people you follow. Before reading: where in the system does the work of combining posts with your follow list happen, and when?",
      recall: [
        {
          id: "nf.core-question",
          q: "What single decision is the whole news feed design built around?",
          a: "When to do the work of joining posts with who follows whom: at publish time or at read time. Everything else follows from that choice.",
          points: ["Two operations: publish and read", "Join of posts with the follow graph", "The question is when to do that join"],
          options: [
            { t: "When to join posts with the follow graph: at publish time or at read time", ok: true },
            { t: "Whether to store posts in a SQL or NoSQL database", ok: false, why: "Storage choice matters, but it follows from when you do the join." },
            { t: "How to rank posts with machine learning", ok: false, why: "Ranking sits on top; the structural decision is when feeds are assembled." },
            { t: "Whether to serve images and video from a CDN", ok: false, why: "Using a CDN is standard, not the decision the design pivots on." },
            { t: "How many read replicas the post database needs", ok: false, why: "Replication is a scaling detail, not the core design choice." },
          ],
        },
        {
          id: "nf.numbers",
          q: "Which requirements make the feed hard to build naively? (select all that apply)",
          a: "Up to 5,000 friends per user and 10 M daily users, plus posts with images and video. That means many sources per feed and heavy media, so neither querying everything live nor serving media from your servers works well.",
          points: ["Up to 5,000 friends per user", "10 M DAU", "Media-heavy posts"],
          options: [
            { t: "Users can have up to 5,000 friends, so each feed draws on many sources", ok: true },
            { t: "There are 10 million daily active users", ok: true },
            { t: "Posts carry images and video, which are heavy to serve", ok: true },
            { t: "Users can have up to 500 friends", ok: false, why: "The limit is 5,000, an order of magnitude more sources per feed." },
            { t: "Every reader must see a new post instantly, with strong consistency", ok: false, why: "Feeds tolerate small delays, and that slack is what makes fan-out workable." },
          ],
        },
      ],
    },
    "apis": {
      attempt: "Design the smallest API that lets a signed-in user post and read their feed. What does each call take and return?",
      recall: [
        {
          id: "nf.api",
          q: "What two endpoints does a news feed need, and why does each carry an auth token?",
          a: "A POST to publish with the content, and a GET to read the feed. Both carry an auth token because the server works out who the user is from it, so the URL can just say me.",
          points: ["POST to publish with content", "GET to read the feed", "Auth token identifies the user"],
          options: [
            { t: "A POST to publish and a GET to read; the token tells the server who the user is, so the URL can just say me", ok: true },
            { t: "A POST to publish and a GET to read; the token exists only to rate limit clients", ok: false, why: "Its main job is identifying the user, which is why the URL needs no user ID." },
            { t: "One GET that both reads the feed and publishes through query parameters", ok: false, why: "Publishing changes state and carries content, so it belongs in a POST body." },
            { t: "A POST to publish and a GET with the user ID in the URL; reads don't need a token", ok: false, why: "Feeds are personal; without a token anyone could read anyone's feed." },
            { t: "One WebSocket for both, with the token sent once at connect", ok: false, why: "Plain HTTP endpoints are enough; a feed doesn't need a persistent channel." },
          ],
        },
      ],
    },
    "two-flows": {
      attempt: "Split the feed into the work done when someone posts and the work done when someone reads. What does each side do with the post?",
      recall: [
        {
          id: "nf.flows",
          q: "Which statements describe the publish and read flows correctly? (select all that apply)",
          a: "Publishing stores the post in cache and the database, then fans a reference out to friends' feeds. Reading fetches the list of post IDs for the user's feed and hydrates them into full posts.",
          points: ["Publish: store post, fan out a reference", "Read: fetch post IDs", "Read: hydrate IDs into full posts"],
          options: [
            { t: "Publishing stores the post in cache and the database", ok: true },
            { t: "Publishing fans a reference to the post out to friends' feeds", ok: true },
            { t: "Reading fetches the feed's post IDs, then hydrates them into full posts", ok: true },
            { t: "Publishing copies the full post content into every friend's feed", ok: false, why: "Only a reference is fanned out; content is stored once." },
            { t: "Reading queries every friend's recent posts live and sorts them", ok: false, why: "That's pure pull; this flow reads precomputed IDs." },
          ],
        },
      ],
    },
    "fan-out-the-central-decision": {
      attempt: "A user with 10 million followers posts. Compare writing that post into every follower's feed right now versus building each follower's feed only when they open the app. Which hurts more, and for whom?",
      recall: [
        {
          id: "nf.push-vs-pull",
          q: "Which statements correctly compare fan-out on write with fan-out on read? (select all that apply)",
          a: "Fan-out on write precomputes each feed, so reads are instant, but a celebrity post means millions of writes and work is wasted on inactive users. Fan-out on read does no wasted work and has no hot key, but every feed load becomes many queries and is slow.",
          points: ["Push: instant reads", "Push: celebrity writes and wasted work on inactive users", "Pull: no waste, no hot key", "Pull: slow reads"],
          options: [
            { t: "Fan-out on write precomputes each feed, so reads are instant", ok: true },
            { t: "Fan-out on write suffers on celebrity posts and wastes work on inactive users", ok: true },
            { t: "Fan-out on read wastes no work and has no hot key", ok: true },
            { t: "Fan-out on read turns every feed load into many queries, so reads are slow", ok: true },
            { t: "Fan-out on read suits celebrities because it precomputes their followers' feeds", ok: false, why: "Fan-out on read precomputes nothing; it pulls at read time." },
            { t: "Fan-out on write works best when users have very many followers", ok: false, why: "Reversed: many followers means many writes per post." },
          ],
        },
        {
          id: "nf.hybrid",
          q: "How does the hybrid approach handle celebrities?",
          a: "Most users have few followers, so push their posts for fast reads cheaply. Celebrity posts are not pushed; they are pulled at read time and merged in, avoiding millions of writes per post.",
          points: ["Push for normal users", "Pull for celebrities, merged at read time", "Gets fast reads without the hot-key write storm"],
          options: [
            { t: "Push posts from normal users, but pull celebrity posts at read time and merge them in", ok: true },
            { t: "Push celebrity posts and pull normal users' posts at read time", ok: false, why: "Reversed: pushing celebrity posts is what causes millions of writes." },
            { t: "Push everything, but rate limit how often celebrities can post", ok: false, why: "Fewer posts doesn't change the cost of each post's fan-out." },
            { t: "Pull everything, but cache each user's built feed for a few minutes", ok: false, why: "Every cache miss still triggers a slow many-source read." },
            { t: "Keep pushing celebrity posts, but shard their followers across more cache servers", ok: false, why: "Sharding spreads the writes but doesn't cut the millions per post." },
          ],
        },
      ],
    },
    "fan-out-service-step-by-step": {
      attempt: "A post was just published. List the steps needed to get its reference into each friend's feed, including who should not receive it.",
      recall: [
        {
          id: "nf.fanout-steps",
          q: "Which steps belong in the fan-out service, from new post to updated feeds? (select all that apply)",
          a: "Fetch friend IDs from the graph database, filter them using cached settings such as mutes and privacy rules, put the friend list and post ID on a message queue, and let fan-out workers append the post ID to each friend's feed cache.",
          points: ["Friend IDs from the graph DB", "Filter by settings: mutes, privacy", "Enqueue friends plus post ID", "Workers append to each feed cache"],
          options: [
            { t: "Fetch friend IDs from the graph database", ok: true },
            { t: "Filter friends using cached settings such as mutes and privacy rules", ok: true },
            { t: "Put the friend list and post ID on a message queue", ok: true },
            { t: "Fan-out workers append the post ID to each friend's feed cache", ok: true },
            { t: "Workers write the full post into each friend's feed in the database", ok: false, why: "Only the post ID goes into the feed cache; content lives once." },
            { t: "Skip filtering at publish and apply mutes and privacy only at read time", ok: false, why: "Filtering first avoids writing to feeds that should never show the post." },
          ],
        },
        {
          id: "nf.ids-only",
          q: "Why does the feed cache store only post IDs, and only the latest N per user? (select all that apply)",
          a: "IDs are tiny, so every user's feed fits in memory, and post content lives once in its own cache. Most people only scroll recent content, so older entries can miss the cache and load from the database.",
          points: ["IDs are small, content stored once", "Keeps per-user feeds in memory", "Most reads are recent; old entries fall back to DB"],
          options: [
            { t: "IDs are tiny, so every user's feed fits in memory", ok: true },
            { t: "Post content is stored once, in its own cache", ok: true },
            { t: "Most people read recent posts, so older entries can fall back to the database", ok: true },
            { t: "Storing IDs means reads never need the content cache", ok: false, why: "IDs still have to be hydrated from the content cache." },
            { t: "Keeping each user's full history in cache avoids database reads altogether", ok: false, why: "Unbounded feeds won't fit in memory for millions of users." },
            { t: "Full posts would fit just as well, since memory is cheap at this scale", ok: false, why: "Copying content into thousands of feeds multiplies memory many times over." },
          ],
        },
      ],
    },
    "reading-the-feed": {
      attempt: "The feed cache gives you a list of post IDs for a user. What else must you fetch to show a usable feed, and where should images and video come from?",
      recall: [
        {
          id: "nf.hydrate",
          q: "What happens between getting post IDs and returning the feed?",
          a: "The service hydrates the IDs by fetching post contents, author names and avatars from the post and user caches, then returns the built feed as JSON with media URLs pointing at a CDN.",
          points: ["Read IDs from the feed cache", "Hydrate from post and user caches", "Media served via CDN URLs"],
          options: [
            { t: "Fetch post contents, author names and avatars from caches, then return JSON with CDN URLs for media", ok: true },
            { t: "Load each post from the database one at a time and embed the media in the response", ok: false, why: "That's N slow queries and a bloated response; caches and CDN URLs avoid both." },
            { t: "Return the IDs and let the client fetch each post itself", ok: false, why: "That pushes many round trips onto the client; the server hydrates." },
            { t: "Re-run fan-out to rebuild the feed with full content", ok: false, why: "Fan-out happens at publish time; reads only hydrate stored IDs." },
            { t: "Fetch content from the content cache and stream media through the app servers", ok: false, why: "Media should come from a CDN, not your app servers." },
          ],
        },
      ],
    },
    "cache-layers": {
      attempt: "You have like counts, post bodies and follow relationships to cache. Would you put them in one cache? Explain what differs between them.",
      recall: [
        {
          id: "nf.split-caches",
          q: "Why split caches by access pattern rather than by table?",
          a: "Different data behaves differently: counters are tiny and change constantly, while posts are large and never change. Separating them lets each get its own eviction and invalidation policy.",
          points: ["Counters: small, constantly changing", "Posts: large, immutable", "Different eviction and invalidation per layer"],
          options: [
            { t: "Data with different access patterns, like hot counters and large immutable posts, needs its own eviction and invalidation", ok: true },
            { t: "Splitting by table keeps cache keys aligned with the schema, which is simpler to reason about", ok: false, why: "Schema layout ignores how data is read and changed, which is what drives cache policy." },
            { t: "Posts change constantly while counters rarely change, so they need separate TTLs", ok: false, why: "Reversed: counters change constantly and posts never change." },
            { t: "It lets every layer share one eviction policy more efficiently", ok: false, why: "The point is giving each layer its own policy." },
            { t: "It cuts total memory by removing data duplicated across tables", ok: false, why: "The split is about behavior, not deduplication." },
          ],
        },
        {
          id: "nf.layers",
          q: "Which cache layers does a feed use? (select all that apply)",
          a: "A news feed cache of post IDs per user, a content cache with a separate hot-post cache, a social graph cache, an action cache of who liked or shared what, and a counters cache for likes, replies and followers.",
          points: ["Feed IDs, content (with hot cache)", "Social graph", "Actions and counters"],
          options: [
            { t: "A news feed cache of post IDs per user", ok: true },
            { t: "A content cache, with a separate cache for hot posts", ok: true },
            { t: "A social graph cache", ok: true },
            { t: "Action and counter caches for likes, shares, replies and followers", ok: true },
            { t: "A cache of each user's fully rendered feed page", ok: false, why: "Feeds are assembled from IDs and hydrated; prerendered pages go stale constantly." },
            { t: "A media cache holding images and video on the feed servers", ok: false, why: "Media is served through a CDN, not cached in the feed tier." },
          ],
        },
      ],
    },
    "wrap-up": {
      attempt: "Your dashboard shows a total-likes number that is recomputed with COUNT(*) on every page view. When would you switch to storing a running counter, and why is that the same question as fan-out?",
      recall: [
        {
          id: "nf.precompute",
          q: "When should you precompute on write versus compute on read?",
          a: "Precompute when reads vastly outnumber writes and the fan-out is bounded; compute on read when it isn't. It is the same call as materialized views versus live queries, or stored counters versus COUNT(*).",
          points: ["Precompute when reads dominate", "Only if fan-out is bounded", "Same as materialized views or counters vs live queries"],
          options: [
            { t: "Precompute when reads far outnumber writes and the fan-out is bounded; otherwise compute on read", ok: true },
            { t: "Precompute when writes outnumber reads, since writes are cheaper", ok: false, why: "Reversed: precomputing pays off when the result is read many times." },
            { t: "Always precompute, because computing on read never scales", ok: false, why: "Unbounded fan-out, like celebrity posts, makes precomputing too expensive." },
            { t: "Compute on read whenever data must be fresh, whatever the volume", ok: false, why: "Freshness matters, but read:write ratio and fan-out bound decide it." },
            { t: "Precompute only data that never changes", ok: false, why: "Feeds change constantly yet are still precomputed when reads dominate." },
          ],
        },
        {
          id: "nf.scale",
          q: "Which practices keep the feed system scalable? (select all that apply)",
          a: "Keep the web tier stateless, cache aggressively, scale the database with replicas and sharding, decouple components with queues, and monitor QPS and feed refresh latency.",
          points: ["Stateless web tier", "Heavy caching, replicas and sharding", "Queues to decouple; monitor QPS and latency"],
          options: [
            { t: "Keep the web tier stateless", ok: true },
            { t: "Cache aggressively and scale the database with replicas and sharding", ok: true },
            { t: "Decouple components with queues", ok: true },
            { t: "Monitor QPS and feed refresh latency", ok: true },
            { t: "Keep session state on web servers behind sticky load balancing", ok: false, why: "That makes web servers stateful and harder to scale or replace." },
            { t: "Move the database to one larger machine as load grows", ok: false, why: "A single machine hits a ceiling; replicas and sharding scale out." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design a news feed: users publish posts with media and read a reverse-chronological feed of friends' posts, 10 M DAU, up to 5,000 friends each.",
    steps: [
      "Pin down the requirements and numbers: users, friends per user, read versus write volume, media.",
      "Define the API for publishing a post and reading the feed.",
      "Draw the high-level components for both the publish flow and the read flow.",
      "Deep dive: when do you combine posts with the follow graph, and how do you handle a user with 10 M followers?",
      "What fails or gets hot (a celebrity post, a cache miss on old posts, a slow fan-out queue) and how do you handle it?",
    ],
    rubric: [
      "Separate publish and read flows",
      "Fan-out on write versus fan-out on read, with the tradeoffs stated",
      "Hybrid: push for normal users, pull and merge for celebrities",
      "Fan-out via graph DB, settings filtering, a message queue and workers",
      "Feed cache holds post IDs only, latest N per user, DB fallback for old entries",
      "Read path hydrates IDs from post and user caches; media from a CDN",
      "Caches split by access pattern (feed, content, graph, action, counters)",
      "Stateless web tier, queues to decouple, monitoring of feed latency",
    ],
  },
} satisfies ChapterPractice
