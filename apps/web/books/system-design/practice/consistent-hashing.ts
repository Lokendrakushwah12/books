import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "the-hash-ring": {
      attempt: "You spread cache keys over 4 servers using hash(key) % 4. A fifth server is added. What happens right after?",
      attemptOptions: [
        { t: "Most keys now map to a different server, so the cache misses in bulk", ok: true, why: "Changing the divisor changes the remainder for nearly every key, and the misses all land on the database." },
        { t: "About a fifth of the keys move to the new server and the rest stay put", ok: false, why: "That is what a good scheme achieves; modulo reshuffles almost everything." },
        { t: "Nothing moves until the old cache entries expire on their own", ok: false, why: "Lookups use the new formula at once, so they miss immediately." },
        { t: "Only keys whose hash is above some cutoff move, so load shifts gradually", ok: false, why: "There is no cutoff; the remainder changes for almost every hash value." },
      ],
      recall: [
        {
          id: "ch.modulo",
          q: "Why does hash(key) % N break down when servers are added or removed? (select all that apply)",
          a: "Changing N changes the result for almost every key, so nearly all keys move. For a cache that means a sudden wave of misses hitting the database; for a datastore it means moving nearly all the data. Modulo spreads keys evenly but doesn't keep movement small.",
          points: ["Changing N remaps almost every key", "Cache: miss storm on the database", "Datastore: mass data movement", "Need even spread and minimal movement"],
          options: [
            { t: "Changing N changes the result for nearly every key, so almost all keys move", ok: true },
            { t: "A cache sees a sudden wave of misses that all land on the database", ok: true },
            { t: "A datastore has to ship most of its data to new owners", ok: true },
            { t: "Modulo spreads keys unevenly, so a few servers already hold most keys", ok: false, why: "Modulo spreads keys evenly; the problem is movement when N changes, not balance." },
            { t: "Only about 1/N of keys move, but they all pile onto the new server at once", ok: false, why: "That is ring behaviour; with modulo nearly every key moves." },
          ],
        },
        {
          id: "ch.ring",
          q: "With a hash ring, which server gets a key, and how many keys move when a server joins or leaves?",
          a: "Bend the hash output range into a circle, hash both servers and keys onto it, and give each key to the first server clockwise. A new server only takes keys between itself and the previous server; a removed server's keys go to the next one clockwise. On average only k/N keys move.",
          points: ["Servers and keys hashed onto one circle", "Key goes to first server clockwise", "Only the neighbouring range moves", "About k/N keys move"],
          options: [
            { t: "The first server clockwise from the key; on average about k/N keys move", ok: true },
            { t: "The nearest server in either direction; about half the keys move", ok: false, why: "Ownership runs one way only, and just the neighbouring range moves." },
            { t: "The first server clockwise; every key is rehashed but most land on the same server", ok: false, why: "Keys keep their positions; nothing is rehashed, only the affected range changes owner." },
            { t: "The first server counter-clockwise; all keys of both neighbours move", ok: false, why: "The convention is clockwise, and only the range between the server and its predecessor moves." },
          ],
        },
      ],
    },
    "two-problems-with-the-basic-ring": {
      attempt: "You place 3 servers on a hash ring at random points. Why might one of them end up with far more keys than the others? (select all that apply)",
      attemptOptions: [
        { t: "With only a few random points, the gaps between servers can be very unequal", ok: true, why: "One server can end up owning a huge arc of the ring." },
        { t: "Real keys can bunch up in one part of the ring even when the gaps are equal", ok: true, why: "Key popularity and patterns are rarely uniform." },
        { t: "Walking clockwise sends more keys to some servers than walking counter-clockwise would", ok: false, why: "Direction is just a lookup rule; it doesn't skew the totals." },
        { t: "Servers with longer names hash to points that cover larger arcs", ok: false, why: "Name length has no effect on where a good hash places the point." },
      ],
      recall: [
        {
          id: "ch.basic-problems",
          q: "What imbalances does a basic hash ring with one point per server suffer from? (select all that apply)",
          a: "With few servers the random gaps between them differ a lot, so one server can own a huge slice of the ring. And even with equal slices, real keys can cluster in one region of the ring, overloading whoever owns it.",
          points: ["Uneven partition sizes with few servers", "Keys themselves may cluster"],
          options: [
            { t: "With few servers the random gaps differ a lot, so one server can own a huge slice", ok: true },
            { t: "Even with equal slices, real keys can cluster in one region of the ring", ok: true },
            { t: "Adding a server forces every key to be remapped", ok: false, why: "That is the modulo problem; the ring only moves the neighbouring range." },
            { t: "Finding a key's owner needs a linear scan over all stored keys", ok: false, why: "Lookup is a binary search over server positions, independent of key count." },
            { t: "A server can't be removed without taking the whole ring offline", ok: false, why: "Removing a server just hands its range to the next server clockwise." },
          ],
        },
      ],
    },
    "virtual-nodes": {
      attempt: "Your hash ring gives one server half the keys. Without changing the hash function, how would you even out the load and give a bigger server a larger share?",
      attemptOptions: [
        { t: "Give each server many points on the ring, and bigger servers more of them", ok: true, why: "Many small arcs average out, and the point count sets each server's share." },
        { t: "Move the overloaded server's single point into the middle of the largest gap", ok: false, why: "Hand-placing one point breaks again as soon as servers or keys change." },
        { t: "Use hash(key) % N just for the busiest server's keys", ok: false, why: "That brings back mass remapping whenever N changes." },
        { t: "Let the bigger server also take the keys of both its neighbours", ok: false, why: "That piles load onto one spot instead of spreading it by capacity." },
      ],
      recall: [
        {
          id: "ch.vnodes",
          q: "How do virtual nodes even out load and handle servers of different capacity? (select all that apply)",
          a: "Each physical server is placed at many points on the ring (100 to 200 is typical), so its share is the sum of many small random slices and averages out to within a few percent. A more powerful server simply gets more virtual nodes.",
          points: ["Many ring positions per physical server", "Many small slices average out", "100 to 200 vnodes keeps the spread to about 5–10%", "More vnodes for bigger servers"],
          options: [
            { t: "Each physical server is placed at many points on the ring", ok: true },
            { t: "A server's share is the sum of many small slices, which averages out", ok: true },
            { t: "Around 100 to 200 virtual nodes per server keeps the load spread to about 5–10%", ok: true },
            { t: "A more powerful server is given more virtual nodes", ok: true },
            { t: "Each virtual node uses a different hash function to avoid collisions", ok: false, why: "Usually one hash is applied to labels like server#1, server#2; the point is many positions, not avoiding collisions." },
            { t: "You need around 10,000 virtual nodes per server before load evens out", ok: false, why: "A few hundred already gets within a few percent; 10,000 mostly bloats metadata." },
          ],
        },
        {
          id: "ch.vnodes-tradeoff",
          q: "With virtual nodes, what happens to a leaving server's load, and what do vnodes cost?",
          a: "A leaving server's load spreads across many other servers instead of all landing on one neighbour. The cost is more ring metadata to store and a binary search over more points per lookup, which is still cheap.",
          points: ["Departing load spreads across many nodes", "More metadata", "Lookup over more points, still cheap"],
          options: [
            { t: "Its load spreads over many servers; the cost is more ring metadata to search", ok: true },
            { t: "Its load all goes to the next server; the cost is extra hashing on every write", ok: false, why: "That is the basic ring; with vnodes each slice goes to a different neighbour." },
            { t: "Its load spreads over many servers; the cost is that every key must move", ok: false, why: "Only the departing server's keys move, same as on the basic ring." },
            { t: "Its load waits for a replacement to join; the cost is a short outage", ok: false, why: "Keys are reassigned to the next owners immediately, with no waiting." },
            { t: "Its load spreads over many servers; the cost is that lookups become linear scans", ok: false, why: "Lookups stay a binary search over sorted positions." },
          ],
        },
      ],
    },
    "finding-affected-keys": {
      attempt: "A new server S is placed on the ring. Which keys need to move, and to where?",
      attemptOptions: [
        { t: "Keys between S and the previous server counter-clockwise; they move to S", ok: true, why: "Those keys used to walk past S's spot; now S is the first server they meet." },
        { t: "Keys between S and the next server clockwise; that server hands them over to S", ok: false, why: "Those keys walk clockwise and still reach the next server, not S." },
        { t: "An equal slice of keys from every existing server", ok: false, why: "Only S's clockwise neighbour gives up keys; the others are untouched." },
        { t: "Every key is rehashed, though most land where they were before", ok: false, why: "Ownership depends only on positions, so other keys need no rehashing." },
      ],
      recall: [
        {
          id: "ch.affected",
          q: "Server S is added to the ring. Which keys change owner?",
          a: "Adding S: the keys from S counter-clockwise back to the previous server move onto S. Removing S: that same range moves to the next server clockwise. No other keys change owner.",
          points: ["Range is from S back to the previous server", "Add: those keys move to S", "Remove: they go to the next server clockwise"],
          options: [
            { t: "Keys from S counter-clockwise back to the previous server, which move onto S", ok: true },
            { t: "Keys from S clockwise up to the next server, which that server hands over to S", ok: false, why: "Those still belong to the next server; S takes the range behind it." },
            { t: "About 1/N of keys, picked from all over the ring", ok: false, why: "The moved keys form one contiguous range per ring point, not a random sample." },
            { t: "Keys on both sides of S, split with its two neighbours", ok: false, why: "Only the counter-clockwise range moves; the clockwise neighbour is untouched." },
          ],
        },
      ],
    },
    "where-it-s-used": {
      attempt: "Your WebSocket servers autoscale and each user's connection must land on the server that holds their state. Which mappings keep a scale event from disturbing most users? (select all that apply)",
      attemptOptions: [
        { t: "A hash ring with many virtual nodes per server", ok: true, why: "Adding or removing a server moves only a small slice of users." },
        { t: "Rendezvous hashing: each user goes to the server with the highest hash of user plus server", ok: true, why: "Losing a server only moves the users who had picked it." },
        { t: "hash(userId) % number of servers", ok: false, why: "Every scale event changes N and reshuffles nearly everyone." },
        { t: "Round-robin each new connection across the current servers", ok: false, why: "A reconnect can land anywhere, away from the server holding that user's state." },
      ],
      recall: [
        {
          id: "ch.when-to-use",
          q: "Which situations call for consistent hashing instead of % N? (select all that apply)",
          a: "Whenever you route by key to a pool that changes size, such as cache nodes, worker shards, WebSocket servers or tenant-to-database maps. Use a ring with virtual nodes or rendezvous hashing. Dynamo-style stores, Cassandra, Discord, Akamai, Maglev and most distributed caches rely on it.",
          points: ["Key-based routing to a changing pool", "Ring with vnodes or rendezvous hashing", "Dynamo, Cassandra, Discord, Akamai, Maglev, distributed caches"],
          options: [
            { t: "Routing keys to cache nodes that get added and removed", ok: true },
            { t: "Pinning users to autoscaling WebSocket servers that hold their state", ok: true },
            { t: "Partitioning data in Dynamo-style stores such as Cassandra", ok: true },
            { t: "Spreading stateless HTTP requests over identical web servers", ok: false, why: "With no per-key state any server works, so round robin or least connections is simpler." },
            { t: "Sharding a fixed pool whose size will never change", ok: false, why: "If N never changes, modulo is even and simpler; the ring pays off when the pool changes." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
