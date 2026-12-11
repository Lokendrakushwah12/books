import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements": {
      attempt: "Alice sends Bob a message and it should appear on Bob's phone immediately. Plain HTTP only lets the client start a request. How could the server ever get that message to Bob?",
      recall: [
        {
          id: "chat.core",
          q: "What is the core technical problem in a chat app, and why?",
          a: "The server must push messages to the receiver the moment they arrive, but HTTP is client-initiated. So the design hinges on keeping a channel open from server to client.",
          points: ["Server must push to the receiver", "HTTP is client-initiated", "Need a persistent server-to-client channel"],
          options: [
            { t: "The server must push messages the moment they arrive, but HTTP requests are started by the client", ok: true },
            { t: "Storing history forever needs more disk than one database can hold", ok: false, why: "That's a scaling concern, but the defining problem is server-to-client push." },
            { t: "End-to-end encryption is too slow for real-time chat", ok: false, why: "Encryption is cheap next to network latency; it isn't the core issue." },
            { t: "Clocks in different time zones make message order unreliable", ok: false, why: "Order comes from message IDs, not clocks; push is the hard part." },
            { t: "HTTP can't carry messages larger than a few kilobytes", ok: false, why: "HTTP handles large bodies fine; the problem is who starts the request." },
          ],
        },
        {
          id: "chat.reqs",
          q: "Which requirements shape storage and sync the most? (select all that apply)",
          a: "History is kept forever, users have several devices that must stay in sync, and there are 50 M daily users in one-on-one and small groups up to 100. That drives a scalable message store and per-device catch-up.",
          points: ["History kept forever", "Multiple devices in sync", "50 M DAU, groups up to 100"],
          options: [
            { t: "Message history is kept forever", ok: true },
            { t: "Each user has several devices that must stay in sync", ok: true },
            { t: "50 million daily users in one-on-one chats and groups of up to 100", ok: true },
            { t: "Groups of up to 100,000 members", ok: false, why: "Groups are capped at 100; huge groups would need a different fan-out." },
            { t: "Messages are deleted after 30 days to save space", ok: false, why: "History is kept forever, which is what drives the scalable message store." },
          ],
        },
      ],
    },
    "getting-messages-to-the-receiver": {
      attempt: "Compare three ways for a client to learn about new messages: asking every few seconds, asking and waiting, or keeping a connection open. Which wastes the most, and what does the last one cost the server?",
      recall: [
        {
          id: "chat.longpoll",
          q: "Why is long polling not good enough for chat? (select all that apply)",
          a: "The sender and receiver may be on different servers, the server can't easily tell whether the client disconnected, and idle users still keep re-asking, which is wasteful.",
          points: ["Sender and receiver on different servers", "Hard to detect disconnects", "Still wasteful for idle users"],
          options: [
            { t: "The sender and receiver may be connected to different servers", ok: true },
            { t: "The server can't easily tell when a client has disconnected", ok: true },
            { t: "Idle users keep re-asking, which wastes resources", ok: true },
            { t: "Long polling can't get through firewalls on port 443", ok: false, why: "It is plain HTTP, so it passes firewalls fine." },
            { t: "Long polling delivers messages out of order by design", ok: false, why: "Ordering isn't the problem; routing, disconnect detection and waste are." },
          ],
        },
        {
          id: "chat.websocket",
          q: "Why choose WebSocket for both sending and receiving? (select all that apply)",
          a: "It is one persistent, bidirectional connection that starts as HTTP and upgrades, so it works over ports 80 and 443 through firewalls and either side can send at any time. The cost is stateful servers.",
          points: ["Persistent and bidirectional", "Starts as HTTP on 80/443, passes firewalls", "Cost: servers become stateful"],
          options: [
            { t: "It is one persistent connection that either side can send on at any time", ok: true },
            { t: "It starts as HTTP and upgrades, so it works over ports 80 and 443 through firewalls", ok: true },
            { t: "The tradeoff is that chat servers become stateful", ok: true },
            { t: "It keeps servers stateless, since every frame carries its own context", ok: false, why: "Reversed: each server holds open connections, so it is stateful." },
            { t: "It needs custom ports opened in corporate firewalls", ok: false, why: "It upgrades from HTTP on 80 and 443, which is why it passes firewalls." },
          ],
        },
      ],
    },
    "architecture": {
      attempt: "Each user holds a live connection to one particular server. How would you keep the rest of the system easy to scale despite that, and how would a client know which server to connect to?",
      recall: [
        {
          id: "chat.tiers",
          q: "How is the chat system split into tiers, and why confine state to one of them? (select all that apply)",
          a: "Stateless services behind a load balancer handle login, profile, groups and service discovery; stateful chat servers hold WebSockets; a third-party push service reaches offline users. Keeping state only in the chat tier lets everything else scale and fail over normally.",
          points: ["Stateless services incl. service discovery", "Stateful chat servers hold connections", "Push notifications for offline users", "State confined to one tier"],
          options: [
            { t: "Stateless services behind a load balancer handle login, profile, groups and service discovery", ok: true },
            { t: "Stateful chat servers hold the WebSocket connections", ok: true },
            { t: "A third-party push service reaches offline users", ok: true },
            { t: "Keeping state in one tier lets everything else scale and fail over normally", ok: true },
            { t: "Every service holds WebSockets so any server can deliver any message", ok: false, why: "State everywhere makes every tier hard to scale and fail over." },
            { t: "Chat servers also handle login and profiles to save a network hop", ok: false, why: "Mixing stateless work into the stateful tier makes it harder to scale." },
          ],
        },
        {
          id: "chat.discovery",
          q: "How do you serve 50 M connections, and what decides which chat server a user gets?",
          a: "At around 10 KB per connection that is roughly 500 GB of memory, so you run many chat servers. Service discovery such as ZooKeeper assigns each user a server based on region and load.",
          points: ["Too many connections for one machine", "Many chat servers", "Service discovery picks by region and load"],
          options: [
            { t: "At about 10 KB each that's roughly 500 GB, so run many chat servers and let service discovery pick one by region and load", ok: true },
            { t: "At about 10 KB each that's roughly 500 MB, so one large server can hold them all", ok: false, why: "50 million times 10 KB is about 500 GB, a thousand times more." },
            { t: "Hash the user ID to a fixed server so no coordination is needed", ok: false, why: "Fixed hashing ignores region and load, and breaks as servers come and go." },
            { t: "The load balancer round-robins each message to any chat server", ok: false, why: "Connections are long-lived and stateful, so a user stays on one assigned server." },
            { t: "Each client picks the server with the lowest ping on its own", ok: false, why: "Clients can't see server load; service discovery like ZooKeeper decides." },
          ],
        },
      ],
    },
    "storage": {
      attempt: "Chat history is huge, kept forever, and mostly only recent messages are read. Which kind of database would you pick and how would you key a group's messages?",
      recall: [
        {
          id: "chat.kv",
          q: "Why store chat history in a key-value store rather than the relational database? (select all that apply)",
          a: "The volume is enormous, recent messages are read far more than old ones, random access is needed, and reads and writes are about equal. A key-value store like HBase or Cassandra scales horizontally with low latency and handles the long tail well.",
          points: ["Huge volume, long tail of old data", "Read:write about 1:1", "KV stores scale horizontally with low latency"],
          options: [
            { t: "Volume is enormous, with a long tail of rarely read old messages", ok: true },
            { t: "Reads and writes are roughly equal", ok: true },
            { t: "Key-value stores like HBase or Cassandra scale horizontally with low latency", ok: true },
            { t: "Chat needs complex joins across messages, which key-value stores handle best", ok: false, why: "Key-value stores don't do joins; chat access is simple lookups by key." },
            { t: "Reads outnumber writes about 100 to 1, as in most web apps", ok: false, why: "Chat is about 1:1; each message is written once and read about once." },
            { t: "Relational databases can't store text longer than a few kilobytes", ok: false, why: "They store text fine; the issue is scaling the volume and long tail." },
          ],
        },
        {
          id: "chat.msgid",
          q: "Why can't created_at order messages, and what are the alternatives?",
          a: "Two messages can share a millisecond, so timestamps are not unique. Use a global sortable ID generator like Snowflake, or a simpler local sequence per channel, since order only matters within one conversation.",
          points: ["Timestamps collide", "Global generator like Snowflake", "Per-channel local sequence is enough and easier"],
          options: [
            { t: "Timestamps can collide; use a sortable ID from a generator like Snowflake, or a simpler sequence per channel", ok: true },
            { t: "created_at works if you store it with microsecond precision", ok: false, why: "Collisions get rarer but still happen, and server clocks drift apart." },
            { t: "Use random UUIDs, which are unique and so define an order", ok: false, why: "Random UUIDs are unique but not sortable by time." },
            { t: "Use one global auto-increment counter in a single database", ok: false, why: "One counter is a bottleneck and single point of failure; order only matters per conversation." },
            { t: "Order by the sender's device clock so their view is preserved", ok: false, why: "Client clocks are unreliable and can be set to anything." },
          ],
        },
      ],
    },
    "flows": {
      attempt: "Bob has a phone and a laptop, and the laptop was off for a day. When it reconnects, how does it figure out exactly which messages it missed?",
      recall: [
        {
          id: "chat.sync",
          q: "How do multiple devices stay in sync?",
          a: "Each device remembers the highest message ID it has seen. On reconnect it fetches messages for its user with IDs greater than that, so each device catches up independently.",
          points: ["Each device tracks cur_max_message_id", "Fetch messages with higher IDs", "Devices catch up independently"],
          options: [
            { t: "Each device remembers the highest message ID it has seen and fetches newer ones when it reconnects", ok: true },
            { t: "The server keeps one read position per user and sends everything after it", ok: false, why: "One position per user breaks when devices are at different points." },
            { t: "Each device re-downloads the full history on reconnect", ok: false, why: "History is kept forever, so full re-downloads are huge." },
            { t: "The server pushes to every device and discards the message for any that are offline", ok: false, why: "Offline devices would miss messages with no way to catch up." },
            { t: "Each device asks for messages newer than the time of its last fetch", ok: false, why: "Timestamps collide and clocks drift; message IDs are reliable." },
          ],
        },
        {
          id: "chat.group",
          q: "Which statements about delivering group messages are correct? (select all that apply)",
          a: "The message is copied into each member's inbox queue, so each recipient only checks their own. For very large groups copying every message to every member is too expensive, the same fan-out tradeoff as a news feed.",
          points: ["Copy into each member's inbox", "Recipients read only their inbox", "Too costly for huge groups: fan-out tradeoff"],
          options: [
            { t: "The message is copied into each member's inbox queue", ok: true },
            { t: "Each recipient only has to check their own inbox", ok: true },
            { t: "For huge groups, copying every message to every member costs too much, the same fan-out tradeoff as a news feed", ok: true },
            { t: "Per-member copies stay cheap for groups of any size", ok: false, why: "Cost grows with members times messages, so huge groups need another approach." },
            { t: "The sender's device sends a separate copy to each member", ok: false, why: "Fan-out happens on the server; the client sends once." },
          ],
        },
      ],
    },
    "online-presence": {
      attempt: "A user's phone briefly loses signal in a tunnel every few minutes. How would you show them as online or offline without the indicator flickering constantly?",
      recall: [
        {
          id: "chat.heartbeat",
          q: "Why use a heartbeat instead of marking a user offline on disconnect?",
          a: "Networks flap, so flipping to offline on every drop makes status flicker. The client pings every few seconds and you only mark offline after no heartbeat for around 30 seconds.",
          points: ["Connections drop briefly all the time", "Client pings every ~5 s", "Offline only after ~30 s of silence"],
          options: [
            { t: "Connections drop briefly all the time, so clients ping every few seconds and go offline only after about 30 s of silence", ok: true },
            { t: "Mark users offline on disconnect, since a closed socket means they left", ok: false, why: "Brief network drops would make status flicker constantly." },
            { t: "Ping every 5 minutes and mark offline after an hour of silence", ok: false, why: "Far too slow; status would be wrong for long stretches." },
            { t: "Mark offline after 1 second without a heartbeat to keep status fresh", ok: false, why: "That's shorter than the ping interval, so every bit of jitter flips status." },
            { t: "Heartbeats exist because WebSockets can't report disconnects at all", ok: false, why: "Disconnects are visible; the point is that brief ones shouldn't count as offline." },
          ],
        },
        {
          id: "chat.presence-fanout",
          q: "How do presence changes reach friends, and what changes for large groups? (select all that apply)",
          a: "Publish each change over pub/sub with a channel per friend pair. For large groups that fan-out is too much, so fetch presence on demand when the user opens the group.",
          points: ["Pub/sub per friend pair", "Fine for small groups", "Large groups: fetch on demand"],
          options: [
            { t: "Each change is published over pub/sub with a channel per friend pair", ok: true },
            { t: "That fan-out is fine for small groups", ok: true },
            { t: "For large groups, presence is fetched on demand when the user opens the group", ok: true },
            { t: "Push every presence change to all members, however large the group", ok: false, why: "Large groups multiply each change by members; that's the fan-out to avoid." },
            { t: "Store presence in the message database and have clients poll it every second", ok: false, why: "Polling a durable store for fast-changing state is wasteful; pub/sub suits it." },
          ],
        },
      ],
    },
    "wrap-up-extras": {
      attempt: "A chat server holding 100,000 connections dies. What must the clients and the system do so that no message is lost and users reconnect quickly?",
      recall: [
        {
          id: "chat.failover",
          q: "How does the system recover when a chat server dies? (select all that apply)",
          a: "Service discovery assigns affected clients a new chat server and client reconnect logic moves them there. Unacknowledged messages are resent using a retry queue.",
          points: ["Service discovery reassigns a server", "Clients have reconnect logic", "Messages resent via retry and queue"],
          options: [
            { t: "Service discovery assigns affected clients a new chat server", ok: true },
            { t: "Client reconnect logic moves them over", ok: true },
            { t: "Unacknowledged messages are resent from a retry queue", ok: true },
            { t: "Messages on the dead server are recovered from its memory when it restarts", ok: false, why: "Memory is lost in a crash; resends come from the retry queue." },
            { t: "Clients wait offline until the same server comes back", ok: false, why: "Any healthy server can take over; waiting means a long outage." },
          ],
        },
        {
          id: "chat.sse",
          q: "When are Server-Sent Events a better fit than WebSockets?",
          a: "For one-way server-to-client updates like job progress or a live log. SSE runs over plain HTTP with automatic reconnect and works through proxies; choose WebSockets when the client also sends often.",
          points: ["One-way server-to-client updates", "Plain HTTP, auto reconnect, proxy friendly", "WebSockets when the client sends often too"],
          options: [
            { t: "For one-way server-to-client updates like job progress, since SSE runs over plain HTTP with automatic reconnect", ok: true },
            { t: "For chat, since SSE is bidirectional and lighter than WebSockets", ok: false, why: "SSE is one-way; clients that send often need WebSockets." },
            { t: "When you need to stream binary data in both directions", ok: false, why: "SSE is one-way and text-based." },
            { t: "For frequent client uploads such as typing indicators", ok: false, why: "That is client-to-server traffic, which SSE doesn't carry." },
            { t: "Whenever proxies are involved, because WebSockets can never pass a proxy", ok: false, why: "Many proxies pass WebSockets; direction of traffic is the main factor." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design a chat app: one-on-one and groups up to 100, multi-device sync, online presence, offline push, history kept forever, 50 M DAU.",
    steps: [
      "Pin down the requirements and numbers: users, group size, devices, message size, retention, connection count.",
      "Define the API: how clients log in, find their chat server, send messages and receive them.",
      "Draw the high-level components: which are stateless, which are stateful, and where messages are stored.",
      "Deep dive: how does a message get from sender to every one of the receiver's devices in order, including devices that were offline?",
      "What fails (a chat server crash, a flapping network, an offline receiver) and how do you handle it?",
    ],
    rubric: [
      "WebSockets for real-time delivery, with polling and long polling rejected for stated reasons",
      "Stateless services separated from stateful chat servers",
      "Service discovery assigning users to chat servers by region and load",
      "Chat history in a horizontally scalable key-value store, keyed by channel for groups",
      "Message IDs unique and time-sortable, global or per channel",
      "Multi-device sync via each device's last seen message ID",
      "Presence with heartbeats and a timeout, pub/sub fan-out for small groups",
      "Push notifications for offline users and reconnect plus resend on server failure",
    ],
  },
} satisfies ChapterPractice
