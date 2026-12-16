import type { Prereqs } from "@/books/types"

export const prereqs: Prereqs = {
  assumes: "This book assumes you know how a web request reaches a server and back, what a database, index and cache are, and the difference between latency and throughput.",
  check: [
    {
      q: "Before a browser can send a request to example.com, what turns the name into an address it can connect to?",
      options: [
        { t: "DNS", ok: true, why: "DNS maps names to IP addresses, and the answer is cached." },
        { t: "IP", ok: false, why: "An IP address is what the name gets turned into, not what does the turning." },
        { t: "A load balancer", ok: false, why: "A load balancer sits behind the address and spreads requests over servers." },
        { t: "The database", ok: false, why: "The database is behind the server; the browser never talks to it." },
      ],
    },
    {
      q: "Adding more identical servers behind a load balancer mainly improves which?",
      options: [
        { t: "Throughput: how many requests per second you can handle", ok: true, why: "More machines share the load; each request isn't faster." },
        { t: "Latency: how long a single request takes", ok: false, why: "One request still runs on one server at the same speed." },
        { t: "Durability of the data in the database", ok: false, why: "That needs replicas of the data, not more app servers." },
        { t: "The amount of memory available to each individual server", ok: false, why: "That's vertical scaling, a bigger machine." },
      ],
    },
    {
      q: "Which are true? (select all that apply)",
      options: [
        { t: "An index lets a database find rows without scanning the whole table", ok: true, why: "It's a sorted lookup structure kept beside the table." },
        { t: "A cache keeps frequently read data in memory in front of a slower store", ok: true, why: "A hit skips the slow read." },
        { t: "A cache is a safe place to keep the only copy of important data", ok: false, why: "Caches are volatile; data in memory is lost on restart." },
        { t: "A replica is the same table split across machines by key", ok: false, why: "That's sharding; a replica is a full copy on another machine." },
      ],
    },
  ],
}
