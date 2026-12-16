import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "a-request-end-to-end": {
      attempt: "You type example.com into a browser. What has to happen before your request can reach the server?",
      attemptOptions: [
        { t: "Nothing: the browser sends the name and the internet routes by name", ok: false, why: "Machines find each other by IP address; the name has to be translated first." },
        { t: "A DNS lookup turns the name into an IP address first", ok: true, why: "DNS is the phone book: name in, address out, cached for a while." },
        { t: "The server sends its API", ok: false, why: "The client starts the exchange; the server only answers requests." },
        { t: "The browser downloads the site's database to look up the page", ok: false, why: "The database stays behind the server; the browser only talks to the server." },
      ],
      recall: [
        {
          id: "sd.pre.request-parts",
          q: "Which statements about an HTTP request and response are true? (select all that apply)",
          a: "A request has a method such as GET or POST, a path, headers and sometimes a body. The response has a status code such as 200, 404 or 500 and usually a body, often JSON.",
          points: ["Method and path", "Status code back", "Body often JSON"],
          options: [
            { t: "GET usually reads data; POST usually creates it", ok: true },
            { t: "A 404 status means the thing asked for wasn't found", ok: true },
            { t: "A 500 status means the client made a typo in the URL", ok: false, why: "5xx codes mean the server failed; client mistakes are 4xx." },
            { t: "The response body must be HTML; APIs can't return data", ok: false, why: "Most APIs return JSON data, not pages." },
          ],
        },
        {
          id: "sd.pre.api",
          q: "What is a server's API?",
          a: "The set of requests it accepts and what each one returns. Clients only see the API, not the code or database behind it.",
          points: ["The requests a server accepts", "What each returns"],
          options: [
            { t: "The physical machine the server program runs on", ok: false, why: "That's the host; the API is the interface the program offers." },
            { t: "The set of requests it accepts, and what each returns", ok: true },
            { t: "The address that DNS hands back when a client looks up the server's name", ok: false, why: "That's the IP address." },
            { t: "A copy of the database kept on the client", ok: false, why: "Clients don't hold the server's data; they ask for it through the API." },
          ],
        },
      ],
    },
    "where-data-lives": {
      attempt: "A server keeps its data only in memory (RAM) and the machine reboots. What happens to the data?",
      attemptOptions: [
        { t: "It's safe: RAM is written to disk automatically on every change", ok: false, why: "Nothing writes RAM to disk unless a program does it." },
        { t: "It's gone, unless it was also stored somewhere durable", ok: true, why: "Memory is wiped on restart; durable storage (disk, a database, a replica) is what survives." },
        { t: "It's safe, just slower", ok: false, why: "There is nothing left to read; the data itself is lost." },
        { t: "It moves to the client's browser until the server comes back", ok: false, why: "Clients don't hold a server's data." },
      ],
      recall: [
        {
          id: "sd.pre.index",
          q: "What does a database index do?",
          a: "It's a sorted structure kept beside a table, so the database can jump to the matching rows instead of scanning every row. It speeds reads at the cost of extra storage and slower writes.",
          points: ["Sorted lookup structure", "Avoids scanning every row"],
          options: [
            { t: "Lets the database jump to matching rows instead of scanning all", ok: true },
            { t: "Keeps a copy of the table on another machine in case of failure", ok: false, why: "That's a replica." },
            { t: "Holds recent query results in memory for fast repeats", ok: false, why: "That's a cache." },
            { t: "Splits the table across several machines by key, so each holds part of it", ok: false, why: "That's sharding." },
          ],
        },
        {
          id: "sd.pre.cache-replica",
          q: "Which pairings are right? (select all that apply)",
          a: "A cache is a copy of hot data in memory, in front of a slower store. A replica is a full copy on another machine, so one failure doesn't lose the data. A relational database stores tables and supports joins and transactions.",
          points: ["Cache: fast copy in memory", "Replica: copy on another machine", "Relational: tables, joins, transactions"],
          options: [
            { t: "Cache: frequently read data kept in memory in front of a slow store", ok: true },
            { t: "Replica: a copy of the data on another machine", ok: true },
            { t: "Relational database: tables with joins and transactions", ok: true },
            { t: "Cache: the only copy of important data", ok: false, why: "Caches are volatile; never the only copy." },
            { t: "Replica: a faster disk on the same machine", ok: false, why: "A replica is on another machine, so one failure doesn't take every copy." },
          ],
        },
      ],
    },
    "how-we-measure-a-system": {
      attempt: "You add a second identical server behind a load balancer. What most likely changes?",
      attemptOptions: [
        { t: "Each request finishes about twice as fast", ok: false, why: "One request still runs on one server at the same speed. Latency barely moves." },
        { t: "It can handle about twice the requests per second", ok: true, why: "More machines raise throughput; they rarely make a single request faster." },
        { t: "Both latency and throughput halve, since the servers now share one network", ok: false, why: "Throughput goes up, not down." },
        { t: "Nothing, unless the database is also doubled", ok: false, why: "If the servers were the bottleneck, throughput rises even with one database." },
      ],
      recall: [
        {
          id: "sd.pre.latency-throughput",
          q: "Which statements are true? (select all that apply)",
          a: "Latency is how long one request takes. Throughput is how many requests are handled per second (QPS here). Horizontal scaling mostly raises throughput, not single-request speed.",
          points: ["Latency: time per request", "Throughput: requests per second", "Adding machines raises throughput"],
          options: [
            { t: "Latency is how long one request takes", ok: true },
            { t: "QPS measures throughput: requests per second", ok: true },
            { t: "Adding servers mainly makes each request faster", ok: false, why: "It mainly raises how many requests you can handle." },
            { t: "Latency and throughput are two names for one number", ok: false, why: "A highway can carry many cars an hour while each trip still takes forty minutes." },
          ],
        },
        {
          id: "sd.pre.scaling",
          q: "What's the difference between vertical and horizontal scaling?",
          a: "Vertical: a bigger machine; simple, but with a ceiling and still one machine. Horizontal: more machines sharing the work; no ceiling, but they must coordinate.",
          points: ["Vertical: bigger machine, has a ceiling", "Horizontal: more machines, needs coordination"],
          options: [
            { t: "Vertical adds machines; horizontal makes one machine bigger", ok: false, why: "It's the other way round." },
            { t: "Vertical is a bigger machine; horizontal is more machines", ok: true },
            { t: "Vertical scales reads; horizontal scales writes", ok: false, why: "Both can help either; the difference is one bigger box versus many." },
            { t: "They're the same; the words describe diagram direction", ok: false, why: "They're different strategies with different limits." },
          ],
        },
      ],
    },
    "hashing-and-spreading-work": {
      attempt: "Keys go to server `hash(key) mod 4`. You add a fifth server and switch to `mod 5`. Roughly what share of keys now map to a different server?",
      attemptOptions: [
        { t: "About a fifth, since the new server takes its share", ok: false, why: "That's what consistent hashing achieves. Plain mod N moves far more." },
        { t: "Most of them, because the remainder changes for most keys", ok: true, why: "Changing N changes `hash mod N` for most keys, about 80% going from 4 to 5." },
        { t: "None: a hash always gives the same number for the same key", ok: false, why: "The hash is the same, but the server is hash mod N, and N changed." },
        { t: "Exactly half, because one server is added to four", ok: false, why: "There's no reason for a half; for 4 → 5 about four in five keys move." },
      ],
      recall: [
        {
          id: "sd.pre.hash-props",
          q: "Which properties make a hash function useful for picking a server? (select all that apply)",
          a: "It's deterministic (the same key always gives the same number, so every server agrees), it spreads similar keys evenly, and it's fast.",
          points: ["Deterministic", "Spreads keys evenly", "Fast"],
          options: [
            { t: "The same input always gives the same output", ok: true },
            { t: "Similar inputs give unrelated outputs, so keys spread evenly", ok: true },
            { t: "It's cheap to compute", ok: true },
            { t: "It can be reversed to recover the key", ok: false, why: "Reversibility isn't needed, and good hashes don't offer it." },
            { t: "Its output is always sorted by key", ok: false, why: "Spreading keys out is the point; sorting would defeat it." },
          ],
        },
        {
          id: "sd.pre.shard",
          q: "What is sharding?",
          a: "Splitting data across machines so each holds one piece (a shard), usually choosing the machine by hashing the key.",
          points: ["Split data across machines", "Each piece is a shard", "Usually chosen by hashing the key"],
          options: [
            { t: "Keeping full copies of the data on several machines", ok: false, why: "That's replication." },
            { t: "Splitting the data so each machine holds one piece", ok: true },
            { t: "Compressing data so it fits on a single disk", ok: false, why: "Compression shrinks data; sharding spreads it." },
            { t: "Deleting old data to keep the database small", ok: false, why: "That's retention, not sharding." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
