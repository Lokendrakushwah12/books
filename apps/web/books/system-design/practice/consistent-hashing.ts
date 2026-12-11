import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "the-hash-ring": {
      attempt: "You spread cache keys over 4 servers using hash(key) % 4. A fifth server is added. Roughly what fraction of keys now map to a different server, and what happens to the database right after?",
      recall: [
        {
          id: "ch.modulo",
          q: "Why does hash(key) % N break down when servers are added or removed?",
          a: "Changing N changes the result for almost every key, so nearly all keys move. For a cache that means a sudden wave of misses hitting the database; for a datastore it means moving nearly all the data. Modulo spreads keys evenly but doesn't keep movement small.",
          points: ["Changing N remaps almost every key", "Cache: miss storm on the database", "Datastore: mass data movement", "Need even spread and minimal movement"],
        },
        {
          id: "ch.ring",
          q: "Explain how a hash ring assigns keys, and how many keys move when a server joins or leaves.",
          a: "Bend the hash output range into a circle, hash both servers and keys onto it, and give each key to the first server clockwise. A new server only takes keys between itself and the previous server; a removed server's keys go to the next one clockwise. On average only k/N keys move.",
          points: ["Servers and keys hashed onto one circle", "Key goes to first server clockwise", "Only the neighbouring range moves", "About k/N keys move"],
        },
      ],
    },
    "two-problems-with-the-basic-ring": {
      attempt: "You place 3 servers on a hash ring at random points. Why might one of them end up with far more keys than the others?",
      recall: [
        {
          id: "ch.basic-problems",
          q: "What two imbalances does a basic hash ring suffer from?",
          a: "With few servers the random gaps between them differ a lot, so one server can own a huge slice of the ring. And even with equal slices, real keys can cluster in one region of the ring, overloading whoever owns it.",
          points: ["Uneven partition sizes with few servers", "Keys themselves may cluster"],
        },
      ],
    },
    "virtual-nodes": {
      attempt: "Your hash ring gives one server half the keys. Without changing the hash function, how could you even out the load, and how would you give a bigger server a larger share?",
      recall: [
        {
          id: "ch.vnodes",
          q: "How do virtual nodes fix uneven load, and how do you weight servers by capacity?",
          a: "Each physical server is placed at many points on the ring (100 to 200 is typical), so its share is the sum of many small random slices and averages out to within a few percent. A more powerful server simply gets more virtual nodes.",
          points: ["Many ring positions per physical server", "Many small slices average out", "100 to 200 vnodes gives a few percent variance", "More vnodes for bigger servers"],
        },
        {
          id: "ch.vnodes-tradeoff",
          q: "What else do virtual nodes improve when a server leaves, and what do they cost?",
          a: "A leaving server's load spreads across many other servers instead of all landing on one neighbour. The cost is more ring metadata to store and a binary search over more points per lookup, which is still cheap.",
          points: ["Departing load spreads across many nodes", "More metadata", "Lookup over more points, still cheap"],
        },
      ],
    },
    "finding-affected-keys": {
      attempt: "A new server S is placed on the ring. Which exact keys need to move, and to where?",
      recall: [
        {
          id: "ch.affected",
          q: "Which keys are affected when server S is added, and when it is removed?",
          a: "Adding S: the keys from S counter-clockwise back to the previous server move onto S. Removing S: that same range moves to the next server clockwise. No other keys change owner.",
          points: ["Range is from S back to the previous server", "Add: those keys move to S", "Remove: they go to the next server clockwise"],
        },
      ],
    },
    "where-it-s-used": {
      attempt: "Your WebSocket servers autoscale and each user's connection must land on the server that holds their state. How would you map users to servers so a scale event disturbs as few users as possible?",
      recall: [
        {
          id: "ch.when-to-use",
          q: "When should you reach for consistent hashing instead of % N? Give examples of systems that use it.",
          a: "Whenever you route by key to a pool that changes size, such as cache nodes, worker shards, WebSocket servers or tenant-to-database maps. Use a ring with virtual nodes or rendezvous hashing. Dynamo-style stores, Cassandra, Discord, Akamai, Maglev and most distributed caches rely on it.",
          points: ["Key-based routing to a changing pool", "Ring with vnodes or rendezvous hashing", "Dynamo, Cassandra, Discord, Akamai, Maglev, distributed caches"],
        },
      ],
    },
  },
} satisfies ChapterPractice
