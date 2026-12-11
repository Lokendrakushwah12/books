import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "cap-theorem": {
      attempt: "Your key-value store runs on two data centers and the link between them goes down. A client writes to one side and another client reads the same key on the other side. What are your options, and which would you pick for a shopping cart versus a bank balance?",
      recall: [
        {
          id: "kv.cap-choice",
          q: "Why is partition tolerance not really optional, and what is the actual choice CAP leaves you?",
          a: "Networks between nodes do break, so any distributed store has to survive partitions. The real decision is what to do during one: refuse some requests to stay consistent (CP) or keep answering with possibly stale data and reconcile later (AP).",
          points: ["Partitions happen, so P is a given", "CP: return errors rather than stale or conflicting data", "AP: keep serving, reconcile afterwards"],
        },
        {
          id: "kv.cp-vs-ap",
          q: "Pick CP or AP for an inventory counter and for a social feed, and explain each choice.",
          a: "Inventory is CP: selling stock you don't have, or double-spending money, is worse than briefly refusing requests. A feed is AP: showing a slightly stale list is harmless, while an error is a bad experience.",
          points: ["Money and stock need correctness, so CP", "Feeds, likes and carts tolerate staleness, so AP", "Ask which is worse: an error or a stale answer"],
        },
        {
          id: "kv.pacelc",
          q: "When there is no partition, what tradeoff are you still making on every request?",
          a: "Latency versus consistency. Waiting for more replicas to confirm a read or write gives stronger consistency but adds milliseconds to every call, which is the PACELC view of the problem.",
          points: ["CAP only applies during a partition", "Normal operation trades latency for consistency", "More replicas to wait on means slower requests"],
        },
      ],
    },
    "building-blocks": {
      attempt: "You keep three copies of every key. How many copies must confirm a write, and how many must answer a read, so that a read is guaranteed to see the latest write? Justify the numbers.",
      recall: [
        {
          id: "kv.quorum",
          q: "Why does W + R > N give strong consistency, and how would you tune W and R for a read-heavy workload?",
          a: "If the write set and read set together exceed the number of replicas, they must share at least one node, and that node holds the latest value. For read-heavy traffic use a small R and a large W (for example R = 1, W = N), accepting slower writes for fast reads.",
          points: ["Overlap guarantees one node with the latest write", "Small R, large W favors reads", "W + R <= N is faster but weaker"],
        },
        {
          id: "kv.replica-placement",
          q: "How do you choose which nodes hold the N replicas of a key, and why care about where they physically sit?",
          a: "Walk clockwise on the hash ring from the key and take the first N distinct physical servers, skipping extra virtual nodes of a machine already chosen. Spread them across data centers so one outage cannot take every copy.",
          points: ["Clockwise walk on the consistent-hash ring", "Distinct physical servers, not just virtual nodes", "Different data centers to survive an outage"],
        },
        {
          id: "kv.vector-clock",
          q: "Two replicas hold different versions of a key, each with a vector clock. How do you tell whether one simply replaced the other or they conflict?",
          a: "Compare counters server by server. If every counter in one version is at least the matching counter in the other, it descends from it and wins with no conflict. If each version is ahead somewhere, the writes were concurrent and the client must merge them.",
          points: ["All counters greater or equal means it descends", "Neither dominates means concurrent writes", "Client resolves conflicts, e.g. merging carts", "Cost: client complexity and growing clocks"],
        },
      ],
    },
    "handling-failures": {
      attempt: "A cluster of 1,000 nodes needs to notice when one dies, and a replica that was offline for a week must be brought back in sync. How would you do each without every node talking to every other and without copying all the data?",
      recall: [
        {
          id: "kv.gossip",
          q: "Why use gossip instead of every node heartbeating every other node, and how does gossip decide a node is down?",
          a: "All-to-all heartbeats cost O(n squared) messages. With gossip each node bumps its own heartbeat counter and periodically sends its membership list to a few random peers; if a node's counter stops increasing for a while, others mark it down.",
          points: ["All-to-all is O(n^2)", "Each node shares its membership list with a few random peers", "Counter that stops moving means the node is down", "Decentralized and scales"],
        },
        {
          id: "kv.hinted-handoff",
          q: "Two of the three replicas for a key are temporarily down. How can writes keep succeeding, and how does the data get back?",
          a: "Use a sloppy quorum: accept the write on the first W healthy nodes on the ring, even if they aren't the key's usual replicas. A stand-in keeps a hint and hands the data back to the original node once it recovers.",
          points: ["Sloppy quorum uses the next healthy nodes", "Stand-in stores a hint", "Hinted handoff returns data on recovery"],
        },
        {
          id: "kv.merkle",
          q: "How do Merkle trees let two replicas find out which keys differ, and why is that cheap?",
          a: "Each replica hashes keys into buckets, hashes each bucket, then hashes pairs upward to one root. Compare roots; if they match you're done, otherwise descend only into children whose hashes differ. Transfer scales with the number of differences, not the data size.",
          points: ["Hash buckets, then pairs, up to a root", "Equal roots means in sync", "Descend only into mismatched branches", "Cost proportional to differences"],
        },
      ],
    },
    "write-and-read-paths-cassandra-style": {
      attempt: "You need a storage engine that takes a huge stream of writes on spinning or flash disks. How would you lay out writes to make them fast, and what does that cost you when reading a key back?",
      recall: [
        {
          id: "kv.lsm-write",
          q: "Walk through the write path of an LSM-tree store and say why each step exists.",
          a: "Append the write to a commit log on disk so it survives a crash, put it in the in-memory memtable for fast access, and when the memtable fills, flush it as an immutable sorted SSTable. All disk writes are sequential appends, which is why writes are fast.",
          points: ["Commit log for durability", "Memtable in memory", "Flush to immutable sorted SSTable", "Sequential I/O makes writes fast"],
        },
        {
          id: "kv.bloom-read",
          q: "A key isn't in the memtable and there are 20 SSTables on disk. How does the read avoid opening all of them?",
          a: "Each SSTable has a Bloom filter that answers either definitely not here or maybe here. The read only opens the SSTables whose filter says maybe, merges what it finds, and returns. Background compaction keeps the number of files down.",
          points: ["Bloom filter per SSTable", "No false negatives, only false positives", "Read only the maybe files and merge", "Compaction limits file count"],
        },
        {
          id: "kv.lsm-vs-btree",
          q: "When would you choose an LSM tree over a B-tree, and what do you give up?",
          a: "Choose an LSM tree for write-heavy workloads, since it turns writes into sequential appends. You pay with read amplification across several files and spikes from compaction, while a B-tree gives predictable reads with in-place updates but slower random writes.",
          points: ["LSM for heavy write throughput", "Cost: read amplification and compaction spikes", "B-tree: predictable reads, slower random writes"],
        },
      ],
    },
    "summary-of-techniques": {
      attempt: "Without looking back, list the problems a distributed key-value store has to solve (spreading data, failures, consistency) and name one technique you'd use for each.",
      recall: [
        {
          id: "kv.technique-map",
          q: "Match a technique to each of these: spreading data, tunable consistency, temporary node failure, permanent replica drift, and machines of different sizes.",
          a: "Consistent hashing spreads data and scales incrementally; quorum settings N, W and R tune consistency; sloppy quorum with hinted handoff covers temporary failures; Merkle trees repair permanent drift; virtual nodes handle heterogeneous machines.",
          points: ["Consistent hashing for partitioning and scaling", "Quorum N/W/R for tunable consistency", "Sloppy quorum + hinted handoff for temporary failures", "Merkle trees for drift; virtual nodes for heterogeneity"],
        },
      ],
    },
  },
} satisfies ChapterPractice
