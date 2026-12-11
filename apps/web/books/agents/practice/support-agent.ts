import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "requirements-and-the-numbers": {
      attempt: "On τ-bench retail, gpt-4o with function calling succeeds on 61.2% of tasks in a single try. Roughly how often does it succeed on all 8 of 8 tries?",
      attemptOptions: [
        { t: "About 61%, the same as a single try", ok: false, why: "Success on every try falls well below success on one try." },
        { t: "About 50%, slightly lower", ok: false, why: "It falls much further: under 25% of retail tasks pass all 8 tries." },
        { t: "Under 25%", ok: true, why: "An agent that solves most tasks once can still fail most customers who ask on different days." },
        { t: "Near 100%, since later tries learn from earlier ones", ok: false, why: "Each try is independent; nothing carries over between them." },
      ],
      recall: [
        {
          id: "ag.sup.success",
          q: "What counts as success for a support agent?",
          a: "The account ending in the right state. A polite reply that cancelled the wrong order is a failure.",
          points: ["Actions, not answers", "Success is the final account state"],
          options: [
            { t: "A reply the customer rates as helpful", ok: false, why: "A polite reply that cancelled the wrong order is still a failure." },
            { t: "The account ending in the right state", ok: true },
            { t: "A transcript that follows the policy wording closely", ok: false, why: "Success is judged on the account state, not the wording." },
            { t: "Resolving the chat without handing over to a person", ok: false, why: "Some cases must go to a person by rule; handing over can be the right outcome." },
          ],
        },
        {
          id: "ag.sup.reqs",
          q: "Which requirements does the chapter pin down for a support agent? (select all that apply)",
          a: "Actions, not answers; policy is the spec and the agent applies written rules rather than inventing goodwill; consistency, because each customer gets one try; escalation to a person by rule, not by the model's judgement.",
          points: ["Actions, not answers", "Policy is the spec", "Consistency", "Escalation by rule"],
          options: [
            { t: "Policy is the spec; the agent applies written rules", ok: true },
            { t: "The agent may offer goodwill credits when a customer is upset", ok: false, why: "It applies written rules; it does not invent goodwill." },
            { t: "Consistency, since each customer gets one try", ok: true },
            { t: "Escalation decided by the model's judgement of the case", ok: false, why: "Some cases go to a person by rule, not by the model's judgement." },
            { t: "Some cases must be escalated to a person by rule", ok: true },
          ],
        },
        {
          id: "ag.sup.taubench",
          q: "How does τ-bench grade a support agent?",
          a: "A simulated customer talks to an agent with API tools and a policy document, and grading compares the final database with the expected one.",
          points: ["Simulated customer", "Tools plus a policy document", "Final database compared with expected"],
          options: [
            { t: "Human raters score each transcript for tone and accuracy", ok: false, why: "Grading compares the final database state, not the transcript." },
            { t: "It checks the agent called the right tools in the right order", ok: false, why: "It grades the end state, not the path." },
            { t: "It compares the final database with the expected one", ok: true },
            { t: "An LLM judge rates the agent's last message", ok: false, why: "The outcome is the database state, not a message." },
          ],
        },
      ],
    },
    "the-loop-and-the-tools": {
      attempt: "Should customer support be a fixed decision tree or an agent?",
      attemptOptions: [
        { t: "A tightly scoped agent: free text, a policy with exceptions, and judgement", ok: true, why: "Support has all three things OpenAI's guide names as reasons for an agent." },
        { t: "A decision tree, since policy is a set of fixed rules", ok: false, why: "A rigid tree fails on the second sentence of a free-text request." },
        { t: "A fully autonomous agent with broad tools", ok: false, why: "Yes to an agent, but a tightly scoped one." },
        { t: "A decision tree with a model only for writing replies", ok: false, why: "The hard part is the judgement and exceptions, which a tree can't hold." },
      ],
      recall: [
        {
          id: "ag.sup.tooldesign",
          q: "Which tool design choices does the chapter make? (select all that apply)",
          a: "Search, not list, so the agent never pages through every order; return product names and dates alongside ids so the customer can confirm; errors that teach, like 'Refund exceeds amount paid (paid: 40.00)'.",
          points: ["Search, not list", "Names and dates alongside ids", "Errors that teach"],
          options: [
            { t: "orders_search rather than a tool that lists every order", ok: true },
            { t: "Return names and dates alongside ids", ok: true, why: "So the agent can say 'your blue kettle from 3 March' and the customer can confirm." },
            { t: "Return bare ids only, to keep results precise", ok: false, why: "Names and dates let the customer confirm which order is meant." },
            { t: "Errors that say what went wrong and what the limit was", ok: true },
            { t: "Standard HTTP errors like 400 Bad Request", ok: false, why: "The model can't correct itself from that; a teaching error lets it." },
          ],
        },
        {
          id: "ag.sup.risk",
          q: "Which tools does the chapter rate as high risk? (select all that apply)",
          a: "order_cancel (hard to reverse) and refund_issue (moves money). address_update is medium; the data tools and handoff_to_human are low.",
          points: ["order_cancel: hard to reverse", "refund_issue: moves money", "address_update is medium"],
          options: [
            { t: "order_cancel", ok: true, why: "Hard to reverse." },
            { t: "address_update", ok: false, why: "Rated medium: it changes things but is easier to undo." },
            { t: "refund_issue", ok: true, why: "It moves money." },
            { t: "handoff_to_human", ok: false, why: "A control tool rated low risk; it's the agent's safe exit." },
            { t: "order_get", ok: false, why: "A data tool that only reads; low risk." },
          ],
        },
        {
          id: "ag.sup.split",
          q: "How should you start the agent's structure?",
          a: "One agent with one base prompt that takes policy as variables, before splitting into a triage agent and specialists. When you split, a handoff appears to the model as a tool, and a filter decides how much history the next agent sees.",
          points: ["One agent, one base prompt, policy as variables", "Split later into triage and specialists", "Handoffs are tools with a history filter"],
          options: [
            { t: "A triage agent plus one specialist per action from day one", ok: false, why: "Start with one agent and split only later." },
            { t: "One agent whose base prompt takes policy as variables", ok: true },
            { t: "One prompt per policy, swapped in by keyword matching", ok: false, why: "One base prompt takes policy as variables." },
            { t: "Specialists that always see the full prior history", ok: false, why: "When you split, a filter decides how much history the next agent sees." },
          ],
        },
      ],
    },
    "context-and-memory": {
      attempt: "Where in the prompt should today's date and the customer's name go?",
      attemptOptions: [
        { t: "After the stable block of instructions and policy", ok: true, why: "Anything that changes per conversation stays out of the cached prefix." },
        { t: "At the very start of the system prompt, so the model sees them first", ok: false, why: "Manus's example: a timestamp at the start breaks the cache on every request." },
        { t: "Nowhere; the model can ask the customer", ok: false, why: "The account is loaded just in time; the agent shouldn't need to ask for what it knows." },
        { t: "Inside the policy text, next to the rules they affect", ok: false, why: "That makes the policy block change per conversation and breaks the cache." },
      ],
      recall: [
        {
          id: "ag.sup.layers",
          q: "Which describe the three context layers of a support conversation? (select all that apply)",
          a: "A stable, cached prefix of instructions and policy; per-conversation state (the account loaded just in time, the thread persisted by thread id); and a little structured cross-conversation memory written by code after an action succeeds.",
          points: ["Stable prefix, cached", "Per-conversation state loaded just in time, thread persisted", "Small structured long-term memory written by code"],
          options: [
            { t: "Instructions and policy form a stable prefix that is cached", ok: true },
            { t: "The customer's account is loaded just in time when the chat starts", ok: true },
            { t: "The model summarises each chat into free-text long-term memory", ok: false, why: "Long-term facts are written by code after an action succeeds, not by the model summarising." },
            { t: "The thread is persisted so a returning customer continues", ok: true },
            { t: "Policy and customer data are mixed so the model sees them together", ok: false, why: "Per-conversation data stays out of the stable, cached prefix." },
          ],
        },
        {
          id: "ag.sup.freetext",
          q: "Why avoid free-text memory of past conversations? (select all that apply)",
          a: "It's where PII sprawls, and where a customer's own words can come back later as instructions. Keep long-term memory to structured facts the business already tracks.",
          points: ["PII sprawl", "Customer words return as instructions", "Prefer structured facts the business tracks"],
          options: [
            { t: "It is where PII sprawls", ok: true },
            { t: "A customer's own words can come back later as instructions", ok: true },
            { t: "It always costs more storage than a database row", ok: false, why: "The problem is risk, not storage." },
            { t: "Models can't read their own summaries accurately", ok: false, why: "The chapter's concern is PII and injection, not reading accuracy." },
          ],
        },
        {
          id: "ag.sup.policygrows",
          q: "The policy document no longer fits comfortably in the prompt. What does the chapter suggest?",
          a: "Retrieve the relevant section with policy_lookup, keep a short summary of the rules that apply to every case in the prompt, and put the most critical rules near the start.",
          points: ["Retrieve sections with policy_lookup", "Keep universal rules summarised in the prompt", "Critical rules near the start"],
          options: [
            { t: "Keep the full policy anyway; windows are large", ok: false, why: "When it no longer fits comfortably, retrieve the relevant section." },
            { t: "Retrieve on demand; keep always-on rules in the prompt", ok: true },
            { t: "Put the most critical rules at the end, where they're freshest", ok: false, why: "Put them near the start, where long-context models use information best." },
            { t: "Let the model summarise the policy once and use that", ok: false, why: "Look up the actual section; keep only a short summary of the universal rules." },
          ],
        },
      ],
    },
    "deep-dive-actions-that-move-money": {
      attempt: "The model decides a refund is due. What decides whether the refund actually happens?",
      attemptOptions: [
        { t: "Code, through an action gate", ok: true, why: "The gate checks ownership, policy, approval and confirmation. The model proposes; code decides." },
        { t: "The model, once it has read the policy", ok: false, why: "The model can explain the rule; it cannot bend it. Policy is a function." },
        { t: "The customer, by saying yes", ok: false, why: "Confirmation is one step, after ownership, policy and approval checks." },
        { t: "A second model reviewing the first", ok: false, why: "The gate is plain code, not another model." },
      ],
      recall: [
        {
          id: "ag.sup.gate",
          q: "Which checks sit in the action gate before a write executes? (select all that apply)",
          a: "Ownership from the session, a policy check in plain code, human approval by rule above a threshold, the customer's confirmation, and execution with an idempotency key.",
          points: ["Ownership from the session", "Policy in code", "Human approval by rule", "Confirmation", "Idempotency key"],
          options: [
            { t: "The order must belong to the authenticated customer", ok: true },
            { t: "The model confirms ownership by asking for the order number", ok: false, why: "The customer id comes from authentication, not from anything in the chat." },
            { t: "A policy check written in plain code", ok: true },
            { t: "The customer confirms the action repeated back to them", ok: true },
            { t: "The model decides when a refund is large enough for a person", ok: false, why: "The threshold is set with finance, in config, and applied by code." },
          ],
        },
        {
          id: "ag.sup.idem",
          q: "A refund call times out and is retried. What stops the customer being refunded twice?",
          a: "An idempotency key that ties the payment call to this conversation and this tool call, so repeats are no-ops.",
          points: ["Idempotency key", "Built from conversation id and tool call id", "Repeats are no-ops"],
          options: [
            { t: "Never retry payment calls after a timeout", ok: false, why: "Retries are fine when the key makes repeats no-ops." },
            { t: "An idempotency key from the conversation and tool call ids", ok: true },
            { t: "Asking the customer to confirm again before each retry", ok: false, why: "Confirmation doesn't stop a duplicate the payment system already processed." },
            { t: "Checking the model's memory of whether it already refunded", ok: false, why: "The guarantee has to live in the payment call, not the model." },
          ],
        },
        {
          id: "ag.sup.approval",
          q: "What does human approval for high-value refunds buy, and what does it cost? (select all that apply)",
          a: "A wrong large refund needs two mistakes, finance can change the threshold without a deploy, and escalations become labelled eval data. The customer waits, staff must cover the queue, and a threshold set too low turns the agent into a form.",
          points: ["Two mistakes needed for a wrong large refund", "Threshold in config", "Customer waits; staff cover the queue", "Too-low threshold makes it a form"],
          options: [
            { t: "A wrong large refund needs two mistakes, not one", ok: true },
            { t: "Finance can change the threshold without a deploy", ok: true },
            { t: "A low threshold is safest, with no real downside", ok: false, why: "Set too low, the agent becomes a form." },
            { t: "The customer waits for a person on those refunds", ok: true },
            { t: "Staff no longer need to watch the queue", ok: false, why: "Staff must cover the approval queue; that's a cost." },
          ],
        },
      ],
    },
    "deep-dive-consistency": {
      attempt: "An agent succeeds on a task 75% of the time. Roughly how often does it succeed three times in a row?",
      attemptOptions: [
        { t: "About 75%, since each run is equally good", ok: false, why: "Three clean runs need all three to succeed: 0.75 cubed." },
        { t: "About 42%", ok: true, why: "0.75 x 0.75 x 0.75 is about 0.42, Anthropic's example." },
        { t: "About 25%", ok: false, why: "That's one minus the single-run rate, not three runs in a row." },
        { t: "About 56%", ok: false, why: "That's two in a row (0.75 squared), not three." },
      ],
      recall: [
        {
          id: "ag.sup.passk",
          q: "A change raises single-try success but lowers pass^k. What has it done to the product?",
          a: "Made it worse. For support, pass^k at small k is the product metric: the same request arriving k times should end the same way each time.",
          points: ["pass^k at small k is the product metric", "Higher single-try with lower pass^k is a regression"],
          options: [
            { t: "Improved it, since more customers are helped on average", ok: false, why: "Each customer gets one try; consistency across repeats is what matters." },
            { t: "Made it worse: pass^k at small k is the product metric", ok: true },
            { t: "Left it unchanged; the two metrics measure different things", ok: false, why: "They do differ, and pass^k is the one that matches the product." },
            { t: "It depends on whether k is above 8", ok: false, why: "Small k is what matters for support: a few repeats of the same request." },
          ],
        },
        {
          id: "ag.sup.variance",
          q: "Which design answers to inconsistency does the chapter give? (select all that apply)",
          a: "Rewrite ambiguous policy; enforce step order in the action gate; ask when more than one order matches, with orders_search returning the match count; restate confirmed facts in a short state block the harness rewrites each turn.",
          points: ["Rewrite ambiguous rules", "Enforce step order in the gate", "Ask when several orders match", "State block rewritten each turn"],
          options: [
            { t: "Rewrite a rule that has two possible readings", ok: true },
            { t: "Have tools refuse until the previous step is recorded", ok: true },
            { t: "Default to the most recent order when the customer doesn't say", ok: false, why: "The agent should ask when more than one order matches, not guess." },
            { t: "Restate confirmed facts in a block the harness rewrites each turn", ok: true },
            { t: "Describe the step order clearly in the prompt and trust it", ok: false, why: "Step order should be enforced by the action gate, not hoped for." },
          ],
        },
        {
          id: "ag.sup.realcurve",
          q: "How does measured pass^k compare with the simple p^k curve?",
          a: "It falls more slowly, because real tasks differ in difficulty, but the direction holds.",
          points: ["Falls more slowly than p^k", "Tasks differ in difficulty", "Direction still holds"],
          options: [
            { t: "It falls faster, because errors compound across tries", ok: false, why: "Tries are separate runs; differing difficulty makes it fall more slowly." },
            { t: "It matches p^k exactly", ok: false, why: "p^k assumes one success rate for every task; real tasks differ." },
            { t: "It falls more slowly; tasks differ in difficulty", ok: true },
            { t: "It doesn't fall at all once the agent is good enough", ok: false, why: "The direction holds: consistency still drops as k rises." },
          ],
        },
      ],
    },
    "evals-and-safety": {
      attempt: "What should a support agent's eval grade?",
      attemptOptions: [
        { t: "The end state of a sandbox database", ok: true, why: "Copy τ-bench's design: compare the end state against the expected one." },
        { t: "The tone and politeness of each reply", ok: false, why: "Not on tone, and not on the transcript." },
        { t: "Whether it called tools in the expected order", ok: false, why: "Grade the end state, not the path." },
        { t: "How often customers say thank you", ok: false, why: "A polite chat can still leave the account wrong." },
      ],
      recall: [
        {
          id: "ag.sup.evalset",
          q: "Which belong in a support agent's eval suite? (select all that apply)",
          a: "A simulated customer with a hidden goal, a sandbox database reset per run, grading on final state; 20 to 50 tasks seeded from real tickets including refuse and escalate cases; data varied on purpose (one, several, no matching orders); cheap assertions like 'never refunds more than was paid'.",
          points: ["Simulated customer, reset sandbox, final-state grading", "Real tickets, including refusals", "Vary the data", "Cheap assertions first"],
          options: [
            { t: "Cases where the agent should refuse or escalate", ok: true },
            { t: "Only 'should act' cases, since those are the product", ok: false, why: "A suite with only 'should act' cases rewards an agent that acts on everything." },
            { t: "Data with one, several and no matching orders", ok: true },
            { t: "An assertion that it never refunds more than was paid", ok: true },
            { t: "A model-graded tone check run before any assertions", ok: false, why: "Cheap assertions run first on every change, before any model-graded check." },
          ],
        },
        {
          id: "ag.sup.blocking",
          q: "Why run the input guardrail in blocking mode when the next step can act?",
          a: "In parallel mode the agent may already have run tools by the time the check trips.",
          points: ["Parallel checks can trip after tools ran", "Block when the next step can act"],
          options: [
            { t: "Blocking mode is more accurate at detecting attacks", ok: false, why: "The difference is timing, not accuracy." },
            { t: "In parallel mode, tools may run before it trips", ok: true },
            { t: "Parallel mode doubles the token cost of each turn", ok: false, why: "The issue is that actions can happen before the check finishes." },
            { t: "Blocking mode removes the need for an action gate", ok: false, why: "Classifiers are one layer; the gate is still needed." },
          ],
        },
        {
          id: "ag.sup.retries",
          q: "An attacker tries 20 times against a filter that catches 95% of attempts. Roughly how likely is at least one success?",
          a: "About 64%: 1 minus 0.95 to the 20th. That's why removing a trifecta leg beats stacking filters; architecture doesn't depend on the catch rate.",
          points: ["1 − 0.95^20 ≈ 64%", "Filters fail under repeated tries", "Remove a leg instead"],
          options: [
            { t: "About 5%", ok: false, why: "That's one attempt; the attacker gets 20." },
            { t: "About 64%", ok: true },
            { t: "About 100%", ok: false, why: "High, but 0.95 to the 20th still leaves about a 36% chance of no success." },
            { t: "About 36%", ok: false, why: "That's the chance every attempt is caught; at least one success is about 64%." },
          ],
        },
      ],
    },
    "what-i-d-build-first": {
      attempt: "What does the first release of a support agent do?",
      attemptOptions: [
        { t: "Read-only tools bound to the customer; actions drafted for a human to click", ok: true, why: "Reads before writes; this alone handles the 'where is my order' volume." },
        { t: "Refunds, since they're the biggest cost saving", ok: false, why: "Refunds come fifth, with approval above a threshold." },
        { t: "A triage agent with specialists for each action", ok: false, why: "Specialists come last, only if the single prompt becomes unmanageable." },
        { t: "Every action, with a person reviewing transcripts afterwards", ok: false, why: "Gates come before autonomy; no money moves until the eval exists." },
      ],
      recall: [
        {
          id: "ag.sup.firstaction",
          q: "Which action is the first one to switch on?",
          a: "The most common low-risk action, often an address change, behind the full gate: ownership, policy check, confirmation, idempotency key.",
          points: ["Most common low-risk action", "Often an address change", "Behind the full gate"],
          options: [
            { t: "Refunds under a small amount, with no gate", ok: false, why: "Refunds come later, with approval above a threshold." },
            { t: "Order cancellation, since customers ask for it most", ok: false, why: "Cancelling is high risk: hard to reverse." },
            { t: "The most common low-risk one, fully gated", ok: true },
            { t: "Handoff to a human, as the only action", ok: false, why: "Handoff is step 4; the first action is a low-risk write behind the gate." },
          ],
        },
        {
          id: "ag.sup.readonlycost",
          q: "What does launching read-only first cost? (select all that apply)",
          a: "Customers still wait for a person on every action, the headline saving arrives later, and there are two launches instead of one.",
          points: ["Customers wait on actions", "Savings arrive later", "Two launches"],
          options: [
            { t: "Customers still wait for a person on every action", ok: true },
            { t: "The headline saving arrives later", ok: true },
            { t: "Money can move before the eval suite exists", ok: false, why: "That's what read-only first prevents." },
            { t: "Two launches instead of one", ok: true },
            { t: "No real conversations to seed the action eval set", ok: false, why: "The opposite: real read-only conversations seed it." },
          ],
        },
      ],
    },
  },
  drill: {
    brief: "Design a chat agent that changes addresses, cancels orders and issues refunds for an online shop, knowing a strong model solved 61.2% of τ-bench retail tasks on a single try but under 25% on all 8 of 8.",
    steps: [
      {
        q: "Which metric do you optimise for?",
        options: [
          { t: "Single-try success rate", ok: false, why: "A change can raise it while lowering consistency, which makes the product worse." },
          { t: "pass^k at small k: right every time", ok: true, why: "The same request must be handled right every time. Each customer gets one try; nobody picks the best of several runs." },
          { t: "pass@k: whether any of several runs succeeds", ok: false, why: "No customer gets to retry until it works." },
          { t: "Customer satisfaction with the replies", ok: false, why: "Success is the account's final state, not how the reply felt." },
        ],
      },
      {
        q: "Which tool design choices do you make? (select all that apply)",
        options: [
          { t: "Split data tools that read from action tools that change things", ok: true, why: "Most turns should be data calls needing no gate." },
          { t: "orders_search, not a tool that lists every order", ok: true, why: "The agent should never page through every order to find one." },
          { t: "Return bare ids so the agent can't confuse orders", ok: false, why: "Names and dates alongside ids let the customer confirm." },
          { t: "Errors that teach, such as the amount actually paid", ok: true, why: "The model can correct itself from them." },
        ],
      },
      {
        q: "Where does refund_issue get the customer's identity?",
        options: [
          { t: "From the authenticated session, not a tool argument", ok: true, why: "Tools take no customer id argument; whatever the chat contains, they only see orders on that account." },
          { t: "From the customer id the model extracts from the chat", ok: false, why: "Chat text is untrusted input." },
          { t: "From the order number, which implies the owner", ok: false, why: "A customer could type someone else's order number." },
          { t: "From the model's long-term memory of the customer", ok: false, why: "Identity comes from authentication, not memory." },
        ],
      },
      {
        q: "A customer asks for a large refund. What happens before it executes? (select all that apply)",
        options: [
          { t: "Code checks the policy, such as the window and amount paid", ok: true, why: "The model can explain the rule; it cannot bend it." },
          { t: "It's queued for a person if above the threshold set with finance", ok: true, why: "Large refunds are a trigger for human approval." },
          { t: "The model judges whether the customer seems honest", ok: false, why: "The agent applies written rules; it doesn't invent goodwill or judge character." },
          { t: "The customer confirms the action repeated back to them", ok: true, why: "Repeat it back and wait for a yes." },
          { t: "It executes with an idempotency key", ok: true, why: "A retry after a timeout must not refund twice." },
        ],
      },
      {
        q: "What do you launch first?",
        options: [
          { t: "Read-only tools and the scoped session, actions drafted for a human", ok: true, why: "Reads before writes, gates before autonomy." },
          { t: "All actions behind the gate, since the gate makes them safe", ok: false, why: "Build the eval sandbox before money moves." },
          { t: "Refunds first, the biggest saving", ok: false, why: "Refunds come after a low-risk action and handoff are proven." },
          { t: "Triage plus specialist agents", ok: false, why: "Split only if the single prompt becomes unmanageable." },
        ],
      },
    ],
  },
} satisfies ChapterPractice
