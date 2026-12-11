import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "cap-theorem": {
      attempt: "Your key-value store runs on two data centers and the link between them goes down. A client writes to one side and another client reads the same key on the other side. What are your options, and which would you pick for a shopping cart versus a bank balance?",
      recall: [
        {
          id: "kv.cap-choice",
          q: "Why is partition tolerance not really optional, and what choice does CAP actually leave you?",
          a: "Networks between nodes do break, so any distributed store has to survive partitions. The real decision is what to do during one: refuse some requests to stay consistent (CP) or keep answering with possibly stale data and reconcile later (AP).",
          points: ["Partitions happen, so P is a given", "CP: return errors rather than stale or conflicting data", "AP: keep serving, reconcile afterwards"],
          options: [
            { t: "Networks do break, so you must survive partitions; the choice is consistency or availability during one", ok: true },
            { t: "Partitions are rare, so you can pick CA and skip partition handling", ok: false, why: "Any multi-node system sees partitions; claiming CA just leaves behaviour during one undefined." },
            { t: "You give up partition tolerance to keep both consistency and availability", ok: false, why: "You can't opt out of the network failing, so dropping P isn't a real option." },
            { t: "The choice is consistency or latency, made once when the cluster is built", ok: false, why: "Latency vs consistency is the no-partition tradeoff, and it's tuned per request, not once." },
          ],
        },
        {
          id: "kv.cp-vs-ap",
          q: "Which pairings of workload and CAP choice are sound? (select all that apply)",
          a: "Inventory is CP: selling stock you don't have, or double-spending money, is worse than briefly refusing requests. A feed is AP: showing a slightly stale list is harmless, while an error is a bad experience.",
          points: ["Money and stock need correctness, so CP", "Feeds, likes and carts tolerate staleness, so AP", "Ask which is worse: an error or a stale answer"],
          options: [
            { t: "Inventory counter: CP, because overselling is worse than a brief error", ok: true },
            { t: "Social feed: AP, because a slightly stale list beats an error page", ok: true },
            { t: "Shopping cart: AP, accepting a merge later over refusing an add", ok: true },
            { t: "Bank balance: AP, because users hate seeing errors during an outage", ok: false, why: "Double spending is worse than a short refusal, so money is CP." },
            { t: "Social feed: CP, because users notice any missing post", ok: false, why: "A post missing for a few seconds is harmless; an error is the worse outcome for a feed." },
          ],
        },
        {
          id: "kv.pacelc",
          q: "When there is no partition, what tradeoff are you still making on every request?",
          a: "Latency versus consistency. Waiting for more replicas to confirm a read or write gives stronger consistency but adds milliseconds to every call, which is the PACELC view of the problem.",
          points: ["CAP only applies during a partition", "Normal operation trades latency for consistency", "More replicas to wait on means slower requests"],
          options: [
            { t: "Latency versus consistency: waiting on more replicas is stronger but slower", ok: true },
            { t: "Availability versus consistency, exactly as during a partition", ok: false, why: "With every node reachable, the price of consistency shows up as latency instead." },
            { t: "Throughput versus durability: fsync every write or batch them", ok: false, why: "A real storage tradeoff, but not the replica coordination one PACELC describes." },
            { t: "None, since CAP tradeoffs only exist while the network is split", ok: false, why: "Coordinating replicas still costs round trips on every call." },
          ],
        },
      ],
    },
    "building-blocks": {
      attempt: "You keep three copies of every key. How many copies must confirm a write, and how many must answer a read, so that a read is guaranteed to see the latest write? Justify the numbers.",
      recall: [
        {
          id: "kv.quorum",
          q: "With N replicas, which statements about W and R are correct? (select all that apply)",
          a: "If the write set and read set together exceed the number of replicas, they must share at least one node, and that node holds the latest value. For read-heavy traffic use a small R and a large W (for example R = 1, W = N), accepting slower writes for fast reads.",
          points: ["Overlap guarantees one node with the latest write", "Small R, large W favors reads", "W + R <= N is faster but weaker"],
          options: [
            { t: "If W + R > N, every read set shares at least one node with every write set", ok: true },
            { t: "For a read-heavy load, pick a small R and a large W, such as R = 1 and W = N", ok: true },
            { t: "W + R <= N is faster, but a read may miss the latest write", ok: true },
            { t: "For a read-heavy load, pick a large R and a small W so reads check more copies", ok: false, why: "That makes the frequent operation slow; keep R small for read-heavy traffic." },
            { t: "W + R > N still guarantees a fresh read when writes went to stand-in nodes", ok: false, why: "With a sloppy quorum the write set may not be the real replicas, so overlap isn't guaranteed." },
          ],
        },
        {
          id: "kv.replica-placement",
          q: "How should you choose the nodes that hold a key's N replicas? (select all that apply)",
          a: "Walk clockwise on the hash ring from the key and take the first N distinct physical servers, skipping extra virtual nodes of a machine already chosen. Spread them across data centers so one outage cannot take every copy.",
          points: ["Clockwise walk on the consistent-hash ring", "Distinct physical servers, not just virtual nodes", "Different data centers to survive an outage"],
          options: [
            { t: "Walk clockwise from the key on the hash ring and take the first N servers", ok: true },
            { t: "Skip virtual nodes of a physical server that was already chosen", ok: true },
            { t: "Spread the replicas across data centers so one outage can't take every copy", ok: true },
            { t: "Take the first N virtual nodes clockwise, even if two sit on one machine", ok: false, why: "Two copies on one machine fail together, so you really have fewer than N." },
            { t: "Keep all replicas in one rack so writes reach quorum faster", ok: false, why: "Lower latency, but one rack or power failure loses every copy." },
            { t: "Pick N random servers per key and record them in a central table", ok: false, why: "That adds a central lookup and per-key metadata; the ring gives placement with no table." },
          ],
        },
        {
          id: "kv.vector-clock",
          q: "Two replicas hold different versions of a key, each with a vector clock. When are the versions in conflict?",
          a: "Compare counters server by server. If every counter in one version is at least the matching counter in the other, it descends from it and wins with no conflict. If each version is ahead somewhere, the writes were concurrent and the client must merge them.",
          points: ["All counters greater or equal means it descends", "Neither dominates means concurrent writes", "Client resolves conflicts, e.g. merging carts", "Cost: client complexity and growing clocks"],
          options: [
            { t: "When each version is ahead on some counter, so neither descends from the other", ok: true },
            { t: "Whenever any counter differs between the two clocks", ok: false, why: "If one is greater or equal on every counter it simply descends from the other." },
            { t: "When one version's counters add up to less than the other's", ok: false, why: "Sums hide which server advanced; you compare counter by counter." },
            { t: "When their wall-clock timestamps are more than a few seconds apart", ok: false, why: "Vector clocks track causality, not physical time; that's last-write-wins." },
            { t: "When the newer write was handled by a different server than the older one", ok: false, why: "Writes move between servers all the time; a different coordinator alone isn't concurrency." },
          ],
        },
      ],
    },
    "handling-failures": {
      attempt: "A cluster of 1,000 nodes needs to notice when one dies, and a replica that was offline for a week must be brought back in sync. How would you do each without every node talking to every other and without copying all the data?",
      recall: [
        {
          id: "kv.gossip",
          q: "Why do large clusters use gossip for failure detection, and how does it work? (select all that apply)",
          a: "All-to-all heartbeats cost O(n squared) messages. With gossip each node bumps its own heartbeat counter and periodically sends its membership list to a few random peers; if a node's counter stops increasing for a while, others mark it down.",
          points: ["All-to-all is O(n^2)", "Each node shares its membership list with a few random peers", "Counter that stops moving means the node is down", "Decentralized and scales"],
          options: [
            { t: "All-to-all heartbeats grow as O(n^2) messages", ok: true },
            { t: "Each node periodically sends its membership list to a few random peers", ok: true },
            { t: "A node whose heartbeat counter stops increasing for a while is marked down", ok: true },
            { t: "A central coordinator collects heartbeats and announces failures", ok: false, why: "That is a bottleneck and single point of failure, which gossip exists to avoid." },
            { t: "A node is marked down the first time one peer fails to reach it", ok: false, why: "One missed contact is often a network blip; gossip waits for the counter to go stale." },
          ],
        },
        {
          id: "kv.hinted-handoff",
          q: "Two of the three replicas for a key are temporarily down. How do writes keep succeeding?",
          a: "Use a sloppy quorum: accept the write on the first W healthy nodes on the ring, even if they aren't the key's usual replicas. A stand-in keeps a hint and hands the data back to the original node once it recovers.",
          points: ["Sloppy quorum uses the next healthy nodes", "Stand-in stores a hint", "Hinted handoff returns data on recovery"],
          options: [
            { t: "A sloppy quorum writes to the next healthy nodes, which keep a hint and hand the data back later", ok: true },
            { t: "Writes are rejected until the replicas return, keeping the quorum strict", ok: false, why: "A valid CP choice, but then writes don't keep succeeding." },
            { t: "The one live replica takes the write and W is lowered to 1 for good", ok: false, why: "Permanently lowering W weakens consistency for every key; the stand-in is temporary." },
            { t: "Clients buffer the writes until all replicas are back", ok: false, why: "A client can crash and lose the buffer; the cluster should hold the data." },
            { t: "Merkle trees rebuild the missing replicas from the survivor right away", ok: false, why: "Merkle trees repair long-term drift by comparison; they don't accept writes during an outage." },
          ],
        },
        {
          id: "kv.merkle",
          q: "How do Merkle trees let two replicas find differing keys cheaply? (select all that apply)",
          a: "Each replica hashes keys into buckets, hashes each bucket, then hashes pairs upward to one root. Compare roots; if they match you're done, otherwise descend only into children whose hashes differ. Transfer scales with the number of differences, not the data size.",
          points: ["Hash buckets, then pairs, up to a root", "Equal roots means in sync", "Descend only into mismatched branches", "Cost proportional to differences"],
          options: [
            { t: "Keys are hashed into buckets, buckets are hashed, and pairs are hashed up to one root", ok: true },
            { t: "Matching roots mean the replicas are in sync and nothing more is compared", ok: true },
            { t: "Only branches whose hashes differ are explored further", ok: true },
            { t: "Data sent scales with the number of differences, not the total data size", ok: true },
            { t: "Each replica sends its full key list and the other side diffs them", ok: false, why: "That ships everything every time, the cost Merkle trees exist to avoid." },
            { t: "The trees are rebuilt and compared on every single write", ok: false, why: "Comparison runs as periodic anti-entropy, not on each write." },
          ],
        },
      ],
    },
    "write-and-read-paths-cassandra-style": {
      attempt: "You need a storage engine that takes a huge stream of writes on spinning or flash disks. How would you lay out writes to make them fast, and what does that cost you when reading a key back?",
      recall: [
        {
          id: "kv.lsm-write",
          q: "Which statements about an LSM-tree write path are correct? (select all that apply)",
          a: "Append the write to a commit log on disk so it survives a crash, put it in the in-memory memtable for fast access, and when the memtable fills, flush it as an immutable sorted SSTable. All disk writes are sequential appends, which is why writes are fast.",
          points: ["Commit log for durability", "Memtable in memory", "Flush to immutable sorted SSTable", "Sequential I/O makes writes fast"],
          options: [
            { t: "The write is appended to a commit log first so it survives a crash", ok: true },
            { t: "The write is then placed in an in-memory memtable", ok: true },
            { t: "A full memtable is flushed as an immutable, sorted SSTable", ok: true },
            { t: "Writes are fast because every disk write is a sequential append", ok: true },
            { t: "SSTables are updated in place when a key changes", ok: false, why: "SSTables are immutable; new versions go to newer files and compaction cleans up." },
            { t: "The memtable gives durability on its own, so the commit log is optional", ok: false, why: "Memory is lost in a crash; the commit log is what makes acknowledged writes survive." },
          ],
        },
        {
          id: "kv.bloom-read",
          q: "A key isn't in the memtable and there are 20 SSTables on disk. How does the read avoid opening all of them?",
          a: "Each SSTable has a Bloom filter that answers either definitely not here or maybe here. The read only opens the SSTables whose filter says maybe, merges what it finds, and returns. Background compaction keeps the number of files down.",
          points: ["Bloom filter per SSTable", "No false negatives, only false positives", "Read only the maybe files and merge", "Compaction limits file count"],
          options: [
            { t: "A Bloom filter per SSTable rules out the files that definitely don't hold the key", ok: true },
            { t: "A Bloom filter per SSTable points to the one file that holds the key", ok: false, why: "Bloom filters only say no or maybe, and several files can say maybe." },
            { t: "It reads only the newest SSTable, which always has the latest value", ok: false, why: "If the key wasn't written recently, only older files hold it." },
            { t: "A global B-tree index maps every key to its SSTable", ok: false, why: "Keeping that index current would bring back the random writes LSM avoids." },
            { t: "Compaction merges all files into one before each read", ok: false, why: "Compaction runs in the background; doing it per read would be far too slow." },
          ],
        },
        {
          id: "kv.lsm-vs-btree",
          q: "Which statements about choosing an LSM tree over a B-tree are correct? (select all that apply)",
          a: "Choose an LSM tree for write-heavy workloads, since it turns writes into sequential appends. You pay with read amplification across several files and spikes from compaction, while a B-tree gives predictable reads with in-place updates but slower random writes.",
          points: ["LSM for heavy write throughput", "Cost: read amplification and compaction spikes", "B-tree: predictable reads, slower random writes"],
          options: [
            { t: "LSM trees suit write-heavy workloads because writes become sequential appends", ok: true },
            { t: "An LSM read may have to check several files, which is read amplification", ok: true },
            { t: "B-trees give more predictable reads but slower random writes", ok: true },
            { t: "LSM trees give faster point reads than B-trees because the data is sorted", ok: false, why: "Both keep data sorted; LSM may check several files, so reads are usually slower." },
            { t: "B-trees fit heavy write streams better because they update in place", ok: false, why: "In-place updates mean random I/O, which is exactly what slows B-tree writes." },
          ],
        },
      ],
    },
    "summary-of-techniques": {
      attempt: "Without looking back, list the problems a distributed key-value store has to solve (spreading data, failures, consistency) and name one technique you'd use for each.",
      recall: [
        {
          id: "kv.technique-map",
          q: "Which mapping of problem to technique is correct?",
          a: "Consistent hashing spreads data and scales incrementally; quorum settings N, W and R tune consistency; sloppy quorum with hinted handoff covers temporary failures; Merkle trees repair permanent drift; virtual nodes handle heterogeneous machines.",
          points: ["Consistent hashing for partitioning and scaling", "Quorum N/W/R for tunable consistency", "Sloppy quorum + hinted handoff for temporary failures", "Merkle trees for drift; virtual nodes for heterogeneity"],
          options: [
            { t: "Spreading data: consistent hashing; temporary failure: hinted handoff; replica drift: Merkle trees", ok: true },
            { t: "Spreading data: consistent hashing; temporary failure: Merkle trees; replica drift: hinted handoff", ok: false, why: "Swapped: hinted handoff covers short outages and Merkle trees repair drift." },
            { t: "Spreading data: virtual nodes; tunable consistency: vector clocks; replica drift: gossip", ok: false, why: "Vector clocks detect conflicts and gossip detects failures; quorum tunes consistency." },
            { t: "Tunable consistency: quorum N, W, R; machines of different sizes: sloppy quorum", ok: false, why: "Different machine sizes get more or fewer virtual nodes, not a sloppy quorum." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
