import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "a-definition-you-can-build-on": {
      attempt: "A script sends each support ticket to a model, gets back one of ten categories, and then routes the ticket with an if/else in code. Is it an agent?",
      attemptOptions: [
        { t: "Yes: any program that calls a language model and acts on the answer is an agent", ok: false, why: "Calling a model, even many times, does not make an agent. Control flow does." },
        { t: "Yes, as long as the model is a large frontier model rather than a small one", ok: false, why: "An agent is defined by who controls the path, not by model size." },
        { t: "No: the model fills in a value, but your code still decides what happens next", ok: true, why: "That is a workflow. An agent is one where the model picks the next step and when to stop." },
        { t: "It becomes one if you give the model a few tools it could call", ok: false, why: "Tools alone are not enough. The model also has to choose its own next action in a loop until it decides it is done." },
      ],
      recall: [
        {
          id: "ag.wia.three-parts",
          q: "Which things must be present for a system to be an agent? (select all that apply)",
          a: "A model that reads the situation and decides what to do, tools it can call to read or change the world, and a loop in your code that runs the requested tool, hands back the result and calls the model again.",
          points: ["A model that decides", "Tools to read or change the world", "A loop that runs tools and calls the model again"],
          options: [
            { t: "A model that reads the situation and decides what to do next", ok: true },
            { t: "A second model that reviews each step before it runs", ok: false, why: "Review can improve an agent, but it is not part of what makes something an agent." },
            { t: "Tools it can call to read the world or change it", ok: true },
            { t: "A loop in your code that runs the requested tool and calls the model again", ok: true },
            { t: "A vector database the model retrieves from before every answer", ok: false, why: "Retrieval can be one tool, but a pipeline that always retrieves then answers is a fixed two-step program, not an agent." },
          ],
        },
        {
          id: "ag.wia.control-flow",
          q: "What is the single property that separates an agent from a workflow?",
          a: "The model, not your code, decides what happens next and when to stop. If you can draw the full flowchart before the program runs, it is a workflow; if the model draws it as it goes, it is an agent.",
          points: ["The model decides the next step", "The model decides when to stop", "Flowchart known in advance means workflow"],
          options: [
            { t: "The number of model calls it makes per request", ok: false, why: "Calling a model ten times in a fixed order is still a workflow." },
            { t: "Whether it has access to write tools as well as read tools", ok: false, why: "A read-only agent is still an agent; tools are about what it can touch, not who controls the path." },
            { t: "Whether the model or your code picks the next step and the stop", ok: true },
            { t: "Whether the model's answer comes from tools instead of its weights", ok: false, why: "A fixed RAG pipeline answers from retrieved data and is still a two-step program." },
          ],
        },
      ],
    },
    "workflows-and-agents": {
      attempt: "You build \"answer a customer's invoice question\" once as a fixed workflow and once as an agent with lookup tools. Which differences would you expect? (select all that apply)",
      attemptOptions: [
        { t: "You can list every model call the workflow will make; the agent's call count varies by question", ok: true, why: "The workflow's steps are fixed in code; the agent might take two calls for one customer and nine for another." },
        { t: "The workflow's cost per request is predictable; the agent's is a distribution with a long tail", ok: true, why: "Variable paths mean variable cost." },
        { t: "The agent is easier to test, because each tool is a small function", ok: false, why: "You test a workflow step by step; an agent has to be tested on outcomes over many runs." },
        { t: "The agent's failures look like wandering, looping or stopping early", ok: true, why: "A workflow fails at a step; an agent fails in its path." },
      ],
      recall: [
        {
          id: "ag.wia.compare",
          q: "Which statements about workflows versus agents are true? (select all that apply)",
          a: "In a workflow your code picks the next step, the number of model calls is known in advance and each step can be tested like a function. In an agent the model picks the step, calls vary per input, and you test outcomes over many runs.",
          points: ["Who picks the next step", "Call count known vs varies", "Step tests vs outcome tests over many runs"],
          options: [
            { t: "A workflow's steps can be tested like functions; an agent is tested on outcomes over many runs", ok: true },
            { t: "A workflow's number of model calls is known in advance; an agent's varies per input", ok: true },
            { t: "A workflow cannot contain an agentic step, and an agent cannot call a workflow", ok: false, why: "Most production systems mix them: a workflow can contain an agentic step, and an agent can call a workflow as a tool." },
            { t: "An agent's cost per request is predictable once you know its tools", ok: false, why: "An agent's cost is a distribution with a long tail, because its path varies per input." },
            { t: "A workflow typically fails when one step returns bad output", ok: true },
          ],
        },
        {
          id: "ag.wia.whiteboard",
          q: "Someone proposes building an agent. They sketch the steps on a whiteboard and every box is fixed, with no \"it depends\". What should you build?",
          a: "The workflow. With no branches that depend on what the model finds, a fixed path is cheaper and easier to test, and any single box can later be swapped for an agent if it turns out to need one.",
          points: ["No \"it depends\" boxes means a workflow", "You can swap one box for an agent later"],
          options: [
            { t: "A workflow, swapping one box for an agent later if it proves necessary", ok: true },
            { t: "An agent anyway, so it can cope with inputs nobody has seen yet", ok: false, why: "That pays agent cost for every request to cover a case you have no evidence for; one box can become agentic later." },
            { t: "A multi-agent system with one agent per box, so each step can adapt on its own", ok: false, why: "Fixed boxes don't need any model to pick the route, let alone several." },
            { t: "An agent with only read tools, so its mistakes are cheap", ok: false, why: "Read-only lowers risk, but the steps are already known, so the model has nothing to decide." },
          ],
        },
      ],
    },
    "the-autonomy-spectrum": {
      attempt: "You're deciding how much autonomy to give a new LLM system. Which questions should decide how far you go? (select all that apply)",
      attemptOptions: [
        { t: "How many tools could you possibly give it?", ok: false, why: "More tools widen what it can do, which is a reason for caution, not a measure of how much to trust it." },
        { t: "How bad is a wrong action, and can it be undone?", ok: true, why: "A wrong search costs little; a wrong refund costs money and trust." },
        { t: "Can something other than a human reading the output check the result?", ok: true, why: "If tests or a database diff can say \"this worked\", mistakes get caught and you can afford more autonomy." },
        { t: "How large is the model's context window?", ok: false, why: "Window size affects how long a run can go, not how much risk a wrong action carries." },
      ],
      recall: [
        {
          id: "ag.wia.slider-order",
          q: "Which ordering runs from least to most autonomy?",
          a: "Single call, fixed chain, router, tool-using step with read-only tools, agent with write tools, long-running agent. Each notch hands the model more decisions and more risk.",
          points: ["Single call and fixed chain at the bottom", "Router picks one of a few fixed paths", "Read tools, then write tools, then long-running"],
          options: [
            { t: "Single call, router, fixed chain, agent with write tools, read-only tool step, long-running agent", ok: false, why: "A fixed chain gives the model no choice, so it sits below a router, and read tools come before write tools." },
            { t: "Fixed chain, single call, router, read-only tool step, long-running agent, agent with write tools", ok: false, why: "A single call is the bottom notch, and long-running is the top: it works for hours with a human looking in rarely." },
            { t: "Single call, fixed chain, router, read-only tool step, agent with write tools, long-running agent", ok: true },
            { t: "Single call, fixed chain, read-only tool step, router, agent with write tools, long-running agent", ok: false, why: "A router only picks one value from a closed set, which is less freedom than calling tools as often as it likes." },
          ],
        },
        {
          id: "ag.wia.risk-rating",
          q: "When rating a tool's risk as low, medium or high, what should you look at? (select all that apply)",
          a: "Whether it reads or writes, whether its effect can be reversed, what permissions it needs and what money it touches. High-risk tools are where the autonomy slider stops or a human approves.",
          points: ["Read vs write", "Reversible or not", "Permissions and money involved", "High risk means stop or require approval"],
          options: [
            { t: "Whether it reads or writes", ok: true },
            { t: "How many tokens its description takes", ok: false, why: "Description size is a context cost, not a measure of what a wrong call can do." },
            { t: "Whether its effect can be reversed", ok: true },
            { t: "What permissions it needs and what money it touches", ok: true },
            { t: "How often the model is likely to call it", ok: false, why: "Frequency affects cost, but a rarely called refund tool is still high risk." },
          ],
        },
      ],
    },
    "what-an-agent-costs": {
      attempt: "An agent and a single chat exchange answer similar questions. Roughly how do their token bills compare?",
      attemptOptions: [
        { t: "About the same, since the final answer is a similar length", ok: false, why: "The answer is a tiny part of the bill; the loop resends the growing context every turn." },
        { t: "The agent uses more, mostly because it writes long reasoning and long final answers each time", ok: false, why: "Output is small next to input; the bill is mostly the model re-reading history." },
        { t: "The agent uses fewer, because tools fetch facts the model would otherwise generate", ok: false, why: "Tool results go back into the context and are re-read every later turn, which adds tokens." },
        { t: "The agent uses several times as many tokens, mostly from re-reading its own history each turn", ok: true, why: "Every turn resends the conversation plus the last tool result, so input dominates." },
      ],
      recall: [
        {
          id: "ag.wia.three-costs",
          q: "Autonomy is paid for in three currencies. Which are they?",
          a: "Tokens, because each turn resends the history; latency, because each step is a model call plus a tool call in sequence; and predictability, because cost becomes a distribution with a tail rather than a fixed number.",
          points: ["Tokens", "Latency", "Predictability"],
          options: [
            { t: "Tokens, latency and model size", ok: false, why: "Model size is a choice you make, not a cost autonomy imposes; the third currency is predictability." },
            { t: "Tokens, tool count and security", ok: false, why: "Security matters, but the three costs named are tokens, latency and predictability." },
            { t: "Tokens, latency and predictability", ok: true },
            { t: "Latency, accuracy and developer time", ok: false, why: "Agents trade latency and cost for better task performance; accuracy is what you buy, not what you pay." },
          ],
        },
        {
          id: "ag.wia.token-numbers",
          q: "Which statements about agent token use are supported by the reported numbers? (select all that apply)",
          a: "Agents used about 4 times the tokens of a chat exchange and multi-agent systems about 15 times. One team reports an input-to-output ratio near 100 to 1, so almost all of the bill is the model re-reading its own history.",
          points: ["About 4x a chat exchange", "About 15x for multi-agent", "Input-to-output near 100:1"],
          options: [
            { t: "A single agent used about 4 times the tokens of a chat exchange", ok: true },
            { t: "Multi-agent systems used about 15 times the tokens of a chat exchange", ok: true },
            { t: "Multi-agent systems cost about the same as one agent, since the work is split", ok: false, why: "Reported use was about 15 times a chat exchange versus about 4 for a single agent." },
            { t: "Input-to-output token ratio near 100 to 1 has been reported", ok: true },
            { t: "Output tokens are most of the bill, because agents write long plans", ok: false, why: "With input near 100 times output, the bill is mostly re-reading history." },
          ],
        },
        {
          id: "ag.wia.tail",
          q: "A support agent answers 10,000 questions a day. The median takes four tool calls, but 5% take twenty or more. Why is this harder to budget than a two-call workflow?",
          a: "The workflow's daily cost is a simple multiplication. The agent's cost is a distribution: the 5% of long runs resend a growing context every turn, so the tail can dominate the bill. It has to be measured and watched after launch, not estimated.",
          points: ["Workflow cost is a napkin multiplication", "Long runs resend a growing context each turn", "The tail can dominate, so measure it"],
          options: [
            { t: "The median of four calls makes it about twice the workflow's cost, which is easy to plan for", ok: false, why: "Using the median ignores the 5% of runs taking twenty or more turns, whose cost grows with every turn." },
            { t: "The rare long runs resend a growing context every turn, so the tail can dominate the bill", ok: true },
            { t: "Agents are billed per tool call rather than per token, so pricing is unclear", ok: false, why: "The cost is tokens; the problem is that the number of turns, and so the tokens, varies widely." },
            { t: "It isn't harder: multiply 10,000 by the average number of calls", ok: false, why: "Later turns are more expensive than early ones because context grows, so an average call count underestimates the long runs." },
          ],
        },
      ],
    },
    "when-to-build-an-agent": {
      attempt: "Which of these tasks are good fits for an agent? (select all that apply)",
      attemptOptions: [
        { t: "Look up a single field by id", ok: false, why: "One lookup, no judgement; nothing for an agent to decide." },
        { t: "Fix a failing test in an unfamiliar repo", ok: true, why: "The path varies, and running the tests checks the result." },
        { t: "Triage an incident by reading logs and dashboards", ok: true, why: "How many lookups it needs depends on what it finds." },
        { t: "Classify support tickets into ten buckets", ok: false, why: "A fixed shape: one model call does it, and an agent adds cost and failure modes." },
        { t: "Send a templated reminder email", ok: false, why: "The steps never change, so plain code is enough." },
      ],
      recall: [
        {
          id: "ag.wia.three-signs",
          q: "Which are signs that a task suits an agent? (select all that apply)",
          a: "Complex decisions that need judgement, rules that have become hard to maintain, and heavy reliance on unstructured data. If none apply, a deterministic program may do the job.",
          points: ["Complex decisions needing judgement", "Rules that are hard to maintain", "Heavy reliance on unstructured data"],
          options: [
            { t: "Complex decisions that call for judgement", ok: true },
            { t: "A tight latency budget", ok: false, why: "Agents trade latency for task performance; a tight budget argues against one." },
            { t: "Rules that have become hard to maintain", ok: true },
            { t: "Heavy reliance on unstructured data such as free-text emails", ok: true },
            { t: "A high volume of identical requests", ok: false, why: "Identical requests have a fixed shape, which is exactly what a workflow or plain code handles best." },
          ],
        },
        {
          id: "ag.wia.start-small",
          q: "What should you build first for a new LLM task?",
          a: "The smallest thing that could work: often a single model call with good retrieval and a few examples. Add steps only when an eval shows they help; agents earn their cost on open-ended problems where the number of steps can't be predicted.",
          points: ["Single call with retrieval and examples", "Add steps only when an eval shows they help", "Agents for open-ended, unpredictable step counts"],
          options: [
            { t: "An agent with broad tools, then remove what it doesn't use", ok: false, why: "That starts at the most expensive design; the advice is to climb only when evals show the cheaper design falling short." },
            { t: "One model call with good retrieval and a few examples; add steps when evals say so", ok: true },
            { t: "A fixed chain of several calls with code checks between them, since one call is rarely enough", ok: false, why: "A single well-supported call is often enough; extra steps need evidence." },
            { t: "A fine-tuned model, so no retrieval or tools are needed", ok: false, why: "The advice starts with retrieval and examples on an existing model, not training." },
          ],
        },
        {
          id: "ag.wia.quick-test",
          q: "In the quick test for agent fit, which answers point away from a fully autonomous agent? (select all that apply)",
          a: "If you can write the steps down, or the step count doesn't vary much, write a workflow. If the system can't check its work, keep a human in the loop or keep it read-only. If a wrong action isn't cheap and reversible, gate risky tools behind approval. If the value per task can't pay for many model calls, stop.",
          points: ["Steps writable or fixed count: workflow", "Can't check its work: human or read-only", "Irreversible actions: approval gate", "Low value per task: stop"],
          options: [
            { t: "You can write the steps down", ok: true },
            { t: "The system cannot check its own work", ok: true },
            { t: "The task relies heavily on reading free-text documents", ok: false, why: "Heavy unstructured data is a sign in favour of an agent, not against one." },
            { t: "The value per task is too low to pay for many model calls", ok: true },
            { t: "The number of steps varies a lot from input to input", ok: false, why: "Variable step counts are the case agents are for; a fixed count points to a workflow." },
          ],
        },
      ],
    },
    "when-not-to-build-one": {
      attempt: "An agent renames files in uploaded datasets to a naming convention. It works in demos, but in production it sometimes skips files it thinks are duplicates. What is the best fix?",
      attemptOptions: [
        { t: "Add a prompt rule telling it never to skip files", ok: false, why: "That patches one symptom; the agent will find another place to use judgement the task doesn't want." },
        { t: "Switch to a larger model that judges duplicates more accurately", ok: false, why: "The task has no duplicates to judge; a better judge is still judging." },
        { t: "Replace it with plain code: a regex and a collision check", ok: true, why: "The task never needed judgement; the agent was exercising it anyway." },
        { t: "Add a second agent to review every rename", ok: false, why: "That doubles cost to supervise judgement the task didn't need." },
      ],
      recall: [
        {
          id: "ag.wia.overbuild",
          q: "Which are signs you are about to over-build with an agent? (select all that apply)",
          a: "The happy path is always the same, nothing can grade the output, the actions are irreversible and high stakes, the latency budget is tight, or you need an audit trail of why each decision was made.",
          points: ["Same happy path every time", "Nothing can grade the output", "Irreversible high-stakes actions", "Tight latency or a need for an audit trail"],
          options: [
            { t: "Inputs arrive as messy, varied free text", ok: false, why: "Messy, varied input is where an agent copes better than a plain function." },
            { t: "95 out of 100 inputs take the same three steps", ok: true },
            { t: "Nothing, no test, schema or ground truth, can grade the output", ok: true },
            { t: "You need a sub-second response", ok: true },
            { t: "You need an audit trail of why each step was taken", ok: true },
          ],
        },
        {
          id: "ag.wia.smallest-region",
          q: "What does \"an agent should be the smallest region of your system that cannot be written as code\" ask you to do?",
          a: "Use the model only for the parts that need judgement and plain code for everything else, so routine steps stay cheap, fast, predictable and testable.",
          points: ["Model for judgement only", "Code for everything routine", "Keeps cost, latency and surprises down"],
          options: [
            { t: "Use the model only where judgement is needed; plain code does the rest", ok: true },
            { t: "Keep the agent's prompt as short as possible", ok: false, why: "It is about which parts of the system the model handles, not prompt length." },
            { t: "Give the agent the fewest tools that still let it finish the whole task", ok: false, why: "Fewer tools helps, but the rule is about moving whole routine steps out of the model's hands." },
            { t: "Run the agent on the smallest model that passes evals", ok: false, why: "Model size is a separate cost lever; the rule is about where judgement is used." },
          ],
        },
      ],
    },
    "the-harness-the-part-you-write": {
      attempt: "Your agent underperforms on real tasks. Where is the cause most likely to be?",
      attemptOptions: [
        { t: "In the model: switch to a stronger one", ok: false, why: "The model is rarely the first suspect; the code around it usually is." },
        { t: "In the system prompt's wording", ok: false, why: "Prompts matter, but most fixes turn out to be in a tool or the context, not the instructions." },
        { t: "In sampling settings such as temperature, which make its choices inconsistent", ok: false, why: "Sampling changes variety, not the tool outputs or stale context that usually cause failures." },
        { t: "In the harness: a tool, an error message, the context, or a missing check", ok: true, why: "Two systems on the same model can behave very differently because of what surrounds it." },
      ],
      recall: [
        {
          id: "ag.wia.harness-jobs",
          q: "Which are jobs of the harness? (select all that apply)",
          a: "Run the loop, define the tools, manage what goes into the context, enforce limits such as turn caps, cost caps, permissions and sandboxes, and check the work with tests or validators.",
          points: ["Run the loop and define tools", "Manage context", "Enforce limits", "Check the work"],
          options: [
            { t: "Run the loop: call the model, run the tool, feed the result back", ok: true },
            { t: "Train the model's weights on past transcripts", ok: false, why: "The model is rented; the harness is the code around it, not training." },
            { t: "Decide what the model sees each turn, and what to drop or summarise", ok: true },
            { t: "Enforce turn caps, cost caps, tool permissions and a sandbox", ok: true },
            { t: "Run tests or validators so mistakes are caught inside the loop", ok: true },
          ],
        },
        {
          id: "ag.wia.debug-first",
          q: "The agent fails on a task. What should you do before touching the prompt?",
          a: "Read the full transcript. Most fixes turn out to be in a tool (a wall of text, an unhelpful error) or in the context (stale results), not in the instructions.",
          points: ["Keep full transcripts from day one", "Read the transcript first", "Fixes are usually in tools or context"],
          options: [
            { t: "Read the full transcript of the failed run", ok: true },
            { t: "Try a stronger model to see whether the failure goes away", ok: false, why: "That hides the cause; the first suspect is rarely the model." },
            { t: "Add more examples of correct behaviour to the system prompt", ok: false, why: "Most fixes are in a tool or the context; edit the prompt only once the transcript points there." },
            { t: "Raise the turn cap so it has more room to recover", ok: false, why: "More turns of the same broken tool or stale context rarely help; read why it failed first." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
