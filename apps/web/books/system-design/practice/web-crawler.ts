import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "You must crawl 1 billion HTML pages a month and keep them for 5 years. Estimate pages per second and total storage, and list what about the real web will make this harder than the one-line algorithm suggests.",
      recall: [
        {
          id: "wc.estimates",
          q: "Estimate pages per second and 5-year storage for 1 billion pages a month at about 500 KB per page.",
          a: "1 billion divided by 30 days and 86,400 seconds is about 400 pages per second, with peaks near 800. At 500 KB each that's 500 TB a month, about 30 PB over 5 years.",
          points: ["About 400 pages/s, peak about 800", "500 TB per month", "About 30 PB over 5 years"],
        },
        {
          id: "wc.why-hard",
          q: "The crawl algorithm fits in one line. Why is the system hard, and which qualities must the design have as a result?",
          a: "The web is huge, hostile with traps and spam, easy to overload, and constantly changing. So the crawler must be scalable through parallelism, robust to bad HTML and crashes, polite to sites, and extensible to new content types.",
          points: ["Huge, hostile, easy to overload, always changing", "Scalable and robust", "Polite and extensible"],
        },
      ],
    },
    "the-components": {
      attempt: "Starting from a list of seed URLs, sketch every step a page goes through from being queued to its links being queued in turn. Where would you check for repeats?",
      recall: [
        {
          id: "wc.loop",
          q: "Describe the crawl loop from the frontier back to the frontier, naming each component.",
          a: "The frontier hands URLs to the downloader, which resolves hosts with DNS and fetches pages. The parser validates them, the content-seen check drops duplicates, then pages go to storage and the URL extractor. Links pass through the URL filter and the URL-seen check before rejoining the frontier.",
          points: ["Frontier to downloader with DNS", "Parser then content-seen check", "Storage and URL extractor", "URL filter and URL-seen before the frontier"],
        },
        {
          id: "wc.dedup",
          q: "How do you detect duplicate pages and already-seen URLs cheaply, and why bother?",
          a: "Compare hashes of page content rather than full text, since about 30% of the web is duplicated. Track visited or queued URLs in a Bloom filter or hash table so you don't loop or repeat downloads.",
          points: ["Content hashes, not full-text comparison", "About 30% of pages are duplicates", "Bloom filter or hash table for seen URLs", "Prevents loops and wasted work"],
        },
        {
          id: "wc.dns-parser",
          q: "Why cache DNS and run the parser separately from the downloader?",
          a: "DNS lookups are slow and often a bottleneck, so caching them keeps downloads moving. Parsing is CPU work that would hold up fetching, so running it separately keeps the downloader busy downloading.",
          points: ["DNS is often the bottleneck", "Cache resolutions", "Separate parsing so it doesn't slow downloads"],
        },
      ],
    },
    "bfs-not-dfs": {
      attempt: "You traverse the web as a graph with a simple first-in, first-out queue. What happens to a site whose homepage links to 500 of its own pages, and what about important pages versus junk?",
      recall: [
        {
          id: "wc.bfs-problems",
          q: "Why is BFS preferred over DFS for crawling, and what two problems does plain BFS still have?",
          a: "DFS can dive endlessly into one site, so BFS with a queue is the natural choice. But most links on a page point to the same host, so a plain FIFO hammers that server, and it treats a random forum post the same as a major homepage.",
          points: ["DFS goes too deep into one site", "Plain BFS is impolite to one host", "Plain BFS has no notion of priority"],
        },
      ],
    },
    "url-frontier": {
      attempt: "Design a queue of URLs that downloads important pages first, but never hits any single website more than once every few seconds. What structure would you use?",
      recall: [
        {
          id: "wc.politeness",
          q: "How does the frontier ensure only one request at a time per host?",
          a: "Each hostname maps to its own FIFO back queue, and each worker thread is bound to one queue, downloading from it sequentially with a pause between requests.",
          points: ["One back queue per host", "One worker per queue", "Sequential downloads with a delay"],
        },
        {
          id: "wc.front-back",
          q: "How do front queues and back queues work together, and what does each solve?",
          a: "A prioritizer scores URLs by things like PageRank, traffic and update rate and places them in front queues by priority, and a selector favors high-priority ones. URLs then flow into per-host back queues that enforce politeness.",
          points: ["Front queues handle priority", "Selector picks high-priority queues more often", "Back queues enforce per-host politeness"],
        },
        {
          id: "wc.frontier-storage",
          q: "Hundreds of millions of URLs don't fit in memory. How do you store the frontier, and how do you keep pages fresh?",
          a: "Keep most of it on disk with in-memory buffers for enqueue and dequeue, flushed periodically. Recrawl pages based on how often they change, and important pages more often.",
          points: ["Mostly on disk", "In-memory buffers at both ends", "Recrawl by change rate and importance"],
        },
      ],
    },
    "downloader": {
      attempt: "Your downloader threads keep stalling. Name every reason a fetch could be slow or blocked and what you'd do about each.",
      recall: [
        {
          id: "wc.downloader-speed",
          q: "What makes a downloader fast, and how do you stop one slow site from tying it up?",
          a: "Spread the crawl across many servers and threads that each own part of the URL space, cache DNS locally and refresh it periodically, and place crawlers near the hosts they fetch. Short timeouts stop a slow server from blocking a thread.",
          points: ["Distributed servers and threads", "Local DNS cache", "Crawl servers near the hosts", "Short timeouts"],
        },
        {
          id: "wc.robots",
          q: "How should a crawler use robots.txt?",
          a: "Fetch each host's robots.txt, cache it per host rather than fetching it before every page, and obey its rules about what may be crawled.",
          points: ["Fetch per host", "Cache it", "Respect its rules"],
        },
      ],
    },
    "robustness": {
      attempt: "A crawler that has been running for three weeks crashes. What would you have needed to build so that it picks up where it left off, and so that one bad page can't crash it in the first place?",
      recall: [
        {
          id: "wc.robust",
          q: "Which techniques keep a large crawler running through crashes, bad pages and changing server counts?",
          a: "Use consistent hashing to spread URLs across downloaders so servers can be added or removed, save crawl state so a crash resumes instead of restarting, catch exceptions so a single bad page never kills the process, and validate data at each step.",
          points: ["Consistent hashing across downloaders", "Persist crawl state to resume", "Exception handling per page", "Validate data at each stage"],
        },
      ],
    },
    "problematic-content": {
      attempt: "A site generates links like /foo/bar/foo/bar/foo/... forever. How would your crawler notice and escape, and what other junk would you want to filter out?",
      recall: [
        {
          id: "wc.traps",
          q: "How do you defend against spider traps, redundant content and noise?",
          a: "Cap URL length and keep a manual blacklist of known trap sites, detect redundant pages with hashes or checksums, and filter out noise like ads, spam and code snippets.",
          points: ["Cap URL length", "Blacklist known traps", "Hashes for redundant content", "Filter ads, spam and noise"],
        },
      ],
    },
    "wrap-up-extras": {
      attempt: "More and more sites build their links with JavaScript after the page loads. What does your crawler miss, and what else would you add to improve quality and cost?",
      recall: [
        {
          id: "wc.js-pages",
          q: "Why does a plain HTML crawler miss content on many modern sites, and how do you fix it?",
          a: "Links created by JavaScript don't exist in the raw HTML, so the URL extractor never sees them. Rendering pages server-side before extraction exposes those links.",
          points: ["Links generated by JavaScript are absent from raw HTML", "Render pages before extracting links"],
        },
        {
          id: "wc.frontier-reuse",
          q: "Where else does the frontier pattern apply outside crawling?",
          a: "Any job pulling from many third-party APIs: priority queues in front, one queue per downstream host or tenant in back, with a delay, so you never break per-host or per-tenant rate limits.",
          points: ["Priority queues in front", "One queue per downstream in back", "Delay keeps each downstream under its limit"],
        },
      ],
    },
  },
  drill: {
    brief: "Design a web crawler: 1 B HTML pages a month, stored for 5 years, skipping duplicates, while staying polite to every site.",
    steps: [
      "Requirements and numbers: estimate pages per second and storage over 5 years, and name the qualities the crawler must have.",
      "API: what does the crawler take as input (seeds, rules) and what does it produce for the systems that consume the crawl?",
      "High-level components: draw the loop from seed URLs back to the queue of URLs to fetch, naming each stage.",
      "Deep dive: design the URL frontier so it fetches important pages first while never hammering any single host.",
      "Failures: what happens with crashes, slow or hostile sites, spider traps and duplicate content, and how do you handle each?",
    ],
    rubric: [
      "Estimates about 400 pages/s (peak about 800) and about 30 PB over 5 years",
      "Full loop: frontier, downloader, DNS, parser, content-seen, storage, URL extractor, URL filter, URL-seen",
      "Deduplicates pages by content hash and URLs with a Bloom filter or hash table",
      "Uses BFS and explains why plain BFS is impolite and unprioritized",
      "Frontier with priority front queues feeding per-host back queues, one worker per queue with a delay",
      "Respects and caches robots.txt, caches DNS, uses short timeouts",
      "Consistent hashing across downloaders and saved crawl state for resuming",
      "Handles spider traps with URL length caps and blacklists, and recrawls by change rate",
    ],
  },
} satisfies ChapterPractice
