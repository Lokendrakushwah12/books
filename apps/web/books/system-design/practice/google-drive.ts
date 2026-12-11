import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "You're building a file sync service. Compared with a social feed, which failure would hurt users most, and how would that change what you optimize for?",
      recall: [
        {
          id: "gd.priorities",
          q: "Why do reliability and consistency come before speed in a file sync service?",
          a: "Users trust it with files they may have nowhere else, so losing or corrupting one is unacceptable, unlike a feed where a stale post is harmless. Speed and bandwidth still matter, but never at the cost of data.",
          points: ["Data loss or corruption is unacceptable", "Unlike feeds, staleness or loss is not tolerable", "Speed is secondary to correctness"],
          options: [
            { t: "Users may have no other copy, so losing or corrupting a file is unacceptable, unlike a stale post in a feed", ok: true },
            { t: "Sync traffic is light, so speed is never a concern", ok: false, why: "Speed and bandwidth still matter; they just never outrank data safety." },
            { t: "Strong consistency is what makes sync fast", ok: false, why: "Consistency usually costs some speed; it's chosen for correctness, not performance." },
            { t: "Regulations require it for any cloud storage product", ok: false, why: "The driver is user trust in their only copy of a file, not a specific regulation." },
          ],
        },
        {
          id: "gd.numbers",
          q: "For 50 M users, 10 M DAU, 10 GB free each and 2 uploads per user per day, which estimates are right? (select all that apply)",
          a: "50 M × 10 GB is about 500 PB allocated. 10 M × 2 uploads is 20 M a day, divided by ~86,400 seconds is about 240 QPS, roughly 480 at peak.",
          points: ["Users × quota ≈ 500 PB", "20 M uploads/day ≈ 240 QPS", "Peak about 2×"],
          options: [
            { t: "Allocated storage is about 500 PB", ok: true },
            { t: "Uploads average about 240 per second", ok: true },
            { t: "Peak upload rate is roughly double, around 480 per second", ok: true },
            { t: "Allocated storage is about 100 PB, counting only daily active users", ok: false, why: "Every registered user gets quota, so it's 50 M times 10 GB, about 500 PB." },
            { t: "Uploads average about 2,400 per second", ok: false, why: "20 M uploads over 86,400 seconds is about 240 per second, ten times less." },
          ],
        },
      ],
    },
    "start-from-one-server": {
      attempt: "You start with one server storing each user's files in a local directory. What is the first thing that breaks, and what is the second thing that breaks after you fix the first?",
      recall: [
        {
          id: "gd.s3",
          q: "Why isn't sharding user files across local disks enough, and what replaces it?",
          a: "Sharding spreads the space but a single disk failure still loses that user's data. Moving files to object storage with cross-region replication gives durability and effectively unlimited capacity.",
          points: ["Sharding fixes space, not durability", "Disk failure loses data", "Object storage with cross-region replication"],
          options: [
            { t: "Sharding spreads space but a disk failure still loses data, so move files to object storage with cross-region replication", ok: true },
            { t: "Sharding is fine as long as you add RAID to each server", ok: false, why: "RAID survives a disk, not a server or site failure; cross-region replication does." },
            { t: "Sharding fails because files can't be split across machines", ok: false, why: "Sharding by user works for capacity; the gap is durability." },
            { t: "Replace sharding with one very large disk to avoid coordination", ok: false, why: "One disk is a single point of failure and has a capacity ceiling." },
          ],
        },
        {
          id: "gd.scaleout",
          q: "After moving files to object storage, what else changes in the one-server setup? (select all that apply)",
          a: "Add a load balancer and more web servers, and move the metadata DB off the box with replication and sharding so no single machine holds everything.",
          points: ["Load balancer plus more web servers", "Separate metadata DB", "Replicate and shard metadata"],
          options: [
            { t: "Add a load balancer and more web servers", ok: true },
            { t: "Move the metadata DB to its own machines", ok: true },
            { t: "Replicate and shard the metadata DB", ok: true },
            { t: "Store metadata alongside the files in object storage", ok: false, why: "Metadata needs transactions and fast queries that object storage doesn't give." },
            { t: "Keep one web server but give it far more RAM", ok: false, why: "Scaling up still leaves a single point of failure." },
          ],
        },
      ],
    },
    "sync-conflicts": {
      attempt: "Two people edit the same file offline and both reconnect at once. What should the system do so neither person silently loses their work?",
      recall: [
        {
          id: "gd.conflict",
          q: "Two users edit the same file and sync at once. What is the simple, acceptable conflict strategy?",
          a: "The first version processed wins; the later one is flagged as a conflict and the user gets both copies to merge or choose. Nothing is silently overwritten, which matters more than automatic merging.",
          points: ["First processed version wins", "Later edit becomes a conflict", "User sees both copies, no silent loss"],
          options: [
            { t: "The first processed version wins and the later one is flagged, so the user sees both copies and nothing is silently lost", ok: true },
            { t: "The last write wins, since it reflects the most recent intent", ok: false, why: "Last write wins silently discards the other person's work." },
            { t: "Merge the two versions automatically line by line", ok: false, why: "Automatic merging fails for binary files and can produce silent corruption." },
            { t: "Reject both edits and keep the original", ok: false, why: "That throws away both users' work." },
          ],
        },
      ],
    },
    "high-level-design": {
      attempt: "List the components you'd need so that a file saved on a laptop shows up on a phone, including when the phone has been offline for a day.",
      recall: [
        {
          id: "gd.blocks",
          q: "What do block servers do with a file before it reaches cloud storage? (select all that apply)",
          a: "They split it into blocks of about 4 MB, compress and encrypt each one, give each a hash ID and upload the blocks to cloud storage.",
          points: ["Split into ~4 MB blocks", "Compress and encrypt each", "Hash ID per block", "Upload to cloud storage"],
          options: [
            { t: "Split it into blocks of about 4 MB", ok: true },
            { t: "Compress and encrypt each block", ok: true },
            { t: "Give each block an ID derived from its hash", ok: true },
            { t: "Split it into blocks of about 4 GB", ok: false, why: "Blocks that large would make a small edit re-upload gigabytes." },
            { t: "Upload the file whole and let cloud storage chunk it", ok: false, why: "Chunking on block servers is what enables delta sync and dedupe." },
          ],
        },
        {
          id: "gd.offline",
          q: "How does a client that was offline learn about changes it missed?",
          a: "Change info for offline clients is held in an offline backup queue. When the client reconnects it picks up what changed and fetches the new metadata.",
          points: ["Offline backup queue holds changes", "Drained on reconnect", "Online clients learn via the notification service"],
          options: [
            { t: "Changes wait in an offline backup queue, and the client drains it and fetches new metadata on reconnect", ok: true },
            { t: "The notification service keeps the long-poll open while the client is offline", ok: false, why: "An offline client has no open connection to hold." },
            { t: "The client re-downloads every file to be safe", ok: false, why: "That wastes bandwidth; only changed metadata and blocks are needed." },
            { t: "Other clients push the changes to it peer to peer", ok: false, why: "Sync goes through the server; peers may be offline too." },
          ],
        },
      ],
    },
    "save-bandwidth-blocks-delta-sync": {
      attempt: "A user edits one line of a 1 GB file. How would you avoid re-uploading the whole gigabyte?",
      recall: [
        {
          id: "gd.delta",
          q: "A user edits one line of a 1 GB file. Which statements about delta sync are right? (select all that apply)",
          a: "Files are stored as blocks, so after an edit only blocks whose content changed are uploaded. A one-line edit touches one block, about 4 MB, not 1 GB. Each block is also compressed.",
          points: ["File stored as blocks", "Upload only changed blocks", "~4 MB instead of 1 GB", "Per-block compression"],
          options: [
            { t: "The file is stored as blocks, and only changed blocks are uploaded", ok: true },
            { t: "The upload is about one block, roughly 4 MB, not 1 GB", ok: true },
            { t: "Each block is compressed before upload", ok: true },
            { t: "The upload is about the size of the changed line, a few bytes", ok: false, why: "Sync works at block granularity, so a whole 4 MB block goes up." },
            { t: "The whole 1 GB file is re-uploaded but compressed", ok: false, why: "Delta sync avoids re-sending unchanged blocks at all." },
          ],
        },
        {
          id: "gd.contentaddr",
          q: "What do you get by making a block's ID the hash of its bytes? (select all that apply)",
          a: "Identical blocks across files or accounts get the same ID, so they are stored once (dedupe). Checking whether a block changed becomes a hash comparison.",
          points: ["Free dedupe", "Change detection by hash comparison"],
          options: [
            { t: "Identical blocks anywhere are stored once", ok: true },
            { t: "Checking whether a block changed is a hash comparison", ok: true },
            { t: "Blocks become encrypted by the hash", ok: false, why: "A hash identifies content; encryption is a separate step." },
            { t: "Each user's copy of a shared block gets its own unique ID", ok: false, why: "Same bytes give the same hash, which is the whole point of dedupe." },
            { t: "Version history no longer needs to be stored", ok: false, why: "Versions still need rows recording which blocks make up each one." },
          ],
        },
      ],
    },
    "strong-consistency-for-metadata": {
      attempt: "Two of your devices show different versions of the same file's details. Where in your stack could that inconsistency come from, and how would you prevent it?",
      recall: [
        {
          id: "gd.cacheinv",
          q: "How do you keep a metadata cache from serving stale versions?",
          a: "Keep cache replicas consistent with the primary and invalidate the cache entry on every DB write, so the next read goes to the database and gets the current version.",
          points: ["Invalidate on every write", "Cache replicas consistent with primary", "Stale metadata breaks sync"],
          options: [
            { t: "Invalidate the cache entry on every DB write and keep cache replicas consistent with the primary", ok: true },
            { t: "Give cache entries a long TTL so they rarely change", ok: false, why: "Long TTLs guarantee stale reads after edits." },
            { t: "Update the cache first and write the DB later in the background", ok: false, why: "If the DB write fails, the cache shows a version that doesn't exist." },
            { t: "Skip the cache for writes but let reads tolerate a few minutes of staleness", ok: false, why: "Stale metadata breaks sync, so that tolerance isn't acceptable here." },
          ],
        },
        {
          id: "gd.sql",
          q: "Why choose a relational database for file sync metadata?",
          a: "ACID transactions give strong consistency across the user, file, version and block rows out of the box. A NoSQL store would push that consistency logic into the application.",
          points: ["ACID transactions", "Strong consistency built in", "NoSQL moves it into app code"],
          options: [
            { t: "ACID transactions give strong consistency across user, file, version and block rows without app-level logic", ok: true },
            { t: "Relational databases scale writes better than any NoSQL store", ok: false, why: "NoSQL often scales writes more easily; the choice is about consistency." },
            { t: "NoSQL stores can't hold file metadata", ok: false, why: "They can; they'd just push consistency logic into the application." },
            { t: "SQL is needed to store the file blocks themselves", ok: false, why: "Blocks live in object storage; the DB holds metadata only." },
          ],
        },
        {
          id: "gd.versions",
          q: "How does the schema support version history? (select all that apply)",
          a: "The file row holds the latest version, while file_version rows are read-only history. Block rows record each block's hash, version and order in the file so any version can be rebuilt.",
          points: ["file holds latest", "file_version rows are immutable history", "block rows keep hash and order"],
          options: [
            { t: "The file row holds the latest version", ok: true },
            { t: "file_version rows are read-only history", ok: true },
            { t: "Block rows record each block's hash, version and order so any version can be rebuilt", ok: true },
            { t: "Each version stores a full copy of the file's bytes in the DB", ok: false, why: "Bytes stay in object storage as blocks; the DB keeps references." },
            { t: "Old versions are overwritten in place to save space", ok: false, why: "History rows are immutable; capping versions is a separate policy." },
          ],
        },
      ],
    },
    "upload-flow": {
      attempt: "When a client uploads a file, how would you let other devices know something is coming, and when exactly would you mark the upload as done?",
      recall: [
        {
          id: "gd.upload",
          q: "What happens when a client uploads a file? (select all that apply)",
          a: "In parallel, it adds metadata with status pending through the API, and it sends the content to block servers, which chunk, compress, encrypt and store it. Cloud storage's callback, not the client, triggers the API to mark it uploaded and notify other clients.",
          points: ["Metadata first with status pending", "Content via block servers in parallel", "Storage callback confirms completion", "Other clients notified"],
          options: [
            { t: "It adds metadata with status pending through the API", ok: true },
            { t: "In parallel, it sends the content to block servers to be chunked and stored", ok: true },
            { t: "A callback from cloud storage marks the upload complete", ok: true },
            { t: "Other clients are notified once it completes", ok: true },
            { t: "The client marks the upload complete once its last byte is sent", ok: false, why: "The client can't confirm storage durably succeeded; the storage callback does." },
            { t: "Metadata is written only after all blocks are stored", ok: false, why: "Pending metadata goes in first so other devices know something is coming." },
          ],
        },
      ],
    },
    "download-flow": {
      attempt: "Your phone learns a shared file was edited on a laptop. Describe the cheapest way for the phone to get up to date.",
      recall: [
        {
          id: "gd.download",
          q: "A shared file was edited elsewhere. Which steps does a client take to get up to date? (select all that apply)",
          a: "The notification service tells the client a change happened (or it checks after coming online). It fetches new metadata from the API, downloads only the changed blocks, and rebuilds the file locally.",
          points: ["Notified or checks on reconnect", "Fetch new metadata", "Download only changed blocks", "Rebuild locally"],
          options: [
            { t: "It learns of the change from the notification service, or checks on reconnect", ok: true },
            { t: "It fetches the new metadata from the API", ok: true },
            { t: "It downloads only the changed blocks and rebuilds the file locally", ok: true },
            { t: "It downloads the full file again to avoid partial states", ok: false, why: "Only changed blocks are needed; the rest are already local." },
            { t: "It fetches blocks directly from the other device", ok: false, why: "Blocks come from cloud storage, not peer devices." },
          ],
        },
      ],
    },
    "notification-service": {
      attempt: "Clients need to hear when a file changes elsewhere, but changes are rare and the server does almost all the talking. Which push mechanism would you choose and why?",
      recall: [
        {
          id: "gd.longpoll",
          q: "Why does Dropbox use long polling rather than WebSockets for change notifications?",
          a: "Traffic is mostly server to client and infrequent, so a bidirectional always-on channel isn't needed. Long polling is plain HTTP: the client holds a request open and re-requests after a change or timeout.",
          points: ["Mostly one-way, server to client", "Infrequent changes", "No need for bidirectional streams", "Re-request on change or timeout"],
          options: [
            { t: "Traffic is infrequent and mostly server to client, so plain HTTP requests held open are enough", ok: true },
            { t: "WebSockets can't carry notifications over HTTPS", ok: false, why: "WebSockets work fine over TLS; they're just more than this needs." },
            { t: "Long polling has lower latency than WebSockets", ok: false, why: "WebSockets are usually as fast or faster; long polling wins on simplicity." },
            { t: "Clients send frequent updates, which long polling handles better", ok: false, why: "That's reversed: traffic is mostly server to client and rare." },
          ],
        },
      ],
    },
    "save-storage": {
      attempt: "500 PB is allocated and growing. Name three ways to store less without losing anything users care about.",
      recall: [
        {
          id: "gd.savestorage",
          q: "Which techniques cut storage cost in a file sync system? (select all that apply)",
          a: "Dedupe identical blocks by hash, cap how many versions are kept and favor recent ones, and move inactive data to cold storage.",
          points: ["Dedupe by block hash", "Limit stored versions, weight recent ones", "Cold storage for inactive data"],
          options: [
            { t: "Dedupe identical blocks by hash", ok: true },
            { t: "Cap how many versions are kept, favoring recent ones", ok: true },
            { t: "Move inactive data to cold storage", ok: true },
            { t: "Drop cross-region replication for files older than a year", ok: false, why: "That trades away durability, which users care about most." },
            { t: "Store blocks uncompressed so dedupe matches more often", ok: false, why: "Compression doesn't hurt dedupe and saves a lot of space." },
          ],
        },
      ],
    },
    "failure-handling": {
      attempt: "A notification server crashes while a million clients are connected to it. What happens next, and what could go wrong in the recovery itself?",
      recall: [
        {
          id: "gd.notiffail",
          q: "A notification server with many connected clients fails. What should you plan for? (select all that apply)",
          a: "Its clients reconnect to other notification servers. Because they all reconnect at once, the reconnect storm is slow and heavy, so capacity and backoff need planning.",
          points: ["Clients reconnect elsewhere", "Reconnect storm is slow", "Plan capacity and backoff"],
          options: [
            { t: "Its clients reconnect to other notification servers", ok: true },
            { t: "Everyone reconnecting at once makes recovery slow and heavy", ok: true },
            { t: "Spare capacity and backoff on reconnect", ok: true },
            { t: "Clients lose pending file changes and must resync everything", ok: false, why: "Changes live in metadata and the offline queue, not the notification server." },
            { t: "Failover is instant because long-poll connections are cheap", ok: false, why: "Re-establishing a huge number of connections at once is slow." },
          ],
        },
        {
          id: "gd.metafail",
          q: "How do you recover from losing the metadata DB primary or a cloud storage region? (select all that apply)",
          a: "Promote a metadata replica to primary. For storage, fetch from another region, since blocks are replicated across regions.",
          points: ["Promote a DB replica", "Read from replicated region"],
          options: [
            { t: "Promote a metadata replica to primary", ok: true },
            { t: "Read blocks from another region, since they're replicated", ok: true },
            { t: "Rebuild metadata by scanning all blocks in storage", ok: false, why: "Blocks don't carry file and version structure; that lives in the DB." },
            { t: "Pause all sync until the original region is back", ok: false, why: "Cross-region replication exists so reads can continue elsewhere." },
            { t: "Have clients re-upload their files to rebuild the region", ok: false, why: "Replicas already hold the data; re-uploading is slow and unnecessary." },
          ],
        },
      ],
    },
    "alternatives-worth-naming": {
      attempt: "Why not let clients upload blocks straight to cloud storage and skip block servers entirely? List what you'd gain and what you'd give up.",
      recall: [
        {
          id: "gd.direct",
          q: "What is the tradeoff of uploading directly from client to cloud storage instead of through block servers? (select all that apply)",
          a: "It is faster, but chunking, compression and encryption must be implemented in every client (iOS, Android, web), and clients are less trustworthy than your own servers.",
          points: ["Faster uploads", "Logic duplicated across every client", "Clients are less trusted"],
          options: [
            { t: "Uploads are faster", ok: true },
            { t: "Chunking, compression and encryption must be built into every client", ok: true },
            { t: "Clients are less trusted than your own servers", ok: true },
            { t: "You lose the ability to use object storage", ok: false, why: "Direct upload still targets object storage; only the middle hop goes away." },
            { t: "Delta sync becomes impossible", ok: false, why: "Clients can still chunk and hash; the logic just moves into each client." },
          ],
        },
        {
          id: "gd.largefiles",
          q: "What should any large-file upload system do? (select all that apply)",
          a: "Chunk and hash files, upload chunks in parallel with resume, store metadata transactionally, and treat completion as a state change confirmed by the storage callback rather than the client.",
          points: ["Chunk and hash", "Parallel, resumable upload", "Transactional metadata", "Storage callback confirms completion"],
          options: [
            { t: "Chunk and hash files", ok: true },
            { t: "Upload chunks in parallel with resume", ok: true },
            { t: "Store metadata transactionally", ok: true },
            { t: "Treat completion as confirmed by the storage callback", ok: true },
            { t: "Upload the file as one stream to keep ordering simple", ok: false, why: "One stream can't resume or parallelize, so failures restart from zero." },
            { t: "Mark completion when the client reports it finished", ok: false, why: "The client can't vouch for durable storage; the callback does." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design Google Drive: 50 M users, 10 M DAU, 10 GB each, files up to 10 GB, ~240 upload QPS, reliable sync across devices with history and sharing.",
    steps: [
      "Pin down requirements and estimate storage and upload QPS. What can never be allowed to happen?",
      "Define the API for upload, download, revisions and change notifications.",
      "Draw the components: where file bytes go, where metadata goes, how clients learn of changes.",
      "Deep dive sync efficiency and correctness: how do you avoid re-uploading big files and keep metadata consistent?",
      "What fails (servers, storage region, DB primary, notification servers) and how does each recover? Include concurrent edits.",
    ],
    rubric: [
      "States that data loss is unacceptable; estimates ~500 PB and ~240 QPS",
      "Files in object storage with cross-region replication",
      "Block servers split, compress, encrypt ~4 MB blocks with hash IDs",
      "Delta sync uploads only changed blocks; hash-based dedupe",
      "Relational ACID metadata DB with cache invalidated on every write",
      "Upload completion confirmed by storage callback, not the client",
      "Long polling notifications plus an offline backup queue",
      "Conflicts surfaced to the user; plans for reconnect storms",
    ],
  },
} satisfies ChapterPractice
