import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "a-tool-is-an-interface-for-a-new-kind-of-user": {
      attempt: "When a model decides whether and how to call one of your tools, what does it have to go on?",
      attemptOptions: [
        { t: "Only the tool's name, description and parameter schema", ok: true, why: "It never sees your implementation; that text is everything it knows about the tool." },
        { t: "The tool's source code, which the provider sends alongside the schema", ok: false, why: "The implementation never reaches the model." },
        { t: "Whatever it learned about your API during training", ok: false, why: "Your internal tools aren't in its training data; it learns them from the definition you send." },
        { t: "The name and schema; descriptions are for human maintainers", ok: false, why: "The description is read by the model and is often what decides whether it picks the tool." },
      ],
      recall: [
        {
          id: "ag.tools.kinds",
          q: "Match each kind of tool to how it typically fails. Which pairings are right? (select all that apply)",
          a: "Data tools (search_orders, read_file) return too much or the wrong slice. Action tools (refund_order, write_file) run with bad arguments and may be irreversible. Orchestration tools, such as another agent exposed as a tool, lose context at the boundary.",
          points: ["Data: too much or wrong slice", "Action: bad arguments, maybe irreversible", "Orchestration: context lost at the boundary"],
          options: [
            { t: "Data tool: returns too much, or the wrong slice", ok: true },
            { t: "Action tool: returns too much text into the context", ok: false, why: "Oversized results are the typical data-tool failure." },
            { t: "Action tool: runs with bad arguments and may be irreversible", ok: true },
            { t: "Orchestration tool: loses context at the boundary", ok: true },
            { t: "Data tool: irreversible side effects", ok: false, why: "Reading data changes nothing; irreversibility is the action tool's risk." },
          ],
        },
        {
          id: "ag.tools.tax",
          q: "Why is every tool definition a cost even when the tool is never called?",
          a: "Every definition sits in the context on every request, so the toolset is a recurring tax paid each turn. For example, a browser toolset is about 6,600 tokens and a computer toolset about 4,500.",
          points: ["Definitions are in context on every request", "Paid each turn, used or not", "Large toolsets run to thousands of tokens"],
          options: [
            { t: "Providers charge a flat fee for every tool you register, whether or not it is called", ok: false, why: "The cost is tokens: definitions are sent with every request." },
            { t: "Its definition is sent with every request, so it costs tokens each turn", ok: true },
            { t: "The model runs each tool once at start-up to learn what it does", ok: false, why: "The model only reads definitions; it never runs tools, your harness does." },
            { t: "Unused tools are only a cost on the first turn, before caching", ok: false, why: "Definitions are part of every request, so they are a recurring cost each turn." },
          ],
        },
      ],
    },
    "fewer-tools-that-do-more": {
      attempt: "You're wiring a calendar API into an agent. Which toolset will it use most reliably?",
      attemptOptions: [
        { t: "One tool per endpoint: list_availability, create_event, list_events, get_event", ok: false, why: "The agent must chain them correctly every time, and every extra step is another chance to slip." },
        { t: "A single generic http_request tool so it can call any endpoint", ok: false, why: "Maximum flexibility makes the model do all the work; a support-style agent almost never needs a raw escape hatch." },
        { t: "A schedule_meeting tool that finds a slot and books it, plus a search tool", ok: true, why: "Consolidating what is usually done together takes a deterministic sequence off the model's plate." },
        { t: "Both endpoint wrappers and a schedule_meeting tool, so it can choose", ok: false, why: "Overlap makes the model pick inconsistently between tools that do nearly the same thing." },
      ],
      recall: [
        {
          id: "ag.tools.consolidate",
          q: "Why does search_contacts(query) beat list_contacts for \"find the customer who emailed about the late invoice\"? (select all that apply)",
          a: "With list_contacts the agent pages through every contact, reading each into context and reasoning over the pile. search_contacts returns the few that match: fewer steps to plan, so fewer compounding errors, and far fewer tokens of intermediate data.",
          points: ["Fewer steps for the model to plan", "Smaller results in the window", "Errors compound with every step"],
          options: [
            { t: "The agent has fewer steps to plan, so fewer chances to get one wrong", ok: true },
            { t: "Only the matching contacts enter the context, not every contact", ok: true },
            { t: "Search tools are cheaper for the provider to run", ok: false, why: "The gain is in the model's steps and context, not in server cost." },
            { t: "list_contacts would give the model more context to reason with, which is always worse", ok: false, why: "The problem is the extra steps and tokens, not context as such." },
          ],
        },
        {
          id: "ag.tools.overlap",
          q: "An agent has both search_docs and find_documents, which differ in some subtle way. What is the problem?",
          a: "Functional overlap: the model will pick between them inconsistently. Keep toolsets free of overlap, so a human looking at the list could say which tool applies.",
          points: ["The model picks inconsistently", "Remove functional overlap", "A human should be able to tell which applies"],
          options: [
            { t: "It wastes a few tokens on a second definition, but otherwise does no harm", ok: false, why: "The bigger cost is that the model chooses between them inconsistently." },
            { t: "The model will always pick the first one listed", ok: false, why: "It picks inconsistently, which is worse than predictably." },
            { t: "Duplicate tools cause an API error at registration", ok: false, why: "Different names register fine; the problem is in the model's choices." },
            { t: "The model will choose between them inconsistently", ok: true },
          ],
        },
      ],
    },
    "names-and-namespaces": {
      attempt: "An agent has tools from a wiki, the web and a ticket tracker, and each has a tool called `search`. What's the best fix?",
      attemptOptions: [
        { t: "Prefix by service and resource, e.g. jira_issues_search", ok: true, why: "Namespacing removes the guess about which system each tool searches." },
        { t: "Keep the names short and explain the difference between them in each description", ok: false, why: "The name is often the deciding thing the model reads when scanning a long list." },
        { t: "Merge them into one search tool that queries all three", ok: false, why: "That hides which system is searched and mixes results the model must then untangle." },
        { t: "Number them search_1, search_2 and search_3", ok: false, why: "Numbers say nothing about which system each covers; the model still has to guess." },
      ],
      recall: [
        {
          id: "ag.tools.prefix-benefits",
          q: "What do consistent name prefixes such as `browser_` and `shell_` buy you? (select all that apply)",
          a: "They remove ambiguity between tools from different systems, and they let the harness constrain a whole group at once, such as allowing only browser tools during a browsing phase, without editing the tool list.",
          points: ["Disambiguate across services", "Constrain a whole group at once", "No need to edit the tool list"],
          options: [
            { t: "Prefixed tools are cheaper because the provider caches them separately", ok: false, why: "Prefixes help the model and harness, not provider billing." },
            { t: "The harness can allow or block a whole group without editing the tool list", ok: true },
            { t: "The model can tell which system a tool belongs to", ok: true },
            { t: "Prefix position never matters, so pick whichever reads better", ok: false, why: "Whether the namespace goes first or last affects results, so test both." },
          ],
        },
        {
          id: "ag.tools.task-names",
          q: "Which names follow \"name for the task, not the implementation\"? (select all that apply)",
          a: "Names say what you get, not how your systems are laid out: get_customer_health rather than query_cs_v2_rollup. Parameters too: user_id is unambiguous where user invites a name, an email or an object.",
          points: ["Say what you get", "Hide internal layout", "Unambiguous parameter names"],
          options: [
            { t: "get_customer_health", ok: true },
            { t: "pg_select_customers_tbl", ok: false, why: "It names the implementation (a Postgres table), not the task." },
            { t: "A parameter named user_id", ok: true },
            { t: "query_cs_v2_rollup", ok: false, why: "That describes your warehouse layout; the model only cares what it gets back." },
            { t: "A parameter named user", ok: false, why: "It invites a name, an email or an object; user_id is unambiguous." },
          ],
        },
      ],
    },
    "schemas-and-descriptions-that-prevent-mistakes": {
      attempt: "A coding agent keeps breaking files by passing relative paths after it changes directory. What is the most robust fix?",
      attemptOptions: [
        { t: "Add a warning to the description: \"be careful with relative paths\"", ok: false, why: "A warning can be ignored; changing the interface makes the mistake impossible." },
        { t: "Resolve relative paths against the directory the agent started in", ok: false, why: "That silently guesses which directory it meant; after a cd the guess may be wrong." },
        { t: "Require absolute paths in the schema", ok: true, why: "Poka-yoke: the mistake can no longer be made. This fixed it outright." },
        { t: "Forbid the agent from changing directory", ok: false, why: "That removes a useful ability to dodge a problem the interface can prevent." },
      ],
      recall: [
        {
          id: "ag.tools.pokayoke",
          q: "Which are poka-yoke choices for tool arguments? (select all that apply)",
          a: "Change the interface so the mistake is impossible: require absolute paths, use enums instead of free strings, make fields required instead of optional ones the model forgets, and use formats common in ordinary text rather than ones needing line counting or heavy escaping.",
          points: ["Make the mistake impossible", "Enums and required fields", "Familiar formats, no line counting or heavy escaping"],
          options: [
            { t: "An enum instead of a free-text string", ok: true },
            { t: "Required fields instead of optional ones the model may forget", ok: true },
            { t: "Accepting edits as escaped JSON diffs for precision", ok: false, why: "Heavy escaping is the kind of format to avoid; prefer what the model has seen often in ordinary text." },
            { t: "Matching exact text to replace rather than line numbers", ok: true },
            { t: "A longer warning in the description about common mistakes", ok: false, why: "Poka-yoke changes the interface so the mistake can't happen, rather than warning against it." },
          ],
        },
        {
          id: "ag.tools.schema-vs-validate",
          q: "Your schema types order_id as a string. Why validate it in code anyway?",
          a: "Models can hallucinate values that are well-formed and wrong. The schema stops a string where a number belongs; only your code can stop a real-looking order id that doesn't exist.",
          points: ["Hallucinated values can be well-formed", "Schema checks shape only", "Code checks against reality"],
          options: [
            { t: "Schemas are optional hints that providers don't enforce", ok: false, why: "The point isn't enforcement of shape; a valid-looking value can still be invented." },
            { t: "To catch real-looking ids that don't exist", ok: true },
            { t: "To convert numbers the model sent as strings", ok: false, why: "That is a shape problem the schema handles; the gap is values that look right and aren't." },
            { t: "Because descriptions override schemas when they disagree", ok: false, why: "The reason is hallucinated values, not a conflict between description and schema." },
          ],
        },
        {
          id: "ag.tools.descriptions",
          q: "What should a good tool description cover, written like a docstring for a junior developer? (select all that apply)",
          a: "What the tool does, when to use it, what each parameter means, what comes back, and the traps. Refining descriptions alone has measurably improved agent results.",
          points: ["What it does and when to use it", "Each parameter's meaning", "What it returns and the traps"],
          options: [
            { t: "Nothing beyond one line, since descriptions barely affect results", ok: false, why: "Refining descriptions alone has moved benchmark results and cut task time." },
            { t: "What it does and when to use it", ok: true },
            { t: "What each parameter means", ok: true },
            { t: "What it returns, and the traps", ok: true },
            { t: "How it is implemented, so the model can reason about edge cases", ok: false, why: "The model needs how to use it, not how it works inside." },
          ],
        },
      ],
    },
    "what-tools-return": {
      attempt: "A tool returns user records. What should a record look like for the model?",
      attemptOptions: [
        { t: "The raw API object with every field, so nothing the model might need is ever missing", ok: false, why: "Every field is re-sent every later turn; return what the model needs." },
        { t: "Just the id, usr_8f3a2c, so later calls can use it", ok: false, why: "Models handle names far better than opaque ids, and copying ids invites one-character errors." },
        { t: "A JSON array of ids, plus a second tool to look up names", ok: false, why: "That adds a step and still hands the model opaque ids to juggle." },
        { t: "\"Priya Shah (Acme Corp, admin)\", plus an id only if needed later", ok: true, why: "Meaningful names read well; ids only where they are needed." },
      ],
      recall: [
        {
          id: "ag.tools.return-less",
          q: "Which are ways to make tools return less by default? (select all that apply)",
          a: "Paginate, filter and truncate with sensible defaults and say that more exists; offer a verbosity switch such as response_format (one example was 206 tokens detailed versus 72 concise); and cap the worst case.",
          points: ["Paginate, filter, truncate and say more exists", "Verbosity switch", "Cap the worst case"],
          options: [
            { t: "Truncate with sensible defaults and say how to get more", ok: true },
            { t: "Return everything but ask the model to ignore what it doesn't need", ok: false, why: "Ignored tokens are still in the window and re-sent every turn." },
            { t: "A response_format parameter with a concise mode", ok: true },
            { t: "A hard cap on the size of any single response", ok: true },
            { t: "Compress results into a dense custom encoding the model must decode", ok: false, why: "Formats the model has to decode cause mistakes; return less, in plain form." },
          ],
        },
        {
          id: "ag.tools.pdf",
          q: "A 10 kB web page is about 2,500 tokens. Roughly what is a 500 kB PDF, and what follows?",
          a: "About 125,000 tokens. A tool that fetches documents needs a plan for that case, such as pagination or a cap, before it happens.",
          points: ["About 125,000 tokens", "Plan for large documents up front"],
          options: [
            { t: "About 12,500 tokens: worth no special handling", ok: false, why: "500 kB is fifty times 10 kB, so about 125,000 tokens." },
            { t: "About 125,000 tokens: plan for it before it happens", ok: true },
            { t: "About 2,500 tokens: PDFs compress to roughly the same as a web page", ok: false, why: "Size scales with content; 500 kB is about 125,000 tokens." },
            { t: "About 1.25 million tokens: PDFs can never be read by an agent", ok: false, why: "It is about 125,000, and tools can page through it." },
          ],
        },
      ],
    },
    "errors-are-instructions": {
      attempt: "An agent calls `orders_get(18834)` and the order doesn't exist. Which error helps most?",
      attemptOptions: [
        { t: "HTTP 404 Not Found, the standard status for a missing resource", ok: false, why: "A bare status gives the model nothing to act on, so it guesses or retries the same call." },
        { t: "No order 18834. Did you mean 18843? Try orders_search by customer.", ok: true, why: "It says what went wrong and what to try next." },
        { t: "An empty object, so the agent can carry on", ok: false, why: "Empty looks like a valid result; the agent may report a confident wrong answer." },
        { t: "The full stack trace, so the model can see exactly where it failed", ok: false, why: "A stack trace explains your code, not what the model should do differently." },
      ],
      recall: [
        {
          id: "ag.tools.silent-fail",
          q: "A tool returns an empty list when it hits a permission error. Why is that dangerous?",
          a: "It looks like \"no results\", so the agent reports a confident wrong answer. Fail loudly: distinguish \"nothing found\" from \"couldn't look\".",
          points: ["Looks like no results", "Leads to a confident wrong answer", "Separate \"nothing found\" from \"couldn't look\""],
          options: [
            { t: "It reads as \"no results\", so the answer is confidently wrong", ok: true },
            { t: "The agent will keep retrying the same call until it hits the turn cap", ok: false, why: "Empty looks like success, so it doesn't retry; it reports the wrong answer." },
            { t: "Empty lists use too many tokens", ok: false, why: "The issue is the false meaning, not size." },
            { t: "It leaks which records exist to the user", ok: false, why: "An empty list reveals nothing; the danger is that it lies about why." },
          ],
        },
        {
          id: "ag.tools.keep-errors",
          q: "Which statements about errors in the context are right? (select all that apply)",
          a: "Keep failed actions and their errors in the context: the evidence of what didn't work stops the model trying it again, and a helpful error teaches it not to repeat the mistake in that run. Cleaning up the history removes exactly that signal. Action tools need idempotency keys because agents retry.",
          points: ["Keep failed actions in context", "Errors teach within the run", "Tidying history removes the signal", "Idempotency keys for action tools"],
          options: [
            { t: "Keeping failed actions in context stops the model repeating them", ok: true },
            { t: "A tool that charges a card needs an idempotency key, because agents retry", ok: true },
            { t: "Remove failed calls from the history so the model isn't distracted", ok: false, why: "Tidying the history removes exactly the signal the model needs." },
            { t: "\"412 matches; showing 20. Add a status or date filter\" is better than \"Too many results\"", ok: true },
            { t: "Errors should be terse so they don't cost tokens", ok: false, why: "A few extra words that suggest the fix save whole wasted turns." },
          ],
        },
        {
          id: "ag.tools.retryable",
          q: "A tool call fails because the date is in the wrong format. What should the result tell the agent?",
          a: "That it failed, that the same call won't work again (retryable: false), and what a valid date looks like. The model fixes the call. Timeouts and rate limits are different: your code retries those first, with a pause and a cap.",
          points: ["Mark it as an error", "Not retryable as is", "Say what valid input looks like", "Transient faults are the harness's job"],
          options: [
            { t: "Retryable: true, so the agent makes another attempt straight away", ok: false, why: "The same bad request fails again. Retry flags are for faults that can clear by themselves." },
            { t: "Retryable: false, with the format it should use", ok: true },
            { t: "Nothing; the harness should retry it quietly", ok: false, why: "Quiet retries suit timeouts. A bad argument needs the model to change it." },
            { t: "Only the error code", ok: false, why: "A code alone doesn't say how to fix the call." },
          ],
        },
      ],
    },
    "keep-the-toolset-stable-and-right-sized": {
      attempt: "Midway through a long run, the agent enters a browsing phase. You want it to use only browser tools. What should you do?",
      attemptOptions: [
        { t: "Remove the non-browser tools from the tool list for the length of this phase", ok: false, why: "Changing definitions invalidates the prompt cache, and earlier calls to removed tools can confuse the model." },
        { t: "Tell it in a user message to use only browser tools", ok: false, why: "That is a request, not a constraint; masking enforces it." },
        { t: "Start a new run with only browser tools", ok: false, why: "That throws away the run's context for something masking does in place." },
        { t: "Keep every definition and mask choices to the browser_ prefix", ok: true, why: "Masking rather than removing keeps the prefix cached and the history consistent." },
      ],
      recall: [
        {
          id: "ag.tools.dont-edit",
          q: "Why shouldn't you add or remove tool definitions mid-run? (select all that apply)",
          a: "Tool definitions sit at the very front of the prompt, so changing them invalidates the provider's prompt cache for everything after, meaning full price for the whole history again. Removing a tool also leaves earlier calls to it in the history, which can confuse the model.",
          points: ["Definitions are at the front of the prompt", "Changes invalidate the cache for everything after", "Orphaned earlier calls confuse the model"],
          options: [
            { t: "It invalidates the prompt cache for everything after the definitions", ok: true },
            { t: "Earlier calls to a removed tool stay in the history and can confuse the model", ok: true },
            { t: "The model forgets everything before the change", ok: false, why: "The history is still sent; the problems are cache cost and orphaned calls." },
            { t: "Providers reject requests whose tool list changed mid-conversation", ok: false, why: "It is allowed; it is just expensive and confusing." },
          ],
        },
        {
          id: "ag.tools.right-size",
          q: "An agent connects to many MCP servers and their definitions crowd the window. What's a reasonable default?",
          a: "A small, fixed core toolset always present, plus a search tool over the long tail that loads definitions only when needed. Revisit when transcripts show the model missing a tool or picking among near-duplicates.",
          points: ["Small fixed core", "Tool search over the long tail", "Revisit based on transcripts"],
          options: [
            { t: "A small fixed core, plus a search tool over the rest", ok: true },
            { t: "Load every definition up front so no tool is ever missed", ok: false, why: "Definitions cost tokens every turn and add options to confuse the model; it scales poorly." },
            { t: "Swap the toolset each turn to match what the model seems to need", ok: false, why: "Changing definitions mid-run breaks the cache and leaves orphaned calls." },
            { t: "Drop all but the handful of most-used tools", ok: false, why: "Some rare tool will be needed; a search tool keeps it reachable without paying for it every turn." },
          ],
        },
      ],
    },
    "structured-outputs-and-failing-closed": {
      attempt: "The model returns a refund as JSON that matches your schema exactly. What can you trust?",
      attemptOptions: [
        { t: "The order exists and the amount is right", ok: false, why: "A schema checks shape. A well-formed order id can still be one that doesn't exist." },
        { t: "The shape only; the values still need checking", ok: true, why: "Look the order up and compare the amount with its total before acting." },
        { t: "Nothing at all, so ask the model to read its own answer again and confirm it", ok: false, why: "The shape is reliable, and self-confirmation isn't a check. Use code for the facts." },
        { t: "Everything, provided temperature was zero", ok: false, why: "Low randomness makes a wrong value repeatable, not right." },
      ],
      recall: [
        {
          id: "ag.tools.schema-gaps",
          q: "You use a provider's structured outputs. Which checks are still yours? (select all that apply)",
          a: "Check the stop reason before parsing, since a refusal or the token limit can end a reply early. Check ranges and lengths the provider doesn't enforce. Look up ids and amounts, because a valid shape can hold a wrong value.",
          points: ["Stop reason before parsing", "Unenforced ranges and lengths", "Facts, by looking them up"],
          options: [
            { t: "Whether the reply finished or was cut off", ok: true },
            { t: "Number ranges the provider doesn't enforce", ok: true },
            { t: "Whether the order id is a real order", ok: true },
            { t: "Whether a completed reply has the required fields", ok: false, why: "That's the part the provider holds for a completed reply." },
          ],
        },
        {
          id: "ag.tools.fail-closed",
          q: "A refund decision fails validation twice. What does failing closed look like?",
          a: "Do nothing and hand it to a person. No refund, no write. Repair is worth one or two capped rounds with the specific complaint; after that the request or the schema is unclear.",
          points: ["No side effect", "Repair is capped", "Hand over to a person"],
          options: [
            { t: "Use the fields that did parse and log the rest", ok: false, why: "That's failing open: a half-parsed amount reaches the payment API." },
            { t: "Issue nothing and pass the case to a person", ok: true },
            { t: "Keep asking until the output finally validates", ok: false, why: "Uncapped repair burns tokens on a request or schema that is unclear." },
            { t: "Refund the smallest amount mentioned in the conversation, to be safe", ok: false, why: "Acting on a guess is still acting. Failing closed means no side effect." },
          ],
        },
      ],
    },
    "test-tools-like-you-test-apis": {
      attempt: "You've rewritten a tool's description. How do you know it helped?",
      attemptOptions: [
        { t: "Re-run realistic tasks, including held-out ones, and compare metrics", ok: true, why: "Tool quality is measurable through agent runs; held-out tasks guard against overfitting." },
        { t: "Read the new description and check it is clearer", ok: false, why: "The caller is a model; only agent runs show whether it reads it better." },
        { t: "Unit-test the tool's implementation", ok: false, why: "The implementation didn't change; the question is how the model uses it." },
        { t: "Ask the model whether it finds the new description clearer than the old one", ok: false, why: "Its opinion of the text isn't the same as how it behaves on tasks." },
      ],
      recall: [
        {
          id: "ag.tools.symptoms",
          q: "Which metric symptoms are matched to the right likely cause? (select all that apply)",
          a: "Many calls for a simple task: tools too fine-grained. High tokens per task: results too verbose. Frequent tool errors: ambiguous parameters. Right tool, wrong arguments: missing example or format hint. Never calls a needed tool: name or description doesn't match how tasks are phrased.",
          points: ["Many calls: consolidate", "High tokens: paginate or concise mode", "Errors or wrong args: tighten schema, add examples", "Never called: fix name or description"],
          options: [
            { t: "Right tool, wrong arguments: too many tools in the list", ok: false, why: "That points to a missing example or format hint in the description." },
            { t: "Many calls for a simple task: tools are too fine-grained", ok: true },
            { t: "High tokens per task: results are too verbose", ok: true },
            { t: "Never calls a tool it needs: its name or description doesn't match how tasks are phrased", ok: true },
            { t: "Frequent tool errors: the toolset is too small", ok: false, why: "Frequent errors point to ambiguous parameters; tighten the schema or description." },
          ],
        },
        {
          id: "ag.tools.eval-loop",
          q: "Which belong in the loop for improving tools? (select all that apply)",
          a: "Prototype the tools quickly, write an evaluation of realistic multi-step tasks with verifiable outcomes, run them through a simple agent loop, read the transcripts and tool-call metrics, revise and re-run, keeping a held-out set so descriptions aren't overfit. The model can also propose revisions from failing transcripts.",
          points: ["Prototype", "Realistic multi-step tasks with verifiable outcomes", "Read transcripts and metrics", "Revise, re-run, keep a held-out set"],
          options: [
            { t: "Realistic multi-step tasks with verifiable outcomes", ok: true },
            { t: "Tuning descriptions until every eval task passes", ok: false, why: "Without a held-out set you overfit descriptions to the cases you stared at." },
            { t: "A held-out set of tasks you don't tune against", ok: true },
            { t: "Giving the model failing transcripts and asking what it misread", ok: true },
            { t: "Single-step happy-path tasks like \"look up customer 42\"", ok: false, why: "That only tests the happy path; realistic tasks test whether the agent can find its way from tools alone." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
