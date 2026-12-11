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
        },
        {
          id: "nf.numbers",
          q: "Which requirements make the feed hard to build naively?",
          a: "Up to 5,000 friends per user and 10 M daily users, plus posts with images and video. That means many sources per feed and heavy media, so neither querying everything live nor serving media from your servers works well.",
          points: ["Up to 5,000 friends per user", "10 M DAU", "Media-heavy posts"],
        },
      ],
    },
    "apis": {
      attempt: "Design the smallest API that lets a signed-in user post and read their feed. What does each call take and return?",
      recall: [
        {
          id: "nf.api",
          q: "Describe the two endpoints a news feed needs and why each carries an auth token.",
          a: "A POST to publish with the content, and a GET to read the feed. Both carry an auth token because the server works out who the user is from it, so the URL can just say me.",
          points: ["POST to publish with content", "GET to read the feed", "Auth token identifies the user"],
        },
      ],
    },
    "two-flows": {
      attempt: "Split the feed into the work done when someone posts and the work done when someone reads. What does each side do with the post?",
      recall: [
        {
          id: "nf.flows",
          q: "Walk through the two flows at a high level.",
          a: "Publishing stores the post in cache and the database, then fans a reference out to friends' feeds. Reading fetches the list of post IDs for the user's feed and hydrates them into full posts.",
          points: ["Publish: store post, fan out a reference", "Read: fetch post IDs", "Read: hydrate IDs into full posts"],
        },
      ],
    },
    "fan-out-the-central-decision": {
      attempt: "A user with 10 million followers posts. Compare writing that post into every follower's feed right now versus building each follower's feed only when they open the app. Which hurts more, and for whom?",
      recall: [
        {
          id: "nf.push-vs-pull",
          q: "Compare fan-out on write with fan-out on read.",
          a: "Fan-out on write precomputes each feed, so reads are instant, but a celebrity post means millions of writes and work is wasted on inactive users. Fan-out on read does no wasted work and has no hot key, but every feed load becomes many queries and is slow.",
          points: ["Push: instant reads", "Push: celebrity writes and wasted work on inactive users", "Pull: no waste, no hot key", "Pull: slow reads"],
        },
        {
          id: "nf.hybrid",
          q: "How does the hybrid approach handle celebrities, and why is it the usual answer?",
          a: "Most users have few followers, so push their posts for fast reads cheaply. Celebrity posts are not pushed; they are pulled at read time and merged in, avoiding millions of writes per post.",
          points: ["Push for normal users", "Pull for celebrities, merged at read time", "Gets fast reads without the hot-key write storm"],
        },
      ],
    },
    "fan-out-service-step-by-step": {
      attempt: "A post was just published. List the steps needed to get its reference into each friend's feed, including who should not receive it.",
      recall: [
        {
          id: "nf.fanout-steps",
          q: "Walk through the fan-out service from new post to updated feeds.",
          a: "Fetch friend IDs from the graph database, filter them using cached settings such as mutes and privacy rules, put the friend list and post ID on a message queue, and let fan-out workers append the post ID to each friend's feed cache.",
          points: ["Friend IDs from the graph DB", "Filter by settings: mutes, privacy", "Enqueue friends plus post ID", "Workers append to each feed cache"],
        },
        {
          id: "nf.ids-only",
          q: "Why does the feed cache store only post IDs and only the latest N per user?",
          a: "IDs are tiny, so every user's feed fits in memory, and post content lives once in its own cache. Most people only scroll recent content, so older entries can miss the cache and load from the database.",
          points: ["IDs are small, content stored once", "Keeps per-user feeds in memory", "Most reads are recent; old entries fall back to DB"],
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
        },
        {
          id: "nf.layers",
          q: "Name the cache layers a feed uses and what each holds.",
          a: "A news feed cache of post IDs per user, a content cache with a separate hot-post cache, a social graph cache, an action cache of who liked or shared what, and a counters cache for likes, replies and followers.",
          points: ["Feed IDs, content (with hot cache)", "Social graph", "Actions and counters"],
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
        },
        {
          id: "nf.scale",
          q: "What general practices keep the feed system scalable?",
          a: "Keep the web tier stateless, cache aggressively, scale the database with replicas and sharding, decouple components with queues, and monitor QPS and feed refresh latency.",
          points: ["Stateless web tier", "Heavy caching, replicas and sharding", "Queues to decouple; monitor QPS and latency"],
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
