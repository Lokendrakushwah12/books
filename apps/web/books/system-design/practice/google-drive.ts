import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "Compared with a social feed, what should a file sync service put first?",
      attemptOptions: [
        { t: "Never losing or corrupting a file, so reliability and consistency come first", ok: true, why: "A lost or broken file is unacceptable in a way a stale feed post is not." },
        { t: "The lowest possible latency on every request", ok: false, why: "Speed matters, but a fast service that loses files has failed." },
        { t: "The cheapest possible storage per gigabyte", ok: false, why: "Cost matters at this scale, but not at the price of losing data." },
        { t: "Staying available even if devices disagree on a file's version", ok: false, why: "Devices seeing different versions is the kind of inconsistency this service must avoid." },
      ],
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
      attempt: "You start with one server keeping each user's files in a local directory. Which are sound early moves as it grows? (select all that apply)",
      attemptOptions: [
        { t: "Move files to object storage replicated across regions", ok: true, why: "That gives durable, practically unlimited storage that survives a disk or region failure." },
        { t: "Add a load balancer and more web servers, and move the metadata database off the box with replicas", ok: true, why: "That removes the single machine as a bottleneck and point of failure." },
        { t: "Spread user directories across more local disks and stop there", ok: false, why: "It fixes space for a while, but one failed disk still loses those users' files." },
        { t: "Buy a much bigger disk for the same server", ok: false, why: "It delays the full disk but leaves one machine as a single point of failure." },
      ],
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
      attempt: "Two people edit the same file offline and both reconnect at once. What should the system do?",
      attemptOptions: [
        { t: "Accept the first version processed and flag the other as a conflict, keeping both copies", ok: true, why: "Nobody silently loses work, and the user decides how to merge." },
        { t: "Let the last write win and overwrite the earlier one", ok: false, why: "The first person's changes would disappear without warning." },
        { t: "Merge the two versions byte by byte automatically", ok: false, why: "Blind merges of arbitrary files can produce a corrupt result." },
        { t: "Lock the file for everyone while anyone has it open", ok: false, why: "Locks cannot work when both people are editing offline." },
      ],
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
      attempt: "A file saved on a laptop should show up on a phone, even after the phone was offline for a day. Which components do you need? (select all that apply)",
      attemptOptions: [
        { t: "Block servers that split files into blocks, then compress and encrypt them before storage", ok: true, why: "Blocks let devices move and store only the pieces that change." },
        { t: "A notification service that tells devices a file changed elsewhere", ok: true, why: "Without it, devices would not know to fetch the new version." },
        { t: "An offline queue that holds change info until a device reconnects", ok: true, why: "A phone that was away for a day can then catch up on what it missed." },
        { t: "A job on the phone that downloads every file again every few minutes", ok: false, why: "That wastes huge amounts of bandwidth and battery for files that did not change." },
        { t: "Direct laptop-to-phone transfer with no server in between", ok: false, why: "Both devices would need to be online together, which the offline case rules out." },
      ],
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
      attempt: "A user edits one line of a 1 GB file. How do you avoid re-uploading the whole gigabyte?",
      attemptOptions: [
        { t: "Split the file into blocks and upload only the blocks that changed", ok: true, why: "A one-line edit touches one block, so a few MB go up instead of 1 GB." },
        { t: "Compress the whole file before uploading it", ok: false, why: "Compression shrinks the upload but still sends the entire file each time." },
        { t: "Upload the whole file in parallel chunks", ok: false, why: "Parallelism makes it faster, yet every byte still crosses the network." },
        { t: "Send a text diff of the changed line", ok: false, why: "Line diffs only suit text files; blocks work for any file type." },
      ],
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
      attempt: "Two of your devices show different versions of the same file's details. Which changes prevent that? (select all that apply)",
      attemptOptions: [
        { t: "Invalidate the cache on every database write", ok: true, why: "Then no device can read a cached value that the database already replaced." },
        { t: "Keep metadata in a relational database with ACID transactions", ok: true, why: "Transactions give consistent reads and writes without building that logic yourself." },
        { t: "Keep cache replicas consistent with the primary", ok: true, why: "A lagging replica is just another source of stale details." },
        { t: "Give cache entries a longer lifetime to reduce load", ok: false, why: "Longer lifetimes make it more likely a device sees outdated details." },
        { t: "Switch to an eventually consistent NoSQL store for speed", ok: false, why: "You would then have to build the missing consistency in the app yourself." },
      ],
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
      attempt: "A client uploads a file. When should the system mark the upload as done?",
      attemptOptions: [
        { t: "When cloud storage calls back to confirm the blocks are stored", ok: true, why: "Only the storage side can confirm the bytes actually landed." },
        { t: "When the client says it has finished sending", ok: false, why: "Clients can crash or lie, so their word is not proof the data is safe." },
        { t: "As soon as the metadata row is created", ok: false, why: "That row is written as pending before any content has arrived." },
        { t: "When the block server receives the first block", ok: false, why: "The rest of the file may still fail to arrive." },
      ],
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
      attempt: "Your phone learns a shared file was edited on a laptop. What is the cheapest way for it to get up to date? (select all that apply)",
      attemptOptions: [
        { t: "Fetch the file's new metadata from the API servers", ok: true, why: "Metadata tells the phone which blocks changed." },
        { t: "Download only the changed blocks and rebuild the file locally", ok: true, why: "Unchanged blocks are already on the phone, so only the edits cross the network." },
        { t: "Download the whole file again to be safe", ok: false, why: "That moves far more data than the edit actually changed." },
        { t: "Ask the laptop to send the file directly", ok: false, why: "The laptop may be offline, and the server already has everything needed." },
      ],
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
      attempt: "Clients need to hear when a file changes elsewhere, but changes are rare and the server does almost all the talking. Which mechanism fits best?",
      attemptOptions: [
        { t: "Long polling: each client holds a request open and asks again after a change or timeout", ok: true, why: "It suits rare, one-way updates without keeping a two-way channel alive." },
        { t: "WebSockets, so the server can push over a two-way connection", ok: false, why: "Two-way streaming is more than needed when messages are rare and mostly one way." },
        { t: "Short polling every second from every client", ok: false, why: "Millions of clients asking constantly wastes requests when almost nothing changes." },
        { t: "Check for changes only when the user opens the app", ok: false, why: "Other devices would stay out of date until someone happens to open them." },
      ],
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
      attempt: "500 PB is allocated and growing. Which ways store less without losing anything users care about? (select all that apply)",
      attemptOptions: [
        { t: "Store identical blocks in an account only once", ok: true, why: "Blocks with the same hash are the same bytes, so duplicates cost nothing." },
        { t: "Cap how many old versions are kept, favoring recent ones", ok: true, why: "Old versions pile up fast, and recent ones are what users actually restore." },
        { t: "Move data nobody has touched in a long time to cheaper cold storage", ok: true, why: "It is still kept, just on a tier that costs less." },
        { t: "Delete files that have not been opened in a year", ok: false, why: "Users expect their files to stay, opened or not." },
        { t: "Keep only the latest version of each file", ok: false, why: "Version history is a promised feature, so dropping it loses something users care about." },
      ],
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
      attempt: "A notification server crashes while a million clients are connected to it. What is the main risk during recovery?",
      attemptOptions: [
        { t: "All those clients reconnect to other servers at once, a slow reconnect storm", ok: true, why: "A million clients rushing back at once can overload the remaining servers." },
        { t: "Users lose the files they were syncing", ok: false, why: "Notification servers only send alerts; files live in storage." },
        { t: "The metadata database becomes corrupted", ok: false, why: "The notification tier does not write metadata, so a crash there cannot corrupt it." },
        { t: "Clients cannot sync until that exact server is repaired", ok: false, why: "Clients simply reconnect to another notification server." },
      ],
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
      attempt: "What happens if clients upload blocks straight to cloud storage and skip block servers? (select all that apply)",
      attemptOptions: [
        { t: "Uploads get faster", ok: true, why: "One fewer hop sits between the client and storage." },
        { t: "Chunking and encryption logic must be built into every client", ok: true, why: "iOS, Android and web would each need their own correct copy of it." },
        { t: "You rely on clients that are harder to trust", ok: true, why: "Code on user devices can be old, buggy or tampered with." },
        { t: "Storage costs drop", ok: false, why: "The same blocks get stored either way." },
        { t: "You no longer need a metadata database", ok: false, why: "Files, versions and blocks still have to be tracked somewhere." },
      ],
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
      {
        q: "Each of the 50 M signed-up users gets 10 GB free. How much storage is allocated?",
        options: [
          { t: "About 500 PB", ok: true, why: "50 M × 10 GB = 500 PB, so storage must scale out and losing any of it is unacceptable." },
          { t: "About 100 PB", ok: false, why: "Uses the 10 M daily users, but every signed-up user's quota is allocated." },
          { t: "About 50 PB", ok: false, why: "Off by 10x." },
          { t: "About 500 TB", ok: false, why: "Off by 1,000x: mixes up TB and PB." },
        ],
      },
      {
        q: "Which API behaviours are right for upload and sync? (select all that apply)",
        options: [
          { t: "Clients hold a long poll open to hear about changes made on other devices", ok: true, why: "Updates are mostly one-way and infrequent, so long polling is enough." },
          { t: "Mark an upload done only when storage confirms it with a callback", ok: true, why: "A client can crash or lie; the store is the one that knows the bytes arrived." },
          { t: "Send metadata (status 'pending') and the file content as two requests in parallel", ok: true, why: "Other devices learn a file is coming while the bytes are still uploading." },
          { t: "Use a WebSocket per client because sync must be real-time", ok: false, why: "Two-way streams buy little when the server only occasionally pushes a change notice." },
          { t: "Mark the file uploaded as soon as the client reports it finished", ok: false, why: "If the upload broke midway, other devices would sync a file that isn't there." },
        ],
      },
      {
        q: "Which component choices are sound? (select all that apply)",
        options: [
          { t: "Split files into ~4 MB blocks, compress and encrypt each, and store them in object storage replicated across regions", ok: true, why: "Blocks make resume and partial sync possible; replication keeps files safe from a region loss." },
          { t: "Keep metadata in a relational ACID database and invalidate its cache on every write", ok: true, why: "Two devices must never see different versions of the same file." },
          { t: "Hold change notices for offline clients in a queue until they reconnect", ok: true, why: "A laptop that was closed still needs every change it missed." },
          { t: "Store files on the web servers' local disks, sharded by user", ok: false, why: "One disk failure loses users' files." },
          { t: "Keep metadata in an eventually consistent store with a long-lived cache", ok: false, why: "Devices could see stale versions and overwrite newer edits." },
        ],
      },
      {
        q: "A user edits one line in a 1 GB file. Roughly how much should the client upload?",
        options: [
          { t: "About 4 MB: the one block that changed", ok: true, why: "Delta sync compares block hashes and sends only blocks whose hash changed." },
          { t: "The whole 1 GB file", ok: false, why: "Wastes bandwidth and time; most of the file is identical." },
          { t: "A few bytes: just the edited line", ok: false, why: "Storage and sync work in fixed-size blocks; the smallest unit you can replace is one block." },
          { t: "About 400 MB", ok: false, why: "No reason a one-line edit touches 40% of the file." },
        ],
      },
      {
        q: "Which failure and conflict handling is right? (select all that apply)",
        options: [
          { t: "If the metadata DB primary fails, promote a replica", ok: true, why: "Replicas already hold the data; promotion restores writes quickly." },
          { t: "If a storage region goes down, read the blocks from another region", ok: true, why: "Cross-region replication means another copy is already there." },
          { t: "If a notification server dies, clients reconnect to another, and you plan for the reconnect storm", ok: true, why: "Many long-poll clients rejoin at once, so reconnects are slow unless planned for." },
          { t: "On concurrent edits, the last write silently replaces the other", ok: false, why: "That loses someone's work; the first version processed wins and the other is shown as a conflict." },
          { t: "If a block server crashes, the user must restart the upload from scratch", ok: false, why: "Other block servers pick up its pending jobs." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
