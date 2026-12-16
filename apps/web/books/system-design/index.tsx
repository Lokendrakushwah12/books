import type { Book, Chapter } from "@/books/types"
import { HashRing } from "@/components/HashRing"
import sections from "./sections.json"
import { prereqs } from "./prereqs"
import { practice } from "./practice"
import { scenarios } from "./practice/scenarios"
import { SystemDesignArt } from "./cover"

const chapters: Chapter[] = [
  { part: "Start here", slug: "before-you-start", n: "0", title: "Before you start", blurb: "The vocabulary the rest assumes: one request end to end, where data lives, how systems are measured, and hashing." },
  { part: "Foundations", slug: "scale", n: "1", title: "Scale from zero to millions", blurb: "Every big system is a small one that hit a wall. The walls, in order, and the move that gets past each." },
  { part: "Foundations", slug: "estimation", n: "2", title: "Back-of-the-envelope estimation", blurb: "Five numbers and a calculator decide most architecture arguments before they start." },
  { part: "Foundations", slug: "framework", n: "3", title: "A framework for any design", blurb: "Scope, sketch, dive, wrap. How to think about a design problem at work or in an interview." },
  { part: "Building blocks", slug: "rate-limiter", n: "4", title: "Rate limiter", blurb: "Count requests per key per window, cheaply, across many servers." },
  { part: "Building blocks", slug: "consistent-hashing", n: "5", title: "Consistent hashing", blurb: "Spread keys over servers so adding one moves a sliver, not everything." },
  { part: "Building blocks", slug: "key-value-store", n: "6", title: "Key-value store", blurb: "CAP, quorums, vector clocks, gossip, Merkle trees: the vocabulary of every distributed database." },
  { part: "Building blocks", slug: "unique-id", n: "7", title: "Unique IDs at scale", blurb: "Sortable, 64-bit, no coordination. Why Snowflake beats auto-increment and UUID." },
  { part: "Systems", slug: "url-shortener", n: "8", title: "URL shortener", blurb: "Read-heavy, tiny records, one hard choice: hash or counter." },
  { part: "Systems", slug: "web-crawler", n: "9", title: "Web crawler", blurb: "A BFS over the internet that has to be polite, deduplicated and unkillable." },
  { part: "Systems", slug: "notifications", n: "10", title: "Notification system", blurb: "Queues per channel, retries, dedupe, and the third parties you don't control." },
  { part: "Systems", slug: "news-feed", n: "11", title: "News feed", blurb: "Fan-out on write vs on read, and why the answer is both." },
  { part: "Systems", slug: "chat", n: "12", title: "Chat system", blurb: "Long-lived connections, stateful servers, per-channel ordered IDs, presence." },
  { part: "Systems", slug: "autocomplete", n: "13", title: "Search autocomplete", blurb: "A trie with answers cached in every node, rebuilt offline, served from memory." },
  { part: "Systems", slug: "youtube", n: "14", title: "Video platform", blurb: "Upload direct to blob storage, transcode as a DAG, stream from a CDN, watch the bill." },
  { part: "Systems", slug: "google-drive", n: "15", title: "File sync (Drive)", blurb: "Split files into blocks, sync only deltas, keep metadata strongly consistent." },
  { part: "Reference", slug: "cheat-sheet", n: "A", title: "Cheat sheet", blurb: "Every tradeoff, number and pattern on one page. Come back to this one." },
  { part: "Reference", slug: "glossary", n: "B", title: "Glossary", blurb: "Every term, defined once, in plain words." },
];

export const systemDesign: Book = {
  slug: "system-design",
  title: "Learn System Design",
  short: "system design",
  tagline: "From one server to millions of users",
  source: { title: "System Design Interview, Vol. 1", author: "Alex Xu" },
  blurb:
    "The dozen parts every large system is built from, why each exists, and what each costs you. Rewritten from first principles for day-to-day engineering, with simulators you can drag.",
  cover: { board: "#ebe7da", inks: ["#2a4c9c", "#ff4f9a"], Art: SystemDesignArt },
  highlights: ["Twelve building blocks, from first principles", "Every tradeoff with its numbers", "Eight systems you design before reading"],
  chapters,
  sections,
  intro: {
    heading: "Everything before the first outage",
    body: [
      "Every large system is built from the same dozen parts: load balancers, caches, queues, replicas, shards, hashes and IDs. Each one fixes a specific wall a small system hits, and each one costs you something (latency, consistency, money, or complexity).",
      "This companion follows the book's chapters, rewritten from first principles for day-to-day engineering, with simulators for the ideas you grasp faster by dragging a slider than by reading a paragraph.",
    ],
  },
  prereqs,
  practice,
  scenarios,
  featured: { from: "Chapter 5", caption: "Add servers and virtual nodes, and watch how evenly keys spread and how many move.", Figure: HashRing },
}
