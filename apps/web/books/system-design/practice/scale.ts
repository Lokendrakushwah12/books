import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "split-the-database-out": {
      attempt: "Your app runs web code, database and cache on one server and it is starting to struggle. What is the usual first piece to move onto its own machine?",
      attemptOptions: [
        { t: "The database", ok: true, why: "It holds the state, so separating it lets the cheap web tier and the precious data tier scale on their own." },
        { t: "The static images and scripts", ok: false, why: "That helps a little, but the key split is stateful data versus stateless code." },
        { t: "Nothing yet; switch to a NoSQL database first", ok: false, why: "Relational is the default; switch only when you can name the limit you hit." },
        { t: "Break the app into many microservices", ok: false, why: "A big rewrite that still leaves the data and code fighting over one box." },
      ],
      recall: [
        {
          id: "sc.four-pressures",
          q: "Which of these are among the four pressures that push a design beyond a single server? (select all that apply)",
          a: "Load (CPU or memory runs out), availability (the box dies), latency (the box is far from users) and data size (disk or write rate fills up). Each scaling move answers exactly one of these, and each one adds a cost.",
          points: ["Load: out of CPU or memory", "Availability: the single box dies", "Latency: far from the user", "Data size: disk or write rate full"],
          options: [
            { t: "Load: the machine runs out of CPU or memory", ok: true },
            { t: "Availability: when the one box dies, everything is down", ok: true },
            { t: "Latency: the box sits far away from many of its users", ok: true },
            { t: "Data size: the disk or the write rate fills up", ok: true },
            { t: "Code size: the codebase grows too large to deploy as one unit", ok: false, why: "That is an organisational pressure toward services, not a reason one server can't carry the system." },
            { t: "Security: a single server can't be protected with a firewall", ok: false, why: "One server can be secured fine; security isn't what forces scaling out." },
          ],
        },
        {
          id: "sc.which-db",
          q: "A teammate wants to start a new product on a NoSQL store because \"Postgres might not scale\". What is the best response?",
          a: "Default to a relational database; it gives transactions, joins, ad-hoc queries and decades of tooling. Move to a non-relational store only when you can name the concrete limit you hit, such as write throughput, data size or a sub-millisecond latency need. A vague worry about scale is not a limit.",
          points: ["Relational is the default", "Switch only for a named limit: writes, size, latency", "NoSQL fits huge scale, no joins, unstructured data"],
          options: [
            { t: "Start relational and switch only when you can name a concrete limit like write throughput, data size or latency", ok: true, why: "Relational gives transactions, joins, ad-hoc queries and mature tooling for free." },
            { t: "Agree, since NoSQL scales horizontally and migrating later is painful", ok: false, why: "A vague worry isn't a limit; you give up joins and transactions for scale you may never need." },
            { t: "Use both from day one, writing every record to Postgres and to NoSQL", ok: false, why: "Dual writes add consistency bugs and operational cost with no named need behind them." },
            { t: "Pick NoSQL because schemaless data is always faster to develop against", ok: false, why: "Skipping a schema moves validation into app code and makes ad-hoc queries harder." },
          ],
        },
      ],
    },
    "vertical-vs-horizontal-scaling": {
      attempt: "Your database server is at 90% CPU. You could buy a machine four times bigger or add three more machines. Which statements are true? (select all that apply)",
      attemptOptions: [
        { t: "The bigger machine needs no code changes", ok: true, why: "Scaling up is just more CPU and memory under the same software." },
        { t: "The bigger machine is still one point of failure with a hard ceiling", ok: true, why: "There is a largest box you can buy, and it can still die." },
        { t: "More machines need something to spread traffic and manage shared state", ok: true, why: "Scaling out brings load balancing and distributed problems with it." },
        { t: "More machines remove failure risk entirely", ok: false, why: "They survive single failures but add network partitions and distributed bugs." },
        { t: "The bigger machine can keep scaling as far as you need", ok: false, why: "Hardware tops out, and the top tier is very expensive." },
      ],
      recall: [
        {
          id: "sc.up-vs-out",
          q: "When is scaling up the better choice, and what do you give up by doing it?",
          a: "Scale up while it is cheap and still has headroom, because it needs no code change and brings no distributed bugs. You give up redundancy (one machine is still a single point of failure) and you will eventually hit a hard ceiling where the top tier is expensive or nonexistent.",
          points: ["Up: simple, no code change", "Up: hard ceiling and single point of failure", "Out: no ceiling and redundancy, but needs load balancing and stateless design"],
          options: [
            { t: "While a bigger box is cheap and has headroom; you give up redundancy and eventually hit a hard ceiling", ok: true, why: "Scaling out removes the ceiling and adds redundancy, at the price of load balancing and stateless design." },
            { t: "When you need redundancy; you give up simplicity because the code must change", ok: false, why: "That is reversed: scaling up needs no code change and gives no redundancy." },
            { t: "When traffic is unpredictable; you give up the ability to scale back down", ok: false, why: "Unpredictable traffic favours scaling out with autoscaling, which a single big box can't do." },
            { t: "Only for stateless services; you give up nothing because hardware keeps getting bigger", ok: false, why: "There is always a top tier, and one machine stays a single point of failure." },
          ],
        },
      ],
    },
    "load-balancer": {
      attempt: "You now have two web servers. How should users reach them so one can crash without an outage?",
      attemptOptions: [
        { t: "Through one public address on a load balancer that forwards to servers on private addresses", ok: true, why: "It stops sending traffic to a dead server, and users never see the change." },
        { t: "List both server addresses in DNS and let clients pick one", ok: false, why: "Clients cache addresses and keep hitting the dead server." },
        { t: "Send everything to server A, which forwards overflow to server B", ok: false, why: "A is still the single way in; if it dies, so does the site." },
        { t: "Assign each user to a fixed server when they sign up", ok: false, why: "A crash takes all of that server's users down with it." },
      ],
      recall: [
        {
          id: "sc.lb-benefits",
          q: "What does putting a load balancer in front of the web servers mainly buy you?",
          a: "Users hit one public address and the servers sit privately behind it. A dead server is simply skipped, more servers can be added to the pool as traffic grows, and since nobody talks to a server directly you can swap servers freely.",
          points: ["One public IP, servers on private IPs", "Failover when a server dies", "Add capacity by adding servers to the pool"],
          options: [
            { t: "One public address, failover past dead servers, and capacity added by growing the pool", ok: true, why: "Servers sit on private addresses, so they can be swapped freely." },
            { t: "Faster individual requests, because the balancer caches responses", ok: false, why: "Caching is a separate layer; the balancer's job is distribution and failover." },
            { t: "Shared session state across servers, so the web tier becomes stateless", ok: false, why: "Statelessness comes from moving sessions to a shared store; a balancer alone doesn't do it." },
            { t: "Protection against database overload, since it limits queries per server", ok: false, why: "A web-tier balancer doesn't control database load; replicas, caching or limits do." },
          ],
        },
      ],
    },
    "database-replication": {
      attempt: "Your app does 50 reads for every write and the database is overloaded. You add read replicas that copy from the main database. Which are true afterwards? (select all that apply)",
      attemptOptions: [
        { t: "Read capacity grows with each replica you add", ok: true, why: "Reads spread across copies, and reads are most of the load." },
        { t: "A user may not see a change they just saved", ok: true, why: "Replicas lag the primary, so a read right after a write can be stale." },
        { t: "Write capacity grows with each replica too", ok: false, why: "Every write still goes through the one primary." },
        { t: "Every replica always holds exactly the same data as the primary", ok: false, why: "Copying takes time, so replicas are briefly behind." },
      ],
      recall: [
        {
          id: "sc.replication",
          q: "Which statements about primary-replica replication and node failures are true? (select all that apply)",
          a: "One primary takes every write and several replicas copy it and serve reads, so read capacity grows with replica count. If a replica dies its reads go elsewhere; if the primary dies a replica is promoted, and because it may be slightly behind, a re-sync or recovery step fills the gap.",
          points: ["Primary takes writes, replicas serve reads", "Read-heavy workloads gain the most", "Replica loss: reroute reads", "Primary loss: promote a replica that may lag"],
          options: [
            { t: "The primary takes all writes, and replicas copy it and serve reads", ok: true },
            { t: "Read-heavy workloads gain the most, since read capacity grows with replicas", ok: true },
            { t: "If a replica dies, its reads are sent to other nodes", ok: true },
            { t: "If the primary dies, a replica is promoted and may need to catch up on writes it missed", ok: true },
            { t: "Adding replicas raises write capacity, since writes are spread across them", ok: false, why: "Every write still goes through the one primary; replicas only add read capacity." },
            { t: "A promoted replica is always fully up to date, so no recovery is needed", ok: false, why: "Replication is usually async, so the new primary may be missing the latest writes." },
          ],
        },
        {
          id: "sc.read-your-writes",
          q: "A user saves their profile, refreshes, and sees the old value. What is the likely cause and fix?",
          a: "Replication lag: the read went to a replica that had not yet received the write. Use read-your-own-writes, sending that user's reads to the primary for a short time after they write, or reading that one query from the primary.",
          points: ["Cause is replication lag", "Route the writer's reads to the primary briefly", "Writes still bottleneck on one primary"],
          options: [
            { t: "Replication lag; send that user's reads to the primary for a short time after they write", ok: true, why: "Writes still bottleneck on the one primary, so this only fixes the read side." },
            { t: "A stale browser cache; add cache-busting headers to the profile page", ok: false, why: "The server read the old value from a lagging replica; the browser isn't the source." },
            { t: "A lost write; make the save synchronous to every replica before responding", ok: false, why: "The write wasn't lost, just not replicated yet; fully synchronous replication slows every write." },
            { t: "Replication lag; add more replicas so each one has less to copy", ok: false, why: "More replicas don't shrink lag for a given replica and can add load on the primary." },
          ],
        },
      ],
    },
    "cache": {
      attempt: "Your product page runs an expensive query on every view, but the data changes only a few times a day. You add a cache. Which practices are sound? (select all that apply)",
      attemptOptions: [
        { t: "Check the cache first and fill it from the database on a miss", ok: true, why: "Repeat views are served from memory and only misses cost a query." },
        { t: "Delete the cached entry when the product is updated", ok: true, why: "The next read refills it with fresh data, with only a short stale window." },
        { t: "Give entries an expiry time", ok: true, why: "Stale or unused entries age out instead of living forever." },
        { t: "Treat the cache as the only copy so the database can be skipped", ok: false, why: "Caches are volatile; losing one must not lose data." },
        { t: "Use a one-month expiry since the data rarely changes", ok: false, why: "Without other invalidation, users could see old data for weeks." },
      ],
      recall: [
        {
          id: "sc.cache-aside",
          q: "In cache-aside, what happens on a read miss and on a write?",
          a: "Check the cache; on a hit return it. On a miss read the database, store the result in the cache with a TTL, and return it. On a write, update the database and delete the cache key, accepting a short window of staleness because the two updates are not atomic.",
          points: ["Hit returns from cache", "Miss reads DB then fills the cache", "Set a TTL", "Invalidate the key on write; brief staleness is accepted"],
          options: [
            { t: "Miss: read the database, store the result with a TTL, return it. Write: update the database, then delete the cache key", ok: true, why: "The two steps aren't atomic, so a short window of staleness is accepted." },
            { t: "Miss: return empty and let a background job fill the cache. Write: update the cache only", ok: false, why: "Writing only to the cache makes it the source of truth, and it is volatile." },
            { t: "Miss: read the database and return it without caching. Write: update both atomically", ok: false, why: "Not filling on a miss means the cache never warms, and the two stores can't be updated atomically." },
            { t: "Miss: read the database, cache with no TTL. Write: rely on LRU eviction to drop old values", ok: false, why: "Eviction is driven by memory pressure, not changes, so stale values can live indefinitely." },
          ],
        },
        {
          id: "sc.cache-rules",
          q: "Which are sound rules for deciding what to cache and how to run the cache? (select all that apply)",
          a: "Cache data that is read often and changes rarely, and never treat the cache as the only copy. Pick a TTL that balances DB load against staleness, run several cache nodes with spare memory so one isn't a single point of failure, and choose an eviction policy, usually LRU.",
          points: ["Read-heavy, rarely changing data", "Cache is volatile, not the source of truth", "TTL tradeoff: DB load vs staleness", "Multiple nodes; LRU eviction by default"],
          options: [
            { t: "Cache data that is read often and changes rarely", ok: true },
            { t: "Never let the cache hold the only copy of anything", ok: true },
            { t: "Choose a TTL that trades database load against staleness", ok: true },
            { t: "Run several cache nodes with spare memory, usually with LRU eviction", ok: true },
            { t: "Prefer caching data that changes on almost every request, since that is where the database works hardest", ok: false, why: "Data that changes constantly is invalidated before it is reused, so the hit rate is poor." },
            { t: "Use a very long TTL everywhere, since a stale value is better than any database load", ok: false, why: "Too long a TTL serves stale data; the TTL is a balance, not a maximum." },
          ],
        },
      ],
    },
    "cdn": {
      attempt: "Your images and JavaScript now sit on a CDN near users. What is the most reliable way to ship a new version of a JS file so nobody gets the old one?",
      attemptOptions: [
        { t: "Put a version in the file name, like app.v42.js, and point pages at the new name", ok: true, why: "A new name is a new cache entry, so no edge can serve the old file for it." },
        { t: "Ask the CDN to purge the file after each deploy", ok: false, why: "Purges take time to reach every edge and are easy to forget." },
        { t: "Set a very long expiry so the CDN fetches less often", ok: false, why: "That makes the old file stick around even longer." },
        { t: "Overwrite the file on your server and let the CDN notice", ok: false, why: "Edges keep serving their cached copy until it expires." },
      ],
      recall: [
        {
          id: "sc.cdn-how",
          q: "Which statements about how a CDN works and what to put on it are true? (select all that apply)",
          a: "Edge servers near users cache static files; the first request in a region fetches from your origin and later ones get the nearby copy. You pay per byte, so rarely used assets are not worth putting there.",
          points: ["Edge servers close to users", "First request pulls from origin, rest served locally", "Cost is per byte; skip rarely used assets"],
          options: [
            { t: "Edge servers close to users keep copies of static files", ok: true },
            { t: "The first request in a region pulls from your origin, and later ones get the nearby copy", ok: true },
            { t: "You pay per byte served, so rarely used assets may not be worth putting there", ok: true },
            { t: "The CDN pushes every file to every edge ahead of time, so even the first request is local", ok: false, why: "Most CDNs pull on demand, so the first request in a region goes to the origin." },
            { t: "Put personalised API responses on the CDN to cut latency for logged-in users", ok: false, why: "Per-user responses can't be shared across users, so edge caching gives little and risks leaking data." },
          ],
        },
        {
          id: "sc.cdn-versioning",
          q: "What is the best way to make sure users get a changed JS file from the CDN promptly?",
          a: "Put a version in the filename (like app.v42.js) so a new release is a new URL and no invalidation is needed; otherwise use short TTLs or the vendor's purge API. If the CDN is down, clients should fall back to fetching from the origin.",
          points: ["Versioned filenames avoid invalidation", "Short TTL or vendor purge as alternatives", "Fallback to origin on CDN failure"],
          options: [
            { t: "Put a version in the filename, like app.v42.js, so each release is a new URL", ok: true, why: "Short TTLs or a purge API also work; and if the CDN fails, clients should fall back to the origin." },
            { t: "Keep the same filename and set a very long TTL so edges rarely refetch", ok: false, why: "A long TTL on an unchanged URL is exactly what keeps users on the old file." },
            { t: "Ask users to clear their browser cache after each release", ok: false, why: "Most users never will, and the edge copy would still be stale anyway." },
            { t: "Serve JS from the origin only, and use the CDN for images", ok: false, why: "That throws away the latency win for JS; versioned filenames solve freshness without it." },
          ],
        },
      ],
    },
    "stateless-web-tier": {
      attempt: "Each web server keeps logged-in users' sessions in its own memory. What goes wrong when you autoscale from 3 servers to 10 and back to 3?",
      attemptOptions: [
        { t: "Users get bounced or logged out, because their session lives only on one server", ok: true, why: "New servers don't have it, and removed servers take it with them." },
        { t: "Sessions get copied to every server and waste memory", ok: false, why: "In-memory sessions aren't shared at all; that is the problem." },
        { t: "Nothing, as long as the load balancer uses round robin", ok: false, why: "Round robin sends users to servers that don't hold their session." },
        { t: "The database gets overloaded with session writes", ok: false, why: "The sessions never reach the database in this setup." },
      ],
      recall: [
        {
          id: "sc.stateless",
          q: "Web servers keep sessions in local memory and you want to autoscale freely. What is the best fix?",
          a: "If a session lives in one server's memory, that user is tied to that server (sticky sessions), so adding or removing servers loses or strands sessions. Move session state into a shared store such as Redis, a database or a signed token, and then any server can handle any request.",
          points: ["Local sessions force sticky routing", "Scaling in or out breaks sessions", "Shared store or signed token for state", "Any server serves any request; autoscaling becomes easy"],
          options: [
            { t: "Move sessions to a shared store or a signed token, so any server can handle any request", ok: true, why: "Local sessions force sticky routing, and scaling in or out strands or loses them." },
            { t: "Turn on sticky sessions at the load balancer so each user stays on one server", ok: false, why: "Sticky routing is the problem; scaling in still drops sessions on removed servers." },
            { t: "Replicate each server's session memory to every other server", ok: false, why: "All-to-all copying grows with server count and is a fragile shared store in disguise." },
            { t: "Never scale in, only out, so no server holding sessions is ever removed", ok: false, why: "That gives up cost savings and still loses sessions when a server crashes." },
          ],
        },
      ],
    },
    "multiple-data-centers": {
      attempt: "You want to serve users from both Europe and the US, and survive one region going dark. Which problems must you solve? (select all that apply)",
      attemptOptions: [
        { t: "Route each user to a nearby, healthy region", ok: true, why: "Location and health aware DNS sends traffic away from a dead region." },
        { t: "Keep data in sync across regions, which may briefly disagree", ok: true, why: "Replication between regions is usually asynchronous." },
        { t: "Ship the same version to every region", ok: true, why: "Regions that drift apart behave differently when traffic shifts." },
        { t: "Make every write wait until both regions have stored it", ok: false, why: "That adds a cross-ocean round trip to every write; async replication is the norm." },
        { t: "Buy much bigger machines in each region", ok: false, why: "Bigger boxes don't help with routing, sync or a whole region failing." },
      ],
      recall: [
        {
          id: "sc.multi-dc",
          q: "Which are hard parts of running in multiple data centers? (select all that apply)",
          a: "Routing users to the nearest healthy region (GeoDNS that knows health), keeping data in every region (usually asynchronous replication, so regions can briefly disagree), and deploying and testing so every region runs the same version, which needs automation.",
          points: ["GeoDNS routing with health awareness", "Async cross-region replication; brief disagreement", "Automated, consistent deploys across regions"],
          options: [
            { t: "Routing each user to the nearest healthy region, for example with health-aware GeoDNS", ok: true },
            { t: "Keeping data in every region, usually with async replication that lets regions briefly disagree", ok: true },
            { t: "Deploying and testing so every region runs the same version, which needs automation", ok: true },
            { t: "Keeping regions in sync with synchronous replication, which adds no noticeable latency", ok: false, why: "Synchronous cross-region writes pay a round trip of about 150 ms each, so most systems use async." },
            { t: "Sharing one session server across regions so users can switch regions freely", ok: false, why: "A single shared server reintroduces a cross-region hop and a single point of failure." },
          ],
        },
      ],
    },
    "message-queue": {
      attempt: "Users upload photos that take a few seconds each to resize, and traffic spikes at lunch. How do you keep uploads fast?",
      attemptOptions: [
        { t: "Put a resize job on a queue, reply right away, and let workers process jobs", ok: true, why: "The upload returns at once, and the queue grows during spikes instead of requests failing." },
        { t: "Resize inside the request, and add web servers before lunch", ok: false, why: "Each upload still waits seconds, and you must guess the spike." },
        { t: "Start a background thread on the web server for each upload", ok: false, why: "Work is lost if the server dies, and a spike still swamps that box." },
        { t: "Raise the request timeout so slow uploads don't fail", ok: false, why: "Users still wait, and held connections make the spike worse." },
      ],
      recall: [
        {
          id: "sc.queue-why",
          q: "Which are benefits of putting a queue between a web server and workers? (select all that apply)",
          a: "The producer drops the job on the queue and responds immediately, while consumers process at their own pace. Spikes make the queue grow instead of requests failing, either side can fail or deploy independently, and you can scale producers and consumers separately by adding workers.",
          points: ["Producer doesn't wait", "Absorbs spikes", "Decouples failures and deploys", "Scale consumers by adding workers"],
          options: [
            { t: "The web server hands off the job and responds without waiting for it to finish", ok: true },
            { t: "Traffic spikes make the queue longer instead of making requests fail", ok: true },
            { t: "Producers and consumers can fail, deploy and scale independently", ok: true },
            { t: "Each job finishes sooner, because the queue processes it faster than the web server would", ok: false, why: "A queue adds wait time; it improves responsiveness and resilience, not per-job speed." },
            { t: "Handlers no longer need to be idempotent, since the queue delivers each job exactly once", ok: false, why: "Most queues deliver at least once, so retries make idempotency more important, not less." },
          ],
        },
        {
          id: "sc.queue-cost",
          q: "Which new work does adding a queue force on you? (select all that apply)",
          a: "Results become asynchronous, so the caller can't get an instant answer. Jobs need retries, so handlers must be idempotent, and poison messages need a dead-letter path. The queue is also another system to run and monitor.",
          points: ["No instant result", "Retries require idempotency", "Dead-letter handling", "Another system to operate"],
          options: [
            { t: "The caller no longer gets the result right away, so you need another way to report it", ok: true },
            { t: "Retries mean handlers must be safe to run more than once", ok: true },
            { t: "Messages that keep failing need a dead-letter path", ok: true },
            { t: "The queue is one more system to run and monitor", ok: true },
            { t: "You must move the database behind the queue as well, so all writes go through it", ok: false, why: "A queue sits in front of slow work; other reads and writes can still talk to the database directly." },
          ],
        },
      ],
    },
    "logging-metrics-automation": {
      attempt: "You run 40 servers and something is intermittently slow. What do you need to find the cause? (select all that apply)",
      attemptOptions: [
        { t: "Logs from every server collected in one searchable place", ok: true, why: "You can search across all machines at once." },
        { t: "Metrics such as CPU, memory and per-tier latency over time", ok: true, why: "Graphs show where and when things slowed down." },
        { t: "SSH into each server and read its log", ok: false, why: "Too slow across 40 boxes, and you may miss the moment it happened." },
        { t: "Turn on verbose logging on every server and wait", ok: false, why: "More text scattered over 40 machines is still unsearchable." },
      ],
      recall: [
        {
          id: "sc.observability",
          q: "Which set of tooling do you need once you have more than a handful of servers?",
          a: "Logs collected in one central place, metrics at three levels (host such as CPU and disk, tier such as DB and cache performance, and business such as DAU and revenue), and automation: CI on every commit, automated tests and automated deploys.",
          points: ["Centralised logs", "Host, tier and business metrics", "CI, automated tests and deploys"],
          options: [
            { t: "Central logs, metrics at host, tier and business level, and CI with automated tests and deploys", ok: true },
            { t: "Detailed logs on each server's disk, plus SSH access for every engineer", ok: false, why: "Searching 40 machines one by one doesn't scale; logs need to be in one place." },
            { t: "Host metrics like CPU and disk only, since business numbers belong to analytics", ok: false, why: "Business metrics like DAU often show a problem that host metrics miss." },
            { t: "Central logs and dashboards, with deploys kept manual so a human checks each one", ok: false, why: "Manual deploys across many servers drift and break; automation keeps them consistent." },
          ],
        },
      ],
    },
    "sharding-the-database": {
      attempt: "Your single primary database can no longer keep up with writes. You split rows across several databases. What matters most in deciding which rows go where?",
      attemptOptions: [
        { t: "A key that spreads data evenly and keeps most queries on one database", ok: true, why: "Even spread avoids hot spots, and single-shard queries stay cheap." },
        { t: "Putting each table on its own database", ok: false, why: "The busiest table still lands on one machine." },
        { t: "Splitting by creation date so new rows go together", ok: false, why: "All new writes hit the newest shard, so it becomes the bottleneck." },
        { t: "Placing rows randomly", ok: false, why: "Data spreads evenly, but every lookup has to ask every shard." },
      ],
      recall: [
        {
          id: "sc.shard-key",
          q: "What makes a good shard key?",
          a: "It spreads data and load evenly across shards, and it lets most queries be answered by a single shard. A key that clusters traffic creates hotspots; a key that scatters related data forces expensive cross-shard queries.",
          points: ["Even spread of data and traffic", "Most queries hit one shard", "Bad keys cause hotspots or cross-shard queries"],
          options: [
            { t: "It spreads data and traffic evenly, and lets most queries be answered from one shard", ok: true, why: "Keys that cluster traffic make hotspots; keys that scatter related data force cross-shard queries." },
            { t: "It is a timestamp, so new data always lands on the newest shard", ok: false, why: "All current writes then hit one shard, which is a hotspot." },
            { t: "It is random per row, so data is perfectly even regardless of queries", ok: false, why: "Random keys scatter related rows, so most queries have to touch every shard." },
            { t: "It is the column with the fewest distinct values, so shards stay few and large", ok: false, why: "Low-cardinality keys can't spread load and leave some shards far bigger than others." },
          ],
        },
        {
          id: "sc.shard-problems",
          q: "Which are real sharding problems paired with a sensible way to handle them? (select all that apply)",
          a: "Resharding when a shard fills or data is uneven, which consistent hashing makes less painful. Hot keys such as a celebrity's posts, handled by giving them their own shard or splitting them. Cross-shard joins, avoided by denormalising so a query reads one shard.",
          points: ["Resharding; consistent hashing helps", "Celebrity hotspots: dedicated or split shards", "Joins: denormalise"],
          options: [
            { t: "Resharding when a shard fills up, made less painful with consistent hashing", ok: true },
            { t: "A celebrity's hot key overloading one shard, handled with a dedicated shard or by splitting it", ok: true },
            { t: "Cross-shard joins, avoided by denormalising so a query reads one shard", ok: true },
            { t: "Uneven shards, fixed by using modulo hashing so adding a shard moves almost no data", ok: false, why: "Plain modulo hashing moves most keys when the shard count changes; consistent hashing is what limits movement." },
            { t: "Cross-shard joins, handled by running a distributed join on every request as the default", ok: false, why: "Distributed joins are slow and fragile; denormalising so reads hit one shard is the usual fix." },
          ],
        },
        {
          id: "sc.shard-last",
          q: "Why should sharding be one of the last moves you make?",
          a: "It is effectively irreversible and touches every query. First try indexes, read replicas, caching, archiving cold rows, a bigger machine, and partitioning inside one database.",
          points: ["One-way door that touches every query", "Indexes, replicas, caching first", "Archive cold data, scale up, in-DB partitioning"],
          options: [
            { t: "It is close to irreversible and touches every query, so cheaper fixes like indexes, replicas and caching come first", ok: true, why: "Archiving cold rows, a bigger machine and in-database partitioning are also worth trying first." },
            { t: "It only helps reads, so it is wasted until reads become the bottleneck", ok: false, why: "Sharding is the move that spreads writes; replicas are the read-scaling tool." },
            { t: "It needs a NoSQL store, so it means migrating off your relational database", ok: false, why: "Relational databases can be sharded too; the cost is complexity, not a forced migration." },
            { t: "It always lowers availability, because one shard failing takes down all data", ok: false, why: "A shard failure affects only its slice of data; the issue is complexity and irreversibility." },
          ],
        },
      ],
    },
    "the-checklist": {
      attempt: "Which moves would you expect a system serving millions of users to have made? (select all that apply)",
      attemptOptions: [
        { t: "Web servers hold no session state of their own", ok: true, why: "Then any server can handle any request and scaling is easy." },
        { t: "Static files are served from a CDN", ok: true, why: "Nearby copies cut latency and take load off your servers." },
        { t: "Every tier has redundancy", ok: true, why: "No single box failing should take the system down." },
        { t: "Sticky sessions pin each user to one web server", ok: false, why: "That ties users to machines and makes scaling painful." },
        { t: "Everything runs on one very large server for simplicity", ok: false, why: "One box has a ceiling and is a single point of failure." },
      ],
      recall: [
        {
          id: "sc.checklist",
          q: "Which pairings of a scaling move and the pressure it relieves are right? (select all that apply)",
          a: "Stateless web tier and redundancy at every tier (load and availability), heavy caching and a CDN for static assets (load and latency), multiple data centers (availability and latency), sharding when one primary can't keep up (data size), separate services that scale independently, and monitoring plus automated deploys to operate it all.",
          points: ["Stateless web tier and redundancy everywhere", "Cache and CDN", "Multiple data centers", "Shard the data tier; split into services; monitor and automate"],
          options: [
            { t: "Stateless web tier and redundancy at every tier: load and availability", ok: true },
            { t: "Caching and a CDN for static assets: load and latency", ok: true },
            { t: "Multiple data centers: availability and latency", ok: true },
            { t: "Sharding the data tier: latency for users far from the data center", ok: false, why: "Sharding relieves data size and write load; distance is solved by a CDN or more regions." },
            { t: "Read replicas: the write rate on the primary", ok: false, why: "Replicas add read capacity; every write still lands on the one primary." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
