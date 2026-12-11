import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "option-1-multi-master-auto-increment": {
      attempt: "You split one orders table across four database shards and each still uses AUTO_INCREMENT. What goes wrong, and how could you change the counters so no two shards ever hand out the same ID?",
      recall: [
        {
          id: "id.requirements",
          q: "Why can't you just keep using each database's auto-increment once data is spread over many databases, and what properties should the replacement IDs have?",
          a: "Each database counts on its own, so two shards both issue the same number. The replacement must be unique system-wide, fit in 64 bits, grow with time so sorting by ID sorts by creation, and be generated quickly without a central bottleneck.",
          points: ["Independent counters collide across shards", "Unique and 64-bit numeric", "Time-ordered", "Fast with no central bottleneck"],
        },
        {
          id: "id.multi-master",
          q: "With k servers each stepping by k, what breaks as the system grows?",
          a: "Adding or removing a server changes k and breaks the stepping, it doesn't stretch well across data centers, and IDs from different servers don't increase with time, so you can't sort by ID to get creation order.",
          points: ["Changing server count breaks the step", "Hard across data centers", "Not time-ordered across servers"],
        },
      ],
    },
    "option-2-uuid": {
      attempt: "Every service could just generate a random 128-bit value for each new row. What would you gain, and what might hurt once those values are primary keys in a large B-tree index?",
      recall: [
        {
          id: "id.uuid-tradeoff",
          q: "When is a UUID a good choice for IDs, and when does it fall short?",
          a: "It's good when you want zero coordination: any node can create one and collisions are negligible. It falls short when you need 64-bit numeric, time-ordered keys, because v4 UUIDs are 128-bit, random and non-numeric.",
          points: ["No coordination, scales trivially", "128 bits, not 64", "Not time-ordered or numeric (v4)"],
        },
        {
          id: "id.uuid-index",
          q: "Why do random UUID primary keys hurt database write performance, and what partial fix exists?",
          a: "Random keys land all over the B-tree, so inserts touch scattered pages instead of appending at the end. UUIDv7 puts a timestamp first so new keys are mostly increasing, though it is still 128 bits.",
          points: ["Random inserts scatter across the index", "Time-first keys append near the end", "UUIDv7 fixes ordering but stays 128-bit"],
        },
      ],
    },
    "option-3-ticket-server": {
      attempt: "You stand up one database whose only job is to hand out the next number to anyone who asks. What happens to the rest of the system when that database goes down?",
      recall: [
        {
          id: "id.ticket-server",
          q: "What makes a central ticket server attractive, and why doesn't adding more ticket servers fully fix its weakness?",
          a: "It's simple and gives numeric, increasing IDs that work fine at small to medium scale. But it's a single point of failure, and running several ticket servers brings back the problem of keeping them in sync without overlapping.",
          points: ["Simple, numeric, ordered", "Single point of failure", "Multiple servers reintroduce synchronization problems"],
        },
      ],
    },
    "option-4-twitter-snowflake": {
      attempt: "Design a 64-bit ID that any machine can generate on its own without asking anyone, that never collides, and that sorts by creation time. How would you split up the bits?",
      recall: [
        {
          id: "id.snowflake-layout",
          q: "Describe how Snowflake divides its 64 bits and explain why the timestamp sits in the high bits.",
          a: "One sign bit, 41 bits of milliseconds since a custom epoch, 5 bits of datacenter ID, 5 bits of machine ID and a 12-bit per-millisecond sequence. Putting the timestamp in the high bits makes numeric order follow creation time.",
          points: ["Sign bit, 41-bit timestamp", "5-bit datacenter, 5-bit machine", "12-bit sequence per millisecond", "Timestamp first means IDs sort by time"],
        },
        {
          id: "id.snowflake-limits",
          q: "Using the bit widths, work out how long Snowflake IDs last and how many one machine can produce per second.",
          a: "41 bits of milliseconds covers about 69 years from the chosen epoch. 12 sequence bits allow 4,096 IDs per millisecond per machine, roughly 4 million per second.",
          points: ["41 bits of ms is about 69 years", "4,096 per ms per machine", "About 4 million per second per machine"],
        },
      ],
    },
    "things-to-watch": {
      attempt: "A Snowflake generator's server clock gets corrected backward by NTP by two seconds. What could go wrong, and what would you make the generator do?",
      recall: [
        {
          id: "id.clock-backward",
          q: "Why is a backward clock jump dangerous for Snowflake, and how do you guard against it?",
          a: "The generator would reuse timestamps it already issued, so the same timestamp, machine and sequence can repeat and produce duplicates. Keep clocks synced with NTP and refuse to issue IDs while the clock is behind the last timestamp used.",
          points: ["Reused timestamps can produce duplicate IDs", "Sync clocks with NTP", "Refuse to generate until the clock catches up"],
        },
        {
          id: "id.public-ids",
          q: "Why might you not want to expose your internal IDs in public URLs, and what do you do instead?",
          a: "Sequential IDs reveal your volume, and time-sortable IDs reveal when something was created. Keep the internal bigint for joins and indexing, and expose a separate random public ID.",
          points: ["Sequential IDs leak volume", "Time-ordered IDs leak creation time", "Expose a separate random public ID"],
        },
        {
          id: "id.ha-placement",
          q: "Where should the ID generator run, and why?",
          a: "Inside each service, as a library, rather than as a remote call. Every write needs an ID, so a remote generator adds latency and becomes something whose outage stops all writes.",
          points: ["On the critical path of every write", "Run it in-process", "Avoid a remote dependency that can fail"],
        },
      ],
    },
  },
} satisfies ChapterPractice
