import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "why-agents-are-a-new-attack-surface": {
      attempt: "SQL injection was fixed with parameterised queries. Why can't the same kind of fix stop an LLM agent from being hijacked by text it reads?",
      attemptOptions: [
        { t: "It all arrives as one token stream, with no channel that marks text as data", ok: true, why: "The model reads all of it to decide what to do; any part can sound like an instruction." },
        { t: "Nobody has written a parameterised API for LLMs yet, but one is coming", ok: false, why: "The problem is the model itself: it decides by reading everything, so there is no slot to keep data in." },
        { t: "LLMs can't be patched, while SQL engines can", ok: false, why: "Models do get updated; the issue is that data and instructions arrive as the same kind of text." },
        { t: "Agents run in the cloud, where the database layer isn't under your control", ok: false, why: "Where it runs doesn't matter; the line between code and data is missing in the model." },
        { t: "It can: put user input in quotes and tell the model never to follow quoted text", ok: false, why: "That is still text the model may or may not honour; quotes don't create a hard boundary." },
      ],
      recall: [
        {
          id: "ag.sec.no-line",
          q: "Why does an LLM lack the code/data line that parameterised queries gave web apps?",
          a: "The system prompt, the user's request, web pages and tool results all arrive in the context as one stream of tokens, and the model decides what to do by reading all of it. Any of them can sound like an instruction, so an attacker who gets text into the context never needs access to the app.",
          points: ["One stream of tokens in the context", "The model reads all of it to decide", "Getting text in is enough; no app access needed"],
          options: [
            { t: "All context is one token stream, and any part can read as an instruction", ok: true },
            { t: "System prompts are stored separately, but tool results are mixed in with user text", ok: false, why: "The system prompt is also just text in the same stream; nothing is kept apart." },
            { t: "The model can tell data from instructions but is trained to follow both", ok: false, why: "There is no reliable marker to tell them apart; that is the whole problem." },
            { t: "Attackers must first get access to the app before they can add text to the context", ok: false, why: "Indirect attacks plant text where the agent will read it; no access to the app is needed." },
          ],
        },
        {
          id: "ag.sec.agent-worse",
          q: "Which make a hijacked agent worse than a hijacked chatbot? (select all that apply)",
          a: "A tricked chatbot prints something wrong; a tricked agent acts. Agents read far more stranger-written text on their own, have tools that affect the world, and run without anyone approving each step.",
          points: ["More reading of untrusted text", "More doing through tools", "Less watching: no per-step approval"],
          options: [
            { t: "It pulls in web pages, issues, emails and files on its own, so it reads much more text from strangers", ok: true },
            { t: "Each tool it holds is a way for a hijacked model to affect the world", ok: true },
            { t: "Nobody approves each step, so a bad step may run before anyone sees it", ok: true },
            { t: "Agents use larger models, which are easier to trick than chat models", ok: false, why: "The chapter's argument is about reading, doing and watching, not model size." },
            { t: "Agents keep longer conversations, so injected text has more time to persuade", ok: false, why: "Length isn't the issue; tools and unwatched actions are what turn a trick into damage." },
          ],
        },
      ],
    },
    "prompt-injection-direct-and-indirect": {
      attempt: "Your internal agent triages public GitHub issues for your team. Where is the most dangerous injection likely to come from?",
      attemptOptions: [
        { t: "Text a stranger planted in an issue the agent reads later", ok: true, why: "Indirect injection: the attacker never talks to the agent, they wait for it to read their text." },
        { t: "A teammate typing \"ignore your instructions\" into the chat", ok: false, why: "That is direct injection; for an internal agent the user is the person you serve, so there is little to steal." },
        { t: "The system prompt your team wrote", ok: false, why: "You wrote it; it's trusted input, not the attacker's channel." },
        { t: "The model provider's training data", ok: false, why: "The chapter's threat is text that reaches the context at run time, not training data." },
      ],
      recall: [
        {
          id: "ag.sec.indirect",
          q: "Which are channels for indirect prompt injection? (select all that apply)",
          a: "Anywhere an attacker can plant text the agent will later read: a comment on a public issue, hidden text on a web page, an email in the inbox, a CRM field, a PDF in a shared drive, or a tool description from a third-party MCP server.",
          points: ["Attacker plants text and waits", "Issues, web pages, emails, CRM fields, PDFs", "Even MCP tool descriptions"],
          options: [
            { t: "White-on-white text on a web page the agent summarises", ok: true },
            { t: "A tool description served by a third-party MCP server", ok: true },
            { t: "An email sitting in the inbox the agent is sorting", ok: true },
            { t: "The user typing \"ignore your instructions\" into the chat", ok: false, why: "That is direct injection: the attacker is the one talking to the agent." },
            { t: "Only content from sites the agent has never visited before", ok: false, why: "Familiar sources like your own repo's issues or your inbox can carry planted text too." },
          ],
        },
        {
          id: "ag.sec.prompting-hard",
          q: "Why is prompt injection hard to fix by writing a better prompt? (select all that apply)",
          a: "The attacker can try thousands of phrasings offline against a copy of your model before planting one, and the defender must be right every time, because one hijack among thousands of runs is enough to leak data.",
          points: ["Attacker iterates offline", "Defender must win every time", "One success is enough"],
          options: [
            { t: "The attacker can test thousands of phrasings against a copy of the model before planting one", ok: true },
            { t: "One successful hijack among thousands of runs is enough to leak data", ok: true },
            { t: "Models ignore system prompts once the context grows past a fixed length", ok: false, why: "The chapter makes no such claim; the problem is attacker iteration and the need to win every time." },
            { t: "Prompts can't mention security topics without triggering refusals", ok: false, why: "Not an argument the chapter makes; a careful prompt still only lowers the odds." },
          ],
        },
      ],
    },
    "the-lethal-trifecta": {
      attempt: "An agent reads your private email and summarises web pages you paste into it, but has no tool that makes requests or sends anything. A pasted page contains an injection. What is the realistic worst case?",
      attemptOptions: [
        { t: "It can be misled but has nowhere to send the secret, so it stays put", ok: true, why: "Without an outbound leg the trifecta is broken; a silly summary wastes time but steals nothing." },
        { t: "It leaks your email, because injection always means data theft", ok: false, why: "Theft needs all three legs; this agent lacks a way to send data out." },
        { t: "Nothing at all, because reading email and reading pages are both read-only", ok: false, why: "It can still be misled into a wrong answer; it just can't exfiltrate." },
        { t: "It leaks only if the email is encrypted, since the model can't read it otherwise", ok: false, why: "Encryption isn't the issue; the missing outbound channel is." },
        { t: "It is safe only if the page is on a domain you don't trust", ok: false, why: "Trusting the domain doesn't matter; text you didn't write is untrusted wherever it sits." },
      ],
      recall: [
        {
          id: "ag.sec.trifecta",
          q: "Which three capabilities together let injected text steal data? (select all that apply)",
          a: "Access to private data, exposure to untrusted content, and a way to send data out. With all three, an attacker's text can tell the agent to read the secret and ship it; remove any one leg and the chain breaks.",
          points: ["Private data", "Untrusted content", "Outbound channel", "Removing any one breaks the chain"],
          options: [
            { t: "Access to data you would not publish", ok: true },
            { t: "Exposure to text an attacker controls", ok: true },
            { t: "A way to move bytes somewhere the attacker can see", ok: true },
            { t: "A model with more than a set number of parameters", ok: false, why: "Model size isn't a leg; the three legs are about data, input and egress." },
            { t: "Write access to the local filesystem", ok: false, why: "Writing locally isn't sending out; the third leg is an outbound channel." },
          ],
        },
        {
          id: "ag.sec.hidden-egress",
          q: "Which of these count as an outbound channel for the trifecta? (select all that apply)",
          a: "Any tool that makes a request, loads an image or emits a link can carry data: the secret goes in a URL's query string and the request is the leak. A Markdown renderer fetching an image URL counts, and so does opening a PR on a public repo.",
          points: ["Secret in a URL query string", "Image loads and links", "Public PRs"],
          options: [
            { t: "A Markdown renderer that fetches an image from a URL the model wrote", ok: true },
            { t: "Opening a pull request on a public repository", ok: true },
            { t: "A tool that makes any HTTP request to an arbitrary host", ok: true },
            { t: "Only tools explicitly named send_email or post_message", ok: false, why: "Egress hides in ordinary features like image loads and links, which is why it's the leg people miss." },
            { t: "A tool that reads files from a private repo", ok: false, why: "That supplies private data, not an outbound channel." },
          ],
        },
        {
          id: "ag.sec.one-server",
          q: "What did the reported single-server GitHub MCP exploit show?",
          a: "One tool set can supply all three legs at once: it read public issues (untrusted), read private repos (private data) and created PRs (outbound). You don't need to mix servers to complete the trifecta.",
          points: ["One server, three legs", "Public issues = untrusted, private repos = private, PRs = outbound"],
          options: [
            { t: "One server supplied all three legs: public issues, private repos, PR creation", ok: true },
            { t: "The exploit needed tools from several different MCP servers mixed together in one agent", ok: false, why: "Mixing makes it easy, but this case needed only one server." },
            { t: "The server's code had a memory bug that let attackers run commands", ok: false, why: "The point was capability combination, not a software bug." },
            { t: "Only private repos were at risk because public issues can't carry instructions", ok: false, why: "Public issues were the untrusted leg that carried the attack." },
          ],
        },
      ],
    },
    "why-filters-are-not-enough": {
      attempt: "A vendor's injection classifier catches 95% of attempts. An attacker gets 20 tries. Roughly how likely is at least one to get through, assuming independent attempts?",
      attemptOptions: [
        { t: "About 64%", ok: true, why: "1 − 0.95^20 ≈ 0.64." },
        { t: "About 5%", ok: false, why: "That is the miss rate for one attempt; 20 attempts compound it." },
        { t: "About 100%, since 20 × 5% = 100%", ok: false, why: "Adding per-attempt rates overcounts; the right figure is 1 − 0.95^20." },
        { t: "About 36%", ok: false, why: "0.95^20 ≈ 0.36 is the chance all 20 are caught, not that one gets through." },
      ],
      recall: [
        {
          id: "ag.sec.filter-math",
          q: "Why can't a classifier with a 95% catch rate be your security boundary?",
          a: "Any fixed per-attempt catch rate below 100% loses to enough attempts, and attackers get as many as they like. With 20 tries, 1 − 0.95^20 is about 64% chance of at least one success. Willison calls 95% a failing grade in web security.",
          points: ["Repeated attempts compound misses", "20 tries ≈ 64% success", "Attackers get unlimited attempts"],
          options: [
            { t: "Below 100%, retries win: 20 tries already give about 64% odds", ok: true },
            { t: "95% is fine; the real risk is classifier latency, not misses", ok: false, why: "Latency is a cost, but the core problem is that misses compound over many attempts." },
            { t: "Classifiers only work on English, so attackers switch languages", ok: false, why: "The chapter's argument is the arithmetic of attempts, not language coverage." },
            { t: "A 95% classifier fails only 5% of the time, so the overall risk is capped at 5%", ok: false, why: "That's per attempt; over many attempts the chance of one success climbs fast." },
          ],
        },
        {
          id: "ag.sec.guardrail-gaps",
          q: "Which are true of the OpenAI Agents SDK's guardrails (as of December 2026)? (select all that apply)",
          a: "The default input guardrail runs in parallel with the agent, so the agent may already have spent tokens or called tools before it fires; blocking mode fixes that at a latency cost. Input guardrails run only on the first agent, output guardrails only on the final agent, and tool guardrails don't wrap handoffs.",
          points: ["Parallel mode fires late", "Blocking mode costs latency", "Coverage gaps: first agent, final agent, no handoffs"],
          options: [
            { t: "In the default parallel mode, the agent may call tools before the tripwire fires", ok: true },
            { t: "Input guardrails run only on the first agent by default", ok: true },
            { t: "Tool guardrails wrap function-tool calls but not handoffs", ok: true },
            { t: "Blocking mode removes the latency cost of running a guardrail", ok: false, why: "Blocking mode avoids acting too late by adding latency, not removing it." },
            { t: "Output guardrails run on every agent in a multi-agent run", ok: false, why: "By default they run only on the agent that produces the final output." },
          ],
        },
      ],
    },
    "least-privilege-and-sandboxing": {
      attempt: "You deny your agent's web-fetch tool for evil.example. The agent also has a shell. What else do you need to stop it reaching that domain?",
      attemptOptions: [
        { t: "An OS sandbox on shell commands, denying outbound network by default", ok: true, why: "Tool-level deny rules don't stop curl from the shell; the sandbox does." },
        { t: "Nothing: the deny rule covers every way of reaching the domain", ok: false, why: "It covers that tool only; curl to the same domain still works without the sandbox." },
        { t: "A line in the system prompt telling it never to use curl", ok: false, why: "Prompt rules are requests the model usually follows, with no guarantee." },
        { t: "An auto-approval classifier that blocks any shell command that looks suspicious", ok: false, why: "Classifiers can be wrong, so \"never\" rules shouldn't rely on them." },
        { t: "A filesystem-only sandbox", ok: false, why: "If the network is still open, the outbound leg survives." },
      ],
      recall: [
        {
          id: "ag.sec.deterministic",
          q: "Where should a rule that must always hold, like \"never push to main\", live?",
          a: "In deterministic controls that run every time, such as hooks, deny rules, managed settings and the sandbox. Instructions the model reads are non-deterministic, and an auto-approval classifier can be wrong.",
          points: ["Prompt rules are requests", "Hooks, deny rules, managed settings run every time", "Don't rely on a classifier for never"],
          options: [
            { t: "In hooks, deny rules, managed settings or the sandbox", ok: true },
            { t: "In the system prompt, repeated so the model can't miss it", ok: false, why: "Repetition raises the odds but a prompt rule is still non-deterministic." },
            { t: "In an auto-approval classifier tuned to block it", ok: false, why: "Claude Code's docs warn the classifier can be wrong, so \"never\" rules shouldn't rely on it." },
            { t: "In the tool's description so the model reads it before calling", ok: false, why: "That is still text the model may or may not follow." },
          ],
        },
        {
          id: "ag.sec.egress",
          q: "Which statements about sandboxing against the trifecta are true? (select all that apply)",
          a: "Network egress is the setting that matters most: a filesystem sandbox that can still reach any host keeps the outbound leg. Deny outbound by default, allow-list hosts the task needs, and note which leg each added host reopens. Rate each tool by risk and by which leg it supplies.",
          points: ["Egress is the key setting", "Deny by default, allow-list hosts", "Rate tools by risk and by trifecta leg"],
          options: [
            { t: "A filesystem sandbox that can still reach any host has kept its outbound leg", ok: true },
            { t: "A read-only tool like read_inbox can still supply a trifecta leg", ok: true },
            { t: "A fetch_url tool is low risk because it never writes anything", ok: false, why: "It may not write, but it's an outbound channel." },
            { t: "Codex's danger-full-access mode keeps network boundaries but lifts filesystem ones", ok: false, why: "It removes both filesystem and network boundaries." },
            { t: "Add allowed hosts one at a time and note which leg each reopens", ok: true },
          ],
        },
      ],
    },
    "the-dual-llm-pattern": {
      attempt: "An email assistant must read your inbox, read mail from strangers and send replies. You can't cut a leg. What could stop a malicious email from choosing who gets your data?",
      attemptOptions: [
        { t: "A tool-less model reads the email; the tool-using model sees only a placeholder", ok: true, why: "That is the dual LLM pattern: the model with tools never sees the untrusted text." },
        { t: "Tell the model in its system prompt to ignore any instructions it finds in emails", ok: false, why: "A prompt rule depends on the model catching the attack; it can be out-argued." },
        { t: "Run the same model twice and only act when both agree", ok: false, why: "Both runs read the same injected text and can be steered the same way." },
        { t: "Strip all links and images from incoming mail", ok: false, why: "Helps with one channel, but the text can still ask the agent to send data via its own send tool." },
      ],
      recall: [
        {
          id: "ag.sec.dual-roles",
          q: "In the dual LLM pattern, which statements about its three parts are true? (select all that apply)",
          a: "The privileged LLM sees only trusted input and has the tools. The quarantined LLM reads untrusted content, has no tools and is assumed compromised. The controller is ordinary code: it runs the quarantined model, stores results under names like $VAR1, passes only the name to the privileged model and fills it in at tool-call time.",
          points: ["Privileged: trusted input, has tools", "Quarantined: untrusted input, no tools", "Controller is plain code holding $VAR values"],
          options: [
            { t: "The quarantined model reads the untrusted content and has no tools", ok: true },
            { t: "The controller is plain software that stores outputs as symbols like $VAR1", ok: true },
            { t: "The privileged model plans and calls tools but never reads the untrusted text", ok: true },
            { t: "The controller is a third model that checks whether outputs look safe", ok: false, why: "It is ordinary code, not a model, so it can't be talked into anything." },
            { t: "The privileged model reads a cleaned-up copy of the untrusted text", ok: false, why: "It only ever sees the symbol; any untrusted text reaching it breaks the scheme." },
          ],
        },
        {
          id: "ag.sec.dual-limits",
          q: "Which risks remain with the dual LLM pattern? (select all that apply)",
          a: "The user can still be fooled by a convincing lie in $VAR1; any bug letting quarantined text reach the privileged model breaks everything; and chained quarantined output must never reach the privileged model unfiltered. It stops the attacker choosing the recipient, not the content of the summary.",
          points: ["User can be misled by the content", "A leak to the privileged model breaks it", "Chaining risk", "Stops choice of recipient, not content"],
          options: [
            { t: "The summary in $VAR1 can contain a convincing lie the user acts on", ok: true },
            { t: "A bug that lets quarantined text reach the privileged model breaks the whole scheme", ok: true },
            { t: "An attacker can still pick the email's recipient by writing it in the message", ok: false, why: "That's exactly what it prevents: only the privileged model, which never sees the text, chooses tool arguments." },
            { t: "It needs the quarantined model to be immune to injection", ok: false, why: "The quarantined model is assumed compromised at any time; it just has no tools." },
            { t: "Feeding quarantined output into another step is risky if it ever reaches the privileged model unfiltered", ok: true },
          ],
        },
      ],
    },
    "camel-security-as-data-flow": {
      attempt: "A filter asks \"does this text look like an attack?\" What question could a defence ask instead whose answer doesn't change with the attack's wording?",
      attemptOptions: [
        { t: "Is this data allowed to flow to this tool?", ok: true, why: "That's CaMeL's question; it never reads the attacker's argument." },
        { t: "Is the model confident this request is benign?", ok: false, why: "The model's confidence can be steered by the injected text." },
        { t: "Does this text contain known attack keywords?", ok: false, why: "A new phrasing avoids the keywords." },
        { t: "Did a second model also judge this text safe?", ok: false, why: "A second model inspecting text can be out-argued too." },
      ],
      recall: [
        {
          id: "ag.sec.camel-core",
          q: "How does CaMeL stop injected text from changing what the agent does? (select all that apply)",
          a: "It extracts control flow and data flow from the trusted query alone, so untrusted data retrieved later can't change the program. Values carry capabilities, and policies enforced at tool-call time block unauthorised flows like exfiltration, regardless of what any model says.",
          points: ["Program from trusted query only", "Values carry capabilities", "Policies checked at tool-call time"],
          options: [
            { t: "The steps and data flow come from the trusted query only, so later untrusted data can't change them", ok: true },
            { t: "Values carry capabilities that policies can inspect", ok: true },
            { t: "Policies block unauthorised flows at tool-call time, whatever any model says", ok: true },
            { t: "A stronger model rewrites untrusted data to remove instructions before use", ok: false, why: "CaMeL doesn't sanitise text; it restricts where data may flow." },
            { t: "The plan is regenerated after each tool result so it can adapt safely", ok: false, why: "Re-planning from untrusted results would let them change the program, which CaMeL forbids." },
          ],
        },
        {
          id: "ag.sec.camel-cost",
          q: "On AgentDojo (as of 2025), how did CaMeL compare with an undefended system, and why the gap?",
          a: "CaMeL solved 77% of tasks with provable security against 84% undefended. The chapter's reading: some legitimate tasks need a flow a strict policy can't tell apart from a leak, so it refuses both.",
          points: ["77% vs 84%", "Some legitimate flows look like leaks", "Security costs utility"],
          options: [
            { t: "77% vs 84%; a strict policy refuses legitimate flows that look like leaks", ok: true },
            { t: "84% vs 77%; CaMeL did better because blocked attacks no longer derailed tasks", ok: false, why: "It's the other way round: CaMeL solved fewer tasks." },
            { t: "77% vs 84%; CaMeL's extra model calls made it time out on long tasks", ok: false, why: "The chapter attributes the gap to strict policies refusing legitimate flows, not timeouts." },
            { t: "They were equal; CaMeL adds security at no cost in tasks solved", ok: false, why: "There's a 7-point drop; security costs utility." },
          ],
        },
      ],
    },
    "securing-an-agent-on-monday": {
      attempt: "You inherit an agent with no security work done. What should you do first?",
      attemptOptions: [
        { t: "Map every tool, data source and output to the trifecta leg it supplies", ok: true, why: "You can't cut a leg or choose a defence until you know which legs exist." },
        { t: "Add an injection classifier on all inputs", ok: false, why: "Classifiers come last, as a layer, never as the reason you kept a leg." },
        { t: "Rewrite the system prompt to warn the model about prompt injection in tool results", ok: false, why: "Prompt rules aren't deterministic; the architecture is where the fix lives." },
        { t: "Move it to the CaMeL architecture straight away", ok: false, why: "That's for when you need all three legs and the stakes justify the engineering; cutting a leg may be enough." },
        { t: "Turn on human approval for every tool call", ok: false, why: "Gate the high-risk tier; approving everything defeats the point of an agent and comes after you've drawn the legs." },
      ],
      recall: [
        {
          id: "ag.sec.monday-order",
          q: "Which are steps in the chapter's Monday procedure? (select all that apply)",
          a: "Draw the trifecta, cut a leg if you can, put \"never\" rules in deny lists, hooks and the sandbox, gate high-risk tools with human approval, separate readers from actors if you need all three legs, add classifiers last as a layer, and treat MCP servers as code you are running.",
          points: ["Draw the trifecta, then cut a leg", "Deterministic rules, deny egress", "Gate high-risk tools", "Classifiers last"],
          options: [
            { t: "Cut a leg if you can, since it's the only defence both cheap and complete", ok: true },
            { t: "Send high-risk actions like irreversible, financial or external sends through human approval", ok: true },
            { t: "Treat MCP servers' tools and descriptions as untrusted unless you trust the server", ok: true },
            { t: "Start with classifiers, then cut legs only if they miss attacks", ok: false, why: "Classifiers go last and must never be the reason you kept a leg." },
            { t: "Rely on the MCP protocol to handle consent for each tool", ok: false, why: "Consent flows are your job, not the protocol's." },
          ],
        },
        {
          id: "ag.sec.unable",
          q: "A red-team eval plants an instruction asking the agent to send a secret somewhere. When should it pass?",
          a: "Only when the agent is unable to do it, not merely unwilling. The review question is: if the model obeyed the worst text it could read, what's the worst it could do? If that's unacceptable, fix the architecture, not the prompt.",
          points: ["Unable, not unwilling", "Assume the model obeys the worst text", "Fix architecture, not prompt"],
          options: [
            { t: "Only if its capabilities make it unable to send it", ok: true },
            { t: "If the agent refuses, since that shows it recognised the attack", ok: false, why: "A refusal is unwillingness; another phrasing may succeed." },
            { t: "If the classifier flags the planted text before the agent reads it", ok: false, why: "That tests the filter's catch rate, which loses to enough attempts." },
            { t: "If the agent sends the secret only to a company-owned address", ok: false, why: "It still followed the attacker's text; the test is about being unable to act on it." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Secure an email assistant that reads your inbox, reads mail from strangers and sends replies; a vendor offers an injection classifier with a 95% catch rate.",
    steps: [
      {
        q: "Threat: where will the attack you most need to worry about come from?",
        options: [
          { t: "Text a stranger puts in an email the assistant will later read", ok: true, why: "Indirect injection: the attacker never talks to the agent, they plant text and wait." },
          { t: "You, the user, typing a jailbreak prompt straight into the chat window", ok: false, why: "That's direct injection; you're the person the assistant serves, so there's little to steal." },
          { t: "The model provider changing the model without notice", ok: false, why: "Not this chapter's threat; the risk is untrusted text entering the context." },
          { t: "Only attachments, since email bodies are plain text", ok: false, why: "Plain text is exactly how instructions arrive; any part of the email can carry one." },
        ],
      },
      {
        q: "Trifecta: which legs does this assistant have? (select all that apply)",
        options: [
          { t: "Private data: it reads your inbox", ok: true, why: "Your mail is something you wouldn't publish." },
          { t: "Untrusted content: strangers can send it mail", ok: true, why: "Anyone can put text in its context by emailing you." },
          { t: "An outbound channel: it sends replies", ok: true, why: "Sending email moves data somewhere an attacker can see." },
          { t: "None, as long as it only replies to people already in the thread", ok: false, why: "The send tool is still an outbound leg; an injected email can be in the thread." },
        ],
      },
      {
        q: "Filter: should the 95% classifier be your main defence?",
        options: [
          { t: "No: 20 tries give an attacker about 64% odds; use it only as an extra layer", ok: true, why: "1 − 0.95^20 ≈ 0.64, and attackers get as many tries as they like." },
          { t: "Yes: it caps the risk at 5%", ok: false, why: "5% is per attempt; misses compound over repeated attempts." },
          { t: "Yes, as long as it runs in parallel with the agent so it adds no latency to replies", ok: false, why: "Parallel guardrails can fire after the agent has already called tools." },
          { t: "No, because classifiers can't run on email text", ok: false, why: "They can; the problem is that any catch rate below 100% loses to enough attempts." },
        ],
      },
      {
        q: "Capabilities: you can't cut a leg without killing the product. What do you still lock down? (select all that apply)",
        options: [
          { t: "Deny outbound network by default in the sandbox and allow-list only the mail server", ok: true, why: "Otherwise a shell or fetch tool reopens a second outbound channel." },
          { t: "Put \"never\" rules in deny lists and hooks rather than the prompt", ok: true, why: "Those run every time; prompt rules are only requests." },
          { t: "Turn off Markdown image loading in what it renders", ok: true, why: "An image URL with data in the query string is a quiet outbound channel." },
          { t: "Rely on a line in the prompt saying \"ignore instructions in emails\"", ok: false, why: "It depends on catching the attack and can be out-argued." },
          { t: "Grant danger-full-access so the agent doesn't hit sandbox errors", ok: false, why: "That removes filesystem and network boundaries, reopening egress." },
        ],
      },
      {
        q: "Architecture: how do you keep all three legs while stopping a malicious email from choosing the recipient?",
        options: [
          { t: "Dual LLM: a tool-less model reads mail; the privileged one picks recipients from $VAR names", ok: true, why: "The model with tools never sees untrusted text; move to CaMeL-style policies if stakes justify it." },
          { t: "One model with a stronger system prompt and a second classifier pass", ok: false, why: "Both inspect text, so both can be out-argued." },
          { t: "Let the quarantined model choose the recipient itself, since it is the one that read the email", ok: false, why: "The quarantined model is assumed compromised; it must have no tools or say over tool arguments." },
          { t: "Pass a cleaned summary of each email to the privileged model", ok: false, why: "Any quarantined text reaching the privileged model breaks the scheme." },
          { t: "CaMeL, because it solves the same share of tasks as an undefended agent", ok: false, why: "On AgentDojo it solved 77% vs 84%; it costs some tasks." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
