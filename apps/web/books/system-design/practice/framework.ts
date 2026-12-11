import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "step-1-understand-the-problem-and-set-scope-3-10": {
      attempt: "You are asked to \"design a news feed\" and nothing more. Which should you pin down before drawing anything? (select all that apply)",
      attemptOptions: [
        { t: "Which features are in scope and which are out", ok: true, why: "Without this you may design something nobody asked for." },
        { t: "How many users there are now and later, and the read/write mix", ok: true, why: "Scale decides which designs are even workable." },
        { t: "Targets for latency, consistency and availability", ok: true, why: "These non-functional needs drive most of the tradeoffs." },
        { t: "Which database you will use", ok: false, why: "The technology should follow the requirements, not come before them." },
        { t: "Which programming language the services will use", ok: false, why: "That rarely changes the architecture and can be decided later." },
      ],
      recall: [
        {
          id: "fw.scope-questions",
          q: "Which of these should you pin down before designing? (select all that apply)",
          a: "Which features are in and out, who uses it and how many (now and later), the scale (read/write mix, data size, peak traffic), which existing systems you can reuse, and non-functional needs like latency, consistency, availability, cost and compliance. Write these down as functional and non-functional requirements that everything later is judged against.",
          points: ["Features in and out", "Users and scale now and later", "Existing systems to reuse", "Non-functional needs; write them as a requirements list"],
          options: [
            { t: "Which features are in scope and which are explicitly out", ok: true },
            { t: "Who the users are, how many there are now and later, and the read/write mix", ok: true },
            { t: "Existing systems you can reuse instead of building", ok: true },
            { t: "Non-functional needs such as latency, consistency, availability and cost, written down as requirements", ok: true },
            { t: "Which database and framework you will use, so the rest of the design can follow", ok: false, why: "Technology is chosen to fit the requirements, so picking it first gets the order backwards." },
          ],
        },
        {
          id: "fw.why-scope",
          q: "Why is clarifying requirements the step that matters most?",
          a: "Problems are left vague on purpose, and designs fail much more often from solving the wrong problem than from choosing the wrong technology. Explicit requirements give you a yardstick to justify every later choice and tradeoff.",
          points: ["Problems are underspecified on purpose", "Wrong problem is the common failure", "Requirements are the yardstick for later decisions"],
          options: [
            { t: "Designs fail far more from solving the wrong problem than from picking the wrong tech, and requirements become the yardstick for later choices", ok: true, why: "The problem is usually left vague on purpose, so asking is part of the job." },
            { t: "It shows the reviewer you are cautious, which matters more than the design itself", ok: false, why: "The point is getting the right problem, not appearing careful." },
            { t: "Requirements fix the scope permanently, so nothing can change after this step", ok: false, why: "Requirements guide later choices, but they are revisited as you learn more." },
            { t: "It lets you pick the technology stack early and avoid debating it later", ok: false, why: "Requirements come before technology; they are what justify the stack." },
          ],
        },
      ],
    },
    "step-2-high-level-design-and-get-buy-in-10-15-mi": {
      attempt: "Requirements are agreed. What should go on the whiteboard first?",
      attemptOptions: [
        { t: "The main boxes and APIs, a use case traced through them, and a rough load check", ok: true, why: "This shows the whole shape and that it can carry the load before any detail." },
        { t: "A detailed schema and indexes for every table", ok: false, why: "That depth belongs in the deep dive, and only for the parts that matter." },
        { t: "The hardest component, worked out in full", ok: false, why: "Going deep before the shape is agreed risks polishing the wrong design." },
        { t: "A polished final design, presented without interruptions", ok: false, why: "Asking for feedback as you go catches misunderstandings while they're cheap." },
      ],
      recall: [
        {
          id: "fw.high-level",
          q: "Which belong in a good high-level design pass? (select all that apply)",
          a: "The main boxes (clients, load balancer, services, cache, database, queue, CDN, blob store), the APIs with inputs and outputs, a data model where it matters, one or two use cases walked end to end, and a quick estimate that the boxes can handle the load.",
          points: ["Boxes and how they connect", "APIs and data model", "Walk a concrete use case end to end", "Back-of-the-envelope sanity check"],
          options: [
            { t: "The main components and how they connect", ok: true },
            { t: "The APIs with their inputs and outputs, plus a data model where it matters", ok: true },
            { t: "One or two concrete use cases traced end to end through the boxes", ok: true },
            { t: "A quick estimate that the components can carry the expected load", ok: true },
            { t: "Detailed schemas and index choices for every table", ok: false, why: "That level of detail belongs in the deep dive, and only for the parts that matter." },
            { t: "A full failure-mode analysis of every component", ok: false, why: "Failure modes come in the deep dive and wrap-up, once the shape is agreed." },
          ],
        },
        {
          id: "fw.buy-in",
          q: "Why should you seek buy-in during the high-level design rather than presenting a finished answer?",
          a: "Treating the other person as a teammate surfaces disagreements and missed requirements early, while changes are cheap. Proposing, asking for feedback and adjusting keeps you building the design they actually need.",
          points: ["Catch misunderstandings early", "Changes are cheap at this stage", "Collaborate: propose, ask, adjust"],
          options: [
            { t: "It surfaces disagreements and missed requirements early, while changes are still cheap", ok: true, why: "Propose, ask, adjust keeps you building what they actually need." },
            { t: "It shifts responsibility for the design onto the reviewer", ok: false, why: "You still own the design; collaboration is about catching mistakes early, not handing off blame." },
            { t: "A finished answer looks overconfident even when it is correct", ok: false, why: "The cost isn't appearance; it is rework when a misunderstanding surfaces late." },
            { t: "It lets you skip the requirements step, since feedback will cover gaps", ok: false, why: "Buy-in complements clear requirements; it doesn't replace them." },
          ],
        },
      ],
    },
    "step-3-deep-dive-10-25-min": {
      attempt: "Your high-level design for a chat app is done and time is short. How should you choose what to go deep on?",
      attemptOptions: [
        { t: "Pick the hardest or riskiest parts for this system, like delivery, ordering and presence", ok: true, why: "Those are where the design succeeds or fails." },
        { t: "Pick the component you know best so you sound confident", ok: false, why: "Comfort isn't the same as importance; the risky parts get skipped." },
        { t: "Cover every component equally", ok: false, why: "Time runs out before any part gets real depth." },
        { t: "Settle the framework and library choices", ok: false, why: "Those details rarely matter at this level." },
      ],
      recall: [
        {
          id: "fw.deep-dive",
          q: "Which approaches to choosing a deep dive are sound? (select all that apply)",
          a: "Pick the two or three components that are hardest or riskiest for this particular system, such as the ID scheme for a URL shortener or fan-out and caching for a feed. Skip details that don't change the design at this level, like the specific hashing library or framework.",
          points: ["Two or three hardest or riskiest parts", "Choice depends on the system", "Skip low-impact details like libraries"],
          options: [
            { t: "Go deep on the two or three parts that are hardest or riskiest for this system", ok: true },
            { t: "Let the system decide: ID generation for a URL shortener, fan-out and caching for a feed", ok: true },
            { t: "Skip details that don't change the design, like which hashing library to use", ok: true },
            { t: "Always deep dive on the database, since it is the bottleneck in every system", ok: false, why: "The hard part depends on the system; for some it is fan-out, ID generation or real-time delivery." },
            { t: "Cover every component briefly at the same depth so nothing is missed", ok: false, why: "Equal shallow coverage spends time on easy parts and never resolves the risky ones." },
          ],
        },
      ],
    },
    "step-4-wrap-up-3-5-min": {
      attempt: "You have five minutes left after presenting your design. Which uses of that time make the reviewer trust the design more? (select all that apply)",
      attemptOptions: [
        { t: "Name the bottlenecks and what breaks first at ten times the load", ok: true, why: "Showing you know the limits makes the rest more believable." },
        { t: "Recap the design and the tradeoffs you made", ok: true, why: "It ties choices back to the requirements." },
        { t: "Describe the metrics, alerts and rollout plan", ok: true, why: "It shows you've thought about running it, not just drawing it." },
        { t: "Insist the design has no real weaknesses", ok: false, why: "Every design has some; hiding them costs trust." },
        { t: "Add a new feature nobody asked for", ok: false, why: "It spends the time on scope rather than on confidence in what you built." },
      ],
      recall: [
        {
          id: "fw.wrap-up",
          q: "Which belong in the wrap-up of a design? (select all that apply)",
          a: "Bottlenecks and failure modes (what breaks first at 10× load, what happens when a component dies), a recap of the design and its tradeoffs, operations such as metrics, alerts, logs and rollout, what changes at the next order of magnitude, and improvements you would make with more time.",
          points: ["Bottlenecks and failure modes", "Recap with tradeoffs", "Operations and rollout", "Next scale step and improvements"],
          options: [
            { t: "What breaks first at ten times the load, and what happens when a component dies", ok: true },
            { t: "A short recap of the design and the tradeoffs it makes", ok: true },
            { t: "Operations: metrics, alerts, logs and how you would roll it out", ok: true },
            { t: "Introduce a new major component you didn't have time to show earlier", ok: false, why: "New pieces at the end can't be discussed or checked; wrap-up is for reflecting on what exists." },
            { t: "Argue that the design has no real weaknesses", ok: false, why: "Naming bottlenecks and tradeoffs builds trust; claiming perfection loses it." },
          ],
        },
      ],
    },
    "do-and-don-t": {
      attempt: "Which behaviours make a design review go well? (select all that apply)",
      attemptOptions: [
        { t: "Thinking out loud as you work", ok: true, why: "The reviewer can follow and correct your reasoning." },
        { t: "Offering a few approaches and picking one with a reason", ok: true, why: "It shows judgment rather than a memorized answer." },
        { t: "Presenting one perfect answer with no alternatives", ok: false, why: "Real problems have tradeoffs; claiming perfection hides them." },
        { t: "Keeping weak parts quiet so the design looks strong", ok: false, why: "Reviewers find them anyway and trust you less for it." },
      ],
      recall: [
        {
          id: "fw.do-dont",
          q: "Which are good behaviours when presenting a design? (select all that apply)",
          a: "Ask clarifying questions and state assumptions rather than assuming; think out loud rather than going silent; offer alternatives and pick one with a reason rather than claiming a perfect answer; design the critical pieces first; collaborate rather than waiting for direction; and name your tradeoffs rather than hiding weak spots.",
          points: ["Clarify and state assumptions", "Think aloud and collaborate", "Offer alternatives, choose with a reason", "Critical parts first; name tradeoffs"],
          options: [
            { t: "Ask clarifying questions and say your assumptions out loud", ok: true },
            { t: "Think aloud so the other person can follow and correct you", ok: true },
            { t: "Offer alternatives, then pick one and give the reason", ok: true },
            { t: "Wait for the reviewer to tell you which part to design next", ok: false, why: "You should drive and collaborate; waiting for direction reads as not owning the design." },
            { t: "Avoid mentioning weak spots unless the reviewer finds them", ok: false, why: "Naming tradeoffs yourself shows judgement; hidden weaknesses erode trust when found." },
          ],
        },
        {
          id: "fw.design-doc",
          q: "How does this framework map onto a written design doc at work?",
          a: "Context and requirements first, then the proposed design with diagram, APIs and data model, then the detailed design of the hard parts, then alternatives considered, then risks, rollout and monitoring. Writing requirements first cuts down arguments in review.",
          points: ["Requirements up front", "Proposed design: diagram, APIs, data model", "Detailed hard parts and alternatives", "Risks, rollout, monitoring"],
          options: [
            { t: "Context and requirements, proposed design, detail on the hard parts, alternatives, then risks, rollout and monitoring", ok: true, why: "Putting requirements first cuts down arguments in review." },
            { t: "Proposed design first, then requirements that justify it, then rollout", ok: false, why: "Writing requirements after the design invites reverse-justifying a choice already made." },
            { t: "Alternatives considered first, then requirements, then the chosen design", ok: false, why: "Alternatives can only be weighed against requirements, so those must come first." },
            { t: "Detailed design of every component, then a summary of requirements at the end", ok: false, why: "Readers need the problem before the solution, and only the hard parts need detail." },
          ],
        },
      ],
    },
  },
} satisfies ChapterPractice
