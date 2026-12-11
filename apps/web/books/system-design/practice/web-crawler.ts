import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "You must crawl 1 billion HTML pages a month and keep them for 5 years. Which statements about this job hold up? (select all that apply)",
      attemptOptions: [
        { t: "It averages roughly 400 pages a second, with peaks near double that", ok: true, why: "A billion pages over 30 days of 86,400 seconds is about 400 a second." },
        { t: "Storage reaches tens of petabytes over five years", ok: true, why: "At about 500 KB a page that is 500 TB a month, or roughly 30 PB in five years." },
        { t: "The hard part is the fetch, parse and repeat loop itself", ok: false, why: "The loop is trivial; the web's size, hostility, politeness and constant change make it hard." },
        { t: "A few hundred terabytes of disk will hold all five years", ok: false, why: "One month alone is about 500 TB, so five years is closer to 30 PB." },
        { t: "Sites want to be indexed, so you can fetch as fast as bandwidth allows", ok: false, why: "Hammering a site overloads it; a crawler has to be polite." },
      ],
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
      attempt: "Seed URLs feed a loop that fetches pages, parses them and queues their links. Where is the cheapest place to stop the crawler from fetching the same URL twice?",
      attemptOptions: [
        { t: "Check each extracted link against a set of seen URLs before it is queued", ok: true, why: "A Bloom filter or hash set catches repeats before any download happens." },
        { t: "Compare each downloaded page's full text with every stored page", ok: false, why: "That only works after paying for the download, and comparing full text is far too slow." },
        { t: "Let the downloader skip any URL it fetched within the last hour", ok: false, why: "Older repeats still get fetched again, so loops and repeated work remain." },
        { t: "Run a nightly batch job that removes duplicates from the queue", ok: false, why: "Repeats are downloaded all day before the batch ever runs." },
      ],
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
      attempt: "You crawl the web as a graph using one plain first-in, first-out queue. What goes wrong? (select all that apply)",
      attemptOptions: [
        { t: "A page's many links to its own site are queued together, so that host gets hit in bursts", ok: true, why: "Most links on a page point to the same host, and FIFO fetches them back to back." },
        { t: "A random forum post is treated as just as urgent as a major news homepage", ok: true, why: "A FIFO queue has no notion of priority." },
        { t: "The crawl dives endlessly deep into one site before seeing any others", ok: false, why: "That is the depth-first problem; a FIFO queue goes level by level." },
        { t: "The queue starts dropping URLs once it grows very large", ok: false, why: "FIFO doesn't drop anything; its problems are order and politeness." },
      ],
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
      attempt: "You want important pages fetched first, but no single website hit more than once every few seconds. Which structure fits best?",
      attemptOptions: [
        { t: "Priority queues feeding per-host queues, each drained by one worker with a pause", ok: true, why: "Front queues handle priority and back queues, one per host, enforce politeness." },
        { t: "One global priority queue sorted by page importance across the web", ok: false, why: "Important pages cluster on a few hosts, so those hosts still get hammered." },
        { t: "One shared queue with a fixed sleep between every single download", ok: false, why: "That is polite but slows the whole crawl to one page at a time." },
        { t: "Shuffle the entire queue at random before each round of fetches", ok: false, why: "It spreads hosts somewhat but ignores priority and guarantees no delay per host." },
      ],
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
      attempt: "Your downloader threads keep stalling. Which fixes would actually help? (select all that apply)",
      attemptOptions: [
        { t: "Cache DNS lookups locally instead of resolving every URL fresh", ok: true, why: "DNS lookups are often slow and synchronous, so a cache removes a common stall." },
        { t: "Set short timeouts so one slow server can't hold a thread", ok: true, why: "A hung response otherwise blocks that thread indefinitely." },
        { t: "Place crawl servers close to the hosts they fetch from", ok: true, why: "Shorter network distance means faster downloads." },
        { t: "Skip robots.txt so you never wait on a site's crawler rules", ok: false, why: "It is fetched once and cached per host; ignoring it is impolite and gets you blocked." },
        { t: "Raise timeouts so slow pages finish instead of being retried", ok: false, why: "Longer timeouts let slow servers tie up threads even longer." },
      ],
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
      attempt: "A crawler three weeks into its run crashes. What lets it continue instead of starting over?",
      attemptOptions: [
        { t: "Periodically saving crawl state, like the queue and seen URLs, to durable storage", ok: true, why: "On restart it loads the saved state and resumes where it stopped." },
        { t: "Keeping everything in memory for speed and replaying from the seed URLs", ok: false, why: "Memory is lost in the crash, so three weeks of work is redone." },
        { t: "Running a second crawler that fetches the same URLs in parallel", ok: false, why: "It doubles load on every site, and both still lose progress when they crash." },
        { t: "Wrapping the process in a script that restarts it automatically", ok: false, why: "Without saved state the restarted crawler begins from zero." },
      ],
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
      attempt: "A site generates links like /foo/bar/foo/bar/... forever. What is the simplest way to escape it?",
      attemptOptions: [
        { t: "Cap the URL length and keep a blacklist of known trap sites", ok: true, why: "Trap URLs keep growing, so a length limit stops them, and known traps get listed." },
        { t: "Rely on the seen-URL check, since the crawler never fetches a repeat", ok: false, why: "Every trap URL is new, so it never counts as a repeat." },
        { t: "Switch that site from breadth-first to depth-first traversal", ok: false, why: "Depth-first would follow the endless path even more eagerly." },
        { t: "Lower the crawl rate for that host until the links run out", ok: false, why: "The links never run out; a slower crawl is still stuck forever." },
      ],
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
      attempt: "More sites build their links with JavaScript after the page loads, and storage keeps growing. Which additions help? (select all that apply)",
      attemptOptions: [
        { t: "Render pages on the server side before extracting links", ok: true, why: "Running the scripts produces the links that plain HTML doesn't contain." },
        { t: "Filter out low-quality pages before storing them", ok: true, why: "Junk pages cost storage without adding value." },
        { t: "Parse the raw HTML more carefully to find the hidden links", ok: false, why: "Those links don't exist in the raw HTML until the scripts run." },
        { t: "Keep every version of every page in case it proves useful", ok: false, why: "That multiplies an already huge storage bill." },
      ],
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
      {
        q: "Numbers: assuming an average page of about 500 KB, what are the fetch rate and storage over 5 years?",
        options: [
          { t: "~400 pages/s (peak ~800), ~30 PB", ok: true, why: "1 B / 30 days / 86,400 s is ~400; 1 B x 500 KB is 500 TB a month, x 60 months is 30 PB." },
          { t: "~4,000 pages/s, ~30 PB", ok: false, why: "Off by 10x: 1 B a month is about 400 a second." },
          { t: "~23,000 pages/s, ~30 PB", ok: false, why: "That divides by minutes in a month, not seconds." },
          { t: "~400 pages/s, ~6 PB", ok: false, why: "6 PB is one year of pages; the brief keeps them 5 years." },
          { t: "~400 pages/s, ~30 TB", ok: false, why: "Wrong unit: 500 TB a month already exceeds 30 TB." },
        ],
      },
      {
        q: "Inputs: what should the crawler be given to start?",
        options: [
          { t: "Seed URLs spread across topics or countries, plus filter rules such as blocked sites and unwanted file types", ok: true, why: "Varied seeds reach more of the web; filters keep junk out of the frontier." },
          { t: "One big portal URL; following its links eventually reaches the whole web", ok: false, why: "The web isn't fully connected from any one page; many regions would never be found." },
          { t: "A complete list of every URL to fetch, supplied up front", ok: false, why: "Finding URLs is the crawler's job; no such list exists and the web keeps changing." },
          { t: "Seed URLs only; each site's robots.txt does all the filtering", ok: false, why: "robots.txt states what a site allows, not what you consider spam or out of scope." },
        ],
      },
      {
        q: "The crawl loop: which order of stages works?",
        options: [
          { t: "frontier -> downloader (with DNS) -> parser -> content seen? -> store + extract links -> URL filter -> URL seen? -> frontier", ok: true, why: "Parse and dedupe pages before storing; filter and dedupe links before queueing them." },
          { t: "frontier -> downloader -> extract links -> frontier, with no seen checks", ok: false, why: "Without URL and content checks the crawler loops on the same pages forever." },
          { t: "frontier -> downloader -> store -> parser -> extract links -> frontier", ok: false, why: "Storing before parsing and dedupe keeps malformed and duplicate pages, a big share of the web." },
          { t: "frontier -> downloader -> parser -> extract links -> frontier, with duplicate pages removed in a nightly batch", ok: false, why: "By night, the duplicates' links have already been queued and crawled." },
        ],
      },
      {
        q: "URL frontier: which help fetch important pages first without hammering any host? (select all that apply)",
        options: [
          { t: "Front queues by priority (PageRank, traffic, update rate) feeding back queues, one per host", ok: true, why: "Front queues decide what matters; back queues decide how fast each host is hit." },
          { t: "One worker per back queue, fetching one page at a time with a delay", ok: true, why: "Serializing each host with a pause is what makes the crawl polite." },
          { t: "Plain BFS with one FIFO queue, since FIFO is fair", ok: false, why: "Most links on a page point to the same host, so a FIFO hits it in a burst, with no notion of importance." },
          { t: "DFS, so each site is finished before moving on", ok: false, why: "DFS dives absurdly deep into one site and hammers it." },
          { t: "Keep most of the frontier on disk, with in-memory buffers for enqueue and dequeue", ok: true, why: "Hundreds of millions of URLs don't fit in memory, and pure disk is too slow." },
        ],
      },
      {
        q: "Failures and hostile content: which handle the problem? (select all that apply)",
        options: [
          { t: "Crash: save crawl state so a restarted crawler resumes", ok: true, why: "Restarting a month-long crawl from scratch is unaffordable." },
          { t: "Slow site: short download timeouts", ok: true, why: "A slow server shouldn't hold a worker hostage." },
          { t: "Spider trap: cap URL length and blacklist known traps", ok: true, why: "Trap URLs keep growing like /a/b/a/b/..., so a length cap cuts them off." },
          { t: "Spider trap: the URL-seen check is enough, since each URL is fetched once", ok: false, why: "A trap mints a new URL every time, so each one passes the seen check." },
          { t: "Duplicate content: compare each page's full text against every stored page", ok: false, why: "Far too slow at billions of pages; compare hashes instead." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
