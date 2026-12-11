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
        },
        {
          id: "gd.numbers",
          q: "Estimate total allocated storage and upload QPS for 50 M users, 10 M DAU, 10 GB free each, 2 uploads per user per day.",
          a: "50 M × 10 GB is about 500 PB allocated. 10 M × 2 uploads is 20 M a day, divided by ~86,400 seconds is about 240 QPS, roughly 480 at peak.",
          points: ["Users × quota ≈ 500 PB", "20 M uploads/day ≈ 240 QPS", "Peak about 2×"],
        },
      ],
    },
    "start-from-one-server": {
      attempt: "You start with one server storing each user's files in a local directory. What is the first thing that breaks, and what is the second thing that breaks after you fix the first?",
      recall: [
        {
          id: "gd.s3",
          q: "Why is sharding user files across local disks not enough, and what replaces it?",
          a: "Sharding spreads the space but a single disk failure still loses that user's data. Moving files to object storage with cross-region replication gives durability and effectively unlimited capacity.",
          points: ["Sharding fixes space, not durability", "Disk failure loses data", "Object storage with cross-region replication"],
        },
        {
          id: "gd.scaleout",
          q: "After moving files to object storage, what else changes in the one-server setup?",
          a: "Add a load balancer and more web servers, and move the metadata DB off the box with replication and sharding so no single machine holds everything.",
          points: ["Load balancer plus more web servers", "Separate metadata DB", "Replicate and shard metadata"],
        },
      ],
    },
    "sync-conflicts": {
      attempt: "Two people edit the same file offline and both reconnect at once. What should the system do so neither person silently loses their work?",
      recall: [
        {
          id: "gd.conflict",
          q: "What is the simple conflict strategy for concurrent edits, and why is it acceptable?",
          a: "The first version processed wins; the later one is flagged as a conflict and the user gets both copies to merge or choose. Nothing is silently overwritten, which matters more than automatic merging.",
          points: ["First processed version wins", "Later edit becomes a conflict", "User sees both copies, no silent loss"],
        },
      ],
    },
    "high-level-design": {
      attempt: "List the components you'd need so that a file saved on a laptop shows up on a phone, including when the phone has been offline for a day.",
      recall: [
        {
          id: "gd.blocks",
          q: "What do block servers do with a file before it reaches cloud storage?",
          a: "They split it into blocks of about 4 MB, compress and encrypt each one, give each a hash ID and upload the blocks to cloud storage.",
          points: ["Split into ~4 MB blocks", "Compress and encrypt each", "Hash ID per block", "Upload to cloud storage"],
        },
        {
          id: "gd.offline",
          q: "How does a client that was offline learn about changes it missed?",
          a: "Change info for offline clients is held in an offline backup queue. When the client reconnects it picks up what changed and fetches the new metadata.",
          points: ["Offline backup queue holds changes", "Drained on reconnect", "Online clients learn via the notification service"],
        },
      ],
    },
    "save-bandwidth-blocks-delta-sync": {
      attempt: "A user edits one line of a 1 GB file. How would you avoid re-uploading the whole gigabyte?",
      recall: [
        {
          id: "gd.delta",
          q: "How does delta sync work, and how much does a one-line edit to a 1 GB file upload?",
          a: "Files are stored as blocks, so after an edit only blocks whose content changed are uploaded. A one-line edit touches one block, about 4 MB, not 1 GB. Each block is also compressed.",
          points: ["File stored as blocks", "Upload only changed blocks", "~4 MB instead of 1 GB", "Per-block compression"],
        },
        {
          id: "gd.contentaddr",
          q: "What do you get by making a block's ID the hash of its bytes?",
          a: "Identical blocks across files or accounts get the same ID, so they are stored once (dedupe). Checking whether a block changed becomes a hash comparison.",
          points: ["Free dedupe", "Change detection by hash comparison"],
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
        },
        {
          id: "gd.sql",
          q: "Why choose a relational database for the metadata?",
          a: "ACID transactions give strong consistency across the user, file, version and block rows out of the box. A NoSQL store would push that consistency logic into the application.",
          points: ["ACID transactions", "Strong consistency built in", "NoSQL moves it into app code"],
        },
        {
          id: "gd.versions",
          q: "How does the schema support version history?",
          a: "The file row holds the latest version, while file_version rows are read-only history. Block rows record each block's hash, version and order in the file so any version can be rebuilt.",
          points: ["file holds latest", "file_version rows are immutable history", "block rows keep hash and order"],
        },
      ],
    },
    "upload-flow": {
      attempt: "When a client uploads a file, how would you let other devices know something is coming, and when exactly would you mark the upload as done?",
      recall: [
        {
          id: "gd.upload",
          q: "What two requests does a client make when uploading, and what marks the upload complete?",
          a: "In parallel, it adds metadata with status pending through the API, and it sends the content to block servers, which chunk, compress, encrypt and store it. Cloud storage's callback, not the client, triggers the API to mark it uploaded and notify other clients.",
          points: ["Metadata first with status pending", "Content via block servers in parallel", "Storage callback confirms completion", "Other clients notified"],
        },
      ],
    },
    "download-flow": {
      attempt: "Your phone learns a shared file was edited on a laptop. Describe the cheapest way for the phone to get up to date.",
      recall: [
        {
          id: "gd.download",
          q: "Walk through how a client downloads a changed file.",
          a: "The notification service tells the client a change happened (or it checks after coming online). It fetches new metadata from the API, downloads only the changed blocks, and rebuilds the file locally.",
          points: ["Notified or checks on reconnect", "Fetch new metadata", "Download only changed blocks", "Rebuild locally"],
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
        },
      ],
    },
    "save-storage": {
      attempt: "500 PB is allocated and growing. Name three ways to store less without losing anything users care about.",
      recall: [
        {
          id: "gd.savestorage",
          q: "Which techniques cut storage cost in a file sync system?",
          a: "Dedupe identical blocks by hash, cap how many versions are kept and favor recent ones, and move inactive data to cold storage.",
          points: ["Dedupe by block hash", "Limit stored versions, weight recent ones", "Cold storage for inactive data"],
        },
      ],
    },
    "failure-handling": {
      attempt: "A notification server crashes while a million clients are connected to it. What happens next, and what could go wrong in the recovery itself?",
      recall: [
        {
          id: "gd.notiffail",
          q: "What happens when a notification server fails, and what should you plan for?",
          a: "Its clients reconnect to other notification servers. Because they all reconnect at once, the reconnect storm is slow and heavy, so capacity and backoff need planning.",
          points: ["Clients reconnect elsewhere", "Reconnect storm is slow", "Plan capacity and backoff"],
        },
        {
          id: "gd.metafail",
          q: "How do you recover from losing the metadata DB primary or a cloud storage region?",
          a: "Promote a metadata replica to primary. For storage, fetch from another region, since blocks are replicated across regions.",
          points: ["Promote a DB replica", "Read from replicated region"],
        },
      ],
    },
    "alternatives-worth-naming": {
      attempt: "Why not let clients upload blocks straight to cloud storage and skip block servers entirely? List what you'd gain and what you'd give up.",
      recall: [
        {
          id: "gd.direct",
          q: "What is the tradeoff of uploading directly from client to cloud storage instead of through block servers?",
          a: "It is faster, but chunking, compression and encryption must be implemented in every client (iOS, Android, web), and clients are less trustworthy than your own servers.",
          points: ["Faster uploads", "Logic duplicated across every client", "Clients are less trusted"],
        },
        {
          id: "gd.largefiles",
          q: "Apply the chapter's pattern: what should any large-file upload system do?",
          a: "Chunk and hash files, upload chunks in parallel with resume, store metadata transactionally, and treat completion as a state change confirmed by the storage callback rather than the client.",
          points: ["Chunk and hash", "Parallel, resumable upload", "Transactional metadata", "Storage callback confirms completion"],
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
