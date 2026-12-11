import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "5 million people each watch 5 videos a day, and 10% of them upload a 300 MB video daily. Which estimate is closest?",
      attemptOptions: [
        { t: "About 150 TB of new storage a day, with CDN delivery near $150,000 a day as the biggest cost", ok: true, why: "500,000 uploads x 300 MB is 150 TB, and 25 M views x 0.3 GB x $0.02 is about $150,000." },
        { t: "About 150 TB a day, with storage as the biggest cost", ok: false, why: "The storage figure is right, but serving those views through a CDN costs far more." },
        { t: "About 1.5 PB a day, with transcoding compute as the biggest cost", ok: false, why: "That is ten times too much storage, and delivery, not encoding, dominates the bill." },
        { t: "About 15 TB a day, with API servers as the biggest cost", ok: false, why: "That undercounts storage tenfold, and API servers never touch the heavy video bytes." },
      ],
      recall: [
        {
          id: "yt.storage",
          q: "With 5 M daily users and 10% uploading one 300 MB video a day, about how much new raw storage do you need per day, before transcoded copies?",
          a: "Multiply uploaders by average size: 5 M × 10% = 500 K uploads, × 300 MB is about 150 TB a day, before counting the extra transcoded copies.",
          points: ["Uploaders × videos × average size", "About 150 TB/day", "Transcoded renditions add more on top"],
          options: [
            { t: "About 150 TB, from 500 K uploads times 300 MB", ok: true, why: "Transcoded renditions add more on top of this." },
            { t: "About 15 TB", ok: false, why: "500 K uploads at 300 MB is 150 TB; this is ten times too low." },
            { t: "About 1.5 PB", ok: false, why: "That's ten times too high; 500 K times 300 MB is 150 TB." },
            { t: "About 7.5 PB, counting every viewer's 5 videos", ok: false, why: "Views don't add storage; only uploads do." },
          ],
        },
        {
          id: "yt.cdncost",
          q: "Why is CDN cost, not compute, the number that shapes a video design?",
          a: "Every view pays per byte delivered: 25 M views a day at 0.3 GB and about $0.02/GB is roughly $150 K a day. That recurring egress bill dwarfs servers, so most later choices aim to cut bytes served from the CDN.",
          points: ["CDN charges per byte delivered", "Views × size × price ≈ $150 K/day", "Drives later cost optimizations"],
          options: [
            { t: "Every view pays per byte delivered, about $150 K a day here, which dwarfs server costs and drives later optimizations", ok: true },
            { t: "CDNs charge per stored video, so the catalog size sets the bill", ok: false, why: "CDN pricing is mainly per byte served, so views drive the cost, not catalog size." },
            { t: "Transcoding compute is free on cloud providers, so only the CDN is left", ok: false, why: "Compute isn't free; it's just much smaller than the recurring egress bill." },
            { t: "The CDN bill is about $1.5 K a day, which is still bigger than compute", ok: false, why: "25 M views at 0.3 GB and $0.02/GB is about $150 K a day, a hundred times more." },
          ],
        },
      ],
    },
    "high-level-lean-on-the-cloud": {
      attempt: "You have a small team and a deadline. Which parts of a video site should you rent from a cloud provider instead of building? (select all that apply)",
      attemptOptions: [
        { t: "Blob storage for the video files", ok: true, why: "Durable storage at this scale is a solved product you can rent." },
        { t: "A CDN to stream video to viewers", ok: true, why: "Building a global delivery network is a huge project that cloud CDNs already do." },
        { t: "The API servers for feeds, upload URLs and metadata", ok: false, why: "That is your product logic; it is the part you actually write yourself." },
        { t: "Nothing, since owning everything is cheaper from day one", ok: false, why: "Building storage and a CDN would eat the team and the deadline long before any savings show up." },
      ],
      recall: [
        {
          id: "yt.rent",
          q: "Why rent blob storage and a CDN, and what do your own servers still handle? (select all that apply)",
          a: "Durable storage and a global edge network are huge, solved problems that a provider already runs better than a new team could. Your API servers handle the small stuff: metadata, feeds, auth and handing out upload URLs, while video bytes flow through the rented pieces.",
          points: ["Storage and CDN are commodity, hard to build", "Playback comes from the CDN", "API servers handle metadata, auth, upload URLs"],
          options: [
            { t: "Durable storage and a global edge network are hard, solved problems a provider runs better", ok: true },
            { t: "Playback is served from the rented CDN", ok: true },
            { t: "Your API servers handle metadata, feeds, auth and issuing upload URLs", ok: true },
            { t: "Your API servers stream video bytes so you control quality", ok: false, why: "Pushing video bytes through app servers makes them the bottleneck for no benefit." },
            { t: "Renting is mainly about lower latency than a self-built CDN could reach", ok: false, why: "The core reason is that it's a huge, solved problem; a small team can't build it in time." },
          ],
        },
      ],
    },
    "upload-flow": {
      attempt: "A user uploads a 1 GB video. How should those bytes reach storage?",
      attemptOptions: [
        { t: "The client asks the API for a short-lived signed URL and uploads straight to blob storage", ok: true, why: "Your servers never carry the bytes, and access stays scoped and time-limited." },
        { t: "Stream it through the API servers so they can check it on the way in", ok: false, why: "Proxying gigabytes ties up your app servers; checks can happen after it lands." },
        { t: "Send it to the transcoding servers first and store only the encoded copies", ok: false, why: "You want the original kept, and coupling upload to encoding makes both fragile." },
        { t: "Store it as a blob in the metadata database", ok: false, why: "Databases are a poor and costly home for huge files; they belong in object storage." },
      ],
      recall: [
        {
          id: "yt.presigned",
          q: "How does a pre-signed URL upload work, and why beat proxying through your API? (select all that apply)",
          a: "The client asks the API for a short-lived signed URL scoped to one object, then uploads straight to blob storage. App servers never carry the bytes, so they stay light, and the signature limits who can write where and for how long.",
          points: ["API issues a scoped, expiring URL", "Client uploads directly to the object store", "App servers skip the heavy bytes", "Access is limited by the signature"],
          options: [
            { t: "The API hands out a short-lived URL scoped to one object", ok: true },
            { t: "The client uploads straight to blob storage", ok: true },
            { t: "App servers never carry the heavy bytes", ok: true },
            { t: "The signature limits who can write where and for how long", ok: true },
            { t: "The client keeps the URL permanently and reuses it for later uploads", ok: false, why: "Pre-signed URLs expire quickly and are scoped to one object." },
            { t: "The URL lets clients write anywhere in the bucket", ok: false, why: "It is scoped to one object; broad write access would be a security hole." },
          ],
        },
        {
          id: "yt.uploadpipeline",
          q: "After the raw file lands in original storage, what happens before the video is watchable? (select all that apply)",
          a: "Transcoding servers pull the original and encode it, the outputs go to transcoded storage and out to the CDN, and a completion queue triggers a handler that updates the metadata DB and cache with status and URLs. Title and tags are updated separately through the API in parallel.",
          points: ["Transcoders fetch from original storage", "Outputs to transcoded storage, then CDN", "Completion queue updates metadata DB and cache", "Metadata edits run in parallel via API"],
          options: [
            { t: "Transcoding servers fetch the original and encode it", ok: true },
            { t: "Encoded outputs go to transcoded storage and then the CDN", ok: true },
            { t: "A completion queue triggers a handler that updates the metadata DB and cache", ok: true },
            { t: "Title and tag edits go through the API in parallel", ok: true },
            { t: "The client polls transcoders directly and then writes the metadata itself", ok: false, why: "Clients shouldn't drive pipeline state; the completion handler updates metadata." },
            { t: "Metadata edits wait until transcoding finishes", ok: false, why: "They run in parallel through the API, independent of encoding." },
          ],
        },
      ],
    },
    "streaming-flow": {
      attempt: "A viewer on a train keeps losing and regaining signal. What keeps playback going? (select all that apply)",
      attemptOptions: [
        { t: "Stream small chunks with a protocol like HLS or DASH instead of one big file", ok: true, why: "Small chunks let the player resume quickly after a drop." },
        { t: "Switch to a lower quality when bandwidth falls, and back up when it recovers", ok: true, why: "Adaptive bitrate trades sharpness for keeping the video moving." },
        { t: "Serve video from the nearest CDN edge", ok: true, why: "A nearby edge means lower latency and faster recovery after each gap." },
        { t: "Download the whole file before starting playback", ok: false, why: "That makes the viewer wait for everything and does not cope with changing bandwidth." },
        { t: "Always send the highest quality so it never needs to switch", ok: false, why: "High bitrate on a weak signal is exactly what causes stalls." },
      ],
      recall: [
        {
          id: "yt.abr",
          q: "Why do players stream small chunks over HLS or DASH rather than download one file? (select all that apply)",
          a: "Chunks let playback start quickly and let the player switch quality between chunks as bandwidth changes (adaptive bitrate). Chunks are also cacheable at the nearest CDN edge, keeping latency low.",
          points: ["Fast start without the full file", "Adaptive bitrate switches quality per chunk", "Chunks served from nearest CDN edge"],
          options: [
            { t: "Playback can start before the whole file arrives", ok: true },
            { t: "The player can switch quality between chunks as bandwidth changes", ok: true },
            { t: "Chunks can be cached and served from the nearest CDN edge", ok: true },
            { t: "Chunks avoid the need to transcode into multiple resolutions", ok: false, why: "Adaptive bitrate needs several renditions to switch between." },
            { t: "Chunked streaming uses UDP so lost packets don't matter", ok: false, why: "HLS and DASH run over HTTP on TCP; resilience comes from per-chunk switching." },
          ],
        },
      ],
    },
    "transcoding": {
      attempt: "Some creators want watermarks, others thumbnails, others custom resolutions. How should you structure processing so each upload runs only what it needs, as fast as possible?",
      attemptOptions: [
        { t: "Build a graph of tasks per upload from its settings and run independent tasks in parallel", ok: true, why: "A task graph adapts to each request and lets video, audio and thumbnails run side by side." },
        { t: "Run one fixed pipeline with every step for every video", ok: false, why: "Every upload pays for steps it does not need, and the steps run one after another." },
        { t: "Process each video as one big job on a single powerful machine", ok: false, why: "One machine cannot spread the work, so long videos take far longer." },
        { t: "Write a separate hand-coded pipeline for each kind of creator", ok: false, why: "Pipelines multiply with every new combination and become hard to maintain." },
      ],
      recall: [
        {
          id: "yt.whyencode",
          q: "Why does a platform transcode every upload? (select all that apply)",
          a: "Raw video is far too large to store and stream, different devices support different containers and codecs, and you need several bitrates so the player can match each viewer's connection.",
          points: ["Raw files are enormous", "Device and format compatibility", "Multiple bitrates for adaptive streaming"],
          options: [
            { t: "Raw video is far too large to store and stream", ok: true },
            { t: "Devices support different containers and codecs", ok: true },
            { t: "Several bitrates let the player match each viewer's connection", ok: true },
            { t: "Transcoding mainly exists to add watermarks", ok: false, why: "Watermarks are an optional step; size, compatibility and bitrates are the core reasons." },
            { t: "Raw uploads can't be stored in blob storage", ok: false, why: "Blob storage holds any bytes; the problem is size and playback, not storage format." },
          ],
        },
        {
          id: "yt.dag",
          q: "Why model transcoding as a DAG of tasks, and how are tasks split? (select all that apply)",
          a: "A DAG lets each creator's config define its own steps while independent tasks run in parallel. The input splits into video, audio and metadata streams; video tasks (inspect, encode per resolution, thumbnails, watermark) and audio encoding run separately, then merge into the outputs.",
          points: ["Per-creator configurable steps", "Independent tasks run in parallel", "Split into video, audio, metadata, then merge"],
          options: [
            { t: "Each creator's config can define its own set of steps", ok: true },
            { t: "Independent tasks run in parallel", ok: true },
            { t: "Input splits into video, audio and metadata streams that merge at the end", ok: true },
            { t: "A DAG forces every step to run in a strict single sequence", ok: false, why: "A strict chain is the opposite; a DAG exposes what can run in parallel." },
            { t: "Audio and video must be encoded together in one task to stay in sync", ok: false, why: "They're encoded separately and merged; sync is handled at the merge." },
          ],
        },
        {
          id: "yt.gop",
          q: "Why does the preprocessor split video into GOPs?",
          a: "GOPs are self-contained chunks of a few seconds, so they can be encoded independently and retried alone from cached segments. The DAG scheduler breaks the graph into stages and enqueues tasks; the resource manager matches queued tasks to free workers.",
          points: ["GOP chunks encode independently", "Cached segments make retries cheap", "Scheduler stages the DAG onto a task queue", "Resource manager pairs tasks with workers"],
          options: [
            { t: "GOPs are self-contained chunks that encode independently and can be retried alone from cached segments", ok: true },
            { t: "GOPs group all frames of the same resolution together", ok: false, why: "A GOP is a time slice of a few seconds, not a resolution grouping." },
            { t: "Splitting into GOPs removes the need for a task scheduler", ok: false, why: "The DAG scheduler and resource manager still stage tasks and assign workers." },
            { t: "GOPs let you skip encoding scenes that look similar", ok: false, why: "Every GOP is still encoded; the gain is parallelism and cheap retries." },
          ],
        },
      ],
    },
    "optimizations": {
      attempt: "Your CDN bill is out of control, yet most videos get almost no views. Which changes cut cost without hurting the popular videos? (select all that apply)",
      attemptOptions: [
        { t: "Serve popular videos from the CDN and the long tail from your own storage", ok: true, why: "A few videos get most views, so only they need expensive edge delivery." },
        { t: "Encode rarely watched videos on demand and in fewer resolutions", ok: true, why: "Encoding work and stored copies are wasted on videos nobody plays." },
        { t: "Keep videos that are popular in one region out of the rest of the world's edges", ok: true, why: "Pushing them everywhere pays for copies no one nearby will watch." },
        { t: "Lower the bitrate of every video", ok: false, why: "That hurts quality on the popular videos, which is what you wanted to protect." },
        { t: "Push every video to every edge ahead of time", ok: false, why: "That multiplies cost for the long tail, the opposite of the goal." },
      ],
      recall: [
        {
          id: "yt.longtail",
          q: "How does the long-tail shape of popularity let you cut cost? (select all that apply)",
          a: "A few videos get most views, so serve those from the CDN and the rest from your own cheaper storage. Encode rare or short videos on demand with fewer resolutions, and only push regionally popular videos to the regions that watch them.",
          points: ["Popular from CDN, long tail from own storage", "On-demand, fewer encodes for rare videos", "Regional distribution", "Cost: slower start for rare videos"],
          options: [
            { t: "Serve popular videos from the CDN and the long tail from cheaper own storage", ok: true },
            { t: "Encode rare or short videos on demand with fewer resolutions", ok: true },
            { t: "Push regionally popular videos only to the regions that watch them", ok: true },
            { t: "Rare videos start more slowly, which is the accepted cost", ok: true },
            { t: "Push every video to every CDN edge so all views are fast", ok: false, why: "That pays CDN rates for videos almost nobody watches." },
            { t: "Encode the long tail in more resolutions, since it's the biggest share of content", ok: false, why: "Rarely watched videos don't justify extra renditions; fewer is cheaper." },
          ],
        },
        {
          id: "yt.speed",
          q: "What makes uploads and processing faster end to end? (select all that apply)",
          a: "Split the file by GOP on the client and upload chunks in parallel with resume, upload to centers near the user, and put message queues between every stage so downloading, encoding and uploading run concurrently instead of in a strict chain.",
          points: ["Parallel, resumable chunked upload", "Upload points close to users", "Queues between stages for concurrency"],
          options: [
            { t: "Split the file on the client and upload chunks in parallel with resume", ok: true },
            { t: "Upload to centers close to the user", ok: true },
            { t: "Put message queues between stages so they run concurrently", ok: true },
            { t: "Route all uploads through one central region for simpler coordination", ok: false, why: "Distance adds latency; uploading near the user is faster." },
            { t: "Run download, encode and upload as one strict chain per video", ok: false, why: "A strict chain idles each stage; queues let them overlap." },
          ],
        },
        {
          id: "yt.protect",
          q: "How do you protect uploaded and streamed content? (select all that apply)",
          a: "Pre-signed URLs make sure only authorized clients upload. For playback, use DRM (Widevine, FairPlay, PlayReady), AES encryption of the stream, and visible watermarks.",
          points: ["Pre-signed URLs for uploads", "DRM systems", "Encryption and watermarks"],
          options: [
            { t: "Pre-signed URLs so only authorized clients upload", ok: true },
            { t: "DRM systems such as Widevine, FairPlay or PlayReady", ok: true },
            { t: "AES encryption of the stream and visible watermarks", ok: true },
            { t: "Making the CDN private so only your API servers can read it", ok: false, why: "Viewers fetch from the CDN directly, so this would break playback." },
            { t: "Hashing video files so they can't be copied", ok: false, why: "A hash detects changes; it doesn't stop anyone copying the bytes." },
          ],
        },
      ],
    },
    "error-handling": {
      attempt: "A transcode step fails on one upload, and another upload turns out to be a corrupt file. How should each be handled?",
      attemptOptions: [
        { t: "Retry the failed step a few times, but stop right away on the corrupt file and report it", ok: true, why: "A failed step may succeed on retry, but a broken file will fail every time." },
        { t: "Retry both until they succeed", ok: false, why: "The corrupt file can never succeed, so retrying it wastes work forever." },
        { t: "Treat both as fatal and ask the user to upload again", ok: false, why: "Many step failures are temporary, so giving up at once throws away good uploads." },
        { t: "Skip the failed step and publish both videos as they are", ok: false, why: "Users would get missing or broken outputs with no error to explain it." },
      ],
      recall: [
        {
          id: "yt.errors",
          q: "How should the pipeline treat a failed transcode step versus a malformed file?",
          a: "Recoverable ones, like a failed transcode step, get a few retries and then an error. Non-recoverable ones, like a malformed file, stop immediately and return an error, because retrying cannot fix them.",
          points: ["Recoverable: retry a few times", "Non-recoverable: fail fast", "Retrying bad input wastes work"],
          options: [
            { t: "Retry the transcode step a few times before erroring, but fail the malformed file immediately since retrying can't fix it", ok: true },
            { t: "Retry both a few times, since any error might be transient", ok: false, why: "Retrying bad input wastes work; it will fail the same way every time." },
            { t: "Fail both immediately to keep the pipeline simple", ok: false, why: "Transient failures often succeed on retry, so failing fast loses good uploads." },
            { t: "Retry the malformed file but fail the transcode step fast", ok: false, why: "That's reversed: the transcode step is the recoverable one." },
          ],
        },
        {
          id: "yt.componentfail",
          q: "What happens when an API server or a database replica dies? (select all that apply)",
          a: "API servers are stateless, so the load balancer routes to another one. A failed replica is swapped out, and if the primary dies a replica is promoted.",
          points: ["Stateless API: route elsewhere", "Replace failed replica", "Promote replica on primary failure"],
          options: [
            { t: "API servers are stateless, so the load balancer routes to another one", ok: true },
            { t: "A failed replica is replaced", ok: true },
            { t: "If the primary dies, a replica is promoted", ok: true },
            { t: "Users on the dead API server lose their sessions and must re-upload", ok: false, why: "Stateless servers hold no session state, so other servers pick up requests." },
            { t: "Writes stop until the old primary is repaired", ok: false, why: "Promoting a replica restores writes without waiting for a repair." },
          ],
        },
      ],
    },
    "wrap-up-extras": {
      attempt: "Your product team wants live streaming of events. What changes compared with on-demand video? (select all that apply)",
      attemptOptions: [
        { t: "Latency targets get much tighter, so chunks get smaller", ok: true, why: "Viewers expect to see the event almost as it happens." },
        { t: "It often uses different streaming protocols", ok: true, why: "Protocols tuned for on-demand files are not always the best fit for live feeds." },
        { t: "You no longer need a CDN because everyone watches at the same time", ok: false, why: "Many viewers at once is exactly when edge delivery matters most." },
        { t: "Transcoding can wait until the event is over", ok: false, why: "People are watching live, so encoding has to keep up in real time." },
      ],
      recall: [
        {
          id: "yt.live",
          q: "Why does live streaming need a different setup from on-demand video?",
          a: "Viewers expect near real-time playback, so latency budgets are tight. That pushes toward smaller chunks, different protocols and less time for heavy processing before bytes go out.",
          points: ["Tight latency requirement", "Smaller chunks", "Different protocols, less processing time"],
          options: [
            { t: "Viewers expect near real-time playback, so tight latency pushes toward smaller chunks, different protocols and less processing", ok: true },
            { t: "Live streams don't need a CDN because viewers connect to the source", ok: false, why: "Live audiences are often huge, so edge delivery matters even more." },
            { t: "Live video needs more transcoded renditions and longer encoding", ok: false, why: "There's less time to process, not more." },
            { t: "Live streaming uses larger chunks to absorb network jitter", ok: false, why: "Larger chunks add delay; live pushes toward smaller ones." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design YouTube: 5 M DAU watching 5 videos a day, 10% upload a 300 MB video daily (max 1 GB), multiple resolutions, global viewers, cost under control.",
    steps: [
      {
        q: "Which estimates are right if CDN traffic costs $0.02/GB? (select all that apply)",
        options: [
          { t: "About 150 TB of new uploads per day", ok: true, why: "5 M × 10% × 300 MB = 150 TB, before any extra resolutions." },
          { t: "A CDN bill of about $150,000 per day", ok: true, why: "5 M × 5 videos × 0.3 GB × $0.02 = $150K; this is the number to fight." },
          { t: "About 15 TB of new uploads per day", ok: false, why: "Off by 10x; applies the 10% twice." },
          { t: "A CDN bill of about $1.5 M per day", ok: false, why: "Off by 10x; check the GB-per-view figure." },
          { t: "Storage, not streaming, will be the biggest cost", ok: false, why: "Every view is paid bandwidth, and views outnumber uploads 50 to 1." },
        ],
      },
      {
        q: "How should the client upload a video of up to 1 GB?",
        options: [
          { t: "Ask the API for a short-lived pre-signed URL and upload straight to blob storage", ok: true, why: "The bytes never pass through your servers, and the URL limits who can upload what, and for how long." },
          { t: "POST the file to the API servers, which forward it to storage", ok: false, why: "Huge uploads tie up app servers and double the bandwidth for nothing." },
          { t: "Send the video base64-encoded inside a JSON request", ok: false, why: "Base64 inflates size by about a third and the whole body sits in memory." },
          { t: "Upload directly to a transcoding server", ok: false, why: "Couples upload to transcode capacity and loses the original if that server dies." },
        ],
      },
      {
        q: "Which choices fit the upload and playback design? (select all that apply)",
        options: [
          { t: "Rent blob storage and a CDN instead of building them", ok: true, why: "At this size, building either is a huge project that doesn't differentiate the product." },
          { t: "Serve playback from the nearest CDN edge", ok: true, why: "Global viewers get low latency and your servers never touch video bytes." },
          { t: "Stream small chunks with HLS or DASH, switching bitrate as bandwidth changes", ok: true, why: "Playback starts fast and adapts mid-stream instead of buffering." },
          { t: "Have API servers serve the full video file for download", ok: false, why: "Puts the heaviest traffic on the wrong tier and makes viewers wait for the whole file." },
          { t: "Store one high-resolution file and let devices downscale it", ok: false, why: "Slow connections and old devices can't handle it; you need several encodings." },
        ],
      },
      {
        q: "How do you make transcoding fast, parallel and configurable per creator?",
        options: [
          { t: "Split the video into GOP chunks and run a configurable DAG of tasks on workers fed by queues", ok: true, why: "Chunks encode in parallel, and each creator's config just changes the graph (watermark, thumbnails, resolutions)." },
          { t: "Run one ffmpeg job per video on the largest machine available", ok: false, why: "One box per video doesn't parallelise, and a crash restarts the whole job." },
          { t: "Use one fixed pipeline of steps, the same for every video", ok: false, why: "Creators need different processing, and a fixed chain can't run independent steps at once." },
          { t: "Transcode on the viewer's device at playback time", ok: false, why: "Phones can't do it in real time, and the work would be repeated for every view." },
        ],
      },
      {
        q: "Which ways of handling failures and cost hold up? (select all that apply)",
        options: [
          { t: "Retry a failed transcode step a few times, then return an error", ok: true, why: "Transient failures are common; bounded retries recover them without looping forever." },
          { t: "Stop at once on a malformed video and tell the uploader", ok: true, why: "No retry can fix a broken file." },
          { t: "Serve popular videos from the CDN and the long tail from your own storage, encoding rare ones on demand", ok: true, why: "Most views hit a few videos, so you only pay CDN rates where it matters." },
          { t: "Retry a malformed upload until transcoding succeeds", ok: false, why: "It never will; you burn workers on a file that can't be decoded." },
          { t: "Push every video to every CDN region right after upload", ok: false, why: "Most videos get few views, often in one region; this pays for traffic nobody uses." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
