import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "option-1-multi-master-auto-increment": {
      attempt: "You split one orders table across four database shards and each still uses AUTO_INCREMENT. Which statements are true? (select all that apply)",
      attemptOptions: [
        { t: "Two shards will hand out the same ID, such as 42", ok: true, why: "Each counter starts at 1 and knows nothing of the others." },
        { t: "Starting shard k at k and stepping by 4 avoids clashes, but IDs stop tracking time across shards", ok: true, why: "Each shard climbs at its own pace, so a bigger ID isn't always newer." },
        { t: "The databases detect duplicate IDs across shards and retry", ok: false, why: "Each shard only checks uniqueness against its own rows." },
        { t: "The step-by-4 trick keeps working unchanged when a fifth shard is added", ok: false, why: "The step must change, which breaks the existing pattern." },
      ],
      recall: [
        {
          id: "id.requirements",
          q: "Once data spans many databases, why does auto-increment fail, and what should replacement IDs be? (select all that apply)",
          a: "Each database counts on its own, so two shards both issue the same number. The replacement must be unique system-wide, fit in 64 bits, grow with time so sorting by ID sorts by creation, and be generated quickly without a central bottleneck.",
          points: ["Independent counters collide across shards", "Unique and 64-bit numeric", "Time-ordered", "Fast with no central bottleneck"],
          options: [
            { t: "Each database counts on its own, so two shards hand out the same number", ok: true },
            { t: "IDs must be unique across the whole system and fit in 64 bits", ok: true },
            { t: "IDs should grow with time so sorting by ID sorts by creation", ok: true },
            { t: "IDs must come from one central service so they can never collide", ok: false, why: "A central generator is a bottleneck and single point of failure; the goal is to avoid one." },
            { t: "IDs should be random so they spread evenly across shards", ok: false, why: "Random IDs lose time ordering, which is one of the requirements." },
          ],
        },
        {
          id: "id.multi-master",
          q: "With k servers each stepping their counter by k, what goes wrong as the system grows? (select all that apply)",
          a: "Adding or removing a server changes k and breaks the stepping, it doesn't stretch well across data centers, and IDs from different servers don't increase with time, so you can't sort by ID to get creation order.",
          points: ["Changing server count breaks the step", "Hard across data centers", "Not time-ordered across servers"],
          options: [
            { t: "Adding or removing a server changes k and breaks the stepping", ok: true },
            { t: "It doesn't stretch well across several data centers", ok: true },
            { t: "IDs from different servers don't rise together with time", ok: true },
            { t: "Two servers eventually issue the same ID even if k never changes", ok: false, why: "With a fixed k and distinct offsets the sequences never overlap." },
            { t: "The IDs outgrow 64 bits within days at high write rates", ok: false, why: "A 64-bit counter stepping by k lasts far longer than any real system." },
          ],
        },
      ],
    },
    "option-2-uuid": {
      attempt: "Every service generates a random 128-bit UUID (v4) as each new row's primary key. What do you get? (select all that apply)",
      attemptOptions: [
        { t: "No coordination between services is needed", ok: true, why: "Random 128-bit values almost never collide, so anyone can make one." },
        { t: "Inserts scatter across the B-tree index instead of landing at the end", ok: true, why: "Random keys hit random pages, which hurts cache use and causes splits." },
        { t: "IDs that sort by creation time", ok: false, why: "v4 is random, so order says nothing about age." },
        { t: "IDs that fit in a 64-bit bigint column", ok: false, why: "A UUID is 128 bits, twice the size." },
      ],
      recall: [
        {
          id: "id.uuid-tradeoff",
          q: "When is a random (v4) UUID a poor choice for IDs?",
          a: "It's good when you want zero coordination: any node can create one and collisions are negligible. It falls short when you need 64-bit numeric, time-ordered keys, because v4 UUIDs are 128-bit, random and non-numeric.",
          points: ["No coordination, scales trivially", "128 bits, not 64", "Not time-ordered or numeric (v4)"],
          options: [
            { t: "When you need 64-bit numeric IDs that sort by creation time", ok: true },
            { t: "When many nodes generate IDs at once, since collisions become likely", ok: false, why: "v4 collisions stay negligible even at huge scale." },
            { t: "When IDs are created on many machines with no coordination", ok: false, why: "That is exactly the case UUIDs handle best." },
            { t: "When IDs must not be guessable from the previous one", ok: false, why: "Random UUIDs are hard to guess, so that argues for them." },
          ],
        },
        {
          id: "id.uuid-index",
          q: "Why do random UUID primary keys hurt write performance, and what helps? (select all that apply)",
          a: "Random keys land all over the B-tree, so inserts touch scattered pages instead of appending at the end. UUIDv7 puts a timestamp first so new keys are mostly increasing, though it is still 128 bits.",
          points: ["Random inserts scatter across the index", "Time-first keys append near the end", "UUIDv7 fixes ordering but stays 128-bit"],
          options: [
            { t: "Random keys land all over the B-tree, so inserts touch scattered pages", ok: true },
            { t: "Keys that start with a timestamp mostly append near the end of the index", ok: true },
            { t: "UUIDv7 puts the timestamp first but is still 128 bits", ok: true },
            { t: "The database must scan for collisions on every UUID insert", ok: false, why: "Any unique key gets the same index check; the cost is scattered page writes." },
            { t: "UUIDv7 fixes it by shrinking IDs to 64 bits", ok: false, why: "UUIDv7 stays 128 bits; only the ordering changes." },
            { t: "Hashing the UUID before inserting keeps the index compact", ok: false, why: "A hash is still random, so inserts stay scattered." },
          ],
        },
      ],
    },
    "option-3-ticket-server": {
      attempt: "You stand up one database whose only job is to hand out the next number to anyone who asks. What happens when it goes down?",
      attemptOptions: [
        { t: "Anything that needs a new ID stops, since it is a single point of failure", ok: true, why: "Every insert depends on that one database answering." },
        { t: "Services fall back to their own counters with no risk of duplicates", ok: false, why: "Independent counters collide unless they are coordinated." },
        { t: "Only reads slow down; writes carry on", ok: false, why: "Writes are what need new IDs, so they are what stop." },
        { t: "Adding a second ticket server fixes it with no further work", ok: false, why: "Two servers must be kept from issuing the same numbers, which brings back sync problems." },
      ],
      recall: [
        {
          id: "id.ticket-server",
          q: "What is the main weakness of a central ticket server, and why don't more ticket servers fully fix it?",
          a: "It's simple and gives numeric, increasing IDs that work fine at small to medium scale. But it's a single point of failure, and running several ticket servers brings back the problem of keeping them in sync without overlapping.",
          points: ["Simple, numeric, ordered", "Single point of failure", "Multiple servers reintroduce synchronization problems"],
          options: [
            { t: "It's a single point of failure, and several servers bring back the problem of keeping them in sync", ok: true },
            { t: "Its IDs aren't numeric, and more servers make them longer", ok: false, why: "A ticket server hands out plain increasing integers." },
            { t: "It can't cope at small to medium scale, and more servers only add latency", ok: false, why: "It works fine at that scale; its weakness is availability." },
            { t: "Its IDs collide under load, and more servers make collisions more frequent", ok: false, why: "One counter can't collide with itself; the trouble is coordinating several." },
          ],
        },
      ],
    },
    "option-4-twitter-snowflake": {
      attempt: "Design a 64-bit ID that any machine can generate alone, that never collides and sorts by creation time. Which bit layout works?",
      attemptOptions: [
        { t: "Timestamp in the high bits, then a machine ID, then a counter within the millisecond", ok: true, why: "Time first gives ordering; machine ID plus counter rule out clashes." },
        { t: "Machine ID in the high bits, then the timestamp, then a counter", ok: false, why: "IDs would sort by machine first, not by time." },
        { t: "Timestamp in the high bits, then random bits for the rest", ok: false, why: "Two IDs in the same millisecond can draw the same random bits." },
        { t: "A per-machine counter across all 64 bits, starting from a random offset", ok: false, why: "Ranges can overlap, and nothing ties the order to time." },
      ],
      recall: [
        {
          id: "id.snowflake-layout",
          q: "Which statements about Snowflake's 64-bit layout are correct? (select all that apply)",
          a: "One sign bit, 41 bits of milliseconds since a custom epoch, 5 bits of datacenter ID, 5 bits of machine ID and a 12-bit per-millisecond sequence. Putting the timestamp in the high bits makes numeric order follow creation time.",
          points: ["Sign bit, 41-bit timestamp", "5-bit datacenter, 5-bit machine", "12-bit sequence per millisecond", "Timestamp first means IDs sort by time"],
          options: [
            { t: "41 bits hold milliseconds since a custom epoch", ok: true },
            { t: "5 bits identify the datacenter and 5 bits the machine", ok: true },
            { t: "A 12-bit sequence counts IDs within the same millisecond", ok: true },
            { t: "The timestamp sits in the high bits so numeric order follows creation time", ok: true },
            { t: "The sequence sits in the high bits so one machine's IDs stay together", ok: false, why: "Then order would follow the counter, not time, and IDs wouldn't sort by creation." },
            { t: "The timestamp is 32 bits of seconds since 1970", ok: false, why: "Snowflake uses 41 bits of milliseconds from a custom epoch." },
          ],
        },
        {
          id: "id.snowflake-limits",
          q: "With 41 timestamp bits and 12 sequence bits, how long do Snowflake IDs last and how many can one machine make per second?",
          a: "41 bits of milliseconds covers about 69 years from the chosen epoch. 12 sequence bits allow 4,096 IDs per millisecond per machine, roughly 4 million per second.",
          points: ["41 bits of ms is about 69 years", "4,096 per ms per machine", "About 4 million per second per machine"],
          options: [
            { t: "About 69 years, and about 4 million per second (4,096 per millisecond)", ok: true },
            { t: "About 69 years, and about 4,096 per second", ok: false, why: "4,096 is per millisecond; per second it is about 1,000 times more." },
            { t: "About 7 years, and about 4 million per second", ok: false, why: "2^41 milliseconds is about 69 years, ten times longer." },
            { t: "About 690 years, and about 40 million per second", ok: false, why: "Both are ten times too high." },
          ],
        },
      ],
    },
    "things-to-watch": {
      attempt: "NTP moves a Snowflake server's clock back by two seconds. Which statements are true? (select all that apply)",
      attemptOptions: [
        { t: "It can issue IDs that repeat ones it already handed out", ok: true, why: "The same timestamps come around again with the same machine ID and counters." },
        { t: "The generator should refuse to issue IDs until the clock passes the last timestamp it used", ok: true, why: "Waiting out the gap is the simple way to avoid repeats." },
        { t: "Nothing goes wrong, because the sequence counter keeps IDs unique", ok: false, why: "The counter resets every millisecond, so a repeated millisecond repeats counters." },
        { t: "Nothing goes wrong, because the machine ID is fixed and unique", ok: false, why: "The machine ID only separates machines; it can't tell this machine's old IDs from new ones." },
      ],
      recall: [
        {
          id: "id.clock-backward",
          q: "A Snowflake generator's clock jumps backward. Which statements are right? (select all that apply)",
          a: "The generator would reuse timestamps it already issued, so the same timestamp, machine and sequence can repeat and produce duplicates. Keep clocks synced with NTP and refuse to issue IDs while the clock is behind the last timestamp used.",
          points: ["Reused timestamps can produce duplicate IDs", "Sync clocks with NTP", "Refuse to generate until the clock catches up"],
          options: [
            { t: "It may reuse timestamps it already issued and produce duplicate IDs", ok: true },
            { t: "Keeping clocks synced with NTP limits how often this happens", ok: true },
            { t: "The generator should refuse to issue IDs until the clock passes the last timestamp used", ok: true },
            { t: "Reset the sequence to 0 and carry on, since the sequence keeps IDs unique", ok: false, why: "The sequence only separates IDs within one millisecond; a repeated timestamp can repeat it too." },
            { t: "Nothing breaks, because the machine ID keeps every ID unique", ok: false, why: "The machine ID separates machines; one machine can still repeat its own IDs." },
          ],
        },
        {
          id: "id.public-ids",
          q: "Why avoid exposing internal IDs in public URLs, and what do you do instead? (select all that apply)",
          a: "Sequential IDs reveal your volume, and time-sortable IDs reveal when something was created. Keep the internal bigint for joins and indexing, and expose a separate random public ID.",
          points: ["Sequential IDs leak volume", "Time-ordered IDs leak creation time", "Expose a separate random public ID"],
          options: [
            { t: "Sequential IDs reveal how many records you create", ok: true },
            { t: "Time-sortable IDs reveal when something was created", ok: true },
            { t: "Keep the internal bigint for joins and expose a separate random public ID", ok: true },
            { t: "Switch every primary key to a random UUID instead", ok: false, why: "That brings back scattered index writes; a separate public ID avoids the cost." },
            { t: "Base-62 encode the internal ID so it no longer looks sequential", ok: false, why: "It is the same number spelled differently; anyone can decode it and count." },
          ],
        },
        {
          id: "id.ha-placement",
          q: "Where should the ID generator run, and why?",
          a: "Inside each service, as a library, rather than as a remote call. Every write needs an ID, so a remote generator adds latency and becomes something whose outage stops all writes.",
          points: ["On the critical path of every write", "Run it in-process", "Avoid a remote dependency that can fail"],
          options: [
            { t: "In-process as a library, since every write needs an ID and a remote call adds latency and a failure point", ok: true },
            { t: "As one central service, so all IDs stay globally ordered", ok: false, why: "Snowflake gives rough time order without one; centralizing makes every write depend on it." },
            { t: "In the database as a stored procedure, so IDs commit with the row", ok: false, why: "That ties ID generation to a single database again, the problem sharding created." },
            { t: "As a separate service behind a load balancer, so it scales on its own", ok: false, why: "It is still a network hop on every write, and its outage stops all writes." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
