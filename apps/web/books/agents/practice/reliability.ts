import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "errors-compound": {
      attempt: "Each step of an agent succeeds 95% of the time, independently. Roughly how often does a 20-step task finish cleanly?",
      attemptOptions: [
        { t: "About 95%, since each step on its own is that reliable", ok: false, why: "Every step must succeed, so the rate is 0.95 to the 20th, not 0.95." },
        { t: "About 36%: a little better than one run in three", ok: true, why: "0.95 multiplied by itself 20 times is about 0.36." },
        { t: "About 60%, as for a 10-step task", ok: false, why: "About 60% is the 10-step figure; doubling the steps multiplies by 0.6 again, giving about 36%." },
        { t: "About 0%: 100 minus 20 steps times 5 points", ok: false, why: "Failure rates don't add like that; success probabilities multiply, giving about 36%." },
      ],
      recall: [
        {
          id: "ag.rel.p-to-n",
          q: "If each step succeeds with probability p and steps fail independently, what is the success rate of an n-step task, and what does it give at 95% per step?",
          a: "p to the power n. At 95% per step a 10-step task succeeds about 60% of the time and a 100-step task about 0.6% of the time.",
          points: ["p to the power n", "10 steps at 95%: about 60%", "100 steps at 95%: about 0.6%"],
          options: [
            { t: "p to the n; at 95%, about 60% for 10 steps and about 0.6% for 100 steps", ok: true },
            { t: "p to the n; at 95%, about 60% for 10 steps and about 6% for 100 steps", ok: false, why: "0.95 to the 100th is about 0.6%, not 6%: ten times more steps than 10 means raising 60% to the 10th." },
            { t: "p to the n; at 95%, about 36% for 10 steps and about 0.6% for 100 steps", ok: false, why: "About 36% is the 20-step figure; 0.95 to the 10th is about 60%." },
            { t: "p minus n times (1 - p); at 95%, about 50% for 10 steps and 0% for 100", ok: false, why: "Failure doesn't subtract linearly; success multiplies to p to the n." },
          ],
        },
        {
          id: "ag.rel.horizon-gain",
          q: "At 95% per step, the longest task that still succeeds half the time is about 13 steps. What happens to that length at 99% and 99.9% per step?",
          a: "It moves out to about 68 steps at 99%, and to several hundred at 99.9%. Small gains in step reliability buy large gains in task length.",
          points: ["About 68 steps at 99%", "Several hundred at 99.9%", "Small step gains, large length gains"],
          options: [
            { t: "About 14 and 15 steps: a few points of reliability barely matter", ok: false, why: "Because success is raised to the power n, small gains per step move the horizon a long way." },
            { t: "About 26 and 39 steps: it grows in step with the reliability gain", ok: false, why: "It grows much faster than that: about 68 at 99% and several hundred at 99.9%." },
            { t: "About 68 steps, then several hundred", ok: true },
            { t: "Unlimited: at 99% errors are rare enough to ignore", ok: false, why: "Any rate below 100% still compounds; 99% gives about 68 steps at 50% success." },
          ],
        },
        {
          id: "ag.rel.model-limits",
          q: "In which ways is the p-to-the-n model wrong about real agents? (select all that apply)",
          a: "Errors are often correlated: a model that misunderstood the task on step 2 misunderstands it on step 12 too, so failures cluster. And agents can recover: an observation can reveal a mistake that a later step fixes, so a failed step need not sink the task.",
          points: ["Errors are correlated and cluster", "Agents can recover from failed steps", "Recovery is the part you can engineer"],
          options: [
            { t: "Errors are correlated, so some tasks are nearly hopeless and others easy", ok: true },
            { t: "Errors cancel out, so long tasks average back to the per-step rate", ok: false, why: "Errors don't cancel; without recovery, one failed step sinks the task." },
            { t: "Agents can notice a mistake in an observation and fix it on a later step", ok: true },
            { t: "Later steps are always more reliable because the model has more context", ok: false, why: "More context doesn't guarantee more reliable steps; the model's limits are correlation and recovery." },
          ],
        },
      ],
    },
    "verification-bends-the-curve": {
      attempt: "Your agent edits code. Which check gives you the most trustworthy signal that a step worked?",
      attemptOptions: [
        { t: "The test suite passes after the change", ok: true, why: "Ground truth from the environment is cheap, objective and hard to fool." },
        { t: "A second model reviews the diff and approves it", ok: false, why: "Flexible, but it can share the first model's blind spots and costs another call." },
        { t: "The agent states that it has verified the change", ok: false, why: "The model's own say-so is worth almost nothing on its own." },
        { t: "The output parses as a valid diff", ok: false, why: "A schema check confirms shape, not that the code now works." },
      ],
      recall: [
        {
          id: "ag.rel.checker-rank",
          q: "Which ranks checkers from strongest to weakest?",
          a: "Ground truth from the environment (tests, compilation, the resulting database state), then schema and rule checks, then a second model reviewing the work, then the model's own say-so.",
          points: ["Environment ground truth first", "Schema and rule checks", "Second-model review", "Self-report last"],
          options: [
            { t: "Second-model review, ground truth, schema checks, self-report", ok: false, why: "A reviewer model can share the first model's blind spots; environment ground truth is strongest." },
            { t: "Ground truth, schema checks, second-model review, self-report", ok: true },
            { t: "Schema checks, ground truth, self-report, second-model review", ok: false, why: "Ground truth beats a schema check, and self-report is weakest of all." },
            { t: "Ground truth, second-model review, self-report, schema checks", ok: false, why: "Schema and rule checks are objective, so they rank above a reviewer model and self-report." },
          ],
        },
        {
          id: "ag.rel.why-checks",
          q: "Why does a checker raise the whole task's success rate so much? (select all that apply)",
          a: "A caught failure becomes a retry instead of a broken task, which raises the effective per-step reliability. Because that rate is raised to the power n, the whole curve lifts. A step that can be checked is a step that can be retried.",
          points: ["Caught failures become retries", "Effective per-step reliability rises", "That rate is raised to the power n"],
          options: [
            { t: "A caught failure becomes a retry instead of a broken task", ok: true },
            { t: "Raising per-step reliability lifts the task rate multiplicatively, through the power n", ok: true },
            { t: "It removes the need for a turn cap", ok: false, why: "Retries still need limits; a checker only turns failures into retries." },
            { t: "It shortens the task, so there are fewer steps to fail", ok: false, why: "A checker doesn't remove steps; it lets failed steps be redone." },
          ],
        },
        {
          id: "ag.rel.reviewer-caution",
          q: "You add a second model as a reviewer. What should you tell it, and why?",
          a: "Tell it to skip style and focus on real defects. A model asked to find problems will find some whether or not they matter, and a checker that fires on non-problems causes retries that make things worse.",
          points: ["Skip style, focus on real defects", "Reviewers always find something", "False alarms cause harmful retries"],
          options: [
            { t: "Be as thorough as possible, flagging style too, since more feedback is better", ok: false, why: "A checker that fires on non-problems triggers retries that make the work worse." },
            { t: "Approve unless it is sure, so the agent isn't slowed down", ok: false, why: "That makes the reviewer close to the model's own say-so, which is worth little." },
            { t: "Skip style and flag real defects only; false alarms cause harmful retries", ok: true },
            { t: "Use exactly the same prompt as the agent, so that the two of them agree on the goal", ok: false, why: "Sharing the agent's framing adds to the shared blind spots; the issue is what it flags." },
          ],
        },
      ],
    },
    "retries-that-help-retries-that-hurt": {
      attempt: "A tool call to send a customer an email times out. Should the harness retry it automatically?",
      attemptOptions: [
        { t: "Yes, with backoff: timeouts are transient", ok: false, why: "A timeout doesn't mean it didn't land; a blind retry may send the email twice." },
        { t: "Only if it has an idempotency key or you check the first one didn't land", ok: true, why: "Side-effecting tools must not repeat their effect on retry." },
        { t: "No, hand it back to the model to rewrite the email and then try sending again", ok: false, why: "A rewritten email is still a second email if the first one went out." },
        { t: "Yes, as long as it is capped at two retries", ok: false, why: "A cap limits how many duplicates you send, not whether you send one." },
      ],
      recall: [
        {
          id: "ag.rel.retry-helps",
          q: "When does a retry help? (select all that apply)",
          a: "When the failure was transient (a timeout, a rate limit), when the error was informative so the model now has what it needs, or when sampling again gives a genuinely different attempt.",
          points: ["Transient faults: retry in the harness with backoff", "Informative errors", "Varied output from resampling"],
          options: [
            { t: "A tool needs retries on 30% of its calls", ok: false, why: "That means the tool is broken; retries just hide it. Fix the tool." },
            { t: "The failure was a rate limit or a flaky network call", ok: true },
            { t: "The error named the right column, so the model can fix its query", ok: true },
            { t: "Sampling again gives a genuinely different attempt to pick from", ok: true },
            { t: "The model misunderstood the task, so asking again in the same context will clear it up", ok: false, why: "Same input tends to give the same misunderstanding; clear the context and write a better prompt." },
          ],
        },
        {
          id: "ag.rel.two-corrections",
          q: "You've corrected an agent twice and it keeps making the same mistake. What's the better next move?",
          a: "Clear the context and write a better prompt rather than trying a third correction. The same context tends to reproduce the same misunderstanding.",
          points: ["Stop after two failed corrections", "Clear the context", "Write a better prompt"],
          options: [
            { t: "Clear the context and start again with a better prompt", ok: true },
            { t: "Correct it a third time, more firmly", ok: false, why: "Same context, same misunderstanding; more pressure rarely changes it." },
            { t: "Raise the turn cap so it has room to work it out", ok: false, why: "More turns in a context that holds the misunderstanding usually repeat it." },
            { t: "Switch to retrying the tool calls in the harness instead", ok: false, why: "Harness retries are for transient faults, not a model that misread the task." },
          ],
        },
      ],
    },
    "pass-k-and-pass-k": {
      attempt: "An agent succeeds on 70% of tries, independently. You run the same task 8 times. Which statements are true? (select all that apply)",
      attemptOptions: [
        { t: "The chance at least one of the 8 succeeds is essentially 100%", ok: true, why: "1 minus 0.3 to the 8th is almost 1." },
        { t: "The chance all 8 succeed is about 42%", ok: false, why: "About 42% is all three of three tries at 75%; all 8 of 8 at 70% is 0.7 to the 8th, under 6%." },
        { t: "The chance all 8 succeed is under 6%", ok: true, why: "0.7 to the 8th is under 0.06." },
        { t: "Both are about 70%, since each try is 70%", ok: false, why: "They pull apart as k grows: one goes toward 100%, the other toward 0." },
      ],
      recall: [
        {
          id: "ag.rel.passk-defs",
          q: "What do pass@k and pass^k measure?",
          a: "pass@k: of k runs of a task, did at least one succeed? pass^k: did every one of the k runs succeed? With one success rate p and independent tries, pass@k is 1 minus (1 - p) to the k, and pass^k is p to the k.",
          points: ["pass@k: at least one of k succeeds", "pass^k: all k succeed", "1 - (1-p)^k vs p^k"],
          options: [
            { t: "pass@k: all k runs succeed; pass^k: at least one succeeds", ok: false, why: "That is reversed: pass@k is at least one, pass^k is every one." },
            { t: "pass@k: the average success over k runs; pass^k: the best of k runs", ok: false, why: "pass@k is whether at least one succeeded; pass^k is whether all did." },
            { t: "pass@k: success at attempt number k; pass^k: success after k retries", ok: false, why: "Both run the task k separate times; they differ in needing one success or all." },
            { t: "pass@k: at least one of k runs succeeds; pass^k: all k succeed", ok: true },
          ],
        },
        {
          id: "ag.rel.passk-which",
          q: "Which situations call for pass^k rather than pass@k? (select all that apply)",
          a: "pass^k fits when the agent runs unsupervised many times and every failure reaches someone, like a support agent answering a thousand customers. pass@k fits when a human or a checker picks the winner, like keeping the one of five patches that passes tests.",
          points: ["Unsupervised, repeated runs: pass^k", "Every failure reaches a customer", "A picker or checker: pass@k"],
          options: [
            { t: "A support agent answering the same kind of question for a thousand customers", ok: true },
            { t: "An agent running unsupervised on a repeated nightly job", ok: true },
            { t: "A researcher sampling several drafts and choosing the best by hand", ok: false, why: "A human picks the winner, so pass@k is the right measure." },
            { t: "A developer generating five patches and keeping the one that passes tests", ok: false, why: "A checker picks the winner, so only one success is needed: that is pass@k." },
          ],
        },
        {
          id: "ag.rel.taubench-gap",
          q: "τ-bench's retail domain had gpt-4o with function calling at 61.2 on pass^1. What did the paper report for retail pass^8 across the agents it tested?",
          a: "Across the agents it tested, retail pass^8 fell below 25%. An agent that looks usable in a single run can be unreliable when the same job repeats.",
          points: ["pass^8 fell below 25%", "Single-run scores overstate repeated reliability"],
          options: [
            { t: "It fell below 25%", ok: true },
            { t: "It stayed near 61, since the same agent ran each time", ok: false, why: "Needing all 8 runs to succeed drags the rate down; it fell below 25%." },
            { t: "It rose, since at least one of eight runs usually succeeds", ok: false, why: "That describes pass@8; pass^8 needs every run to succeed." },
            { t: "It fell to about 30.6, half of pass^1", ok: false, why: "It fell below 25%; the drop isn't a simple halving." },
          ],
        },
      ],
    },
    "failures-that-look-like-success": {
      attempt: "Which kind of agent failure does the most damage?",
      attemptOptions: [
        { t: "A crash that ends the run partway through with an unhandled exception", ok: false, why: "A crash is loud: it ends the run and shows up in your error rate." },
        { t: "A run that hits its turn cap", ok: false, why: "A capped run returns a clear \"gave up\", which you can alert on." },
        { t: "A tool that times out repeatedly", ok: false, why: "Timeouts are visible and can be retried or escalated." },
        { t: "A confident, plausible result that is wrong", ok: true, why: "Nothing flags it, so it is acted on as if it were right." },
      ],
      recall: [
        {
          id: "ag.rel.silent-why",
          q: "Why do agents produce confident wrong results such as placing 40 of 50 people and reporting done?",
          a: "The loop ends when the model decides it is done, and nothing in the basic loop compares the result with the goal. The final message summarises what the model believes it did, and models are fluent at summaries that sound complete.",
          points: ["The model decides when it is done", "Nothing compares the result with the goal", "Fluent summaries sound complete"],
          options: [
            { t: "The model is deliberately hiding its failures", ok: false, why: "It isn't hiding anything; it believes its summary, and nothing checks it against the goal." },
            { t: "Nothing in the loop checks the result against the goal", ok: true },
            { t: "The task was too long, so earlier instructions fell out of its context window", ok: false, why: "These failures happen on short tasks too; the gap is that nothing checks the result." },
            { t: "The tools returned wrong data", ok: false, why: "The tools can be fine; the model reports a partial result as complete." },
          ],
        },
        {
          id: "ag.rel.silent-defences",
          q: "Which defences catch failures that look like success? (select all that apply)",
          a: "Check the constraint, not the claim (count the people, sum the budget, run the tests); make the goal a machine-readable list of outcomes with pass/fail fields; grade the end state, not the transcript; and make honest partial results a first-class answer.",
          points: ["Check the constraint, not the claim", "Machine-readable goal list", "Grade the end state", "Honest partial results"],
          options: [
            { t: "Treat \"did 40 of 50\" as a failure so the agent learns to finish", ok: false, why: "That tempts the model to hide shortfalls; partial results should be a first-class answer." },
            { t: "Sum the plan's costs against the $5,000 budget instead of trusting the summary", ok: true },
            { t: "Keep a feature list where every item starts failing and the agent can only flip a pass field", ok: true },
            { t: "Compare the final database with the goal state, whatever the agent said", ok: true },
            { t: "Ask the agent at the end whether it is sure it finished", ok: false, why: "That is still the model's own claim; check the state of the world instead." },
          ],
        },
      ],
    },
    "task-length-and-the-horizon": {
      attempt: "A model's measured \"50% time horizon\" is 50 minutes. What does that tell you?",
      attemptOptions: [
        { t: "It succeeds half the time on tasks taking a human about 50 minutes", ok: true, why: "That is the definition: the human task length at which the model succeeds half the time." },
        { t: "It can run on its own for about 50 minutes before it needs help from a human", ok: false, why: "The horizon is about task difficulty measured in human time, not how long the model runs." },
        { t: "It reliably completes tasks up to 50 minutes long", ok: false, why: "50% success is far below what most products need; the reliable length is much shorter." },
        { t: "It completes any task 50% faster than a human would", ok: false, why: "It measures success rate against human task length, not speed." },
      ],
      recall: [
        {
          id: "ag.rel.horizon-def",
          q: "How is METR's 50% time horizon defined?",
          a: "For each model, METR fits success probability against how long the task typically takes a human. The 50% time horizon is the human task length at which the model succeeds half the time.",
          points: ["Success fitted against human task time", "The length where success is 50%"],
          options: [
            { t: "The longest the model can keep running before its context window fills up", ok: false, why: "It is measured in human task time, not the model's run time or context." },
            { t: "The human task length at which the model succeeds half the time", ok: true },
            { t: "The time the model takes to finish half of a benchmark", ok: false, why: "It is a task length in human minutes, at which success is 50%." },
            { t: "How long a human takes to check half of the model's work", ok: false, why: "It measures how long the task takes a human to do, not to review." },
          ],
        },
        {
          id: "ag.rel.horizon-design",
          q: "Which conclusions for design follow from the horizon measurements? (select all that apply)",
          a: "The horizon is an average at 50% success, far below most product needs, so read it as a direction: attemptable task length is growing, but the reliable length is much shorter. Break long jobs into chunks that fit well inside what the model does reliably, with a check at each boundary.",
          points: ["50% is far below product needs", "Read it as a direction, not a spec", "Split long jobs into checked chunks"],
          options: [
            { t: "The reliable task length is much shorter than the 50% horizon", ok: true },
            { t: "A task shorter than the horizon can run unchecked", ok: false, why: "At the horizon it fails half the time; shorter tasks still need checks." },
            { t: "A five-hour job split into twenty checked chunks is a different reliability problem from one run", ok: true },
            { t: "Since horizons double roughly every seven months, design for the horizon you expect next year", ok: false, why: "Read the trend as a direction; design for what the model does reliably now." },
          ],
        },
      ],
    },
    "a-reliability-checklist": {
      attempt: "Before an agent runs with no human watching, which should be in place? (select all that apply)",
      attemptOptions: [
        { t: "A check the harness runs before it accepts \"done\"", ok: true, why: "The model's say-so isn't enough; the strongest check should gate the finish." },
        { t: "Idempotent side-effecting tools before any retry is allowed", ok: true, why: "Otherwise a retry can charge or send twice." },
        { t: "A longer system prompt covering every edge case", ok: false, why: "Prompts are requests; the checklist is about checks, caps, idempotency and measurement." },
        { t: "Alerts on runs that hit their turn cap", ok: true, why: "Capped runs are failures you want to see." },
        { t: "A high single-run success rate on the eval set", ok: false, why: "Unsupervised agents live in pass^k; a high single-run rate can hide poor consistency." },
      ],
      recall: [
        {
          id: "ag.rel.checklist-measure",
          q: "Which belong under \"measure the right thing\" for an unsupervised agent? (select all that apply)",
          a: "Track pass^k, not just single-run success; grade end states, not transcripts; and keep a set of real tasks that failed before and rerun it on every change.",
          points: ["Track pass^k", "Grade end states", "Rerun past failures on every change"],
          options: [
            { t: "Grade the agent's final summary of what it did", ok: false, why: "The summary is a claim; grade the state of the world." },
            { t: "Track pass^k, not only single-run success", ok: true },
            { t: "Grade the end state rather than the transcript", ok: true },
            { t: "Rerun a set of previously failed real tasks on every change", ok: true },
            { t: "Track pass@k, since it shows the agent's best performance", ok: false, why: "Unsupervised runs need every attempt to succeed, so pass^k is the measure." },
          ],
        },
        {
          id: "ag.rel.checklist-prod",
          q: "Which production habits does the checklist call for? (select all that apply)",
          a: "Log every run's turns, tool calls, cost and outcome; alert on runs hitting their turn cap, tools with rising error rates and outputs failing validation; and read failed transcripts every week.",
          points: ["Log turns, tool calls, cost and outcome", "Alert on caps, error rates, validation failures", "Read failed transcripts weekly"],
          options: [
            { t: "Log every run's turns, tool calls, cost and outcome", ok: true },
            { t: "Retry any run that hits its turn cap automatically, without alerting", ok: false, why: "Hitting a cap is a signal to alert on and escalate, not to hide." },
            { t: "Alert on tools whose error rates are rising", ok: true },
            { t: "Read failed transcripts every week", ok: true },
            { t: "Only log runs that crash, to keep storage down", ok: false, why: "The worst failures look like success; you need every run's record." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
