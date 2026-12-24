import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "what-changes-after-launch": {
      attempt: "A new version passes your evals, and a small A/B group likes it. What do you know now?",
      attemptOptions: [
        { t: "It's safe to send to everyone", ok: false, why: "ChatGPT's flattering update in April 2025 had both signals and was rolled back within days." },
        { t: "It does well on the cases you collected, and little about the rest", ok: true, why: "Evals only cover the tasks you thought of. Real use brings the ones you didn't." },
        { t: "It will do about as well with real users, because an A/B test measures real outcomes", ok: false, why: "A small group can miss a problem, and a clear answer takes days or weeks." },
        { t: "Nothing useful, because evals say little about how an agent behaves", ok: false, why: "Evals are fast, repeatable and hurt no user. They are one good check among several." },
      ],
      recall: [
        {
          id: "ag.prod.two-stories",
          q: "What do the ChatGPT rollback and the Claude infrastructure bugs have in common?",
          a: "In both cases the evals didn't show the problem that users met. Neither team was careless. No single check is enough, so you need several ways of knowing.",
          points: ["Evals missed what users met", "The teams weren't careless", "No single check is enough"],
          options: [
            { t: "Both teams shipped without running evals", ok: false, why: "Both had evals. The evals didn't show the problem." },
            { t: "Both came from a change to the model's training that nobody had reviewed properly", ok: false, why: "The Claude case was three infrastructure bugs, such as requests sent to the wrong kind of server." },
            { t: "Both were caught by an A/B test before most users saw them", ok: false, why: "The A/B test looked fine for ChatGPT, and users met both problems." },
            { t: "Evals didn't show the problem that users were meeting", ok: true, why: "That is why you need more than one way of knowing." },
          ],
        },
        {
          id: "ag.prod.ways-of-knowing",
          q: "Which of these pair a way of knowing with its real weakness? (select all that apply)",
          a: "Evals can give false confidence when tasks don't look like real use. In production, users meet the problem first. An A/B test needs days or weeks. Few people send reports, and they aren't typical. Reading transcripts shows why something happened, but it is slow.",
          points: ["Evals: false confidence", "Production: users meet the problem first", "User reports: few and not typical", "A/B tests and transcripts: slow"],
          options: [
            { t: "Evals: false confidence when the tasks don't look like real use", ok: true },
            { t: "A/B test: only measures opinions, not outcomes", ok: false, why: "Measuring real outcomes is its strength. Its weakness is time." },
            { t: "User reports: few people send them, and they aren't typical", ok: true },
            { t: "Reading transcripts: can't show why something happened", ok: false, why: "Showing why is what transcripts are good at. They are slow and don't scale." },
            { t: "Watching production: users meet the problem first", ok: true },
          ],
        },
      ],
    },
    "record-every-run": {
      attempt: "A user says, \"It cancelled the wrong order.\" The server log shows 200 OK. Which record would explain what happened?",
      attemptOptions: [
        { t: "The error log for that hour", ok: false, why: "Nothing crashed, so there is no error to find. One of the steps was simply a bad idea." },
        { t: "The agent's final reply to the user", ok: false, why: "It shows how the run ended, not which step went wrong." },
        { t: "Each step of the run in order, with its result", ok: true, why: "You would see the search return two orders, and the agent cancel one without asking." },
        { t: "The total time and token count of the run, compared with those of a normal run", ok: false, why: "Totals can hint that a run was odd. They can't show which step was wrong." },
      ],
      recall: [
        {
          id: "ag.prod.span-fields",
          q: "What belongs on every span? (select all that apply)",
          a: "The versions (model, prompt, tools, code), the size and cost in tokens, the outcome with the kind of error and why the loop stopped, and one id that is passed along everywhere so the pieces join up.",
          points: ["Versions", "Size and cost", "Outcome and stop reason", "One shared id"],
          options: [
            { t: "The versions of the model, prompt, tools and code", ok: true, why: "Without them you can't tell which release a bad run came from." },
            { t: "A fresh id in each service, so records never clash", ok: false, why: "Use one id everywhere, or the pieces can't join into one tree." },
            { t: "Tokens in, tokens out and tokens read from cache", ok: true },
            { t: "The outcome, but only when the step failed", ok: false, why: "Record it every time. A step can be ok and still be the wrong step." },
            { t: "Why the loop stopped", ok: true },
          ],
        },
        {
          id: "ag.prod.tail-sampling",
          q: "You can no longer keep every trace. Which way of choosing fits best?",
          a: "Decide at the end of the run, which is called tail sampling. Keep every failure and a small random share of the rest. The random share shows you what normal looks like.",
          points: ["Decide at the end of the run", "Keep every failure", "Add a small random share"],
          options: [
            { t: "Pick a random share when each run starts", ok: false, why: "That is cheap, but at the start you don't know which runs will go wrong." },
            { t: "Keep every failure, plus a small random share of the rest", ok: true, why: "You decide at the end, when you know how the run went." },
            { t: "Keep only the failures", ok: false, why: "Then you have nothing that shows what a normal run looks like." },
            { t: "Keep every run from the first week of a release, then stop until the next release goes out", ok: false, why: "Runs go wrong after the first week too, and you would have no record of them." },
          ],
        },
      ],
    },
    "what-not-to-record": {
      attempt: "Your support agent's traces hold customers' names, addresses and complaints. What should you record by default?",
      attemptOptions: [
        { t: "Everything, because you can't predict what you'll need when you fix a bug", ok: false, why: "That makes a second copy of private lives, often in a tool more people can open." },
        { t: "Nothing from customer runs", ok: false, why: "Then you can't answer simple questions, such as which tool failed or how long it took." },
        { t: "Everything, then delete the secrets each night", ok: false, why: "Once a password is in the logs, it is also in the backups. Clean before you write." },
        { t: "Tool names, times, counts and how each run ended", ok: true, why: "This is the shape of the run. It answers most questions and needs none of the words." },
      ],
      recall: [
        {
          id: "ag.prod.shape-words",
          q: "Which of these follow the split between shape and words? (select all that apply)",
          a: "Shape is tool names, times, counts, versions and error codes. It is always recorded, open to the team and kept for months. Words are prompts, replies and tool inputs and results. They are recorded only when switched on, open to a few people, and kept for days.",
          points: ["Shape: always, whole team, months", "Words: when switched on, few people, days", "Tool inputs and results count as words"],
          options: [
            { t: "Shape is always recorded, and the whole team can open it", ok: true },
            { t: "Tool inputs and results count as shape", ok: false, why: "They can hold personal data, so they count as words. The tool's name is shape." },
            { t: "Words are kept for days, and shape for months", ok: true },
            { t: "Words may be opened by anyone who is fixing a bug", ok: false, why: "Only a few people can open them, and each access is logged." },
          ],
        },
        {
          id: "ag.prod.keyed-hash",
          q: "Why replace a customer's email with a label like customer_7f3a instead of just removing it?",
          a: "The label is stable, because it is made with a keyed hash. You can see that two steps were about the same person without knowing who that person is.",
          points: ["The label stays the same for one person", "Steps can be linked", "The identity stays hidden"],
          options: [
            { t: "You can link steps about one person without knowing who it is", ok: true },
            { t: "Anyone on the team can turn the label back into the email", ok: false, why: "The point is that readers can't tell who it was." },
            { t: "It means free text no longer has to be scanned for cards, keys and phone numbers", ok: false, why: "Free text still needs a scan by pattern. People type things you didn't expect." },
            { t: "Labels use fewer tokens than emails", ok: false, why: "Size isn't the reason. The label protects the person and keeps the link." },
          ],
        },
      ],
    },
    "replay-a-bad-run": {
      attempt: "The agent cancelled the wrong order. You have a fix. What is the best way to test it on that run?",
      attemptOptions: [
        { t: "Send the same request to the live agent again", ok: false, why: "The order is already cancelled, so the agent wouldn't be in the same position." },
        { t: "Go back to just before the bad step and run that step many times", ok: true, why: "Tools answer from the recording, the model runs for real, and you count how often it does the right thing." },
        { t: "Go back to just before the bad step and run it once, since the messages are the same", ok: false, why: "The model's answer varies even with the same input. One good run is not evidence." },
        { t: "Read the trace and check that the fix makes sense", ok: false, why: "That may explain the failure, but it doesn't show that the fix works." },
      ],
      recall: [
        {
          id: "ag.prod.replay-rules",
          q: "You replay a recorded run from just before the bad step. Which of these are true? (select all that apply)",
          a: "Tools answer from the recording, so nothing real is called. The model runs for real, so run the step ten or twenty times and count. If the agent now calls a different tool, there is no recorded answer: stop and judge that step, or continue against a test system.",
          points: ["Tools answer from the recording", "The model runs for real, so count", "The recording ends where the path changes"],
          options: [
            { t: "Tools answer from the recording, so nothing real is changed", ok: true },
            { t: "The model's answers come from the recording too", ok: false, why: "The model runs for real. That is how you see whether the fix changes what it does." },
            { t: "If the agent calls a different tool, there's no recorded answer for it", ok: true, why: "Stop there and judge that step, or continue against a test system." },
            { t: "Replay means the same thing in every framework", ok: false, why: "In LangGraph, everything after the checkpoint runs again, tools included. Check yours first." },
          ],
        },
        {
          id: "ag.prod.whys-fix",
          q: "The agent picked one of two matching orders without asking. Which fix comes from following the whys to the end?",
          a: "Make orders_cancel refuse when the customer has several open orders and hasn't confirmed one, and add customers with two orders to the evals. A line in the prompt only hopes that the model behaves. Code that refuses holds.",
          points: ["Look for a cause you can remove", "Code refuses until the customer confirms which order", "Add the missing case to the evals"],
          options: [
            { t: "Tell the agent in its prompt to be careful to pick the right order", ok: false, why: "This is where you land if you stop at the first why. It hopes and does not enforce." },
            { t: "Move to a stronger model, which would notice that there was a choice to make here", ok: false, why: "Nothing in the results said there was a choice. That cause would still be there." },
            { t: "Refund the customer and close the ticket", ok: false, why: "That helps one person. The cause stays, so it will happen again." },
            { t: "Make the cancel tool refuse until the customer confirms which order", ok: true, why: "Code enforces it. Then add customers with two orders to the evals." },
          ],
        },
      ],
    },
    "release-the-whole-bundle": {
      attempt: "Someone improves the wording of one tool description. How should that change reach users?",
      attemptOptions: [
        { t: "Straight away, because no code changed", ok: false, why: "The wording can change what the agent does. In the example, it stopped using that tool." },
        { t: "Straight away, if a second person has read the new wording", ok: false, why: "Reading it won't show how the model reacts. It needs the evals and a version too." },
        { t: "As a new release, with a review and evals", ok: true, why: "Change any one part and you have a different agent, so every change goes through the same door." },
        { t: "Saved up and shipped with the next change to the code, since wording alone is too small to release", ok: false, why: "Small wording changes can have large effects. Give it its own version and run the evals." },
      ],
      recall: [
        {
          id: "ag.prod.bundle-rules",
          q: "Which of these follow from giving the whole agent one version number? (select all that apply)",
          a: "Model, prompt, tools, settings, index and code are released together. Every change goes through the same door, the model is named exactly, and going back means pointing at the previous id.",
          points: ["Every change makes a release", "Use the exact, dated model name", "Rolling back is one step"],
          options: [
            { t: "An admin page that edits prompts must create a release too", ok: true },
            { t: "Use the model name that means \"the latest\", so you get fixes early", ok: false, why: "Use the dated name. A new model should arrive on a day you choose, after your evals." },
            { t: "Rolling back means pointing at the previous id", ok: true },
            { t: "The search index is data, so it stays outside the version", ok: false, why: "A changed index can change the answers, so it is part of the bundle." },
          ],
        },
        {
          id: "ag.prod.runs-in-flight",
          q: "You release a new version while some agent runs are an hour in. What should happen to those runs?",
          a: "Let them finish on the version they started with, and send only new runs to the new version. A run in progress holds messages and tool results shaped by the old version.",
          points: ["Old runs finish on the old version", "Only new runs get the new version", "Their messages were shaped by the old version"],
          options: [
            { t: "They finish on the version they started with", ok: true },
            { t: "They switch to the new version at their next step", ok: false, why: "They hold messages and tool results shaped by the old version." },
            { t: "They stop and start again on the new version, so that everyone is on the same one", ok: false, why: "That throws away up to an hour of work and could repeat its actions." },
            { t: "They block the release until done", ok: false, why: "You don't need to wait. Both versions can run while old runs finish." },
          ],
        },
      ],
    },
    "let-a-few-users-go-first": {
      attempt: "You send a new version to 5% of traffic. How do you tell whether it is worse?",
      attemptOptions: [
        { t: "Watch the total failure rate for a jump", ok: false, why: "The other 95% drowns it out. The total can look like an ordinary day." },
        { t: "Compare its failure rate with last month's average for the old version", ok: false, why: "Other things change from month to month. Compare over the same hours." },
        { t: "Wait to see whether users complain", ok: false, why: "Few people report problems, and those who do aren't typical." },
        { t: "Compare it with the old version over the same hours", ok: true, why: "Side by side, a difference that hides in the total becomes visible." },
      ],
      recall: [
        {
          id: "ag.prod.canary-power",
          q: "At 500 runs a day, how does the canary's share change what you learn about a rise in failures from 10% to 15%? (select all that apply)",
          a: "At 5% it takes about two weeks to be reasonably sure. At 20% it takes about four days. The extra failures by then are about the same, roughly 17 and 20, because the evidence is made of failures.",
          points: ["5%: about two weeks", "20%: about four days", "About the same number of extra failures"],
          options: [
            { t: "At 5%, it takes about two weeks to be reasonably sure", ok: true },
            { t: "At 20%, you know sooner but cause about four times the extra failures", ok: false, why: "It is about 20 against about 17. You need roughly that many failures before you can tell." },
            { t: "At 20%, it takes about four days", ok: true },
            { t: "The share doesn't matter, only the number of days", ok: false, why: "What matters is how many runs the new version gets. A larger share collects them sooner." },
          ],
        },
        {
          id: "ag.prod.canary-use",
          q: "Which job is a 5% canary good at?",
          a: "Catching bad releases quickly and cheaply. A version that fails 40% of runs shows up within a day. Whether a prompt is two points better is a job for evals or a long A/B test.",
          points: ["Catches bad releases fast", "Few people are hurt", "Can't settle small differences"],
          options: [
            { t: "Showing that a new prompt is two points better", ok: false, why: "That difference is too small for it. Use evals or a long A/B test." },
            { t: "Catching a badly broken release while few people have it", ok: true },
            { t: "Finding out how it handles rare kinds of request", ok: false, why: "A small canary sees few rare requests. A larger one has a better chance." },
            { t: "Comparing three new prompts at the same time, each on its own small slice of the traffic", ok: false, why: "Run one canary at a time, or you won't know which change caused what." },
          ],
        },
      ],
    },
    "a-few-numbers-worth-watching": {
      attempt: "Agent A costs $0.10 a run and solves 50% of tasks. Agent B costs $0.15 a run and solves 90%. Which is cheaper?",
      attemptOptions: [
        { t: "B, because each solved task costs less", ok: true, why: "A costs $0.20 per solved task and B about $0.17. A's failures also land on a person." },
        { t: "A, because each run costs less", ok: false, why: "Half of A's runs solve nothing, and you still pay for them." },
        { t: "They cost the same once you count the failed runs along with the ones that worked", ok: false, why: "Counting failures gives $0.20 for A and about $0.17 for B." },
        { t: "A, as long as its failures are retried", ok: false, why: "A retry costs another run. That is why A comes to about $0.20 per solved task." },
      ],
      recall: [
        {
          id: "ag.prod.averages",
          q: "90 runs take 10 seconds and 10 runs take 200. The average is 29 seconds. What is wrong with reporting it?",
          a: "Nobody waited 29 seconds. Most waited 10 and a few waited 200. An average hides the slow tail, so look at percentiles such as the median and p95.",
          points: ["Nobody had that wait", "It hides the slow runs", "Use percentiles"],
          options: [
            { t: "It is too high, because the slow runs should be left out as errors", ok: false, why: "Real users had those waits. The slow runs are the ones you need to see." },
            { t: "It needs more runs to be accurate", ok: false, why: "The sum is right. More runs of the same mix would give the same misleading number." },
            { t: "It describes a wait that nobody had, and hides the slow runs", ok: true },
            { t: "It should be the median, which would show how long the slowest users had to wait", ok: false, why: "The median is the run in the middle, 10 seconds here. It doesn't show the slow runs either." },
          ],
        },
        {
          id: "ag.prod.signals",
          q: "Which of these are sound ways to watch an agent? (select all that apply)",
          a: "Judge success by an outcome you can check. Split each number by release and by kind of task, because a total can stand still while one kind falls apart. Handovers that suddenly drop may mean the agent stopped asking. Alert only when somebody must act, and enforce hard caps in code.",
          points: ["An outcome you can check", "Split by release and by kind of task", "A sudden drop in handovers can be bad", "Alerts only when somebody must act, and hard caps in code"],
          options: [
            { t: "Split each number by release and by kind of task", ok: true },
            { t: "Treat a sudden drop in handovers to people as good news", ok: false, why: "It may mean the agent stopped asking when it should." },
            { t: "Alert on every number that moves, so nothing is missed", ok: false, why: "An alert should mean somebody must act. The rest belongs in a weekly review." },
            { t: "Set a spending cap per run and per day, enforced in code", ok: true },
            { t: "Judge success by an outcome you can check, such as tests passing", ok: true },
          ],
        },
      ],
    },
    "survive-a-bad-day": {
      attempt: "A search service is overloaded and calls are failing. Your code tries every call up to three times. What does that do?",
      attemptOptions: [
        { t: "Most calls get through, so the service recovers sooner", ok: false, why: "Retries help with a brief fault. When a service is overloaded, they help keep it overloaded." },
        { t: "It can send up to three times the traffic", ok: true, why: "The extra load arrives at the service's worst moment." },
        { t: "Little, since a failed call costs the service almost nothing", ok: false, why: "Each attempt is more traffic for a service that already has too much." },
        { t: "It only slows down your own users, who wait longer while each of the calls is tried again", ok: false, why: "They do wait longer, but the service is hurt too, and so is everyone who uses it." },
      ],
      recall: [
        {
          id: "ag.prod.retry-limits",
          q: "Which of these keep retries from making an overload worse? (select all that apply)",
          a: "Allow at most three attempts for one request, and keep retries to no more than 10% of all traffic. The second limit does most of the work: about 1.1 times the load instead of about 3. Retry in one place, because layers multiply.",
          points: ["At most three attempts for one request", "Retries at most 10% of traffic", "Retry in one place", "Count the library's own attempts"],
          options: [
            { t: "Hold retries to 10% of all traffic", ok: true, why: "This does most of the work. The worst case falls from about 3 times the load to about 1.1." },
            { t: "Retry at every layer, so that no fault gets through", ok: false, why: "Layers multiply. Three attempts in your code and three in the library make nine calls." },
            { t: "Count the attempts your client library already makes", ok: true },
            { t: "Treat a 529 like a 429: wait, then send it again", ok: false, why: "A 429 is your own limit, so waiting fixes it. A 529 means the whole service is overloaded, so use your fallback." },
          ],
        },
        {
          id: "ag.prod.fallback-writes",
          q: "The tool that issues refunds is down in the middle of a run. What should the agent do?",
          a: "Stop, save the request and hand it to a person. For reading, a weaker answer beats none. For refunds and deletions, doing nothing beats doing it wrong.",
          points: ["Stop", "Save the request for a person", "For changes, nothing beats wrong"],
          options: [
            { t: "Keep trying until the refund goes through", ok: false, why: "That adds load to a broken service and keeps the user waiting with no deadline." },
            { t: "Issue the refund some other way, such as by writing straight to the payments database", ok: false, why: "For actions that change things, doing nothing beats doing it wrong." },
            { t: "Switch to the second model and try again", ok: false, why: "That is the fallback for a broken model. Here the tool is what's broken." },
            { t: "Tell the user it's done and fix it later", ok: false, why: "It isn't done. Say what happened and hand the request over." },
            { t: "Stop, save the request and pass it to a person", ok: true },
          ],
        },
      ],
    },
    "show-people-what-is-happening": {
      attempt: "Your agent takes about 40 seconds. What should people see while they wait?",
      attemptOptions: [
        { t: "A spinner until the answer is ready", ok: false, why: "After about 10 seconds attention goes elsewhere. People reload, and then two agents are running." },
        { t: "A progress bar that shows the percentage done", ok: false, why: "The agent doesn't know how many steps are left, so the number would be made up." },
        { t: "A short line for each step it really takes", ok: true, why: "\"Looking up your orders\" is true and useful, because it comes from a tool call that happened." },
        { t: "Friendly lines such as \"Thinking hard…\" that change every few seconds to show that it's alive", ok: false, why: "Made-up lines soon teach people to ignore them. Show steps that really happened." },
      ],
      recall: [
        {
          id: "ag.prod.hold-answer",
          q: "A policy filter runs on the finished answer. What should you stream?",
          a: "Stream the progress and hold the answer until it has passed the filter. Text on the screen can't be taken back, so streaming the answer would show people the version before the check.",
          points: ["Stream the progress", "Hold the answer until it passes", "Shown text can't be taken back"],
          options: [
            { t: "The progress only, until the answer has passed", ok: true },
            { t: "The answer as it's written, and remove it if the filter fails", ok: false, why: "People may already have read it. Text on the screen can't be taken back." },
            { t: "The answer, with a note above it saying that it has not been checked yet", ok: false, why: "The note doesn't stop a harmful line from being read." },
            { t: "Nothing until the filter is done", ok: false, why: "You can still show real progress. A silent wait looks broken." },
          ],
        },
        {
          id: "ag.prod.step-in",
          q: "Which of these let people step in properly? (select all that apply)",
          a: "Stop ends the work itself and says what was already done. The run carries on after the tab closes. Questions come in the first few seconds. Every answer has a simple way to say it was wrong, tied to its trace.",
          points: ["Stop ends the work and says what was done", "Runs carry on after the tab closes", "Ask early", "Reports are tied to the trace"],
          options: [
            { t: "Stop hides the output while the run finishes in the background", ok: false, why: "Stop must stop the work, then say what was already done." },
            { t: "After a stop, say what was already done, such as one of three emails sent", ok: true },
            { t: "Closing the tab ends the run, since nobody is watching", ok: false, why: "Leaving is normal. The run should carry on, and its result should be there later." },
            { t: "Ask any question in the first few seconds, not after minutes of work", ok: true },
            { t: "Tie each \"this was wrong\" report to the trace of that answer", ok: true },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
