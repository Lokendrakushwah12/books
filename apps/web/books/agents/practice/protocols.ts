import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "why-agents-need-a-protocol": {
      attempt: "A company has 3 agent products that each need to reach the same 5 internal systems. Using a shared protocol, how many integrations do they build?",
      attemptOptions: [
        { t: "15: one wrapper per agent per system", ok: false, why: "That's the count without a protocol: every agent times every system." },
        { t: "8: five servers and three clients", ok: true, why: "Each system is wrapped once as a server, each agent implements the protocol once as a client." },
        { t: "5: one per system; agents need nothing", ok: false, why: "Each agent still has to implement the protocol once, as a client." },
        { t: "3: one per agent", ok: false, why: "Each system still needs wrapping once as a server." },
        { t: "1: the protocol itself replaces the integrations", ok: false, why: "A protocol standardises the plumbing; someone still writes each server and client." },
      ],
      recall: [
        {
          id: "ag.proto.plug-socket",
          q: "How does a protocol change the cost of connecting agents to systems?",
          a: "It moves the cost from every agent times every system to every agent plus every system: each system is wrapped once as a server, each agent implements the protocol once as a client, and any client can use any server. MCP is modelled on the language-server idea.",
          points: ["From agents × systems to agents + systems", "Each system wrapped once as a server", "Each agent is a client once", "Modelled on language servers"],
          options: [
            { t: "From agents times systems to agents plus systems", ok: true },
            { t: "From agents plus systems to agents times systems", ok: false, why: "Backwards: without a protocol every pair needs its own wrapper." },
            { t: "It removes the need for servers, since agents call systems' APIs directly", ok: false, why: "Systems are wrapped once as servers that speak the protocol." },
            { t: "It halves the number of integrations, whatever the counts", ok: false, why: "The saving depends on the counts: product versus sum." },
          ],
        },
        {
          id: "ag.proto.not-solved",
          q: "Which problems does adopting a protocol like MCP leave unsolved? (select all that apply)",
          a: "It standardises discovery, calling, results and errors. It does not make a badly designed tool good, and it does not make an untrusted server safe; tool quality and safety remain your job.",
          points: ["Protocol standardises plumbing", "Doesn't fix bad tool design", "Doesn't make untrusted servers safe"],
          options: [
            { t: "A badly designed tool stays badly designed", ok: true },
            { t: "An untrusted server is no safer for speaking the protocol", ok: true },
            { t: "How a client discovers what a server offers", ok: false, why: "Discovery is exactly the plumbing the protocol standardises." },
            { t: "How results and errors come back to the client", ok: false, why: "That's part of what the protocol defines." },
          ],
        },
      ],
    },
    "hosts-clients-and-servers": {
      attempt: "In MCP, which part decides what a connected server gets to see of the user's conversation?",
      attemptOptions: [
        { t: "The server, by requesting the history it needs", ok: false, why: "Servers provide capabilities; they don't own the conversation." },
        { t: "The host application, which owns the model and conversation", ok: true, why: "What servers see is the host's decision." },
        { t: "The model, by choosing what to include in tool arguments", ok: false, why: "The model fills arguments, but the host owns the conversation and its boundaries." },
        { t: "The protocol itself: servers always receive the full conversation history", ok: false, why: "Nothing in the protocol hands servers the conversation." },
      ],
      recall: [
        {
          id: "ag.proto.roles",
          q: "Which statements correctly describe MCP's three roles? (select all that apply)",
          a: "The host is the LLM application the user interacts with and owns the model, conversation and user. A client is a connector inside the host that talks to one server. A server provides context and capabilities, such as everything about an issue tracker.",
          points: ["Host: the app; owns model, conversation, user", "Client: connector inside the host", "Server: provides capabilities"],
          options: [
            { t: "The host is the LLM application and owns the model and conversation", ok: true },
            { t: "A client is a connector inside the host that talks to a server", ok: true },
            { t: "A server provides context and capabilities, such as an issue tracker's", ok: true },
            { t: "The client is the end user's browser", ok: false, why: "The client is a connector inside the host application." },
            { t: "The server owns the model and calls it to answer users", ok: false, why: "The host owns the model; servers provide capabilities." },
          ],
        },
        {
          id: "ag.proto.wire",
          q: "What happens when an MCP connection opens?",
          a: "Messages are JSON-RPC 2.0 over a stateful connection, which opens with capability negotiation: client and server each declare which optional features they support, so neither calls something the other can't handle.",
          points: ["JSON-RPC 2.0", "Stateful connection", "Capability negotiation at the start"],
          options: [
            { t: "The server sends its full source code for the client to verify", ok: false, why: "Nothing like that happens; both sides declare supported features." },
            { t: "Both sides declare which optional features they support", ok: true },
            { t: "Nothing: connections are stateless and each request stands alone", ok: false, why: "MCP connections are stateful." },
            { t: "The user approves every tool the server offers", ok: false, why: "Consent is a host concern, not the connection handshake." },
          ],
        },
        {
          id: "ag.proto.long-calls",
          q: "Why do progress reporting and cancellation matter more for agents than for chat?",
          a: "An agent's tool call can run for minutes, so it needs a way to report that it is still alive and a way to be stopped.",
          points: ["Agent tool calls can run for minutes", "Progress shows it's alive", "Cancellation stops it"],
          options: [
            { t: "Chat models can't call tools at all", ok: false, why: "The point is about duration, not whether tools exist." },
            { t: "A tool call can run for minutes, so it must show it's alive and be stoppable", ok: true },
            { t: "They let the server bill the user for each long-running operation it performs", ok: false, why: "They're about liveness and control, not billing." },
            { t: "They replace error reporting for slow tools", ok: false, why: "Error reporting is a separate utility; these add liveness and stopping." },
          ],
        },
      ],
    },
    "what-servers-offer-tools-resources-prompts": {
      attempt: "A user wants to pin one design spec as context for a whole session. Which kind of MCP feature fits best?",
      attemptOptions: [
        { t: "A tool the model calls when it thinks the spec is relevant", ok: false, why: "Tools suit things the model should decide to fetch; here the user decides." },
        { t: "A resource the user or host attaches as context", ok: true, why: "Resources are data pulled in by the application or chosen by the user." },
        { t: "A prompt template with a slot for the spec", ok: false, why: "Prompts package a way of asking; pinning data as context is what resources are for." },
        { t: "Sampling, so the server summarises the spec with the host's model", ok: false, why: "Sampling is a server asking the client for an LLM call, not a way to attach context." },
      ],
      recall: [
        {
          id: "ag.proto.three-features",
          q: "Who usually decides to use each kind of server feature?",
          a: "Tools: the model, during the loop. Resources: the host or the user, to attach as context. Prompts: the user, by choosing one.",
          points: ["Tools: the model", "Resources: host or user", "Prompts: the user"],
          options: [
            { t: "Tools: the user; resources: the model; prompts: the host", ok: false, why: "Tools are the model's to call mid-loop; resources and prompts are chosen by people or the host." },
            { t: "All three are chosen by the model mid-loop", ok: false, why: "Only tools are; resources and prompts give people explicit control." },
            { t: "Tools: the model; resources: the host or user; prompts: the user", ok: true },
            { t: "Tools: the model; resources: the server; prompts: the server", ok: false, why: "Servers offer them, but the host or user decides to use resources and prompts." },
          ],
        },
        {
          id: "ag.proto.which-feature",
          q: "Which of these follow the chapter's advice for choosing between tools, resources and prompts? (select all that apply)",
          a: "If the model should decide when to fetch it, make it a tool; if a person decides, a resource or prompt. Start with tools and add the other two when users want explicit control over context. Prompts let a system's experts package the right way to ask about it.",
          points: ["Model decides → tool", "Person decides → resource or prompt", "Start with tools", "Prompts package expert ways of asking"],
          options: [
            { t: "If the model should decide when to fetch something, make it a tool", ok: true },
            { t: "Start with tools; add resources and prompts when users want explicit control", ok: true },
            { t: "A templated \"summarise this incident\" request fits a prompt", ok: true },
            { t: "Searches fit resources better than tools", ok: false, why: "Resources suit pinned context; searches the model runs mid-loop are tools." },
            { t: "Expose everything as resources so the model can see all data up front", ok: false, why: "That floods context; resources are for what a person chooses to attach." },
          ],
        },
      ],
    },
    "what-clients-offer-back-sampling-roots-elicitati": {
      attempt: "An issue-tracker MCP server wants to return a summary of a 300-comment thread instead of the raw comments. What's the cleanest way?",
      attemptOptions: [
        { t: "Give the server its own model API key and call that model", ok: false, why: "Works, but it now needs its own key, model choice and bill." },
        { t: "Ask the host's model through sampling, if the host allows it", ok: true, why: "The server borrows the host's model, and the host keeps control." },
        { t: "Return the raw comments and let the caller summarise them", ok: false, why: "That's the problem being solved: the output is too large and domain-specific." },
        { t: "Ask the user to paste a summary through elicitation", ok: false, why: "Elicitation asks for missing information, not for the user to do the server's work." },
      ],
      recall: [
        {
          id: "ag.proto.client-features",
          q: "Which pairings of client feature and purpose are correct? (select all that apply)",
          a: "Sampling: a server asks the client to run an LLM call for it. Roots: the paths or URIs a server should treat as in scope. Elicitation: a server asks the user for information it needs mid-operation, through the host.",
          points: ["Sampling: server borrows the host's model", "Roots: paths/URIs in scope", "Elicitation: server asks the user via the host"],
          options: [
            { t: "Sampling: the server asks the client to run an LLM call for it", ok: true },
            { t: "Roots: the paths or URIs the server should treat as in scope", ok: true },
            { t: "Elicitation: the server asks the user for information through the host", ok: true },
            { t: "Sampling: the server reads a random sample of the conversation", ok: false, why: "Sampling means an LLM call; the spec deliberately limits how much of the host's prompts a server sees." },
            { t: "Elicitation: the server asks the model to explain its reasoning", ok: false, why: "Elicitation goes to the user, through the host." },
          ],
        },
        {
          id: "ag.proto.roots-not-sandbox",
          q: "A code-search server is given a project directory as its root. What does that guarantee?",
          a: "Nothing enforceable. Roots are a statement of intent telling the server where to look; a server that ignores them still runs whatever code it runs. Real confinement comes from the sandbox.",
          points: ["Roots state intent", "Not a sandbox", "Confinement comes from the sandbox"],
          options: [
            { t: "The server cannot read files outside the directory", ok: false, why: "Roots are a statement of intent; a server that ignores them isn't stopped." },
            { t: "It is told where to look, but nothing stops it reading elsewhere", ok: true },
            { t: "The host will reject any request outside the root", ok: false, why: "The chapter places real confinement in the sandbox, not roots." },
            { t: "The operating system enforces the root as a chroot jail for the server process", ok: false, why: "Roots are a protocol message, not an OS mechanism." },
          ],
        },
        {
          id: "ag.proto.sampling-controls",
          q: "Why does the spec limit how much of the host's prompts a server can see through sampling?",
          a: "A server that could read the whole conversation through sampling would be a data-leak channel. So the user should approve sampling requests and the server's view of the host's prompts is deliberately limited.",
          points: ["Full visibility would be a data-leak channel", "User should approve sampling", "Server's view deliberately limited"],
          options: [
            { t: "To keep token costs down for the host", ok: false, why: "The concern is leakage, not cost." },
            { t: "Because servers can't parse long prompts", ok: false, why: "Capability isn't the issue; exposure is." },
            { t: "Otherwise sampling could leak the conversation", ok: true },
            { t: "So the server can't tell which model the host uses", ok: false, why: "Hiding the model isn't the stated purpose; protecting the conversation is." },
          ],
        },
      ],
    },
    "designing-a-good-server": {
      attempt: "You're wrapping your CRM's 40 REST endpoints as an MCP server. What's the better starting design?",
      attemptOptions: [
        { t: "One tool per endpoint, so the model has full coverage", ok: false, why: "Dozens of narrow tools force the model to chain calls and juggle ids." },
        { t: "A few high-impact tools that consolidate multi-step operations", ok: true, why: "e.g. a contact search instead of a contact listing, returning names people use." },
        { t: "A single tool that takes a raw HTTP request", ok: false, why: "That pushes the whole API's complexity onto the model." },
        { t: "One tool per endpoint, with very long and detailed descriptions to make up for it", ok: false, why: "Longer descriptions don't fix the chaining, and every definition costs context." },
      ],
      recall: [
        {
          id: "ag.proto.server-design",
          q: "Which are recommended practices for designing an MCP server's tools? (select all that apply)",
          a: "Build a few high-impact tools rather than one per endpoint, consolidate multi-step operations, return names rather than internal ids, offer a concise response format, namespace tool names by service and resource, and keep the surface small since every definition sits in context.",
          points: ["Few high-impact, consolidated tools", "Names not ids; concise format", "Namespace by service and resource", "Keep the surface small"],
          options: [
            { t: "Prefix tool names by service and resource, like tracker_issues_search", ok: true },
            { t: "Offer a concise response format alongside a detailed one", ok: true },
            { t: "Return internal ids so the model can chain exact follow-up calls", ok: false, why: "Return names people use, not internal ids." },
            { t: "Rely on hosts loading tool definitions on demand, so surface size doesn't matter", ok: false, why: "Some hosts defer definitions, but you can't rely on every host doing so." },
            { t: "Mirror the REST API one-to-one so it stays easy to maintain", ok: false, why: "One-to-one wrapping produces many narrow tools the model must chain." },
          ],
        },
        {
          id: "ag.proto.descriptions",
          q: "In the multi-agent research system, what did a dedicated agent rewriting flawed MCP tool descriptions achieve?",
          a: "It cut task completion time by 40% for later agents. The model knows a server only through its tool names and descriptions, so editing text gave a large gain.",
          points: ["40% faster task completion", "Descriptions are the model's whole view of the server"],
          options: [
            { t: "It cut task completion time by 40% for later agents", ok: true },
            { t: "It cut token use per response from 206 to 72", ok: false, why: "72 vs 206 tokens was the concise vs detailed response format example." },
            { t: "It had little effect, since models read the schema, not the prose", ok: false, why: "The model knows a server only through names and descriptions; the gain was large." },
            { t: "It helped only the agent that did the rewriting", ok: false, why: "The gain was for later agents using the improved descriptions." },
          ],
        },
      ],
    },
    "trust-consent-and-the-security-gap": {
      attempt: "One agent has three MCP servers: one reads your email, one fetches web pages, one posts chat messages. Each is individually harmless. What's the risk?",
      attemptOptions: [
        { t: "None, as long as each server is from a reputable vendor", ok: false, why: "No individual server needs to be malicious; the combination is the vulnerability." },
        { t: "They form the lethal trifecta: private data, untrusted content and a way out", ok: true, why: "A web page can instruct the agent to read email and post it out." },
        { t: "The servers may conflict over tool names", ok: false, why: "Naming clashes are a usability issue; the danger is data exfiltration." },
        { t: "The protocol blocks data from flowing between servers, so there is little risk", ok: false, why: "The protocol can't enforce consent or boundaries; that's the host's job." },
      ],
      recall: [
        {
          id: "ag.proto.spec-warnings",
          q: "What does the MCP spec say about enforcing its security principles?",
          a: "It calls for user consent before tools are invoked, no sharing of resource data without consent, and user approval of sampling, but the protocol itself cannot enforce any of this. Implementors should build consent flows; security is a property of the host.",
          points: ["Principles: consent for tools, data, sampling", "Protocol can't enforce them", "Security is a property of the host"],
          options: [
            { t: "The protocol itself enforces user consent for every tool call on the wire", ok: false, why: "The spec says the protocol cannot enforce it." },
            { t: "It states principles but can't enforce them; hosts must build consent", ok: true },
            { t: "Servers are responsible for asking users before running tools", ok: false, why: "It's the host that owns the user and must build consent flows." },
            { t: "It treats tool descriptions as trusted once negotiated", ok: false, why: "It says to treat descriptions as untrusted unless from a trusted server." },
          ],
        },
        {
          id: "ag.proto.defences",
          q: "Which defences does the chapter recommend against risky MCP server combinations? (select all that apply)",
          a: "Inventory which trifecta legs each server provides and refuse sessions that combine all three without a hard boundary; pin and review servers like dependencies since descriptions are prompts; gate writes through approval; scope credentials per server.",
          points: ["Inventory legs, not servers", "Pin and review server updates", "Gate writes", "Scope credentials per server"],
          options: [
            { t: "Record which of the three legs each server provides", ok: true },
            { t: "Pin and review server versions, since descriptions are prompts", ok: true },
            { t: "Gate anything that sends, posts or modifies through approval", ok: true },
            { t: "Trust any server that only has read-only tools", ok: false, why: "Read-only tools can still be the private-data or untrusted-content leg." },
            { t: "Give all servers one shared credential so access is easy to audit", ok: false, why: "Scope credentials per server, as narrowly as the task allows." },
            { t: "Approve each server once at install, then auto-accept updates", ok: false, why: "An update can change descriptions, which act as prompts." },
          ],
        },
        {
          id: "ag.proto.github-exploit",
          q: "What made the GitHub MCP exploit possible?",
          a: "A single server could read public issues where an attacker plants instructions, read private repositories, and open pull requests where data leaks out. No individual tool was malicious; the combination was the vulnerability.",
          points: ["One server held all three legs", "Public issues carried injected instructions", "PRs were the exfiltration path"],
          options: [
            { t: "A malicious tool that an attacker had hidden inside the GitHub MCP server", ok: false, why: "No individual tool was malicious." },
            { t: "A bug in the JSON-RPC transport", ok: false, why: "It was a capability combination, not a wire bug." },
            { t: "One server could read public issues and private repos and open PRs", ok: true },
            { t: "Leaked GitHub credentials committed to a repo", ok: false, why: "The attack worked through planted instructions, not stolen credentials." },
          ],
        },
      ],
    },
    "agent-to-agent-interop": {
      attempt: "Another team wants to use your support agent from their product. What's the main thing to design for if you expose it as a tool?",
      attemptOptions: [
        { t: "Nothing special; it's just another tool call", ok: false, why: "Callers can't tell it apart from other tools except that it may run for minutes." },
        { t: "Long-running calls: progress reporting and cancellation", ok: true, why: "A tool call that may take minutes must report it's alive and be stoppable." },
        { t: "Sharing your agent's full conversation history with the caller", ok: false, why: "The boundary is a brief in, a result out; history doesn't cross by default." },
        { t: "Making the caller trust your output without checks", ok: false, why: "The callee's output is untrusted input to the caller." },
      ],
      recall: [
        {
          id: "ag.proto.boundary",
          q: "Which decisions must a boundary between independently built agents define? (select all that apply)",
          a: "The brief the caller must give so the callee can act without the caller's history; the result shape (summary, structured object or reference); long-running status (progress, cancellation, resumption); and trust, since the callee's output is untrusted input to the caller.",
          points: ["The brief", "The result shape", "Long-running status", "Trust: output is untrusted input"],
          options: [
            { t: "What the brief must contain for the callee to act without the caller's history", ok: true },
            { t: "The result shape: summary, structured object or stored reference", ok: true },
            { t: "Progress, cancellation and resumption for long runs", ok: true },
            { t: "Which model the callee must run, so outputs are trustworthy", ok: false, why: "The callee's output is untrusted regardless of model." },
            { t: "A shared memory both agents write to, replacing the brief", ok: false, why: "The brief is how the caller passes what the callee needs; no shared memory is prescribed." },
          ],
        },
        {
          id: "ag.proto.monday-default",
          q: "When should you expose an agent over a protocol instead of calling it in-process?",
          a: "Inside one codebase, keep agents in-process and call them as functions. Expose one over a protocol when another team or product needs it, and design its interface as carefully as a public API.",
          points: ["In one codebase: in-process function calls", "Expose when another team or product needs it", "Treat it as a public API"],
          options: [
            { t: "Always, so every agent is reusable from any host", ok: false, why: "Inside one codebase the default is in-process calls." },
            { t: "When another team or product needs it, designed like a public API", ok: true },
            { t: "Only when it runs on a different model vendor", ok: false, why: "The trigger is who needs it, not which vendor's model it uses." },
            { t: "Never; handoffs between agents within one framework cover every case", ok: false, why: "Across teams or vendors, a handoff becomes a question of what state crosses the boundary." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
