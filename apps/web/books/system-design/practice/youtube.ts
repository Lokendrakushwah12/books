import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "5 million people each watch 5 videos a day, and 10% of them upload a 300 MB video daily. Before reading: roughly how much new storage do you need per day, and which line item do you expect to dominate the bill?",
      recall: [
        {
          id: "yt.storage",
          q: "How do you estimate daily upload storage for a video platform, and what does it come to with 5 M DAU, 10% uploading one 300 MB video?",
          a: "Multiply uploaders by average size: 5 M × 10% = 500 K uploads, × 300 MB is about 150 TB a day, before counting the extra transcoded copies.",
          points: ["Uploaders × videos × average size", "About 150 TB/day", "Transcoded renditions add more on top"],
        },
        {
          id: "yt.cdncost",
          q: "Why is CDN cost, not compute, the number that shapes a video design?",
          a: "Every view pays per byte delivered: 25 M views a day at 0.3 GB and about $0.02/GB is roughly $150 K a day. That recurring egress bill dwarfs servers, so most later choices aim to cut bytes served from the CDN.",
          points: ["CDN charges per byte delivered", "Views × size × price ≈ $150 K/day", "Drives later cost optimizations"],
        },
      ],
    },
    "high-level-lean-on-the-cloud": {
      attempt: "You have a small team and a deadline. Which parts of a video site would you build yourself, and which would you rent from a cloud provider? Say why.",
      recall: [
        {
          id: "yt.rent",
          q: "Why rent blob storage and a CDN instead of building them, and what is left for your own servers to do?",
          a: "Durable storage and a global edge network are huge, solved problems that a provider already runs better than a new team could. Your API servers handle the small stuff: metadata, feeds, auth and handing out upload URLs, while video bytes flow through the rented pieces.",
          points: ["Storage and CDN are commodity, hard to build", "Playback comes from the CDN", "API servers handle metadata, auth, upload URLs"],
        },
      ],
    },
    "upload-flow": {
      attempt: "A user uploads a 1 GB video. Trace where those bytes should go, step by step, and say what would happen to your API servers if every upload passed through them.",
      recall: [
        {
          id: "yt.presigned",
          q: "How does a pre-signed URL upload work, and why is it better than proxying the file through your API?",
          a: "The client asks the API for a short-lived signed URL scoped to one object, then uploads straight to blob storage. App servers never carry the bytes, so they stay light, and the signature limits who can write where and for how long.",
          points: ["API issues a scoped, expiring URL", "Client uploads directly to the object store", "App servers skip the heavy bytes", "Access is limited by the signature"],
        },
        {
          id: "yt.uploadpipeline",
          q: "Walk through what happens after the raw file lands in original storage until the video is watchable.",
          a: "Transcoding servers pull the original and encode it, the outputs go to transcoded storage and out to the CDN, and a completion queue triggers a handler that updates the metadata DB and cache with status and URLs. Title and tags are updated separately through the API in parallel.",
          points: ["Transcoders fetch from original storage", "Outputs to transcoded storage, then CDN", "Completion queue updates metadata DB and cache", "Metadata edits run in parallel via API"],
        },
      ],
    },
    "streaming-flow": {
      attempt: "A viewer on a train keeps losing and regaining signal. How would you deliver video so playback keeps going instead of stalling?",
      recall: [
        {
          id: "yt.abr",
          q: "Why do players stream small chunks over protocols like HLS or DASH rather than download one file?",
          a: "Chunks let playback start quickly and let the player switch quality between chunks as bandwidth changes (adaptive bitrate). Chunks are also cacheable at the nearest CDN edge, keeping latency low.",
          points: ["Fast start without the full file", "Adaptive bitrate switches quality per chunk", "Chunks served from nearest CDN edge"],
        },
      ],
    },
    "transcoding": {
      attempt: "Some creators want watermarks, others want thumbnails, others custom resolutions. How would you structure processing so each upload runs only the steps it needs, as fast as possible?",
      recall: [
        {
          id: "yt.whyencode",
          q: "Give the reasons a platform transcodes every upload.",
          a: "Raw video is far too large to store and stream, different devices support different containers and codecs, and you need several bitrates so the player can match each viewer's connection.",
          points: ["Raw files are enormous", "Device and format compatibility", "Multiple bitrates for adaptive streaming"],
        },
        {
          id: "yt.dag",
          q: "Why model transcoding as a DAG of tasks, and how are the tasks split?",
          a: "A DAG lets each creator's config define its own steps while independent tasks run in parallel. The input splits into video, audio and metadata streams; video tasks (inspect, encode per resolution, thumbnails, watermark) and audio encoding run separately, then merge into the outputs.",
          points: ["Per-creator configurable steps", "Independent tasks run in parallel", "Split into video, audio, metadata, then merge"],
        },
        {
          id: "yt.gop",
          q: "Why does the preprocessor split video into GOPs, and what do the scheduler and resource manager then do?",
          a: "GOPs are self-contained chunks of a few seconds, so they can be encoded independently and retried alone from cached segments. The DAG scheduler breaks the graph into stages and enqueues tasks; the resource manager matches queued tasks to free workers.",
          points: ["GOP chunks encode independently", "Cached segments make retries cheap", "Scheduler stages the DAG onto a task queue", "Resource manager pairs tasks with workers"],
        },
      ],
    },
    "optimizations": {
      attempt: "Your CDN bill is out of control, yet most videos get almost no views. How would you cut the cost without hurting the popular videos?",
      recall: [
        {
          id: "yt.longtail",
          q: "How does the long-tail shape of popularity let you cut serving and encoding cost?",
          a: "A few videos get most views, so serve those from the CDN and the rest from your own cheaper storage. Encode rare or short videos on demand with fewer resolutions, and only push regionally popular videos to the regions that watch them.",
          points: ["Popular from CDN, long tail from own storage", "On-demand, fewer encodes for rare videos", "Regional distribution", "Cost: slower start for rare videos"],
        },
        {
          id: "yt.speed",
          q: "What makes uploads and processing faster end to end?",
          a: "Split the file by GOP on the client and upload chunks in parallel with resume, upload to centers near the user, and put message queues between every stage so downloading, encoding and uploading run concurrently instead of in a strict chain.",
          points: ["Parallel, resumable chunked upload", "Upload points close to users", "Queues between stages for concurrency"],
        },
        {
          id: "yt.protect",
          q: "How do you protect uploaded and streamed content?",
          a: "Pre-signed URLs make sure only authorized clients upload. For playback, use DRM (Widevine, FairPlay, PlayReady), AES encryption of the stream, and visible watermarks.",
          points: ["Pre-signed URLs for uploads", "DRM systems", "Encryption and watermarks"],
        },
      ],
    },
    "error-handling": {
      attempt: "A transcode step fails on one upload, and another upload turns out to be a corrupt file. Should your system treat these two the same way? What would you do for each?",
      recall: [
        {
          id: "yt.errors",
          q: "How do you handle recoverable versus non-recoverable errors in the video pipeline?",
          a: "Recoverable ones, like a failed transcode step, get a few retries and then an error. Non-recoverable ones, like a malformed file, stop immediately and return an error, because retrying cannot fix them.",
          points: ["Recoverable: retry a few times", "Non-recoverable: fail fast", "Retrying bad input wastes work"],
        },
        {
          id: "yt.componentfail",
          q: "What happens when an API server or a database replica dies?",
          a: "API servers are stateless, so the load balancer routes to another one. A failed replica is swapped out, and if the primary dies a replica is promoted.",
          points: ["Stateless API: route elsewhere", "Replace failed replica", "Promote replica on primary failure"],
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
