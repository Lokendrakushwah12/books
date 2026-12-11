import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "You must crawl 1 billion HTML pages a month and keep them for 5 years. Estimate pages per second and total storage, and list what about the real web will make this harder than the one-line algorithm suggests.",
      recall: [
        {
          id: "wc.estimates",
          q: "For 1 billion pages a month at about 500 KB per page, which estimate of throughput and 5-year storage is right?",
          a: "1 billion divided by 30 days and 86,400 seconds is about 400 pages per second, with peaks near 800. At 500 KB each that's 500 TB a month, about 30 PB over 5 years.",
          points: ["About 400 pages/s, peak about 800", "500 TB per month", "About 30 PB over 5 years"],
          options: [
            { t: "About 400 pages per second (peaks near 800) and about 30 PB over 5 years", ok: true },
            { t: "About 4,000 pages per second and about 300 PB over 5 years", ok: false, why: "That is 10x too high: a billion pages over about 2.6 million seconds a month is about 400 per second." },
            { t: "About 40 pages per second and about 3 PB over 5 years", ok: false, why: "That is 10x too low: 500 TB a month reaches 3 PB in just six months." },
            { t: "About 400 pages per second and about 6 PB over 5 years", ok: false, why: "500 TB a month for 60 months is 30 PB, not 6." },
            { t: "About 12,000 pages per second, since the billion pages must be fetched each day", ok: false, why: "The budget is a billion pages per month, not per day." },
          ],
        },
        {
          id: "wc.why-hard",
          q: "The crawl algorithm fits in one line. Which statements explain why the system is hard and what the design must be? (select all that apply)",
          a: "The web is huge, hostile with traps and spam, easy to overload, and constantly changing. So the crawler must be scalable through parallelism, robust to bad HTML and crashes, polite to sites, and extensible to new content types.",
          points: ["Huge, hostile, easy to overload, always changing", "Scalable and robust", "Polite and extensible"],
          options: [
            { t: "The web is enormous, full of traps and spam, and always changing", ok: true },
            { t: "The crawler must scale through parallelism and survive bad HTML and crashes", ok: true },
            { t: "It must stay polite to sites and be easy to extend to new content types", ok: true },
            { t: "The hard part is the traversal itself, which needs a custom graph database", ok: false, why: "Traversal logic is simple; the difficulty comes from the web's size and hostility." },
            { t: "Politeness can be relaxed at this scale, since big sites expect heavy crawlers", ok: false, why: "Hammering sites gets you blocked and can knock small sites over; politeness is a core requirement." },
          ],
        },
      ],
    },
    "the-components": {
      attempt: "Starting from a list of seed URLs, sketch every step a page goes through from being queued to its links being queued in turn. Where would you check for repeats?",
      recall: [
        {
          id: "wc.loop",
          q: "Which statements correctly describe the crawl loop from the frontier back to the frontier? (select all that apply)",
          a: "The frontier hands URLs to the downloader, which resolves hosts with DNS and fetches pages. The parser validates them, the content-seen check drops duplicates, then pages go to storage and the URL extractor. Links pass through the URL filter and the URL-seen check before rejoining the frontier.",
          points: ["Frontier to downloader with DNS", "Parser then content-seen check", "Storage and URL extractor", "URL filter and URL-seen before the frontier"],
          options: [
            { t: "The downloader takes URLs from the frontier and resolves hosts through DNS before fetching", ok: true },
            { t: "Parsed pages pass a content-seen check before going to storage and the URL extractor", ok: true },
            { t: "Extracted links go through a URL filter and a URL-seen check before rejoining the frontier", ok: true },
            { t: "The URL-seen check runs on downloaded pages before parsing, to skip duplicate content", ok: false, why: "URL-seen dedupes links; duplicate content is caught by the content-seen check after parsing." },
            { t: "Extracted links go straight back to the frontier, and repeats are dropped at download time", ok: false, why: "Filtering before the frontier keeps the queue from filling with repeats and loops." },
          ],
        },
        {
          id: "wc.dedup",
          q: "Which statements about detecting duplicate pages and already-seen URLs are correct? (select all that apply)",
          a: "Compare hashes of page content rather than full text, since about 30% of the web is duplicated. Track visited or queued URLs in a Bloom filter or hash table so you don't loop or repeat downloads.",
          points: ["Content hashes, not full-text comparison", "About 30% of pages are duplicates", "Bloom filter or hash table for seen URLs", "Prevents loops and wasted work"],
          options: [
            { t: "Compare hashes of page content instead of the full text", ok: true },
            { t: "About 30% of the web is duplicate content, so the check pays for itself", ok: true },
            { t: "Track seen URLs in a Bloom filter or hash table so the crawler doesn't loop or refetch", ok: true },
            { t: "Compare each new page character by character against stored pages for accuracy", ok: false, why: "Full-text comparison across billions of pages is far too slow; hashes make it cheap." },
            { t: "Only about 3% of pages are duplicates, so dedupe is a minor optimization", ok: false, why: "Off by an order of magnitude: about 30% of pages are duplicates." },
            { t: "A Bloom filter can report a new URL as unseen when it was seen, causing repeat downloads", ok: false, why: "Bloom filters give false positives, not false negatives: the risk is skipping a new URL, not refetching." },
          ],
        },
        {
          id: "wc.dns-parser",
          q: "Why cache DNS and run the parser separately from the downloader?",
          a: "DNS lookups are slow and often a bottleneck, so caching them keeps downloads moving. Parsing is CPU work that would hold up fetching, so running it separately keeps the downloader busy downloading.",
          points: ["DNS is often the bottleneck", "Cache resolutions", "Separate parsing so it doesn't slow downloads"],
          options: [
            { t: "Both DNS lookups and parsing are slow steps that would leave download threads waiting instead of fetching", ok: true },
            { t: "DNS caching is needed to honor robots.txt, and parsing is split off for security", ok: false, why: "robots.txt has nothing to do with DNS; both changes are about keeping downloads flowing." },
            { t: "Parsing needs more network bandwidth than downloading, so it gets its own machines", ok: false, why: "Parsing is CPU work; downloading is the network-bound step." },
            { t: "DNS answers never change, so caching them forever removes lookups entirely", ok: false, why: "DNS records do change, so the cache needs periodic refresh." },
            { t: "A separate parser can fetch pages itself whenever the downloader falls behind", ok: false, why: "The parser doesn't fetch; splitting it out just stops it from blocking the downloader." },
          ],
        },
      ],
    },
    "bfs-not-dfs": {
      attempt: "You traverse the web as a graph with a simple first-in, first-out queue. What happens to a site whose homepage links to 500 of its own pages, and what about important pages versus junk?",
      recall: [
        {
          id: "wc.bfs-problems",
          q: "Why do crawlers prefer BFS over DFS, and what problems does plain BFS still have? (select all that apply)",
          a: "DFS can dive endlessly into one site, so BFS with a queue is the natural choice. But most links on a page point to the same host, so a plain FIFO hammers that server, and it treats a random forum post the same as a major homepage.",
          points: ["DFS goes too deep into one site", "Plain BFS is impolite to one host", "Plain BFS has no notion of priority"],
          options: [
            { t: "DFS can dive endlessly into a single site", ok: true },
            { t: "Most links on a page point to the same host, so a plain FIFO hammers that server", ok: true },
            { t: "A plain FIFO treats a random forum post the same as a major homepage", ok: true },
            { t: "Plain BFS needs too much memory, so large crawlers switch back to DFS", ok: false, why: "Memory is handled by keeping the frontier on disk; DFS's real flaw is going too deep." },
            { t: "Plain BFS can't detect duplicate URLs, unlike DFS", ok: false, why: "Duplicate URLs are handled by the URL-seen check, whatever the traversal order." },
          ],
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
          options: [
            { t: "Each host gets its own FIFO back queue, served by one worker that downloads sequentially with a pause", ok: true },
            { t: "A global rate limiter caps total crawl requests per second across all hosts", ok: false, why: "A global cap doesn't stop traffic piling onto one host; politeness is per host." },
            { t: "Workers pick URLs at random so load spreads across hosts naturally", ok: false, why: "Random picks still allow bursts to one host, with no guarantee of one request at a time." },
            { t: "Several workers share each host's queue, each waiting a few seconds between requests", ok: false, why: "Multiple workers on one host's queue send concurrent requests, which defeats the point." },
            { t: "The crawler watches each host's response time and backs off once it slows down", ok: false, why: "That reacts after the damage is done; politeness should be enforced up front." },
          ],
        },
        {
          id: "wc.front-back",
          q: "How do front queues and back queues work together in the URL frontier? (select all that apply)",
          a: "A prioritizer scores URLs by things like PageRank, traffic and update rate and places them in front queues by priority, and a selector favors high-priority ones. URLs then flow into per-host back queues that enforce politeness.",
          points: ["Front queues handle priority", "Selector picks high-priority queues more often", "Back queues enforce per-host politeness"],
          options: [
            { t: "A prioritizer scores URLs by signals like PageRank, traffic and update rate and places them in front queues", ok: true },
            { t: "A selector picks from high-priority front queues more often", ok: true },
            { t: "Back queues, one per host, enforce politeness", ok: true },
            { t: "Front queues enforce politeness and back queues handle priority", ok: false, why: "Reversed: priority is decided at the front, per-host politeness at the back." },
            { t: "Front queues are keyed by host so every site gets an equal share of the crawl", ok: false, why: "Front queues are keyed by priority; grouping by host is the back queues' job." },
          ],
        },
        {
          id: "wc.frontier-storage",
          q: "Hundreds of millions of URLs don't fit in memory. Which choices fit how the frontier is stored and kept fresh? (select all that apply)",
          a: "Keep most of it on disk with in-memory buffers for enqueue and dequeue, flushed periodically. Recrawl pages based on how often they change, and important pages more often.",
          points: ["Mostly on disk", "In-memory buffers at both ends", "Recrawl by change rate and importance"],
          options: [
            { t: "Keep most of the frontier on disk", ok: true },
            { t: "Use in-memory buffers for enqueue and dequeue, flushed to disk periodically", ok: true },
            { t: "Recrawl pages based on how often they change, and important pages more often", ok: true },
            { t: "Keep the whole frontier in memory and add RAM as it grows", ok: false, why: "Hundreds of millions of URLs make an all-memory frontier expensive, and a crash loses it." },
            { t: "Recrawl every page on a fixed schedule, such as once a day", ok: false, why: "Most pages rarely change, so a fixed schedule wastes bandwidth and still lags fast-changing ones." },
            { t: "Write every enqueue and dequeue straight to disk with no buffering", ok: false, why: "Per-operation disk I/O would throttle the crawl; buffers amortize it." },
          ],
        },
      ],
    },
    "downloader": {
      attempt: "Your downloader threads keep stalling. Name every reason a fetch could be slow or blocked and what you'd do about each.",
      recall: [
        {
          id: "wc.downloader-speed",
          q: "What makes a downloader fast and stops one slow site from tying it up? (select all that apply)",
          a: "Spread the crawl across many servers and threads that each own part of the URL space, cache DNS locally and refresh it periodically, and place crawlers near the hosts they fetch. Short timeouts stop a slow server from blocking a thread.",
          points: ["Distributed servers and threads", "Local DNS cache", "Crawl servers near the hosts", "Short timeouts"],
          options: [
            { t: "Spread the crawl across many servers and threads, each owning part of the URL space", ok: true },
            { t: "Cache DNS locally and refresh it periodically", ok: true },
            { t: "Place crawl servers close to the hosts they fetch", ok: true },
            { t: "Use short timeouts so a slow server can't hold a thread", ok: true },
            { t: "Use long timeouts so slow sites eventually return their pages", ok: false, why: "Long timeouts let a handful of slow servers tie up most of the threads." },
            { t: "Route every fetch through one central server to maximize connection reuse", ok: false, why: "A central fetcher becomes the bottleneck; the crawl has to be distributed." },
          ],
        },
        {
          id: "wc.robots",
          q: "How should a crawler use robots.txt?",
          a: "Fetch each host's robots.txt, cache it per host rather than fetching it before every page, and obey its rules about what may be crawled.",
          points: ["Fetch per host", "Cache it", "Respect its rules"],
          options: [
            { t: "Fetch it per host, cache it instead of refetching for every page, and obey its rules", ok: true },
            { t: "Fetch robots.txt before every page so the rules are always current", ok: false, why: "That doubles the requests to each host; a per-host cache is enough." },
            { t: "Treat it as a hint only, since it isn't legally binding", ok: false, why: "Ignoring it is impolite and gets crawlers blocked; it should be obeyed." },
            { t: "Fetch it once at the start of the crawl and never refresh it", ok: false, why: "Rules change over weeks of crawling, so the cache should expire." },
            { t: "Apply one widely used robots.txt as a default for every host", ok: false, why: "Each host sets its own rules; there is no global file." },
          ],
        },
      ],
    },
    "robustness": {
      attempt: "A crawler that has been running for three weeks crashes. What would you have needed to build so that it picks up where it left off, and so that one bad page can't crash it in the first place?",
      recall: [
        {
          id: "wc.robust",
          q: "Which techniques keep a large crawler running through crashes, bad pages and changing server counts? (select all that apply)",
          a: "Use consistent hashing to spread URLs across downloaders so servers can be added or removed, save crawl state so a crash resumes instead of restarting, catch exceptions so a single bad page never kills the process, and validate data at each step.",
          points: ["Consistent hashing across downloaders", "Persist crawl state to resume", "Exception handling per page", "Validate data at each stage"],
          options: [
            { t: "Consistent hashing to spread URLs across downloaders so servers can join or leave", ok: true },
            { t: "Save crawl state so a crash resumes instead of starting over", ok: true },
            { t: "Catch exceptions per page so one bad page can't kill the process", ok: true },
            { t: "Validate data at each stage", ok: true },
            { t: "Assign URLs by hash modulo the server count, which keeps routing simple", ok: false, why: "Changing the server count remaps almost every URL; consistent hashing moves only a small share." },
            { t: "Restart from the seed URLs after a crash, since the frontier is cheap to rebuild", ok: false, why: "Weeks of progress would be lost; persisted state lets the crawl resume." },
          ],
        },
      ],
    },
    "problematic-content": {
      attempt: "A site generates links like /foo/bar/foo/bar/foo/... forever. How would your crawler notice and escape, and what other junk would you want to filter out?",
      recall: [
        {
          id: "wc.traps",
          q: "Which defenses help against spider traps, redundant content and noise? (select all that apply)",
          a: "Cap URL length and keep a manual blacklist of known trap sites, detect redundant pages with hashes or checksums, and filter out noise like ads, spam and code snippets.",
          points: ["Cap URL length", "Blacklist known traps", "Hashes for redundant content", "Filter ads, spam and noise"],
          options: [
            { t: "Cap URL length so endlessly nesting paths get cut off", ok: true },
            { t: "Keep a manual blacklist of known trap sites", ok: true },
            { t: "Detect redundant pages with hashes or checksums", ok: true },
            { t: "Filter out noise such as ads, spam and code snippets", ok: true },
            { t: "Lower the global crawl depth to two or three hops from the seeds", ok: false, why: "That cuts off legitimate deep content everywhere to handle a few bad sites." },
            { t: "Rely on a general algorithm that detects every trap automatically", ok: false, why: "No algorithm catches all traps, which is why manual blacklists are still needed." },
          ],
        },
      ],
    },
    "wrap-up-extras": {
      attempt: "More and more sites build their links with JavaScript after the page loads. What does your crawler miss, and what else would you add to improve quality and cost?",
      recall: [
        {
          id: "wc.js-pages",
          q: "Why does a plain HTML crawler miss links on many modern sites, and what fixes it?",
          a: "Links created by JavaScript don't exist in the raw HTML, so the URL extractor never sees them. Rendering pages server-side before extraction exposes those links.",
          points: ["Links generated by JavaScript are absent from raw HTML", "Render pages before extracting links"],
          options: [
            { t: "Links built by JavaScript aren't in the raw HTML; render pages server-side before extracting links", ok: true },
            { t: "Those sites block crawlers by user agent; rotating user agents returns the full HTML", ok: false, why: "The HTML is served fine; the links simply don't exist until scripts run." },
            { t: "The parser is too strict; a more lenient HTML parser will find the links", ok: false, why: "No parser can find links that only appear after JavaScript runs." },
            { t: "Pull URLs out of the site's JavaScript files with regular expressions", ok: false, why: "Links are often computed at runtime, so static pattern matching misses most of them." },
            { t: "The links are excluded by robots.txt; skip robots.txt for JavaScript-heavy sites", ok: false, why: "This has nothing to do with robots.txt, and ignoring it is impolite." },
          ],
        },
        {
          id: "wc.frontier-reuse",
          q: "Outside crawling, how would you apply the frontier pattern to a job calling many third-party APIs? (select all that apply)",
          a: "Any job pulling from many third-party APIs: priority queues in front, one queue per downstream host or tenant in back, with a delay, so you never break per-host or per-tenant rate limits.",
          points: ["Priority queues in front", "One queue per downstream in back", "Delay keeps each downstream under its limit"],
          options: [
            { t: "Priority queues in front decide what runs first", ok: true },
            { t: "One queue per downstream host or tenant in back", ok: true },
            { t: "A delay on each back queue keeps every downstream under its rate limit", ok: true },
            { t: "Use one shared queue with a global rate limit sized to the strictest API", ok: false, why: "That throttles every downstream to the slowest one's limit." },
            { t: "Keep queues per priority level only, with workers shared across all downstreams", ok: false, why: "Shared workers can still burst one downstream; per-downstream queues are what enforce its limit." },
          ],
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
