export type Chapter = { slug: string; n: string; title: string; blurb: string; part: string };

export const chapters: Chapter[] = [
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

import sections from "@/content/sections.json"

export type Section = { slug: string; file: string; title: string; n: string; index: number }

const manifest = sections as Record<string, { slug: string; file: string; title?: string }[]>

export function sectionsOf(c: Chapter): Section[] {
  return manifest[c.slug].map((s, i) => ({
    ...s,
    title: s.title ?? c.title,
    n: /^\d/.test(c.n) ? `${c.n}.${i + 1}` : c.n,
    index: i,
  }))
}

export const chapterLabel = (c: Chapter) => (/^\d/.test(c.n) ? `Chapter ${c.n}` : `Appendix ${c.n}`)

export const sectionHref = (c: Chapter, s: { slug: string }) => `/ch/${c.slug}/${s.slug}`

export function locate(chapterSlug: string, sectionSlug: string) {
  const ci = chapters.findIndex((c) => c.slug === chapterSlug)
  if (ci < 0) return null
  const chapter = chapters[ci]
  const secs = sectionsOf(chapter)
  const si = secs.findIndex((s) => s.slug === sectionSlug)
  if (si < 0) return null
  const prevChapter = chapters[ci - 1]
  const nextChapter = chapters[ci + 1]
  const prev = si > 0
    ? { chapter, section: secs[si - 1] }
    : prevChapter ? { chapter: prevChapter, section: sectionsOf(prevChapter).at(-1)! } : null
  const next = si < secs.length - 1
    ? { chapter, section: secs[si + 1] }
    : nextChapter ? { chapter: nextChapter, section: sectionsOf(nextChapter)[0] } : null
  return { chapter, section: secs[si], sections: secs, prev, next }
}

export const parts = [...new Set(chapters.map((c) => c.part))];
