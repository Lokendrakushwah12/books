# Roadmap: what to build next so readers actually get better

Every item below comes from `research/learning/sources.md` (36 sources, ids S01–S36). Each one
says what it does, how strong the evidence is (effect sizes as the source reports them), what to
build, and how we'd know it worked. The site's rule stands: learners answer by **choosing**, never by
typing. Where that rule weakens the evidence, the item says so.

## What to expect

No single change here is "exponential", and nothing in the literature supports that word. The
reliable effects are moderate: d ≈ 0.3–0.5 each. Several shrink after correcting for publication
bias, for example sleep from g = 0.44 to 0.28 (S24). The famous "2 sigma" came from a few small
studies of tutoring plus mastery learning (S31). Later syntheses put human tutoring at d = 0.79 and
tutoring systems at 0.76 (S34), and found group mastery learning had essentially no effect on
standardized tests (S32). The realistic goal is to stack several moderate effects, each measured.

## The one risk to design around: choices transfer less

The biggest meta-analysis on transfer (S01: 192 effect sizes, N = 10,382) found that practising
with multiple choice **reduced transfer** compared with other formats. Choice practice still
transfers, just less, and the result survived the correction for publication bias. With neither
of the two strongest moderators present, its bias-corrected baseline was "effectively zero". Both
of those moderators are format-neutral, so a choices-only site can still use them:

- **Explanatory feedback**: elaborated feedback added d = 0.22 (+0.18 after correction). For
  application questions, answer-only feedback was a *negative* moderator.
- **The same correct answer across practice and the final test**: response congruency added d = 0.35 (+0.36 after correction).

Items 1–3 below exist mainly to pay back the choice penalty. Do them first.

---

## 1. Feedback that teaches, not just grades (highest priority)

**Mechanism.** Feedback that says *why* an answer is wrong, and what to do instead, beats
right/wrong feedback. With multiple choice, feedback also stops a learner from memorising the wrong
option they picked (S17).

**Evidence.**
- Feedback with high information content: d = 0.99, k = 42. Corrective-only: d = 0.46 (S15).
- Feedback after a multiple-choice test: d = 0.91 over no feedback (S16).
- Answer-only feedback hurt transfer to application questions; elaborated feedback helped (S01).
- Feedback at the end of a set beat feedback after each item: .56 vs .45 (S17). Delaying it 10
  minutes made no reliable difference; delaying it a day did (S16).

**Where we are.** Every wrong option already carries a `why`, shown after answering. Two pieces are missing.

**Build.**
- On a miss, a "Reread this" link that opens the exact section (or `<Tradeoff>`/figure) the card came
  from, with the relevant paragraph highlighted.
- A `why` on every *right* option too (today it's optional), so a lucky guess also gets the reason.
- In review sessions, show feedback for the whole batch at the end, rather than after each card.
  Keep it per-card in the first reading pass, where immediacy keeps the loop simple.
- Content rule for writers (CLAUDE.md, pdf-to-book skill): every `why` says *what the wrong idea
  gets wrong* and *what the right idea is*, never just "incorrect".

**Measure.** Run the same card at its next review. Compare the share answered right when the
previous miss used "Reread this" against misses that skipped it. Also track the lapse rate per card
before and after `why`s were added to the right options.

## 2. A new situation on each review, same right answer

**Mechanism.** Reviewing the *same* item builds memory of that item, not the ability to use it
(S19: Higham 2022 found "minimal" transfer benefit). Changing the surface (the situation, the
wording, the numbers) while the underlying answer stays fixed is a desirable difficulty (S26). It
also keeps the congruency bonus from S01.

**Evidence.**
- Practice with application questions: d = 0.32 on application tests; response congruency +0.35 (S01).
- Higher-order quizzes improved higher-order tests; fact quizzes did not (S02).
- Varying the conditions of practice helps most when the final test is novel (S26).

**Build.**
- Allow a recall card to hold 2–4 `variants: { q, options }[]` that share one model answer and its
  `points`. The scheduler picks the variant the learner saw least recently.
- Variants are scenario-shaped ("an agent that…", "your service at 10k QPS…"), not rewordings of a
  definition.
- Done: recall options used to be shuffled with a fixed seed (the card id), so a card showed the
  same order every review and could be passed by remembering position. Each showing now gets a new order.

**Measure.** Accuracy on a card's *first sight* of a new variant, compared with its accuracy on
repeats. Transfer is working when the gap between the two narrows over reviews.

**Choice caveat.** No study tested variants with choice items specifically. The mechanism, a new
cue pointing to the same answer, doesn't depend on format.

## 3. Raise the dose for new cards

**Mechanism.** Retention depends on how many successful retrievals a card gets before and during
relearning (S18). Before relearning starts, the first-session criterion matters a lot. Once
relearning happens, it matters little.

**Evidence.** Three correct recalls in the first session, then at least three widely spaced
relearning sessions (S18, abstract only; the students typed their answers). A fixed time budget
spent on more repetitions before spacing helped hard items (S21).

**Build.** A new card stays in the session until it has been answered right **twice, at least
several cards apart**, not once as now. The ladder (`lib/srs.ts`) already gives the spaced relearnings.

**Measure.** Lapse rate at the 3-day and 7-day reviews for cards learned under the new rule against
the old one. Make it a split by card id so the comparison is clean.

**Choice caveat.** A right pick is easier than a right recall, so 2–3 right picks is probably a
*weaker* dose than S18's 3 recalls. Pair this with item 2: a repeat that shows a new variant is a
harder, more recall-like retrieval.

## 4. Worked examples that fade into "pick the next step"

**Mechanism.** For procedures (designing a system, estimating capacity, sizing an eval), studying a
worked example beats solving from scratch for beginners. As skill grows the advantage reverses, so
guidance should fade (S08). Retrieval practice favours facts; examples favour skills (S06).

**Evidence.**
- Worked examples in math: g = 0.48 (S07, abstract).
- Tutorials that adapted guidance to the learner beat fixed ones by 0.46–0.69 SD (S08).
- A fast "is this step correct?" check correlated .71–.75 with full problem-solving performance (S08).
- The testing effect weakens for high-complexity problem material (S05, contested).

**Build.** For each drill, add a worked version first: the full design shown step by step with the
reasoning. The next time the drill comes round, one step is hidden and the learner picks it from
options. Then two steps, and so on. Fading is driven by how the learner did on the previous attempt.
Drills already ask step-by-step choices, so this mostly adds a "show the worked solution" stage and
a fade counter.

**Measure.** Accuracy on fresh drills of the same kind in a later chapter (e.g., the design chapters
16–18 after the earlier building-block drills), for learners who saw worked-then-faded drills against
those who went straight to the drill.

**Choice caveat.** "Pick the next step" is a choice task, and S08 validated it as an assessment, not
as a learning activity. Treat it as a well-founded bet.

## 5. Figure and simulator design rules

**Mechanism.** The cost of reading a figure is part of the cost of learning from it (S09). The
multimedia principles cut that cost.

**Evidence** (S27; most included reviews scored low on quality, and effects are smaller on self-paced pages):

| Principle | Effect |
| --- | --- |
| Labels on the diagram, not in a legend (spatial contiguity) | g = 0.63 |
| Cues for where to look (signaling) | g = 0.43 |
| Short segments | g = 0.34 |
| Remove decorative detail | g = 0.33 |
| Animation vs static | g = 0.23 |

**Build.** Audit the 22 figures against a checklist, then fix what fails:
- Every series is labelled in place, with no legend.
- When a knob moves, the value it changed is highlighted.
- Step-through figures (`AgentLoop`) reveal one step at a time.
- Nothing is decorative.

Add the checklist to CLAUDE.md so new figures start compliant.

**Measure.** For predict-gated figures: the share of correct picks on the recall card tied to that
figure, before and after its redesign.

## 5b. Narrated explainer videos, on the pages that need them

**Mechanism.** Some ideas are about change: a curve that falls, a queue that grows, a cache that
breaks. A narrated animation puts the voice and the moving picture on one clock, which a static page
can't. In S27, narration beats on-screen text (modality, g = 0.38), words timed to the picture beat
words apart from it (temporal contiguity, g = 0.78), and animation beats a static graphic (g = 0.23).
These effects are larger for system-paced media, which a video is.

**What it can't do.** Watching is passive, so a video adds no retrieval practice. Keep it optional
and short, and keep the card that follows as the real check.

**Rules**
- **Only a page whose idea moves gets a video:** a curve, a process or a mechanism. Checklists,
  definitions, comparisons and design walkthroughs don't. Reading them is faster.
- **The video comes after the figure's predict gate, never before it.** A video above the gate
  gives the answer away.
- **One idea, 30–90 s.** The video comes from the page's own numbers, checked against the same two
  sources.
- **Behind a button.** `<Video>` loads nothing until it's clicked.
- **One look and one voice across a book** (riso, Caramel-2), so the videos read as a series.

**Made so far:** `agents/reliability/errors-compound` (pilot, 40 s). How to make the rest, one card each: `VIDEOS.md`.

**Next, one per moving figure** (an existing simulator is the storyboard):

| Book | Page | Why it moves |
| --- | --- | --- |
| agents | the-loop / one task, turn by turn | the loop is a process |
| agents | reliability / pass^k | two curves split as k grows |
| agents | context / the window is a budget | the window fills, then something gets cut |
| agents | cost-latency / prompt caching, keeping the prefix stable | one changed byte invalidates the cache after it |
| agents | multi-agent / what it costs | the fan-out trade: tokens against wall-clock time |
| agents | security / the lethal trifecta | three capabilities meet, and data leaves |
| system-design | rate-limiter / the algorithms | tokens refill and drain |
| system-design | consistent-hashing / virtual nodes | keys move when a node joins |
| system-design | scale / message queue | the queue grows as load nears capacity |
| system-design | scale / cache | hit rate against cache size |
| system-design | key-value-store / building blocks | quorum overlap, R + W > N |
| system-design | news-feed / fan-out | push against pull as follower count grows |

Skip the rest of the moving figures (estimator, latency ladder, availability, Snowflake, short
code, router, eval CI, checkpoint) unless their recall cards keep lapsing. They're arithmetic the
static figure already shows.

**Measure.** On pages with a video: the play rate, the completion rate, and the correct-pick rate
on that page's recall cards, compared between readers who watched and readers who didn't. That
needs the opt-in event log below. If watchers don't do better, stop making videos.

## 6. Calibration feedback, shown where it changes behaviour

**Mechanism.** Comparing your confidence against an external standard improves monitoring (S28: g =
0.25, modest). Tools that make you monitor content *and* learning behaviour raised achievement by d
= 0.42 (S29, mostly journals and rubrics, not choice tools).

**Where we are.** Guessing/Unsure/Sure is already asked, and "how often Sure was right" is shown.

**Build.** Show the overconfidence number at the moment it matters: when a "Sure" answer is wrong,
say how often "Sure" has been wrong this week. In the review summary, list the cards marked Sure
that lapsed.

**Measure.** Calibration error (|% right − % Sure| per learner) over weeks.

---

## Don't build (the evidence says it won't pay)

| Idea | Why not |
| --- | --- |
| "Choose the best explanation" self-explanation prompts | Choice-based self-explanation: g = .24, not significant, 2 studies (S10). Prompts on worked examples *hurt* (S07). |
| A new scheduler (FSRS etc.) | Expanding vs uniform intervals: g = 0.034, no difference (S20). FSRS benchmarks predict recall on Anki cards; they show nothing about learning more (S22). The likely gain is fewer reviews, not better memory. Revisit when review load becomes the complaint. |
| Deep knowledge tracing | Classic Bayesian knowledge tracing with forgetting matched it (S36). |
| Hard mastery gates (can't continue until you pass) | Self-paced mastery programs often lowered college completion (S33). Effects mostly show up on tests matched to the drill (S32). Keep gates soft: recommend, don't block. |
| "Deliberate practice" as a feature | It explained 4% of variance in education, under 1% in professions (S30). Its useful parts (targeted practice, informative feedback) are items 1–3 already. |

## Order of work

1. Item 1: "Reread this" links, `why` on right options, end-of-batch feedback in review.
2. Item 3: two-correct rule for new cards.
3. Item 2: variants, starting with the 30 cards that lapse most.
4. Item 5: figure audit, then item 5b: one video for each moving figure in the table, agents first.
   Stop if readers who watched don't recall better than readers who didn't.
5. Item 4: worked-then-faded drills.
6. Item 6: calibration nudges.

## Instrumentation needed first

Everything above is measured from local progress (`books:learn:<book>` in localStorage), so it
measures one learner at a time. To compare variants honestly across learners, add an opt-in, anonymous
event log: card id, variant id, correct, confidence, days since last review. Store nothing else. Until
then, each item's "Measure" line can be checked on your own history and isn't evidence beyond that.

## Gaps in the evidence log

- **Concrete examples**: no verified source opened (S-log, "Could not open").
- **Adesope 2017**: the per-format effect sizes, including MC vs recall, are unread. That is the
  paper to read next, because it bears directly on the no-typing rule.
- Several entries are abstract-only (marked `ABSTRACT` in the log). Their numbers are as the
  abstract states them.
