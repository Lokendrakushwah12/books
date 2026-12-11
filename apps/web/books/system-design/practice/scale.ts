import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "split-the-database-out": {
      attempt: "Your app runs web code, database and cache on one server and it is starting to struggle. Before reading: list the different ways a single box can fail you, and say what the very first piece you would move off it is, and why.",
      recall: [
        {
          id: "sc.four-pressures",
          q: "Name the four pressures that push a design beyond a single server, and the kind of fix each one calls for.",
          a: "Load (CPU or memory runs out), availability (the box dies), latency (the box is far from users) and data size (disk or write rate fills up). Each scaling move answers exactly one of these, and each one adds a cost.",
          points: ["Load: out of CPU or memory", "Availability: the single box dies", "Latency: far from the user", "Data size: disk or write rate full"],
        },
        {
          id: "sc.which-db",
          q: "A teammate wants to start a new product on a NoSQL store because \"Postgres might not scale\". How do you respond?",
          a: "Default to a relational database; it gives transactions, joins, ad-hoc queries and decades of tooling. Move to a non-relational store only when you can name the concrete limit you hit, such as write throughput, data size or a sub-millisecond latency need. A vague worry about scale is not a limit.",
          points: ["Relational is the default", "Switch only for a named limit: writes, size, latency", "NoSQL fits huge scale, no joins, unstructured data"],
        },
      ],
    },
    "vertical-vs-horizontal-scaling": {
      attempt: "Your database server is at 90% CPU. You could buy a machine four times bigger or add three more machines. What does each option cost you now, and what does each leave you exposed to later?",
      recall: [
        {
          id: "sc.up-vs-out",
          q: "When would you choose to scale up rather than scale out, and what are you giving up?",
          a: "Scale up while it is cheap and still has headroom, because it needs no code change and brings no distributed bugs. You give up redundancy (one machine is still a single point of failure) and you will eventually hit a hard ceiling where the top tier is expensive or nonexistent.",
          points: ["Up: simple, no code change", "Up: hard ceiling and single point of failure", "Out: no ceiling and redundancy, but needs load balancing and stateless design"],
        },
      ],
    },
    "load-balancer": {
      attempt: "You now have two web servers. How do users reach them, and what should happen when one of them crashes in the middle of the day?",
      recall: [
        {
          id: "sc.lb-benefits",
          q: "What does putting a load balancer in front of the web servers buy you?",
          a: "Users hit one public address and the servers sit privately behind it. A dead server is simply skipped, more servers can be added to the pool as traffic grows, and since nobody talks to a server directly you can swap servers freely.",
          points: ["One public IP, servers on private IPs", "Failover when a server dies", "Add capacity by adding servers to the pool"],
        },
      ],
    },
    "database-replication": {
      attempt: "Your app does 50 reads for every write and the database is overloaded. How could extra database machines help, and what new bug might users report afterwards?",
      recall: [
        {
          id: "sc.replication",
          q: "Explain primary-replica replication and what happens when each kind of node fails.",
          a: "One primary takes every write and several replicas copy it and serve reads, so read capacity grows with replica count. If a replica dies its reads go elsewhere; if the primary dies a replica is promoted, and because it may be slightly behind, a re-sync or recovery step fills the gap.",
          points: ["Primary takes writes, replicas serve reads", "Read-heavy workloads gain the most", "Replica loss: reroute reads", "Primary loss: promote a replica that may lag"],
        },
        {
          id: "sc.read-your-writes",
          q: "A user saves their profile, refreshes, and sees the old value. What is likely happening and how do you fix it?",
          a: "Replication lag: the read went to a replica that had not yet received the write. Use read-your-own-writes, sending that user's reads to the primary for a short time after they write, or reading that one query from the primary.",
          points: ["Cause is replication lag", "Route the writer's reads to the primary briefly", "Writes still bottleneck on one primary"],
        },
      ],
    },
    "cache": {
      attempt: "Your product page runs an expensive database query on every view, but the product data changes a few times a day. Design a way to avoid most of those queries, and list what could go wrong with it.",
      recall: [
        {
          id: "sc.cache-aside",
          q: "Walk through the cache-aside read path, and say what you do on a write.",
          a: "Check the cache; on a hit return it. On a miss read the database, store the result in the cache with a TTL, and return it. On a write, update the database and delete the cache key, accepting a short window of staleness because the two updates are not atomic.",
          points: ["Hit returns from cache", "Miss reads DB then fills the cache", "Set a TTL", "Invalidate the key on write; brief staleness is accepted"],
        },
        {
          id: "sc.cache-rules",
          q: "What should you consider when deciding what to cache and how to run the cache?",
          a: "Cache data that is read often and changes rarely, and never treat the cache as the only copy. Pick a TTL that balances DB load against staleness, run several cache nodes with spare memory so one isn't a single point of failure, and choose an eviction policy, usually LRU.",
          points: ["Read-heavy, rarely changing data", "Cache is volatile, not the source of truth", "TTL tradeoff: DB load vs staleness", "Multiple nodes; LRU eviction by default"],
        },
      ],
    },
    "cdn": {
      attempt: "Users in Australia complain that your images and JavaScript load slowly from your US servers. What would you do, and how would you ship a new version of a JS file without users getting the old one?",
      recall: [
        {
          id: "sc.cdn-how",
          q: "How does a CDN speed up static content, and what should you avoid putting on it?",
          a: "Edge servers near users cache static files; the first request in a region fetches from your origin and later ones get the nearby copy. You pay per byte, so rarely used assets are not worth putting there.",
          points: ["Edge servers close to users", "First request pulls from origin, rest served locally", "Cost is per byte; skip rarely used assets"],
        },
        {
          id: "sc.cdn-versioning",
          q: "How do you make sure users get a changed file from the CDN promptly, and what if the CDN itself fails?",
          a: "Put a version in the filename (like app.v42.js) so a new release is a new URL and no invalidation is needed; otherwise use short TTLs or the vendor's purge API. If the CDN is down, clients should fall back to fetching from the origin.",
          points: ["Versioned filenames avoid invalidation", "Short TTL or vendor purge as alternatives", "Fallback to origin on CDN failure"],
        },
      ],
    },
    "stateless-web-tier": {
      attempt: "Each web server keeps logged-in users' sessions in its own memory. What breaks when you autoscale from 3 servers to 10 and back down to 3?",
      recall: [
        {
          id: "sc.stateless",
          q: "Why must web servers be stateless to scale freely, and where does the state go?",
          a: "If a session lives in one server's memory, that user is tied to that server (sticky sessions), so adding or removing servers loses or strands sessions. Move session state into a shared store such as Redis, a database or a signed token, and then any server can handle any request.",
          points: ["Local sessions force sticky routing", "Scaling in or out breaks sessions", "Shared store or signed token for state", "Any server serves any request; autoscaling becomes easy"],
        },
      ],
    },
    "multiple-data-centers": {
      attempt: "You want to serve users from both Europe and the US, and survive one region going dark. What three problems will you have to solve?",
      recall: [
        {
          id: "sc.multi-dc",
          q: "What are the hard parts of running in multiple data centers?",
          a: "Routing users to the nearest healthy region (GeoDNS that knows health), keeping data in every region (usually asynchronous replication, so regions can briefly disagree), and deploying and testing so every region runs the same version, which needs automation.",
          points: ["GeoDNS routing with health awareness", "Async cross-region replication; brief disagreement", "Automated, consistent deploys across regions"],
        },
      ],
    },
    "message-queue": {
      attempt: "Users upload photos that need resizing, which takes a few seconds each. Traffic spikes at lunch. How would you keep uploads fast and avoid failures during the spike?",
      recall: [
        {
          id: "sc.queue-why",
          q: "What does putting a queue between a web server and workers buy you?",
          a: "The producer drops the job on the queue and responds immediately, while consumers process at their own pace. Spikes make the queue grow instead of requests failing, either side can fail or deploy independently, and you can scale producers and consumers separately by adding workers.",
          points: ["Producer doesn't wait", "Absorbs spikes", "Decouples failures and deploys", "Scale consumers by adding workers"],
        },
        {
          id: "sc.queue-cost",
          q: "What new work does a queue force on you?",
          a: "Results become asynchronous, so the caller can't get an instant answer. Jobs need retries, so handlers must be idempotent, and poison messages need a dead-letter path. The queue is also another system to run and monitor.",
          points: ["No instant result", "Retries require idempotency", "Dead-letter handling", "Another system to operate"],
        },
      ],
    },
    "logging-metrics-automation": {
      attempt: "You now run 40 servers and something is intermittently slow. How do you find out what is wrong without logging into each machine?",
      recall: [
        {
          id: "sc.observability",
          q: "What operational tooling do you need once you have more than a handful of servers?",
          a: "Logs collected in one central place, metrics at three levels (host such as CPU and disk, tier such as DB and cache performance, and business such as DAU and revenue), and automation: CI on every commit, automated tests and automated deploys.",
          points: ["Centralised logs", "Host, tier and business metrics", "CI, automated tests and deploys"],
        },
      ],
    },
    "sharding-the-database": {
      attempt: "Your single primary database can no longer keep up with writes, and replicas don't help. How would you split the data across several databases, and how would you decide which rows go where?",
      recall: [
        {
          id: "sc.shard-key",
          q: "What makes a good shard key?",
          a: "It spreads data and load evenly across shards, and it lets most queries be answered by a single shard. A key that clusters traffic creates hotspots; a key that scatters related data forces expensive cross-shard queries.",
          points: ["Even spread of data and traffic", "Most queries hit one shard", "Bad keys cause hotspots or cross-shard queries"],
        },
        {
          id: "sc.shard-problems",
          q: "What problems does sharding introduce, and how do you handle each?",
          a: "Resharding when a shard fills or data is uneven, which consistent hashing makes less painful. Hot keys such as a celebrity's posts, handled by giving them their own shard or splitting them. Cross-shard joins, avoided by denormalising so a query reads one shard.",
          points: ["Resharding; consistent hashing helps", "Celebrity hotspots: dedicated or split shards", "Joins: denormalise"],
        },
        {
          id: "sc.shard-last",
          q: "Why should sharding be one of the last moves you make, and what do you try first?",
          a: "It is effectively irreversible and touches every query. First try indexes, read replicas, caching, archiving cold rows, a bigger machine, and partitioning inside one database.",
          points: ["One-way door that touches every query", "Indexes, replicas, caching first", "Archive cold data, scale up, in-DB partitioning"],
        },
      ],
    },
    "the-checklist": {
      attempt: "Without looking back, list the moves you would expect a system to have made by the time it serves millions of users.",
      recall: [
        {
          id: "sc.checklist",
          q: "Reconstruct the checklist for a system scaled to millions of users, tying each item to the pressure it relieves.",
          a: "Stateless web tier and redundancy at every tier (load and availability), heavy caching and a CDN for static assets (load and latency), multiple data centers (availability and latency), sharding when one primary can't keep up (data size), separate services that scale independently, and monitoring plus automated deploys to operate it all.",
          points: ["Stateless web tier and redundancy everywhere", "Cache and CDN", "Multiple data centers", "Shard the data tier; split into services; monitor and automate"],
        },
      ],
    },
  },
} satisfies ChapterPractice
