import type { ChapterPractice } from "@/books/practice-types"

export default {
  sections: {
    "step-1-understand-the-problem-and-set-scope-3-10": {
      attempt: "You are asked to \"design a news feed\" and nothing more. Before drawing anything, what questions would you ask, and why do they matter more than picking a database?",
      recall: [
        {
          id: "fw.scope-questions",
          q: "What should you pin down before designing, and what do you produce from it?",
          a: "Which features are in and out, who uses it and how many (now and later), the scale (read/write mix, data size, peak traffic), which existing systems you can reuse, and non-functional needs like latency, consistency, availability, cost and compliance. Write these down as functional and non-functional requirements that everything later is judged against.",
          points: ["Features in and out", "Users and scale now and later", "Existing systems to reuse", "Non-functional needs; write them as a requirements list"],
        },
        {
          id: "fw.why-scope",
          q: "Why is clarifying requirements the step that matters most?",
          a: "Problems are left vague on purpose, and designs fail much more often from solving the wrong problem than from choosing the wrong technology. Explicit requirements give you a yardstick to justify every later choice and tradeoff.",
          points: ["Problems are underspecified on purpose", "Wrong problem is the common failure", "Requirements are the yardstick for later decisions"],
        },
      ],
    },
    "step-2-high-level-design-and-get-buy-in-10-15-mi": {
      attempt: "Requirements are agreed. What would you put on the whiteboard first, and how would you check that your sketch can actually carry the load?",
      recall: [
        {
          id: "fw.high-level",
          q: "What does a good high-level design pass include?",
          a: "The main boxes (clients, load balancer, services, cache, database, queue, CDN, blob store), the APIs with inputs and outputs, a data model where it matters, one or two use cases walked end to end, and a quick estimate that the boxes can handle the load.",
          points: ["Boxes and how they connect", "APIs and data model", "Walk a concrete use case end to end", "Back-of-the-envelope sanity check"],
        },
        {
          id: "fw.buy-in",
          q: "Why should you seek buy-in during the high-level design rather than presenting a finished answer?",
          a: "Treating the other person as a teammate surfaces disagreements and missed requirements early, while changes are cheap. Proposing, asking for feedback and adjusting keeps you building the design they actually need.",
          points: ["Catch misunderstandings early", "Changes are cheap at this stage", "Collaborate: propose, ask, adjust"],
        },
      ],
    },
    "step-3-deep-dive-10-25-min": {
      attempt: "Your high-level design for a chat app is done and you have limited time left. How would you decide which parts to go deep on?",
      recall: [
        {
          id: "fw.deep-dive",
          q: "How do you choose what to deep dive on, and what should you skip? Give an example.",
          a: "Pick the two or three components that are hardest or riskiest for this particular system, such as the ID scheme for a URL shortener or fan-out and caching for a feed. Skip details that don't change the design at this level, like the specific hashing library or framework.",
          points: ["Two or three hardest or riskiest parts", "Choice depends on the system", "Skip low-impact details like libraries"],
        },
      ],
    },
    "step-4-wrap-up-3-5-min": {
      attempt: "You have five minutes left after presenting your design. What would you use them for so the reviewer trusts the design more?",
      recall: [
        {
          id: "fw.wrap-up",
          q: "What belongs in the wrap-up of a design?",
          a: "Bottlenecks and failure modes (what breaks first at 10× load, what happens when a component dies), a recap of the design and its tradeoffs, operations such as metrics, alerts, logs and rollout, what changes at the next order of magnitude, and improvements you would make with more time.",
          points: ["Bottlenecks and failure modes", "Recap with tradeoffs", "Operations and rollout", "Next scale step and improvements"],
        },
      ],
    },
    "do-and-don-t": {
      attempt: "Think of the worst design review you can imagine. What did the presenter do wrong, and what would the opposite behaviours be?",
      recall: [
        {
          id: "fw.do-dont",
          q: "List the key behaviours to do and avoid when presenting a design.",
          a: "Ask clarifying questions and state assumptions rather than assuming; think out loud rather than going silent; offer alternatives and pick one with a reason rather than claiming a perfect answer; design the critical pieces first; collaborate rather than waiting for direction; and name your tradeoffs rather than hiding weak spots.",
          points: ["Clarify and state assumptions", "Think aloud and collaborate", "Offer alternatives, choose with a reason", "Critical parts first; name tradeoffs"],
        },
        {
          id: "fw.design-doc",
          q: "How does this framework map onto a written design doc at work?",
          a: "Context and requirements first, then the proposed design with diagram, APIs and data model, then the detailed design of the hard parts, then alternatives considered, then risks, rollout and monitoring. Writing requirements first cuts down arguments in review.",
          points: ["Requirements up front", "Proposed design: diagram, APIs, data model", "Detailed hard parts and alternatives", "Risks, rollout, monitoring"],
        },
      ],
    },
  },
} satisfies ChapterPractice
