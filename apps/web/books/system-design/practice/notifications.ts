import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-numbers": {
      attempt: "You must send 10 million pushes, 1 million texts and 5 million emails a day. What is the hard part?",
      attemptOptions: [
        { t: "Delivering reliably through vendors you don't control, without duplicates or spam", ok: true, why: "Sending one message is easy; reliability, dedupe and not annoying users are not." },
        { t: "Raw throughput, since about 200 sends a second overwhelms any server", ok: false, why: "Around 185 sends a second is modest volume for a handful of workers." },
        { t: "Writing the code that formats each message for each channel", ok: false, why: "Templates make formatting quick and routine." },
        { t: "Guaranteeing that every message arrives within milliseconds", ok: false, why: "Soft real time is fine; a small delay under load is acceptable." },
      ],
      recall: [
        {
          id: "nt.hard-part",
          q: "Sending one message is a single API call. Why is a notification system still hard? (select all that apply)",
          a: "The hard part is doing it reliably at volume through vendors you don't control: no lost messages, no duplicates, and no spamming users who will then switch everything off.",
          points: ["Reliability at volume", "Third-party vendors you don't control", "No duplicates and no spam"],
          options: [
            { t: "It has to be reliable at high volume, with no lost messages", ok: true },
            { t: "Delivery depends on third-party vendors you don't control", ok: true },
            { t: "It must avoid duplicates and spam, or users turn notifications off", ok: true },
            { t: "Rendering templates is the main computational cost", ok: false, why: "Templating is cheap; the hard part is reliable delivery through outside vendors." },
            { t: "It needs hard real-time guarantees with millisecond deadlines", ok: false, why: "The requirement is soft real-time; small delays are fine." },
          ],
        },
        {
          id: "nt.soft-realtime",
          q: "The requirements say soft real-time. What design freedom does that give you?",
          a: "A small delay under load is acceptable, so you can put a queue between accepting a request and sending it. That lets spikes buffer instead of failing and lets you retry later.",
          points: ["Small delays are acceptable", "Permits async queues between intake and send", "Spikes buffer, failures can retry"],
          options: [
            { t: "You can put a queue between accepting and sending, so spikes buffer and failures retry later", ok: true },
            { t: "You can drop notifications under heavy load, since delivery isn't guaranteed", ok: false, why: "Soft real-time relaxes timing, not reliability; messages still must not be lost." },
            { t: "You can skip deduplication, since a late duplicate is acceptable", ok: false, why: "Duplicates still annoy users; timing slack doesn't change that." },
            { t: "You can send everything in a nightly batch", ok: false, why: "Soft real-time means small delays, not hours." },
            { t: "You can call vendors synchronously, since a delay is acceptable either way", ok: false, why: "Synchronous calls still block and fail under spikes; the slack is what lets you add a queue." },
          ],
        },
      ],
    },
    "how-each-channel-actually-sends": {
      attempt: "Your app must reach iPhones, Android phones, phone numbers and inboxes. Which statements are true? (select all that apply)",
      attemptOptions: [
        { t: "iPhone pushes go through Apple's push service, not straight from your server", ok: true, why: "Your provider hands the device token and payload to APNs." },
        { t: "Android pushes go through Firebase Cloud Messaging", ok: true, why: "FCM is the delivery path for Android." },
        { t: "Every channel is a third-party API with its own limits and outages", ok: true, why: "Even email usually goes through a provider for deliverability." },
        { t: "Your server can hold a direct connection to each phone to deliver pushes", ok: false, why: "Phones receive pushes from the platform services, not from your servers." },
        { t: "Texts can go out from your own servers without any vendor", ok: false, why: "SMS needs a carrier-connected vendor such as Twilio." },
      ],
      recall: [
        {
          id: "nt.channels",
          q: "Which statements about who delivers each channel are correct? (select all that apply)",
          a: "iOS goes through APNs, Android through FCM, SMS through a provider like Twilio, and email through your own servers or a provider like SendGrid. Every one is an external API with its own limits and outages, so you must design for them failing independently.",
          points: ["APNs for iOS, FCM for Android", "SMS and email via third-party providers", "Each has its own limits and outages"],
          options: [
            { t: "iOS push goes through APNs and Android push through FCM", ok: true },
            { t: "SMS goes through a provider like Twilio, and email through your own servers or a provider like SendGrid", ok: true },
            { t: "Each is an external API with its own limits and outages, so design for them failing independently", ok: true },
            { t: "Your servers hold direct connections to phones to deliver push", ok: false, why: "Mobile push has to go through Apple's and Google's services." },
            { t: "All channels share similar uptime, so one retry and alerting policy covers them together", ok: false, why: "Each vendor fails on its own schedule with its own limits, so channels need isolating." },
          ],
        },
      ],
    },
    "contact-info-gathering": {
      attempt: "A user installs your app on a phone and a tablet. How should you store what you need to reach them?",
      attemptOptions: [
        { t: "A device table with one row per device token, keyed by user", ok: true, why: "One user can have many devices, and each needs its own token." },
        { t: "One token column on the user row, overwritten by the latest install", ok: false, why: "The older device silently stops getting notifications." },
        { t: "Nothing up front; ask the device for its address when sending", ok: false, why: "You can't reach a device to ask; the token must be stored at install." },
        { t: "The device's IP address, so you can connect to it later", ok: false, why: "Phone IPs change constantly and aren't reachable from outside." },
      ],
      recall: [
        {
          id: "nt.devices",
          q: "How should you store contact info so a user with several devices gets their notifications?",
          a: "Capture device tokens, phone and email when the user installs or signs up, and keep device tokens in a separate device table keyed by user, since one user can have many devices.",
          points: ["Collect at install or signup", "Device tokens, phone, email", "Separate device table: one user, many devices"],
          options: [
            { t: "Collect tokens, phone and email at install or signup, and keep device tokens in a separate table keyed by user", ok: true },
            { t: "Store one device token column on the user row, replaced on each new login", ok: false, why: "That keeps only the latest device, so other devices miss notifications." },
            { t: "Ask APNs or FCM for the user's devices at send time instead of storing tokens", ok: false, why: "Vendors don't look up devices by user; you have to store the tokens yourself." },
            { t: "Copy the phone and email into the device table, once per device", ok: false, why: "Phone and email belong to the user; duplicating them per device invites drift." },
            { t: "Collect device tokens lazily, when the first notification is sent", ok: false, why: "You can't send without a token, so it has to be captured at install or signup." },
          ],
        },
      ],
    },
    "the-naive-design-and-its-problems": {
      attempt: "Every service calls one notification server that looks up users, renders messages and calls vendors directly. What goes wrong as traffic grows? (select all that apply)",
      attemptOptions: [
        { t: "When that one box fails, no notifications go out at all", ok: true, why: "It is a single point of failure." },
        { t: "Slow vendor calls tie it up and delay everything else", ok: true, why: "Each send waits on a third party, blocking the rest." },
        { t: "It is hard to scale because one box does lookups, rendering and every vendor call", ok: true, why: "Different kinds of work can't be scaled independently." },
        { t: "Vendors reject traffic that all comes from a single server", ok: false, why: "Vendors limit by account and rate, not by how many servers you run." },
      ],
      recall: [
        {
          id: "nt.naive",
          q: "Why does a single notification server that calls vendors directly fall over? (select all that apply)",
          a: "It is a single point of failure, it is hard to scale because one box does lookups, rendering and every vendor call, and a slow vendor call blocks everything else behind it.",
          points: ["Single point of failure", "One box does all the work, hard to scale", "Slow vendor calls block other sends"],
          options: [
            { t: "It is a single point of failure", ok: true },
            { t: "One box does lookups, rendering and every vendor call, so it's hard to scale", ok: true },
            { t: "A slow vendor call blocks the sends queued behind it", ok: true },
            { t: "It can't render templates for more than one channel", ok: false, why: "Rendering several channels is easy; scale and isolation are the real problems." },
            { t: "Vendors reject high volumes from a single source IP", ok: false, why: "Vendors authenticate by credentials; the weakness is in your own design." },
          ],
        },
      ],
    },
    "the-improved-design": {
      attempt: "The SMS vendor is down for an hour. How do you keep push notifications flowing at normal speed?",
      attemptOptions: [
        { t: "Give each channel its own queue with its own workers", ok: true, why: "A stuck SMS queue then can't hold up the push workers." },
        { t: "Retry SMS calls inline until the vendor comes back", ok: false, why: "Inline retries block the server and delay every other channel." },
        { t: "Add more notification servers behind a load balancer", ok: false, why: "Every server still blocks on the same shared SMS path." },
        { t: "Put pushes ahead of texts in one shared priority queue", ok: false, why: "Failing SMS jobs still pile up and occupy the shared workers." },
      ],
      recall: [
        {
          id: "nt.queue-per-channel",
          q: "Which statements about giving each channel its own queue and workers are correct? (select all that apply)",
          a: "One vendor's outage only backs up its own queue, each channel's workers scale independently, and spikes buffer instead of failing. The cost is asynchronous delivery plus the need for retries, dedupe and queue-depth monitoring.",
          points: ["Outage isolated to one channel", "Scale workers per channel", "Spikes buffer in the queue", "Cost: async, needs retries, dedupe, monitoring"],
          options: [
            { t: "One vendor's outage only backs up that channel's queue", ok: true },
            { t: "Each channel's workers can scale independently", ok: true },
            { t: "Spikes wait in the queue instead of failing", ok: true },
            { t: "The cost is async delivery plus retries, dedupe and queue-depth monitoring", ok: true },
            { t: "It gives exactly-once delivery with no extra work", ok: false, why: "Queues give at-least-once; dedupe still has to be built." },
            { t: "It makes delivery synchronous, so callers know at once when a message lands", ok: false, why: "Reversed: queues make delivery asynchronous." },
          ],
        },
        {
          id: "nt.server-role",
          q: "What does the notification server do before anything reaches a channel queue? (select all that apply)",
          a: "It validates the request, looks up the user's settings and contact info from cache, renders the template, then enqueues the event on the right channel's queue.",
          points: ["Validate input", "Fetch settings and contact info (cached)", "Render template", "Enqueue per channel"],
          options: [
            { t: "Validate the request", ok: true },
            { t: "Look up the user's settings and contact info from cache", ok: true },
            { t: "Render the template", ok: true },
            { t: "Enqueue the event on the right channel's queue", ok: true },
            { t: "Call the vendor directly and enqueue only the sends that fail", ok: false, why: "Vendor calls belong to the workers; the server's job ends at enqueueing." },
            { t: "Read settings from the database on every request to avoid stale data", ok: false, why: "Settings are read on every send, so they should come from cache." },
          ],
        },
      ],
    },
    "reliability": {
      attempt: "A worker crashes after the vendor accepted a push but before recording success. Which statements are true? (select all that apply)",
      attemptOptions: [
        { t: "Saving each notification before sending lets it be retried after a crash", ok: true, why: "The notification log is the durable record workers retry from." },
        { t: "The retry may deliver it twice, so exactly once can't be guaranteed in general", ok: true, why: "The worker can't know the vendor already accepted it." },
        { t: "Giving each event an ID and dropping ones already sent cuts duplicates", ok: true, why: "That dedupe makes repeats harmless." },
        { t: "A careful enough worker can guarantee exactly-once delivery end to end", ok: false, why: "Networks and vendors can always cause repeats; you get at-least-once plus dedupe." },
        { t: "The vendor accepted it, so nothing more needs to happen", ok: false, why: "Without a record of success, the system will treat it as unsent." },
      ],
      recall: [
        {
          id: "nt.never-lose",
          q: "How do you make sure a notification is never lost if a worker or vendor fails?",
          a: "Write each notification to a durable notification log before sending. Workers retry from that log on failure, so the intent survives any crash.",
          points: ["Persist before sending", "Notification log database", "Workers retry from the log"],
          options: [
            { t: "Write each notification to a durable log before sending, and have workers retry from it", ok: true },
            { t: "Hold notifications in worker memory until the vendor confirms delivery", ok: false, why: "A worker crash wipes memory and the message with it." },
            { t: "Log each notification after the vendor accepts it, for auditing", ok: false, why: "Writing after sending means a crash before the write loses the intent." },
            { t: "Rely on the vendor's own retries, since APNs and FCM queue messages", ok: false, why: "If your call never reaches the vendor, nothing retries it." },
            { t: "Send each notification through two vendors at once", ok: false, why: "That creates duplicates and still loses the message if both calls fail." },
          ],
        },
        {
          id: "nt.exactly-once",
          q: "Why can't you get exactly-once delivery, and what do you do instead?",
          a: "Networks and vendors can deliver twice, so messaging is at-least-once. Give each event an ID and have the consumer drop any ID it has already sent; at-least-once plus an idempotent consumer is the practical exactly-once.",
          points: ["Networks and vendors cause duplicates", "Delivery is at-least-once", "Event ID plus dedupe makes the consumer idempotent"],
          options: [
            { t: "Networks and vendors can duplicate, so accept at-least-once and have the consumer drop event IDs it already sent", ok: true },
            { t: "Pick a vendor that guarantees exactly-once, so no dedupe is needed", ok: false, why: "Retries between you and the vendor can still duplicate; dedupe has to be yours." },
            { t: "Switch to at-most-once delivery so duplicates can't happen", ok: false, why: "At-most-once avoids duplicates by losing messages, which breaks the never-lose rule." },
            { t: "Use two-phase commit with the vendor to make each send atomic", ok: false, why: "Vendors like APNs don't take part in distributed transactions." },
            { t: "Dedupe by message text, dropping anything identical to a recent send", ok: false, why: "Two legitimate notifications can share text; an event ID is the reliable key." },
          ],
        },
      ],
    },
    "other-pieces": {
      attempt: "Your system sends everything it is asked to, and users are now switching notifications off entirely. What should you add first?",
      attemptOptions: [
        { t: "A cap on how many notifications each user gets in a period", ok: true, why: "Too many notifications drive users to turn them all off." },
        { t: "More workers so notifications arrive faster", ok: false, why: "Speed isn't the complaint; volume is." },
        { t: "Moving everything to email, which users mind less", ok: false, why: "Users can be flooded by email too, and urgent pushes lose their point." },
        { t: "More aggressive retries for failed sends", ok: false, why: "That sends even more, not fewer." },
      ],
      recall: [
        {
          id: "nt.user-protection",
          q: "Which pieces protect the user from the system, and why do they matter? (select all that apply)",
          a: "Per-user, per-channel opt-in settings checked before every send, and per-user rate limiting. Without them users get flooded and turn notifications off entirely.",
          points: ["Check opt-in settings before each send", "Per-user rate limiting", "Over-notifying makes users disable everything"],
          options: [
            { t: "Per-user, per-channel opt-in settings checked before every send", ok: true },
            { t: "Per-user rate limiting", ok: true },
            { t: "Without them users get flooded and switch notifications off entirely", ok: true },
            { t: "A global rate limit on total notifications per second", ok: false, why: "That protects your system, not each user from being flooded." },
            { t: "Checking opt-in once at signup and caching the answer forever", ok: false, why: "Preferences change, so they must be checked before each send." },
          ],
        },
        {
          id: "nt.ops",
          q: "How should you handle failed sends and know when the system needs more capacity? (select all that apply)",
          a: "Failed sends go back on the queue with backoff, and persistent failures raise an alert. Watch queue depth: a growing queue means you need more workers.",
          points: ["Retry via queue with backoff", "Alert on persistent failure", "Growing queue depth means add workers"],
          options: [
            { t: "Put failed sends back on the queue with backoff", ok: true },
            { t: "Alert when failures persist", ok: true },
            { t: "Watch queue depth: a growing queue means you need more workers", ok: true },
            { t: "Retry failed sends immediately in a tight loop until they succeed", ok: false, why: "Hammering a struggling vendor makes the outage worse; back off." },
            { t: "A growing queue means a vendor is down, so pause the workers", ok: false, why: "Usually it means too few workers; adding them drains the backlog." },
            { t: "Drop a send after its first failure to keep queues short", ok: false, why: "Transient failures are common; dropping loses messages a retry would deliver." },
          ],
        },
      ],
    },
    "final-flow": {
      attempt: "You are building webhooks that fire when an order ships. Which belong in the pipeline? (select all that apply)",
      attemptOptions: [
        { t: "Write the intent to a durable table before trying to send", ok: true, why: "Nothing is lost if a process dies mid-send." },
        { t: "Send an idempotency key so the receiver can ignore repeats", ok: true, why: "Retries will cause duplicates, and the key makes them harmless." },
        { t: "Retry failures with backoff and alert on ones that stay stuck", ok: true, why: "Endpoints fail often, and persistent failures need a human." },
        { t: "Call the customer's endpoint inline in the order-shipping request", ok: false, why: "A slow or failing endpoint would then break or stall shipping." },
        { t: "Give up after the first failure to avoid any duplicates", ok: false, why: "That trades duplicates for lost webhooks." },
      ],
      recall: [
        {
          id: "nt.side-effect-shape",
          q: "What general shape should any side-effecting job (emails, webhooks, payments) follow? (select all that apply)",
          a: "Write the intent to a durable table first, process it from a queue, make the send idempotent with a key, retry with backoff, and alert on anything stuck.",
          points: ["Durable intent first", "Process from a queue", "Idempotency key on the send", "Retry with backoff, alert when stuck"],
          options: [
            { t: "Write the intent to a durable table first", ok: true },
            { t: "Process it from a queue", ok: true },
            { t: "Make the send idempotent with a key", ok: true },
            { t: "Retry with backoff and alert on anything stuck", ok: true },
            { t: "Do the side effect first, then record it once it succeeds", ok: false, why: "A crash between the two loses the record; durable intent comes first." },
            { t: "Never retry payments, since a retry could charge twice", ok: false, why: "Idempotency keys make retries safe; not retrying loses payments instead." },
          ],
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
