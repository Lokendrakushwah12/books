import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "You need to send 10 million push notifications, 1 million texts and 5 million emails a day. Before reading: which part of that do you expect to be hard, and is it actually the sending?",
      recall: [
        {
          id: "nt.hard-part",
          q: "Why is a notification system hard even though sending one message is a single API call?",
          a: "The hard part is doing it reliably at volume through vendors you don't control: no lost messages, no duplicates, and no spamming users who will then switch everything off.",
          points: ["Reliability at volume", "Third-party vendors you don't control", "No duplicates and no spam"],
        },
        {
          id: "nt.soft-realtime",
          q: "The requirements say soft real-time. What design freedom does that give you?",
          a: "A small delay under load is acceptable, so you can put a queue between accepting a request and sending it. That lets spikes buffer instead of failing and lets you retry later.",
          points: ["Small delays are acceptable", "Permits async queues between intake and send", "Spikes buffer, failures can retry"],
        },
      ],
    },
    "how-each-channel-actually-sends": {
      attempt: "Your app must reach iPhones, Android phones, phone numbers and inboxes. Who actually delivers each of those, and what does that mean for how much control you have?",
      recall: [
        {
          id: "nt.channels",
          q: "Name who delivers each channel, and the common consequence for your design.",
          a: "iOS goes through APNs, Android through FCM, SMS through a provider like Twilio, and email through your own servers or a provider like SendGrid. Every one is an external API with its own limits and outages, so you must design for them failing independently.",
          points: ["APNs for iOS, FCM for Android", "SMS and email via third-party providers", "Each has its own limits and outages"],
        },
      ],
    },
    "contact-info-gathering": {
      attempt: "A user installs your app on a phone and a tablet. What do you need to store at install or signup so you can reach them later, and how would you model it?",
      recall: [
        {
          id: "nt.devices",
          q: "How should you store contact info so a user with several devices gets their notifications?",
          a: "Capture device tokens, phone and email when the user installs or signs up, and keep device tokens in a separate device table keyed by user, since one user can have many devices.",
          points: ["Collect at install or signup", "Device tokens, phone, email", "Separate device table: one user, many devices"],
        },
      ],
    },
    "the-naive-design-and-its-problems": {
      attempt: "Imagine every service calls one notification server that looks up the user, renders the message and calls the vendor directly. Predict what goes wrong first as traffic grows.",
      recall: [
        {
          id: "nt.naive",
          q: "Why does a single notification server that calls vendors directly fall over?",
          a: "It is a single point of failure, it is hard to scale because one box does lookups, rendering and every vendor call, and a slow vendor call blocks everything else behind it.",
          points: ["Single point of failure", "One box does all the work, hard to scale", "Slow vendor calls block other sends"],
        },
      ],
    },
    "the-improved-design": {
      attempt: "The SMS vendor is down for an hour. How would you arrange things so push notifications keep flowing at normal speed during that hour?",
      recall: [
        {
          id: "nt.queue-per-channel",
          q: "Why give each channel its own queue and workers, and what does it cost?",
          a: "One vendor's outage only backs up its own queue, each channel's workers scale independently, and spikes buffer instead of failing. The cost is asynchronous delivery plus the need for retries, dedupe and queue-depth monitoring.",
          points: ["Outage isolated to one channel", "Scale workers per channel", "Spikes buffer in the queue", "Cost: async, needs retries, dedupe, monitoring"],
        },
        {
          id: "nt.server-role",
          q: "What does the notification server do before anything reaches a channel queue?",
          a: "It validates the request, looks up the user's settings and contact info from cache, renders the template, then enqueues the event on the right channel's queue.",
          points: ["Validate input", "Fetch settings and contact info (cached)", "Render template", "Enqueue per channel"],
        },
      ],
    },
    "reliability": {
      attempt: "A worker crashes right after the vendor accepted a push but before it recorded success. What happens to that notification under your design, and can you guarantee the user sees it exactly once?",
      recall: [
        {
          id: "nt.never-lose",
          q: "How do you make sure a notification is never lost if a worker or vendor fails?",
          a: "Write each notification to a durable notification log before sending. Workers retry from that log on failure, so the intent survives any crash.",
          points: ["Persist before sending", "Notification log database", "Workers retry from the log"],
        },
        {
          id: "nt.exactly-once",
          q: "Why can't you get exactly-once delivery, and what do you do instead?",
          a: "Networks and vendors can deliver twice, so messaging is at-least-once. Give each event an ID and have the consumer drop any ID it has already sent; at-least-once plus an idempotent consumer is the practical exactly-once.",
          points: ["Networks and vendors cause duplicates", "Delivery is at-least-once", "Event ID plus dedupe makes the consumer idempotent"],
        },
      ],
    },
    "other-pieces": {
      attempt: "Your system now reliably sends everything it is asked to. List the ways it could still annoy users or be abused, and what you'd add for each.",
      recall: [
        {
          id: "nt.user-protection",
          q: "Which pieces protect the user from the system, and why do they matter?",
          a: "Per-user, per-channel opt-in settings checked before every send, and per-user rate limiting. Without them users get flooded and turn notifications off entirely.",
          points: ["Check opt-in settings before each send", "Per-user rate limiting", "Over-notifying makes users disable everything"],
        },
        {
          id: "nt.ops",
          q: "How do you handle failed sends and know when the system needs more capacity?",
          a: "Failed sends go back on the queue with backoff, and persistent failures raise an alert. Watch queue depth: a growing queue means you need more workers.",
          points: ["Retry via queue with backoff", "Alert on persistent failure", "Growing queue depth means add workers"],
        },
      ],
    },
    "final-flow": {
      attempt: "You are building a feature that sends webhooks to customers when an order ships. Sketch its pipeline from the event to the delivery, reusing what you know about notifications.",
      recall: [
        {
          id: "nt.side-effect-shape",
          q: "What general shape should any side-effecting job (emails, webhooks, payments) follow?",
          a: "Write the intent to a durable table first, process it from a queue, make the send idempotent with a key, retry with backoff, and alert on anything stuck.",
          points: ["Durable intent first", "Process from a queue", "Idempotency key on the send", "Retry with backoff, alert when stuck"],
        },
      ],
    },
  },
  drill: {
    brief: "Design a notification system: push, SMS and email, about 10 M push, 1 M SMS and 5 M email a day, triggered by services and schedules, users can opt out.",
    steps: [
      "Pin down the requirements and numbers: channels, latency tolerance, daily volume and peak rate per channel.",
      "Define the API that internal services call to send a notification, including auth and what the caller passes.",
      "Draw the high-level components from calling service to vendor, including where contact info and settings come from.",
      "Deep dive: how do you guarantee no notification is lost and keep duplicates to a minimum when vendors and workers fail?",
      "What fails (a vendor outage, a worker crash, a traffic spike) and how does your design keep the other channels healthy?",
    ],
    rubric: [
      "Contact info stored at signup, with a device table supporting many devices per user",
      "Authenticated, rate-limited notification API in front",
      "Notification servers check settings, read cached contact info and render templates",
      "A separate queue and worker pool per channel to isolate vendor outages",
      "Notifications persisted to a log before sending, with retries from it",
      "Event IDs and dedupe for at-least-once delivery with an idempotent consumer",
      "Per-user opt-out and per-user rate limiting checked before every send",
      "Retry with backoff, alerts on persistent failure, monitoring of queue depth",
    ],
  },
} satisfies ChapterPractice
