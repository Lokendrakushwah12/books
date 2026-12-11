import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "powers-of-two-data-sizes": {
      attempt: "A service stores 500 million user records of about 1 KB each. Roughly how much storage is that?",
      attemptOptions: [
        { t: "About 500 GB, which fits on one machine's disk", ok: true, why: "500 million times 1 KB is 500 billion bytes, half a terabyte." },
        { t: "About 500 MB", ok: false, why: "That is off by a factor of 1,000; a million KB is already a GB." },
        { t: "About 500 TB, so it needs a cluster", ok: false, why: "That is 1,000 times too big; it is half a terabyte." },
        { t: "About 50 GB", ok: false, why: "Ten times too small; 500 million KB is 500 GB." },
      ],
      recall: [
        {
          id: "est.magnitude",
          q: "Why do back-of-the-envelope estimates aim for the order of magnitude rather than a precise number?",
          a: "Designs change at each power of ten, not at small differences, so knowing whether something is gigabytes or terabytes, or 10 or 10,000 requests a second, is what settles the debate. Precision costs time and buys nothing for the decision.",
          points: ["Design choices change per power of ten", "Requests per second, bytes stored, bytes moved", "Precision doesn't change the decision"],
          options: [
            { t: "Design choices flip at each power of ten, so knowing GB versus TB settles the decision and extra precision doesn't", ok: true },
            { t: "Precise numbers are impossible to get before launch, so any rough figure is as good as another", ok: false, why: "Rough is fine, but being off by an order of magnitude leads to the wrong design." },
            { t: "Interviewers and reviewers penalise exact arithmetic as a waste of time", ok: false, why: "The reason is about decisions, not etiquette: small differences don't change the design." },
            { t: "Hardware is so cheap that capacity planning no longer matters", ok: false, why: "Estimates still decide whether you need one box or a fleet, which matters a lot." },
          ],
        },
        {
          id: "est.sizes",
          q: "Which of these size estimates are about right? (select all that apply)",
          a: "An ID is about 8 bytes, a short text row a few hundred bytes, a photo hundreds of KB to a few MB, and a minute of HD video tens of MB. KB through PB are 2 to the 10, 20, 30, 40 and 50, roughly a thousand, million, billion, trillion and quadrillion.",
          points: ["ID ~8 bytes; text row ~hundreds of bytes", "Photo ~hundreds of KB to a few MB", "HD video ~tens of MB per minute", "Each unit is 2^10 (about 1,000) times the last"],
          options: [
            { t: "A numeric ID is around 8 bytes, and a short text row a few hundred bytes", ok: true },
            { t: "A photo is somewhere from a few hundred KB up to a few MB", ok: true },
            { t: "A minute of HD video is in the tens of MB", ok: true },
            { t: "Each step from KB to MB to GB to TB to PB is a factor of about 1,000 (2^10)", ok: true },
            { t: "A minute of HD video is in the tens of GB", ok: false, why: "That is off by about a thousand; it is tens of MB per minute." },
            { t: "A photo is typically a few KB, about the size of a text row", ok: false, why: "Photos are hundreds of KB to MB, roughly a thousand times bigger than a text row." },
          ],
        },
      ],
    },
    "latency-numbers-worth-memorising": {
      attempt: "A page handler makes 50 sequential database queries, each a network round trip. Which estimates are about right? (select all that apply)",
      attemptOptions: [
        { t: "About 25 ms if the database is in the same data center", ok: true, why: "Each in-DC round trip is about half a millisecond." },
        { t: "About 7 to 8 seconds if the database is on another continent", ok: true, why: "A cross-continent round trip is about 150 ms, paid 50 times." },
        { t: "Network time is negligible next to the query work", ok: false, why: "Each round trip costs as much as thousands of memory reads." },
        { t: "Moving the database to another continent adds only a few ms in total", ok: false, why: "Every one of the 50 calls pays the 150 ms trip." },
      ],
      recall: [
        {
          id: "est.latency-ladder",
          q: "Which of these rough latencies are about right? (select all that apply)",
          a: "Memory reference about 100 ns, same-data-center round trip about 0.5 ms, disk seek about 10 ms, and a cross-continent round trip about 150 ms. Each step is orders of magnitude slower than the last.",
          points: ["Memory ~100 ns", "In-DC round trip ~0.5 ms", "Disk seek ~10 ms", "Cross-continent ~150 ms"],
          options: [
            { t: "A main memory reference takes about 100 ns", ok: true },
            { t: "A round trip inside one data center takes about half a millisecond", ok: true },
            { t: "A cross-continent round trip takes about 150 ms", ok: true },
            { t: "A disk seek takes about 10 microseconds", ok: false, why: "A spinning-disk seek is about 10 ms, a thousand times slower than that." },
            { t: "A round trip inside one data center takes about 50 ms", ok: false, why: "That is about a hundred times too slow; in-DC round trips are around 0.5 ms." },
          ],
        },
        {
          id: "est.latency-lessons",
          q: "Which design lessons follow from the latency numbers? (select all that apply)",
          a: "Keep hot data in memory and avoid random disk seeks, preferring sequential reads. Compression is cheap, so compress before sending over the network. Each network hop is worth thousands of memory reads, so N+1 query patterns and multiple cross-region calls per request make a design slow.",
          points: ["Memory far faster than disk; avoid seeks", "Compress before sending", "Network calls are expensive: avoid N+1", "Several cross-region calls per request always feel slow"],
          options: [
            { t: "Keep hot data in memory and prefer sequential reads over random seeks", ok: true },
            { t: "Compress data before sending it, since CPU is cheap next to the network", ok: true },
            { t: "Avoid N+1 query patterns, because each round trip costs thousands of memory reads", ok: true },
            { t: "Skip compression on the network path, since its CPU cost outweighs the bytes saved", ok: false, why: "Compression is cheap relative to network transfer, so it usually wins." },
            { t: "Spreading one request across several regions is fine as long as each call is small", ok: false, why: "Each cross-region round trip is about 150 ms regardless of payload size." },
          ],
        },
      ],
    },
    "availability-numbers": {
      attempt: "Your request passes through three services in a chain, each available 99.9% of the time. How available is the whole path?",
      attemptOptions: [
        { t: "About 99.7%, a bit lower than each service", ok: true, why: "Availability multiplies along a chain: 0.999 cubed is about 0.997." },
        { t: "99.9%, the same as each service", ok: false, why: "Any of the three failing breaks the request, so the risks add up." },
        { t: "Higher than 99.9%, since there are three of them", ok: false, why: "That holds for redundant copies, not for a chain where all must work." },
        { t: "About 97%", ok: false, why: "Each service loses 0.1%, so three lose about 0.3%, not 3%." },
      ],
      recall: [
        {
          id: "est.nines",
          q: "Roughly how much downtime per year do 99.9% and 99.99% allow?",
          a: "99.9% allows about 8.8 hours a year and 99.99% about 53 minutes. Every additional nine cuts allowed downtime by a factor of ten.",
          points: ["99.9% ≈ 8.8 hours/year", "99.99% ≈ 53 minutes/year", "Each nine is 10× less downtime"],
          options: [
            { t: "About 8.8 hours and about 53 minutes; each extra nine is ten times less downtime", ok: true },
            { t: "About 88 hours and about 8.8 hours; each extra nine is ten times less downtime", ok: false, why: "88 hours is 99% (two nines); 99.9% is about 8.8 hours." },
            { t: "About 53 minutes and about 5 minutes; each extra nine is ten times less downtime", ok: false, why: "Those are the figures for 99.99% and 99.999%, one nine further along." },
            { t: "About 8.8 hours and about 4.4 hours; each extra nine halves the downtime", ok: false, why: "Each nine divides downtime by ten, not by two." },
          ],
        },
        {
          id: "est.chain",
          q: "Which statements about availability across hard dependencies are true? (select all that apply)",
          a: "It multiplies: three 99.9% services in series give about 99.7%. Every hard dependency you add lowers the ceiling of what you can promise, so an SLA has to account for the whole chain.",
          points: ["Availabilities multiply in series", "3 × 99.9% ≈ 99.7%", "More hard dependencies, lower achievable SLA"],
          options: [
            { t: "Availabilities of services in series multiply together", ok: true },
            { t: "Three 99.9% services in a chain give roughly 99.7% overall", ok: true },
            { t: "Each hard dependency you add lowers the best SLA you can promise", ok: true },
            { t: "The chain is as available as its weakest member, so three 99.9% services give 99.9%", ok: false, why: "Any one failing breaks the request, so the failures add up and the total is lower." },
            { t: "Adding more services in series raises availability because work is spread out", ok: false, why: "That is the effect of redundancy in parallel; in series each extra hop is another way to fail." },
          ],
        },
      ],
    },
    "the-method": {
      attempt: "A photo-sharing app has 10 million daily users who each upload 2 photos of 500 KB. Which estimates are about right? (select all that apply)",
      attemptOptions: [
        { t: "About 230 uploads per second on average", ok: true, why: "20 million uploads divided by about 86,400 seconds." },
        { t: "About 10 TB of new photos per day", ok: true, why: "20 million photos times 500 KB is 10 TB." },
        { t: "About 3.6 PB of photos per year, before replication", ok: true, why: "10 TB a day times 365 days." },
        { t: "About 20,000 uploads per second on average", ok: false, why: "That divides by 1,000 instead of the seconds in a day." },
        { t: "About 3.6 TB of photos per year", ok: false, why: "One day alone is already 10 TB." },
      ],
      recall: [
        {
          id: "est.steps",
          q: "Which steps belong in a capacity estimate from assumptions to storage? (select all that apply)",
          a: "Write assumptions down (DAU, actions per user, size per action, read/write ratio, retention). QPS is daily requests divided by about 10^5 seconds; peak is around twice that. Storage is writes per day times size times days times years times replicas. Round hard and label every unit.",
          points: ["State assumptions explicitly", "QPS = daily requests / ~10^5; peak ≈ 2×", "Storage = writes × size × days × years × replicas", "Round aggressively; label units"],
          options: [
            { t: "Write down assumptions such as DAU, actions per user, size, read/write ratio and retention", ok: true },
            { t: "Get QPS by dividing daily requests by about 10^5 seconds, and take peak as roughly double", ok: true },
            { t: "Get storage from writes per day times size times days times years times replicas", ok: true },
            { t: "Round aggressively and put a unit on every number", ok: true },
            { t: "Get QPS by dividing daily requests by 3,600, the seconds in an hour", ok: false, why: "A day has about 86,400 seconds; dividing by 3,600 overstates QPS by about 24 times." },
            { t: "Leave out replicas, since they are an operational detail rather than capacity", ok: false, why: "Replicas multiply the storage you actually provision, often by three." },
          ],
        },
        {
          id: "est.apply",
          q: "Someone proposes sharding a table that takes 20 writes a second and holds 5 GB. What is the best response?",
          a: "Put the numbers on the table first: 20 writes a second and 5 GB are tiny for a single relational database. A well-indexed Postgres handles that easily, so sharding, queues or extra caches add cost without solving a real problem.",
          points: ["Estimate before choosing components", "Those numbers fit one database easily", "Complexity must be justified by a real limit"],
          options: [
            { t: "Point out that 20 writes a second and 5 GB fit one indexed Postgres easily, so sharding adds cost for no gain", ok: true },
            { t: "Agree, since sharding early avoids a painful migration later", ok: false, why: "Sharding is a near one-way door; doing it for load you don't have just adds complexity." },
            { t: "Suggest a write queue in front of the table instead of sharding", ok: false, why: "20 writes a second needs no buffering; a queue is still complexity without a real limit." },
            { t: "Suggest moving the table to a NoSQL store that shards automatically", ok: false, why: "The numbers show no limit to escape, so switching stores trades away relational features for nothing." },
          ],
        },
      ],
    },
    "handy-reference-values": {
      attempt: "Without a calculator: if a service gets 100 million requests a day, about how many requests per second is that on average?",
      attemptOptions: [
        { t: "About 1,200", ok: true, why: "A day is about 86,400 seconds, so 100 million divided by that is roughly 1,200." },
        { t: "About 70,000", ok: false, why: "That divides by minutes in a day, not seconds." },
        { t: "About 100,000", ok: false, why: "That divides by 1,000 rather than by the seconds in a day." },
        { t: "About 12", ok: false, why: "That is the rate for 1 million a day, not 100 million." },
      ],
      recall: [
        {
          id: "est.ref-conversions",
          q: "Roughly how many requests per second on average is 100 million requests a day?",
          a: "A day is about 86,400 seconds, call it 10^5; a month about 2.5 × 10^6 and a year about 3 × 10^7. So 1 M requests a day is about 12 QPS, 100 M about 1,200 and 1 B about 12,000.",
          points: ["Day ≈ 10^5 s; month ≈ 2.5 × 10^6; year ≈ 3 × 10^7", "1 M/day ≈ 12 QPS", "100 M/day ≈ 1,200; 1 B/day ≈ 12,000"],
          options: [
            { t: "About 1,200, since a day is roughly 10^5 seconds", ok: true, why: "Handy anchors: 1 M a day is about 12 QPS, and a year is about 3 × 10^7 seconds." },
            { t: "About 120, since a day is roughly 10^6 seconds", ok: false, why: "A day is about 86,400 seconds, closer to 10^5, so this is ten times too low." },
            { t: "About 12,000, since a day is roughly 10^4 seconds", ok: false, why: "12,000 QPS is what 1 billion a day works out to." },
            { t: "About 28,000, dividing by the 3,600 seconds in an hour", ok: false, why: "Dividing by an hour's seconds treats the whole day's traffic as arriving in one hour." },
          ],
        },
        {
          id: "est.ref-capacity",
          q: "Which rough single-node capacities, and ways of using them, are right? (select all that apply)",
          a: "A tuned Postgres does thousands to tens of thousands of simple queries a second, a Redis node around 100k operations a second, and a web server 1k to 10k simple requests a second. Divide your peak QPS by these to see how many boxes you need, or whether one is enough.",
          points: ["Postgres: thousands to tens of thousands q/s", "Redis: ~100k ops/s", "Web server: ~1k to 10k req/s", "Divide peak QPS by capacity to size the fleet"],
          options: [
            { t: "A tuned Postgres handles thousands to tens of thousands of simple queries a second", ok: true },
            { t: "One Redis node handles around 100k operations a second", ok: true },
            { t: "Divide peak QPS by per-node capacity to see how many machines you need", ok: true },
            { t: "One Redis node handles around 1,000 operations a second", ok: false, why: "That is about a hundred times too low; Redis does around 100k simple ops a second." },
            { t: "Size the fleet from average QPS, since peaks are short", ok: false, why: "You must survive the peak, which is commonly about twice the average or more." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
