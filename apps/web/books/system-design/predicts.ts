import type { Choice } from "../practice-types"

/** Predict-first questions on figures and tradeoff boxes, keyed by gate id. */
export const predicts: Record<string, Choice> = {
  "fig:1.5": {
    q: "Cache hits cost 1 ms, database reads 25 ms. Raising the hit ratio from 80% to 99% changes database load by how much?",
    options: [
      { t: "It drops about 20%, since the hit ratio went up by about 20 points", ok: false, why: "Database load tracks the miss ratio, not the hit ratio, and misses fall from 20% to 1%." },
      { t: "It drops about 20×", ok: true, why: "Misses go from 20 in 100 requests to 1 in 100, so the database sees a twentieth of the traffic." },
      { t: "It barely changes, because misses were already the minority", ok: false, why: "Every miss reaches the database, so cutting misses from 20% to 1% is a huge change in its load." },
      { t: "It halves, because average latency roughly halves", ok: false, why: "Latency includes the 1 ms every request pays; database load depends only on how many requests miss." },
    ],
  },
  "fig:1.9": {
    q: "Traffic triples from 800/s to 2,400/s for 15 seconds; workers handle 1,000/s. With a queue in front, what happens to the extra requests?",
    options: [
      { t: "They are dropped, just as they would be without a queue", ok: false, why: "A queue stores the excess instead of shedding it; only a full queue drops work." },
      { t: "They wait in the queue, and the backlog drains as soon as the spike ends", ok: false, why: "Workers only have 200/s of spare capacity at base load, so a large backlog takes far longer than the spike to clear." },
      { t: "They wait in the queue; the backlog peaks around 21,000 and takes well over a minute to drain", ok: true, why: "The queue grows by 1,400/s for 15 s, then shrinks by only 200/s once traffic returns to 800/s." },
      { t: "The queue makes workers process faster during the spike", ok: false, why: "A queue adds no capacity; it only moves the excess work later in time." },
    ],
  },
  "fig:2.1": {
    q: "10 million daily users each write twice a day. Roughly how many writes per second is that on average?",
    options: [
      { t: "About 20", ok: false, why: "That is off by 10×; 20 million writes spread over 86,400 seconds is a couple of hundred per second." },
      { t: "About 200", ok: true, why: "20 million writes divided by about 100,000 seconds in a day is roughly 200 per second." },
      { t: "About 2,000", ok: false, why: "That would need 170 million writes a day, not 20 million." },
      { t: "About 20,000", ok: false, why: "That treats a day like it has only a thousand seconds; it has over 86,000." },
    ],
  },
  "fig:2.2": {
    q: "Which order runs from fastest to slowest: an L2 cache read, reading 1 MB from memory, a datacenter round trip, a disk seek?",
    options: [
      { t: "L2 read, 1 MB from memory, datacenter round trip, disk seek", ok: true, why: "Roughly 7 ns, 250 µs, 500 µs and 10 ms: each step is slower than the last." },
      { t: "L2 read, datacenter round trip, 1 MB from memory, disk seek", ok: false, why: "A round trip inside a datacenter is about 500 µs, twice as slow as streaming 1 MB from RAM." },
      { t: "L2 read, 1 MB from memory, disk seek, datacenter round trip", ok: false, why: "A disk seek is about 10 ms, around 20× slower than a datacenter round trip." },
      { t: "1 MB from memory, L2 read, disk seek, datacenter round trip", ok: false, why: "A single L2 read is nanoseconds; reading a whole megabyte from memory takes hundreds of microseconds." },
    ],
  },
  "fig:2.3": {
    q: "Three services, each 99.9% available, sit in a chain and a request needs all three. How available is the whole path?",
    options: [
      { t: "99.9%, the same as each part", ok: false, why: "Any one of the three failing fails the request, so failures add up across the chain." },
      { t: "About 99.7%, roughly three times the downtime of one service", ok: true, why: "0.999³ ≈ 0.997, about 26 hours of downtime a year instead of about 9." },
      { t: "About 99.9999%, because there are three of them", ok: false, why: "Extra copies only help when they are redundant and in parallel; a chain needs every link up." },
      { t: "About 97%, because each service subtracts a full percent", ok: false, why: "Each service is only down 0.1% of the time, so the chain loses about 0.3%, not 3%." },
    ],
  },
  "fig:4.1": {
    q: "A bucket of 5 tokens refills at 2 per second and gets bursts of 8 requests every 2 seconds. Roughly what share of requests is rejected?",
    options: [
      { t: "None, because the bucket absorbs bursts", ok: false, why: "The bucket only absorbs bursts up to its size, and 8 is more than 5." },
      { t: "About 3 in 8, only the part of each burst above the bucket size", ok: false, why: "That holds for the first burst only; after it the bucket refills just 4 tokens in 2 seconds, not 5." },
      { t: "About half", ok: true, why: "Traffic averages 4/s against a 2/s refill; after the first burst each burst of 8 gets about 4 tokens, so about 19 of 40 are rejected." },
      { t: "Almost all of them, since traffic is double the refill rate", ok: false, why: "The refill still admits 2 requests per second, so about half get through." },
    ],
  },
  "fig:5.1": {
    q: "Four servers, one point each on the hash ring. How even is the load, and what share of keys moves when a fifth server joins?",
    options: [
      { t: "Even load; about 80% of keys move", ok: false, why: "80% is what hash mod N moves; and one random point per server gives arcs of very different lengths." },
      { t: "Very uneven, with one server over twice its fair share; about a third of keys move", ok: true, why: "With one point each the arcs are random lengths, and only keys on the new server's arc move, far fewer than with mod N. On average that's about 1/(N+1) of keys, a fifth here; with one point each, the share you see swings around that." },
      { t: "Even load; no keys move at all", ok: false, why: "The new server takes over the keys on its arc, so some keys must move." },
      { t: "Very uneven; every key moves because the ring is rebuilt", ok: false, why: "Existing points stay where they are, so keys outside the new server's arc keep their owner." },
    ],
  },
  "fig:6.1": {
    q: "Three replicas, writes wait for 2 acks, reads ask 2 replicas. Can a read miss the latest write, and what happens if one replica dies?",
    options: [
      { t: "Reads can miss it now and then; with one replica down, reads and writes stop", ok: false, why: "2 + 2 > 3, so the sets always overlap, and two live replicas still satisfy both quorums." },
      { t: "A read always sees the latest write, and with one replica down, both still work", ok: true, why: "Any two of three share at least one replica, and W = R = 2 still fits in the two that are up." },
      { t: "A read always sees it, but with one replica down, writes stop", ok: false, why: "Writes need only 2 acks, and 2 replicas are still up." },
      { t: "Only reading all 3 replicas guarantees the latest write", ok: false, why: "Overlap only requires W + R > N; reading 2 already intersects every 2-replica write set." },
    ],
  },
  "fig:7.1": {
    q: "If you sort Snowflake IDs as numbers, what order do the records come out in?",
    options: [
      { t: "Random order, because IDs are meant to be unguessable", ok: false, why: "Snowflake IDs are not random; the top bits are a millisecond timestamp." },
      { t: "Grouped by machine, because the machine ID is part of every ID", ok: false, why: "The machine bits sit below the timestamp, so they only break ties within the same millisecond." },
      { t: "Roughly by creation time, because the timestamp is in the highest bits", ok: true, why: "Comparing numbers compares the leading bits first, and those are the time." },
      { t: "Exactly by creation time across all machines", ok: false, why: "Clocks on different machines drift, and IDs in the same millisecond order by machine, not by real time." },
    ],
  },
  "fig:8.1": {
    q: "Using letters and digits (62 symbols), how many characters does a short code need for 100 million new URLs a day kept for 10 years?",
    options: [
      { t: "5", ok: false, why: "62⁵ is under a billion codes, far short of the 365 billion needed." },
      { t: "6", ok: false, why: "62⁶ is about 57 billion, still too few for 365 billion URLs." },
      { t: "7", ok: true, why: "62⁷ is about 3.5 trillion, enough for 365 billion with room to spare." },
      { t: "10", ok: false, why: "It works but wastes length; 7 characters already cover the need about 10 times over." },
    ],
  },
  "fig:11.1": {
    q: "An account with 50 million followers posts once. What should the feed system do with that post?",
    options: [
      { t: "Copy it into all 50 million feeds right away, since feed reads stay cheap", ok: false, why: "One post becomes 50 million writes at once, swamping the feed store for everyone." },
      { t: "Skip the copies and merge this account's posts into each follower's feed when they open it", ok: true, why: "Pulling for the few huge accounts and pushing for everyone else keeps both write and read costs bounded." },
      { t: "Switch every account to pull, so no post is ever fanned out", ok: false, why: "Then every feed load queries every followed account, making reads expensive for the common case." },
      { t: "Copy it to all feeds, but only once the follower count is under 50 million", ok: false, why: "The threshold where push breaks is far lower; a million followers already makes one post expensive." },
    ],
  },

  "tradeoff:Virtual nodes": {
    q: "Virtual nodes: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Load spreads evenly across servers", ok: true, why: "Many points per server average out the random arc lengths." },
      { t: "Bigger servers can take more load by getting more points", ok: true, why: "The number of points per server sets its share of keys." },
      { t: "A departing server's keys go to many servers, not just one neighbour", ok: true, why: "Its points are scattered, so each arc falls to a different successor." },
      { t: "Lookups become noticeably slow", ok: false, why: "Finding the owner is a binary search over a sorted list, which stays cheap even with thousands of points." },
      { t: "No keys move when a server is added", ok: false, why: "The new server still takes over keys on its arcs; virtual nodes only make that share small and even." },
    ],
  },
  "tradeoff:LSM tree (Cassandra, RocksDB) vs B-tree (Postgres, MySQL)": {
    q: "LSM tree vs B-tree: which of these are true? (select all that apply)",
    options: [
      { t: "LSM trees sustain very high write rates because they write sequentially", ok: true, why: "Writes go to memory and are flushed as whole sorted files, never edited in place." },
      { t: "B-trees give fast, predictable reads", ok: true, why: "A key lives in exactly one place, found in a few page reads." },
      { t: "LSM reads may check several files, and compaction causes load spikes", ok: true, why: "A key can sit in multiple sorted files until background merges combine them." },
      { t: "B-trees handle heavy write load better because they update in place", ok: false, why: "Updating in place means random I/O, which is what slows B-trees under heavy writes." },
      { t: "LSM trees never need background work once data is written", ok: false, why: "Compaction must keep merging files, or reads and disk usage grow without bound." },
    ],
  },
  "tradeoff:Queue between services": {
    q: "Putting a queue between services: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Each side can fail or deploy without taking the other down", ok: true, why: "The producer only needs the queue to be up, not the consumer." },
      { t: "Traffic spikes build a backlog instead of failing requests", ok: true, why: "Excess work waits in the queue and drains later." },
      { t: "You must handle retries, duplicates and messages that keep failing", ok: true, why: "Delivery is at-least-once, so consumers need idempotency and a dead-letter path." },
      { t: "The caller still gets its result immediately", ok: false, why: "The work happens later, so the caller only learns it was accepted." },
      { t: "Total processing capacity goes up", ok: false, why: "A queue adds no workers; it only moves work in time." },
    ],
  },
  "tradeoff:Scale up vs scale out": {
    q: "Scale up vs scale out: which of these are true? (select all that apply)",
    options: [
      { t: "Scaling up adds no distributed-systems complexity", ok: true, why: "One bigger machine runs the same code with no coordination between nodes." },
      { t: "Scaling up hits a hard ceiling and stays a single point of failure", ok: true, why: "There is a biggest machine you can buy, and when it dies everything dies." },
      { t: "Scaling out brings load balancing, shared state and network partitions", ok: true, why: "Many machines must agree over a network that can drop or split." },
      { t: "Scaling up is cheaper at the top end", ok: false, why: "The largest machines cost far more per unit of capacity than commodity boxes." },
      { t: "Scaling out needs no code changes as long as the servers are stateless", ok: false, why: "State still has to live somewhere shared, and that part has to be designed to scale." },
    ],
  },
  "tradeoff:Read replicas": {
    q: "Read replicas: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Read capacity grows with each replica you add", ok: true, why: "Each replica can serve reads on its own." },
      { t: "A read right after a write may return old data", ok: true, why: "Replicas apply the primary's changes with some lag." },
      { t: "Writes still all go through one primary", ok: true, why: "Replicas copy writes; they don't take any of them." },
      { t: "Write throughput grows with each replica", ok: false, why: "Every replica must apply every write, so adding replicas adds no write capacity." },
      { t: "Failover to a replica is simple and loses nothing", ok: false, why: "Promoting a replica can drop writes it hadn't received and risks two primaries; it is the hardest moment." },
    ],
  },
  "tradeoff:Top-k cached at every node": {
    q: "Caching the top-k completions at every trie node: which of these are true? (select all that apply)",
    options: [
      { t: "A lookup reads one node and is done", ok: true, why: "The answer is already stored at the prefix's node, so nothing below it is walked." },
      { t: "It uses much more memory", ok: true, why: "Every node keeps its own list of top completions." },
      { t: "Changing one query's frequency can mean updating every ancestor node", ok: true, why: "Each prefix of that query has its own top-k list that may need to change." },
      { t: "Updates get cheaper because nothing needs walking at query time", ok: false, why: "The work moves from reads to writes; updates get more expensive, not less." },
      { t: "It removes the need to store frequencies at all", ok: false, why: "Frequencies are still needed to decide which completions belong in each top-k list." },
    ],
  },
  "tradeoff:CDN for everything vs popularity-tiered serving": {
    q: "Serving by popularity tier instead of putting everything on the CDN: which of these are true? (select all that apply)",
    options: [
      { t: "It saves a lot on the long tail of rarely watched videos", ok: true, why: "Rare videos stay off expensive CDN storage and are served from cheaper origin servers." },
      { t: "Fewer encodes are made for videos almost nobody watches", ok: true, why: "Extra formats can be produced only once a video proves popular." },
      { t: "Rare videos start more slowly", ok: true, why: "They come from farther away or need encoding first, without CDN caching." },
      { t: "Popular videos get slower too", ok: false, why: "Popular videos stay on the CDN, so they lose nothing." },
      { t: "It simplifies routing because fewer videos go through the CDN", ok: false, why: "Traffic must now be routed by tier, which adds moving parts." },
    ],
  },
  "tradeoff:Central Redis counter": {
    q: "A central Redis counter for rate limiting: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "Every server sees the same accurate count", ok: true, why: "All servers increment one shared counter instead of keeping their own." },
      { t: "Every request pays an extra network round trip", ok: true, why: "The check happens in Redis, not in the server's memory." },
      { t: "If Redis goes down, you must choose to fail open or closed", ok: true, why: "It becomes a hard dependency on every request." },
      { t: "Accuracy holds across regions with no extra work", ok: false, why: "A single Redis is far from other regions; you need replication or per-region limits." },
      { t: "Two servers can still double-count the same request window", ok: false, why: "Atomic increments in Redis prevent races between servers." },
    ],
  },
  "tradeoff:Queue per channel": {
    q: "A separate queue per notification channel: which of these do you actually get or pay for? (select all that apply)",
    options: [
      { t: "One provider's outage doesn't block the other channels", ok: true, why: "A stuck SMS queue leaves the email and push queues flowing." },
      { t: "Each channel's workers scale on their own", ok: true, why: "Busy channels get more workers without touching quiet ones." },
      { t: "You need retries, dedupe and queue-depth monitoring", ok: true, why: "Async delivery can fail or repeat, and a growing queue is the first sign of trouble." },
      { t: "Notifications are delivered at the moment they are triggered", ok: false, why: "They wait in a queue, so delivery is asynchronous." },
      { t: "Duplicates can no longer happen", ok: false, why: "Retries make duplicates possible, which is why dedupe is listed as a cost." },
    ],
  },
}
