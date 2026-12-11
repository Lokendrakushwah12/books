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
        },
        {
          id: "chat.reqs",
          q: "Which requirements shape storage and sync the most?",
          a: "History is kept forever, users have several devices that must stay in sync, and there are 50 M daily users in one-on-one and small groups up to 100. That drives a scalable message store and per-device catch-up.",
          points: ["History kept forever", "Multiple devices in sync", "50 M DAU, groups up to 100"],
        },
      ],
    },
    "getting-messages-to-the-receiver": {
      attempt: "Compare three ways for a client to learn about new messages: asking every few seconds, asking and waiting, or keeping a connection open. Which wastes the most, and what does the last one cost the server?",
      recall: [
        {
          id: "chat.longpoll",
          q: "Why is long polling not good enough for chat?",
          a: "The sender and receiver may be on different servers, the server can't easily tell whether the client disconnected, and idle users still keep re-asking, which is wasteful.",
          points: ["Sender and receiver on different servers", "Hard to detect disconnects", "Still wasteful for idle users"],
        },
        {
          id: "chat.websocket",
          q: "Why choose WebSocket for both sending and receiving?",
          a: "It is one persistent, bidirectional connection that starts as HTTP and upgrades, so it works over ports 80 and 443 through firewalls and either side can send at any time. The cost is stateful servers.",
          points: ["Persistent and bidirectional", "Starts as HTTP on 80/443, passes firewalls", "Cost: servers become stateful"],
        },
      ],
    },
    "architecture": {
      attempt: "Each user holds a live connection to one particular server. How would you keep the rest of the system easy to scale despite that, and how would a client know which server to connect to?",
      recall: [
        {
          id: "chat.tiers",
          q: "How do you split the chat system, and why confine state to one tier?",
          a: "Stateless services behind a load balancer handle login, profile, groups and service discovery; stateful chat servers hold WebSockets; a third-party push service reaches offline users. Keeping state only in the chat tier lets everything else scale and fail over normally.",
          points: ["Stateless services incl. service discovery", "Stateful chat servers hold connections", "Push notifications for offline users", "State confined to one tier"],
        },
        {
          id: "chat.discovery",
          q: "How do you serve 50 M connections, and what decides which chat server a user gets?",
          a: "At around 10 KB per connection that is roughly 500 GB of memory, so you run many chat servers. Service discovery such as ZooKeeper assigns each user a server based on region and load.",
          points: ["Too many connections for one machine", "Many chat servers", "Service discovery picks by region and load"],
        },
      ],
    },
    "storage": {
      attempt: "Chat history is huge, kept forever, and mostly only recent messages are read. Which kind of database would you pick and how would you key a group's messages?",
      recall: [
        {
          id: "chat.kv",
          q: "Why store chat history in a key-value store rather than the relational DB?",
          a: "The volume is enormous, recent messages are read far more than old ones, random access is needed, and reads and writes are about equal. A key-value store like HBase or Cassandra scales horizontally with low latency and handles the long tail well.",
          points: ["Huge volume, long tail of old data", "Read:write about 1:1", "KV stores scale horizontally with low latency"],
        },
        {
          id: "chat.msgid",
          q: "Why can't created_at order messages, and what are the alternatives?",
          a: "Two messages can share a millisecond, so timestamps are not unique. Use a global sortable ID generator like Snowflake, or a simpler local sequence per channel, since order only matters within one conversation.",
          points: ["Timestamps collide", "Global generator like Snowflake", "Per-channel local sequence is enough and easier"],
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
        },
        {
          id: "chat.group",
          q: "How are small group messages delivered, and why doesn't that work for huge groups?",
          a: "The message is copied into each member's inbox queue, so each recipient only checks their own. For very large groups copying every message to every member is too expensive, the same fan-out tradeoff as a news feed.",
          points: ["Copy into each member's inbox", "Recipients read only their inbox", "Too costly for huge groups: fan-out tradeoff"],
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
        },
        {
          id: "chat.presence-fanout",
          q: "How do presence changes reach friends, and what changes for large groups?",
          a: "Publish each change over pub/sub with a channel per friend pair. For large groups that fan-out is too much, so fetch presence on demand when the user opens the group.",
          points: ["Pub/sub per friend pair", "Fine for small groups", "Large groups: fetch on demand"],
        },
      ],
    },
    "wrap-up-extras": {
      attempt: "A chat server holding 100,000 connections dies. What must the clients and the system do so that no message is lost and users reconnect quickly?",
      recall: [
        {
          id: "chat.failover",
          q: "How does the system recover when a chat server dies?",
          a: "Service discovery assigns affected clients a new chat server and client reconnect logic moves them there. Unacknowledged messages are resent using a retry queue.",
          points: ["Service discovery reassigns a server", "Clients have reconnect logic", "Messages resent via retry and queue"],
        },
        {
          id: "chat.sse",
          q: "When are Server-Sent Events a better fit than WebSockets?",
          a: "For one-way server-to-client updates like job progress or a live log. SSE runs over plain HTTP with automatic reconnect and works through proxies; choose WebSockets when the client also sends often.",
          points: ["One-way server-to-client updates", "Plain HTTP, auto reconnect, proxy friendly", "WebSockets when the client sends often too"],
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
