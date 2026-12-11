import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "5 million people each watch 5 videos a day, and 10% of them upload a 300 MB video daily. Before reading: roughly how much new storage do you need per day, and which line item do you expect to dominate the bill?",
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
      attempt: "You have a small team and a deadline. Which parts of a video site would you build yourself, and which would you rent from a cloud provider? Say why.",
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
      attempt: "A user uploads a 1 GB video. Trace where those bytes should go, step by step, and say what would happen to your API servers if every upload passed through them.",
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
      attempt: "A viewer on a train keeps losing and regaining signal. How would you deliver video so playback keeps going instead of stalling?",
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
      attempt: "Some creators want watermarks, others want thumbnails, others custom resolutions. How would you structure processing so each upload runs only the steps it needs, as fast as possible?",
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
      attempt: "Your CDN bill is out of control, yet most videos get almost no views. How would you cut the cost without hurting the popular videos?",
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
      attempt: "A transcode step fails on one upload, and another upload turns out to be a corrupt file. Should your system treat these two the same way? What would you do for each?",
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
      attempt: "Your product team now wants live streaming of events. What about the on-demand design would you expect to change?",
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
      "Pin down requirements and estimate daily storage and CDN cost. Which number worries you most?",
      "Define the API: how does a client start an upload, report metadata, and get a playable stream?",
      "Draw the high-level components for upload and for playback, and say which you would rent.",
      "Deep dive the transcoding pipeline: how do you make it fast, parallel and configurable per creator?",
      "What fails (transcode steps, bad files, servers, replicas) and how does the system recover? Where can you cut CDN cost?",
    ],
    rubric: [
      "Estimates ~150 TB/day storage and a CDN bill around $150 K/day",
      "Uses pre-signed URLs so bytes skip the API servers",
      "Rents blob storage and a CDN; playback served from the edge",
      "Streams chunks with HLS/DASH and adaptive bitrate",
      "Transcoding as a DAG over GOP chunks with queues and workers",
      "Parallel resumable chunked uploads and queues between stages",
      "Popularity-tiered serving and on-demand encoding for the long tail",
      "Separates recoverable (retry) from non-recoverable (fail fast) errors",
    ],
  },
} satisfies ChapterPractice
