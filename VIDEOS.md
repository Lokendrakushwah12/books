# Videos: the plan for the rest

ROADMAP item 5b covers why the site has videos at all and which pages get one. This file covers how
to make the next twelve, each from its own card below. The pilot is done:
`agents/reliability/errors-compound`, 40 s, live behind its button.

## The recipe (what the pilot settled)

```bash
D=~/Movies/explainer-lessons/<slug>
cp -R ~/.claude/skills/explainer-lesson/template "$D" && cp ~/.claude/skills/music-video/template/render.mjs ~/.claude/skills/type-film/template/iso.js "$D"/
# write lesson.js from the card below (the pilot's ~/Movies/explainer-lessons/errors-compound/lesson.js is the model)
ENGINE=caramel python3 ~/.cache/claude-s/ttslock.py node narrate.mjs --check   # always with ENGINE=caramel
node render.mjs --still <mid-chapter times>                                     # look at every still
node render.mjs --out <slug>.mp4
node narrate.mjs --mix <slug>.mp4                                               # every line heard, under its caption
uv run -q --with opencv-python-headless --with numpy python ~/.claude/skills/x-video-frames/filmgate.py <slug>.mp4
ffmpeg -i <slug>.mp4 -c copy -movflags +faststart apps/web/public/videos/<book>/<slug>.mp4
ffmpeg -ss <payoff time> -i <slug>.mp4 -frames:v 1 -vf scale=1280:-1 -q:v 4 apps/web/public/videos/<book>/<slug>.jpg
```

Then add `<Video src poster length title />` to the section, after the figure.

**Settled, don't revisit:**
- **Look.** riso, light theme, the same mallet bed (84 bpm), `end: { title, sub: "<Book> · <n.n>" }`.
- **Voice.** Caramel-2 female, `narrator` tone, the template default. Caramel's own `normal` tone
  sounds like someone working it out live: flat, and rising at line ends. The `narrator` tone
  falls at line ends.
- **Script.** Numbers as words in `say`. Names spelled the way they sound. One to two sentences
  per caption.
- **Structure.** One figure on screen the whole time, changing state, and a hero number on the left.
  The hero and the voice always say the same number.

**Pilot bugs to avoid:**
- **The tone leaked into the speech.** One take spoke part of the tone description. `--check`
  catches it; re-roll with `--redo <n>`, which also gets a new seed.
- **Running without `ENGINE=caramel`.** That switches the voice key, so every take is
  re-recorded in Chatterbox.
- **Beats placed by guesswork.** Put each beat on its word using the `times:` lines from
  `--check`. Re-read them after every re-roll.
- **The hero contradicting the voice.** In chapter 3 the hero showed 36% while the voice said
  "under 1%". Drive the hero from the same function as the figure.
- **The scene ghosting under the end card.** Fade the scene out over 0.7 s before `END`.
- **Labels running off the right edge.** Right-align any label near x = 100% of the plot.

**Done, per video:**
- [ ] Every number matches the page and the page's sources.
- [ ] `--mix` hears every line correctly.
- [ ] filmgate has no red.
- [ ] −14 LUFS ±1.
- [ ] Stills at the middle of every chapter are checked.
- [ ] It plays from the button in the browser.
- [ ] `pnpm build` passes.
- [ ] Somebody has listened to it once with sound.

## Order

Make them in batches of three, with one listen per batch, so the voice and pacing don't drift
across twelve videos.

| Batch | Videos |
| --- | --- |
| 1 | pass^k, context budget, prefix stability (all curves or bars, closest to the pilot) |
| 2 | the loop, fan-out cost, lethal trifecta (processes, need new drawings) |
| 3 | cache, token bucket, queue (system-design, simulators already define the numbers) |
| 4 | hash ring, quorum, push vs pull |

## Status (2026-12-19)

All twelve are made and live behind their buttons:
- **agents:** `pass-k`, `window-budget`, `prefix-stable`, `agent-loop`, `fanout-cost`, `trifecta`
- **system-design:** `cache-aside`, `token-bucket`, `queue-spike`, `virtual-nodes`, `quorum`, `push-vs-pull`

The projects are under `~/Movies/explainer-lessons/<slug>`. Each `lesson.js` header shows its arithmetic.

**Checks:** every video is at −14 LUFS ±0.1, has no red in filmgate (the only yellow is "fast motion", which is this format's look), passes `--mix` with every line heard, and plays from its button. None has been listened to with sound yet.

**Chapter numbers (2026-12-24):** adding Retrieval (7) and Running agents in production (17) moved later chapters, so `prefix-stable`, `trifecta` and `fanout-cost` were re-rendered with new end cards (9.3, 11.3, 14.3). If chapters move again, change `end.sub` in `lesson.js` and re-render; the voice stays the same.

**Security (2026-12-29):** ten more are live: `guess-time`, `replay`, `block-modes`, `key-exchange`, `stack-smash`, `injection`, `amplification`, `small-counts`, `false-alarms`, `layers`. Same checks as above; none has been listened to with sound yet. Play `amplification` ("memcached") and `small-counts` ("earns") first: speech recognition misheard those words.

**Fonts:** `index.html` loads fonts from Google, and a render made offline silently uses system fonts. The ten security projects load them from a local `fonts/` folder instead; copy that folder and the one-line `l.href` change into new projects.

**Where the video follows the page or component instead of the card:**
- **Context budget:** doubling the turns gives 3.5×, not 4×. Compaction starts at the 80% line.
- **Cache:** a miss costs 1 + 25 ms, so the average is 6.0 → 1.25 ms.
- **Token bucket:** 19 of 40 are rejected over 10 s, not a flat half.
- **Queue:** it is empty 105 s after the spike ends, and still has 15,000 waiting at 60 s.
- **Virtual nodes:** the spread is 9% at 100 points, and 19.8% of keys move.
- **Fan-out:** "1.36×".
- **Quorum:** the video adds the sloppy-quorum and concurrent-write caveat.
- **Guess-time:** about eleven thousand years, as the figure shows, not ten.
- **Replay:** the fix is the page's counter and keyed code; the door's random question comes last.
- **Amplification:** keeps its own example line of 10 Gbit/s; the figure starts at 1.
- **Injection:** shows the trick in plain words, never as working text.

## The cards

Each card gives:
- **Claim:** the one sentence the video proves.
- **Beats:** the chapters, one claim each.
- **Numbers:** what to check against the page.
- **Sources:** the ids from `research/agents/sources.md`, or the page's own.

Length targets are before narration; Caramel usually comes in 10–20% longer.

### Learn Agent Engineering

**1. pass^k: same agent, opposite stories** (`reliability/04-pass-k-and-pass-k`, ~40 s)
- **Claim:** Asking whether *any* try works and whether *every* try works give opposite answers.
- **Figure:** k from 1 to 10 on x, two curves from one point at k = 1 (70%), pass@k rising to the
  top and pass^k falling. The hero swaps between the two readings at k = 8.
- **Beats:**
  1. "Seventy percent per try" (k = 1, both 70%).
  2. "Ask for one success" (pass@8 ≈ 100%).
  3. "Ask for all eight" (pass^8 under 6%).
  4. "Which one you live in": a support agent answering a thousand customers lives in pass^k.
- **Numbers:** 1 − 0.3⁸ = 0.99993; 0.7⁸ = 0.0576; Anthropic's 0.75³ ≈ 42%; τ-bench retail pass^8
  under 25%.
- **Sources:** [taubench], [anth-evals].

**2. The window is a budget** (`context/02-the-window-is-a-budget`, ~45 s)
- **Claim:** Every turn re-sends everything, so the window fills at a turn you can predict, and
  the cost grows with the square of the session length.
- **Figure:** the ContextBudget bars. Grey bars climb until turn 47 hits the 200k line, then the
  violet compaction sawtooth.
- **Beats:**
  1. "Turn thirty pays to read turns one to twenty-nine."
  2. Bars climb, and the hero counts the turn.
  3. "Full at turn forty-seven" (a red wall).
  4. "Compaction saws it back down."
  5. "Double the session, four times the input."
- **Numbers:** S = 12k, Δ = 4k, window 200k, so 12 + 4t ≥ 200 gives t = 47. Total input
  T·S + Δ·T(T+1)/2; check that doubling T roughly quadruples it at the figure's T.
- **Sources:** [cc-bp], [anth-mars]. Say the quadratic is the book's own algebra, as the page does.

**3. One changed token** (`cost-latency/03-keeping-the-prefix-stable`, ~45 s)
- **Claim:** A cache matches a prefix, so where the change sits decides what you pay.
- **Figure:** the PrefixBreak strip (tools, then system, then messages, 79k tokens). The same strip
  four times, with the change moving up the prompt. The hero shows the reuse %.
- **Beats:**
  1. Append a message: 97%.
  2. Edit an old turn: 22%.
  3. Timestamp in the system prompt: 10%.
  4. Change a tool: 0%.
  5. "Stable first, volatile last, append only."
- **Numbers:** read the four percentages from `components/PrefixBreak.tsx`, not from this card.
- **Sources:** [anth-cache], [manus].

**4. One task, turn by turn** (`the-loop/02-one-task-turn-by-turn`, ~60 s)
- **Claim:** The loop gathers, then changes, then checks, and it stops only because the model
  stops calling tools.
- **Figure:** the AgentLoop trace as a stack of turns. A context bar on the right grows with each
  tool result, and tool output is coloured differently from the model's words.
- **Beats:**
  1. "It runs the failing test first."
  2. Search, read (gathering).
  3. Edit.
  4. "It re-runs the tests" (verify).
  5. "Tool output is most of the context: 2,800 of 3,300 tokens."
  6. "Nothing said stop. It just stopped calling tools."
- **Numbers:** the token counts from `components/AgentLoop.tsx`'s trace.
- **Sources:** the page's chapter 2 sources.

**5. What fan-out costs** (`multi-agent/03-what-it-costs-tokens-and-time`, ~50 s)
- **Claim:** Fan-out reliably buys time. Whether it saves tokens depends on how broadly the
  subagents explore.
- **Figure:** two timelines, one agent doing 5 subtasks in a row against 5 subagents in parallel,
  with a token counter under each. Then one breadth knob turning from 1× to 3×.
- **Beats:**
  1. "One agent re-reads everything it did."
  2. "Five fresh workers don't."
  3. "Eight minutes, not thirty."
  4. "At one-times breadth, half the tokens."
  5. "At three-times, about one and a third more."
  6. "Measured systems sit at fifteen-times chat."
- **Numbers:** 30 → 8 min; 690k vs 935k tokens, ratio 1.36 at 3×; 0.51× at 1×; 4x and 15x
  [anth-mars]. Read them from `components/FanOutCost.tsx` at its defaults.
- **Sources:** [anth-mars].

**6. The lethal trifecta** (`security/03-the-lethal-trifecta`, ~40 s)
- **Claim:** Injection turns into theft only when one agent has all three legs. Cut one leg and
  the chain breaks.
- **Figure:** three legs as connected boxes, with a secret travelling along them. It is stopped at
  the missing leg, then leaves when the third leg is ticked.
- **Beats:**
  1. Private data.
  2. Untrusted text.
  3. "No way out: the secret stays" (the dot stops).
  4. "An image URL is a way out" (the dot leaves through a query string).
  5. "Write the three legs down; cut one."
- **Numbers:** none. Check each claim against [trifecta].
- **Sources:** [trifecta].

### Learn System Design

The cards take their numbers from each page's simulator defaults. Read them from the component at
build time and put them in `lesson.js` as constants with a comment.

**7. Cache-aside: 20%, not 20×** (`scale/05-cache`, ~40 s)
- **Claim:** Going from an 80% to a 99% hit ratio cuts database load 20×, not 20%.
- **Figure:** requests as dots: hits peel off at the cache, misses fall to the DB. A DB-load bar
  shrinks.
- **Beats:**
  1. "Eighty percent hits feels good."
  2. "The database still takes one in five."
  3. "At ninety-nine, one in a hundred" (the hero shows 20×).
  4. Mean latency.
- **Numbers:** a miss share of 0.20 against 0.01 is 20×; mean latency 0.8×1 + 0.2×25 = 5.8 ms
  against 0.99×1 + 0.01×25 = 1.24 ms.

**8. Token bucket** (`rate-limiter/03-the-algorithms`, ~40 s)
- **Claim:** Bucket size sets the burst; the refill rate sets the long-run limit.
- **Figure:** the bucket filling and draining, with a request trace below of green accepts and red
  rejects.
- **Beats:**
  1. "Five tokens, two a second."
  2. "A burst of eight: five pass."
  3. "Two seconds later only four came back."
  4. "Long run: half rejected."
- **Numbers:** 2/s × 2 s = 4 tokens per 8 requests, so about 50% rejected in steady state. The
  first burst passes 5 of 8. Confirm both against `components/TokenBucket.tsx`'s output.

**9. A queue absorbs a spike** (`scale/09-message-queue`, ~40 s)
- **Claim:** Traffic over capacity becomes queue depth instead of errors, and the backlog drains
  at capacity minus arrivals.
- **Figure:** an arrivals line against a capacity line, with the queue-depth area growing during
  the spike and draining after.
- **Beats:**
  1. "Traffic triples for fifteen seconds."
  2. "Nothing fails; the queue grows."
  3. "It drains at the spare capacity."
  4. "The backlog clears at T seconds."
- **Numbers:** take the arrival rate, capacity and spike from `components/QueueSim.tsx`'s defaults
  and compute peak depth and clear time by hand before animating them.

**10. Virtual nodes** (`consistent-hashing/03-virtual-nodes`, ~45 s)
- **Claim:** One point per server gives lumpy load; a hundred or more each evens it out. A new
  server takes only about its share of the keys.
- **Figure:** the ring with 4 servers, one point each, and a keys-per-server bar. Then vnodes
  multiply and the bars level. Then server 5 joins and the keys that move light up.
- **Numbers:** the share that moves when the 5th server joins is about 1/5 = 20% with even
  vnodes. Take the unevenness from `components/HashRing.tsx` at 1 and at 100+ points; the page
  says "a few percent" at 100–200.

**11. Quorum: W + R > N** (`key-value-store/02-building-blocks`, ~40 s)
- **Claim:** If the write set and the read set must overlap, a read always meets the latest write.
- **Figure:** 3 replicas. A write lights 2, and a read picks 2, always sharing one. Then one
  replica dies and both still succeed.
- **Beats:**
  1. "Three copies."
  2. "A write waits for two."
  3. "A read asks two."
  4. "Two plus two is more than three: they always share one."
  5. "Lose a replica, still fine."
  6. "W one, R one: a read can miss" (a red stamp).
- **Numbers:** N = 3, W = R = 2 (the figure's defaults).

**12. Push vs pull feeds** (`news-feed/04-fan-out-the-central-decision`, ~45 s)
- **Claim:** Push makes reads instant until one account has millions of followers. Then it's one
  write per follower per post, so celebrities get pulled.
- **Figure:** a post fanning out to follower feeds, with a write counter. The counter runs to 50M
  for the celebrity case, then the hybrid: push for most, pull for the few.
- **Numbers:** 50 million writes for one post at 50M followers (the figure's predict question).

### Learn Security Engineering

Book sub-brand on the end card: `Learn Security Engineering · <n.n>`. Videos are defensive: show what fails and what stops it, never a
recipe. Every number below was worked out from the figure's defaults (2026-12-25).

**13. What a leaked password file is worth** (`login/02-store-it-so-a-leak-hurts-less`, slug `guess-time`, end card 4.2, ~45 s)
- **Claim:** The same password lasts hours or thousands of years, depending only on how the site stored it.
- **Figure:** one password, two bars on a ten-times-per-step scale: fast hash (rose) and slow hash (green).
- **Beats:** the file leaks · the thief guesses at home, as fast as they can pay for · fast hash: about five hours · slow hash, same password: about ten thousand years · a common password falls in about eight minutes even so.
- **Numbers:** `GuessTime.tsx`: 95⁸ ÷ 2 tries; 10 machines × 20 billion/s = 4.6 h; 10 × 1,000/s = 10,500 years; 10 million common ÷ 2 ÷ 10,000/s = 500 s. Say they are example speeds.

**14. The recorded badge** (`protocols/02-replay-and-how-to-stop-it`, slug `replay`, end card 5.2, ~45 s)
- **Claim:** Encrypting a message doesn't stop someone sending it again. A fresh question does.
- **Figure:** badge, door, and a listener between them with a recorder; messages travel as dots.
- **Beats:** the badge says its number · recorded, played back, the door opens · scramble it: the recording still works · the door asks a new random question each time · yesterday's answer doesn't fit.
- **Numbers:** none.

**15. The picture that survived encryption** (`secret-keys/03-blocks-and-modes`, slug `block-modes`, end card 6.3, ~40 s)
- **Claim:** A strong cipher used block by block still shows the picture.
- **Figure:** the padlock grid from `BlockModes.tsx` in its three states.
- **Beats:** 576 squares, three colours · encrypt each square alone · same in, same out: the padlock is still there · nobody broke the cipher · mix in a counter: noise.
- **Numbers:** 24 × 24 = 576 blocks; 3 different results, then 576.

**16. A secret agreed in public** (`public-keys/01-agree-on-a-key-in-public`, slug `key-exchange`, end card 7.1, ~55 s)
- **Claim:** Two strangers can end up with a number nobody else has, while everyone listens.
- **Figure:** Asha, a listener, Ben. The public numbers cross the middle; the secrets never do.
- **Beats:** everyone knows 5 and 23 · Asha picks 6 and sends 8 · Ben picks 15 and sends 19 · both reach 2 · the listener has 8 and 19 and is stuck · real numbers are hundreds of digits long · but who is on the other end? Certificates answer that.
- **Numbers:** `KeyExchange.tsx`: 5⁶ mod 23 = 8; 5¹⁵ mod 23 = 19; 19⁶ mod 23 = 8¹⁵ mod 23 = 2.

**17. Input that spills over** (`software-bugs/02-overflowing-a-buffer`, slug `stack-smash`, end card 9.2, ~40 s)
- **Claim:** Input that is too long writes over the note saying where the program goes next.
- **Figure:** the row of byte squares from `StackSmash.tsx`: 8 for the name, then 4 for the return address.
- **Beats:** room for eight · eight arrive, fine · twelve arrive, and four land on the return address · a marker in between gets noticed, and the program stops · check the length first and nothing spills.
- **Numbers:** 8 bytes of room, 12 sent, 4 past the end. Concept only: no code, no addresses.

**18. When text becomes a command** (`web/02-injection`, slug `injection`, end card 10.2, ~40 s)
- **Claim:** Glue user text into a query and the user writes part of the query. Send it separately and they can't.
- **Figure:** the query as one strip, the user's part coloured, with rows returned below (from `InjectionLab.tsx`).
- **Beats:** an email goes in, one row comes back · a name with an apostrophe breaks it · a trick returns all four rows · command first, value separately: the same trick finds nobody.
- **Numbers:** 1 of 4, error, 4 of 4, 0 of 4.

**19. Small questions, huge answers** (`networks/02-floods-and-amplification`, slug `amplification`, end card 11.2, ~45 s)
- **Claim:** An attacker with a small line can fill a big one by getting others to answer.
- **Figure:** thin arrow to a row of servers, thick arrow to the victim; the victim's line as a tube that fills.
- **Beats:** a question with your address on it · the answer goes to you, 54 times larger · 100 megabits becomes 5.4 gigabits · with memcached, up to 51,000 times: 5.1 terabits · stop false addresses at the source, and have a bigger line in front.
- **Numbers:** `Amplification.tsx`, CISA's upper factors [cisa-amp].

**20. Two harmless totals** (`private-data/02-small-counts-and-differencing`, slug `small-counts`, end card 12.2, ~45 s)
- **Claim:** Two answers that name nobody can give away one person. Noise hides them, until you ask too often.
- **Figure:** eight salary blocks, two totals, one subtraction.
- **Beats:** only totals are allowed · all eight: 504 thousand · all but the newest: 414 · the difference is Asha: 90 · add noise and the difference blurs · ask two hundred times and it comes back.
- **Numbers:** `SmallCounts.tsx`: 504 − 414 = 90. Made-up salaries.

**21. Mostly honest people** (`money/04-finding-fraud-among-millions`, slug `false-alarms`, end card 13.4, ~45 s)
- **Claim:** When fraud is rare, a very good detector still flags mostly honest people.
- **Figure:** a field of dots; the flagged ones pulled aside, about 1 in 11 of them rose.
- **Beats:** catches 99%, wrong 1% of the time · 100,000 payments, 100 are fraud · it catches 99 · it also flags 999 honest people · so a flag is right 9% of the time · lower the false alarms first.
- **Numbers:** `FalseAlarms.tsx`: 99 ÷ (99 + 999) = 9.0%.

**22. Layers, and what they share** (`building/03-layers-and-what-they-share`, slug `layers`, end card 15.3, ~45 s)
- **Claim:** Independent layers multiply. One shared weakness takes most of that away.
- **Figure:** 1,000 attacks passing three walls; then a side door through all three.
- **Beats:** each layer misses one in ten · after three, one in a thousand · now all three have one admin account · stolen twice in a hundred · about 21 in a thousand get through · more layers don't help; move one away from what they share.
- **Numbers:** `Layers.tsx`: 0.1³ = 0.001; 0.02 + 0.98 × 0.001 = 0.021.

## After these

Only make more if ROADMAP 5b's measure (watchers' recall against non-watchers') shows a gain. When
the cards run out, the next candidates are the arithmetic figures ROADMAP lists as skipped, chosen
by which recall cards lapse most.
