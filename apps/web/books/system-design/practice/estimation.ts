import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "powers-of-two-data-sizes": {
      attempt: "A service stores 500 million user records of about 1 KB each. Before reading: roughly how much storage is that, and would it fit on one machine?",
      recall: [
        {
          id: "est.magnitude",
          q: "Why do back-of-the-envelope estimates aim for the order of magnitude rather than a precise number?",
          a: "Designs change at each power of ten, not at small differences, so knowing whether something is gigabytes or terabytes, or 10 or 10,000 requests a second, is what settles the debate. Precision costs time and buys nothing for the decision.",
          points: ["Design choices change per power of ten", "Requests per second, bytes stored, bytes moved", "Precision doesn't change the decision"],
        },
        {
          id: "est.sizes",
          q: "Estimate the size of a typical ID, a short text row, a photo and a minute of HD video, and the power of two behind KB, MB, GB, TB and PB.",
          a: "An ID is about 8 bytes, a short text row a few hundred bytes, a photo hundreds of KB to a few MB, and a minute of HD video tens of MB. KB through PB are 2 to the 10, 20, 30, 40 and 50, roughly a thousand, million, billion, trillion and quadrillion.",
          points: ["ID ~8 bytes; text row ~hundreds of bytes", "Photo ~hundreds of KB to a few MB", "HD video ~tens of MB per minute", "Each unit is 2^10 (about 1,000) times the last"],
        },
      ],
    },
    "latency-numbers-worth-memorising": {
      attempt: "A page handler makes 50 sequential database queries, each a network round trip inside the same data center. Roughly how long does that take, and how would that change if the database were in another continent?",
      recall: [
        {
          id: "est.latency-ladder",
          q: "Put these in order and give rough times: memory reference, same-data-center round trip, disk seek, cross-continent round trip.",
          a: "Memory reference about 100 ns, same-data-center round trip about 0.5 ms, disk seek about 10 ms, and a cross-continent round trip about 150 ms. Each step is orders of magnitude slower than the last.",
          points: ["Memory ~100 ns", "In-DC round trip ~0.5 ms", "Disk seek ~10 ms", "Cross-continent ~150 ms"],
        },
        {
          id: "est.latency-lessons",
          q: "What design lessons follow from the latency numbers?",
          a: "Keep hot data in memory and avoid random disk seeks, preferring sequential reads. Compression is cheap, so compress before sending over the network. Each network hop is worth thousands of memory reads, so N+1 query patterns and multiple cross-region calls per request make a design slow.",
          points: ["Memory far faster than disk; avoid seeks", "Compress before sending", "Network calls are expensive: avoid N+1", "Several cross-region calls per request always feel slow"],
        },
      ],
    },
    "availability-numbers": {
      attempt: "Your request passes through three services in a chain, each available 99.9% of the time. Before reading: is the whole path more or less available than 99.9%, and roughly by how much?",
      recall: [
        {
          id: "est.nines",
          q: "Roughly how much downtime per year do 99.9% and 99.99% allow, and how does each extra nine change that?",
          a: "99.9% allows about 8.8 hours a year and 99.99% about 53 minutes. Every additional nine cuts allowed downtime by a factor of ten.",
          points: ["99.9% ≈ 8.8 hours/year", "99.99% ≈ 53 minutes/year", "Each nine is 10× less downtime"],
        },
        {
          id: "est.chain",
          q: "How does availability combine across hard dependencies, and what does that imply for design?",
          a: "It multiplies: three 99.9% services in series give about 99.7%. Every hard dependency you add lowers the ceiling of what you can promise, so an SLA has to account for the whole chain.",
          points: ["Availabilities multiply in series", "3 × 99.9% ≈ 99.7%", "More hard dependencies, lower achievable SLA"],
        },
      ],
    },
    "the-method": {
      attempt: "A photo-sharing app has 10 million daily users who each upload 2 photos of 500 KB. Estimate the average upload QPS and the storage needed per year.",
      recall: [
        {
          id: "est.steps",
          q: "Walk through the steps of a capacity estimate from assumptions to storage.",
          a: "Write assumptions down (DAU, actions per user, size per action, read/write ratio, retention). QPS is daily requests divided by about 10^5 seconds; peak is around twice that. Storage is writes per day times size times days times years times replicas. Round hard and label every unit.",
          points: ["State assumptions explicitly", "QPS = daily requests / ~10^5; peak ≈ 2×", "Storage = writes × size × days × years × replicas", "Round aggressively; label units"],
        },
        {
          id: "est.apply",
          q: "Someone proposes sharding a table that takes 20 writes a second and holds 5 GB. How do you use estimation to respond?",
          a: "Put the numbers on the table first: 20 writes a second and 5 GB are tiny for a single relational database. A well-indexed Postgres handles that easily, so sharding, queues or extra caches add cost without solving a real problem.",
          points: ["Estimate before choosing components", "Those numbers fit one database easily", "Complexity must be justified by a real limit"],
        },
      ],
    },
    "handy-reference-values": {
      attempt: "Without a calculator: if a service gets 100 million requests a day, how many requests per second is that on average?",
      recall: [
        {
          id: "est.ref-conversions",
          q: "Give the quick conversions from requests per day to QPS, and the seconds in a day, month and year.",
          a: "A day is about 86,400 seconds, call it 10^5; a month about 2.5 × 10^6 and a year about 3 × 10^7. So 1 M requests a day is about 12 QPS, 100 M about 1,200 and 1 B about 12,000.",
          points: ["Day ≈ 10^5 s; month ≈ 2.5 × 10^6; year ≈ 3 × 10^7", "1 M/day ≈ 12 QPS", "100 M/day ≈ 1,200; 1 B/day ≈ 12,000"],
        },
        {
          id: "est.ref-capacity",
          q: "Roughly how much load can one Postgres, one Redis node and one web server handle, and how would you use that?",
          a: "A tuned Postgres does thousands to tens of thousands of simple queries a second, a Redis node around 100k operations a second, and a web server 1k to 10k simple requests a second. Divide your peak QPS by these to see how many boxes you need, or whether one is enough.",
          points: ["Postgres: thousands to tens of thousands q/s", "Redis: ~100k ops/s", "Web server: ~1k to 10k req/s", "Divide peak QPS by capacity to size the fleet"],
        },
      ],
    },
  },
} satisfies ChapterPractice
