"use client"

import { useState } from "react"
import { Segmented } from "@/components/fig"
import { ChoicePicker, ChoiceResults, parsePicks, savePicks, togglePick } from "@/components/learn/recall"
import { Button } from "@/components/ui/button"
import type { Option } from "@/books/practice-types"
import { now } from "@/lib/clock"
import { heroIcons } from "@/lib/icons-hero"
import { learn, useLearn } from "@/lib/learn-store"
import { DAY } from "@/lib/srs"

const KEY = "learn-anything"

type Goal = "make" | "talk" | "pass" | "fix"
const GOAL: Record<Goal, { label: string; can: string; day1: string }> = {
  make: { label: "Make something", can: "make [one small thing]", day1: "Start [one small thing] badly, today. Note where you got stuck." },
  talk: { label: "Talk about it", can: "hold a ten-minute conversation about [subject] with [person]", day1: "Write the five questions [person] is likely to ask you." },
  pass: { label: "Pass a test", can: "pass [test]", day1: "Try one old paper without studying. Note what you couldn't start." },
  fix: { label: "Fix a problem", can: "fix [the problem] myself", day1: "Describe [the problem] in three sentences, and what you've tried." },
}
type By = "14" | "30" | "90"
const BY: Record<By, string> = { "14": "2 weeks", "30": "1 month", "90": "3 months" }
type When = "morning" | "lunch" | "evening"
const WHEN: Record<When, { label: string; cue: string }> = {
  morning: { label: "First thing", cue: "After my first coffee" },
  lunch: { label: "At lunch", cue: "When I finish lunch" },
  evening: { label: "In the evening", cue: "When the dinner things are cleared" },
}

type Idea = "light" | "water" | "season"
const IDEA: Record<Idea, { short: string }> = {
  light: { short: "Light" },
  water: { short: "Water" },
  season: { short: "Seasons" },
}
const TRUNK: Option[] = [
  { t: "How much light a spot really gets", ok: true, why: "It decides which plants can live there, how fast they grow and how much they drink." },
  { t: "The Latin name of every plant you own", ok: false, why: "Handy in a shop. Nothing else makes more sense because you know it." },
  { t: "How water and air share the soil around the roots", ok: true, why: "Roots need both. Pots, soil mixes and most sudden plant deaths come back to this." },
  { t: "A watering timetable: every Sunday", ok: false, why: "Tempting, because it's useful at once. But it's a detail that follows from light, soil and season, and it breaks when one of them changes." },
  { t: "How a plant grows and rests through the year", ok: true, why: "It tells you when to feed, repot, cut back and leave alone." },
  { t: "Which brand of plant food is best", ok: false, why: "You can't judge the answer until you know when a plant can use food." },
]
type Slot = Idea | "later"
const DETAILS: { id: string; t: string; to: Slot; why: string }[] = [
  { id: "hole", t: "Use a pot with a hole in the bottom", to: "water", why: "Without one, water fills the gaps where the air should be." },
  { id: "turn", t: "Turn the pot a little every week", to: "light", why: "Stems bend towards the window, so turning keeps the plant even." },
  { id: "repot", t: "Repot in spring, not in December", to: "season", why: "A growing plant repairs its roots. A resting one mostly can't." },
  { id: "far", t: "Two metres from the window is much darker than it looks", to: "light", why: "Your eyes adjust. The plant doesn't." },
  { id: "finger", t: "Push a finger into the soil before you water", to: "water", why: "It checks the thing that matters: is there still water down there?" },
  { id: "graft", t: "How to graft one cactus onto another", to: "later", why: "It hangs on none of the three yet. That isn't a failure. It means it's too early, so write it down and move on." },
]
const SLOTS: { value: Slot; label: string }[] = [{ value: "light", label: "Light" }, { value: "water", label: "Water" }, { value: "season", label: "Seasons" }, { value: "later", label: "Not yet" }]
const TEST: Option[] = [
  { t: "Light: the short days mean it's getting less", ok: true, why: "Less light means less growth, so it drinks less." },
  { t: "Water: the soil may be staying wet, with no air for the roots", ok: true, why: "Soft yellow leaves are a common sign of roots that can't breathe." },
  { t: "Seasons: it's resting, so last summer's watering is too much now", ok: true, why: "The same amount of water that was right in July can drown it in January." },
  { t: "None of them: this needs a detail you haven't learned", ok: false, why: "You had enough. Three ideas took you to a sensible first move: check the soil, and water less." },
]
const GAPS = [1, 3, 7, 16]

const prompts = [
  { t: "Find the trunk", p: "I want to learn [subject] so I can [goal]. Which three to five ideas explain most of the rest? For each one, give two plain sentences, one everyday example, and three details that only make sense once I know it. If experts disagree about what belongs on the list, say so." },
  { t: "Sort my notes", p: "These are the main ideas I know about [subject]: [ideas]. Below are my notes. Put each note under the idea that explains it, and say why in one line. Make a separate list of notes that fit nowhere yet. Don't add new facts.\n\n[notes]" },
  { t: "Test me", p: "Test me on [subject]. The main ideas are [ideas]. Ask one question at a time and wait for my answer. Prefer small situations where I have to use an idea over questions that ask for a definition. Don't give hints. After each answer, say what was right, what was missing, and which idea it belongs to." },
  { t: "Find the weak part", p: "Here is something I made while learning [subject]: [paste it]. Tell me about the work, not about me. What is its weakest part, how would you check that you're right, and what one change would help most? Skip the praise." },
]

const date = (t: number, days: number) => new Date(t + days * DAY).toLocaleDateString("en-GB", { day: "numeric", month: "long" })
const Ref = ({ n }: { n: number }) => <a href={`#ref-${n}`} className="font-mono text-[12px] text-[var(--fluid-accent)]" aria-label={`Source ${n}`}>[{n}]</a>

function Copy({ text, label = "Copy" }: { text: string; label?: string }) {
  const [state, setState] = useState<"" | "Copied" | "Couldn't copy">("")
  return (
    <Button variant="secondary" size="compact" leadingIcon={state === "Copied" ? heroIcons.check : heroIcons.copy}
      onClick={() => navigator.clipboard.writeText(text).then(() => setState("Copied"), () => setState("Couldn't copy")).finally(() => setTimeout(() => setState(""), 2000))}>
      <span aria-live="polite">{state || label}</span>
    </Button>
  )
}

function Step({ n, title, lead, evidence, children }: { n: number; title: string; lead: React.ReactNode; evidence?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`step-${n}`} className="grid gap-4 rounded-3xl border border-border p-4 sm:p-6">
      <div>
        <p className="font-mono text-[13px] text-[var(--fluid-accent)]">Step {n} of 5</p>
        <h2 id={`step-${n}`} className="mt-1 text-[24px] leading-tight [text-wrap:balance]" style={{ fontVariationSettings: "'wght' 640, 'opsz' 24, 'ROND' 15" }}>{title}</h2>
        <p className="mt-2 text-[16px] leading-[1.6]">{lead}</p>
      </div>
      {children}
      {evidence && <p className="border-t border-border pt-3 text-[14px] leading-[1.6] text-muted-foreground">{evidence}</p>}
    </section>
  )
}

const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid gap-1.5"><p className="text-[13px] text-muted-foreground">{label}</p><div className="min-w-0 overflow-x-auto">{children}</div></div>
)

type P = [number, number]
// One twig per detail sorted in step 3: where it leaves the limb, and where its leaves sit.
const LIMB: Record<Idea, { d: string; label: P; twigs: [P, P][] }> = {
  light: { d: "M172 236 C160 196 122 178 70 150 C124 166 174 178 184 222 Z", label: [54, 92], twigs: [[[74, 152], [48, 134]], [[116, 170], [92, 132]]] },
  water: { d: "M173 226 C176 180 176 142 180 88 C184 142 184 180 187 226 Z", label: [180, 28], twigs: [[[179, 116], [150, 80]], [[181, 92], [204, 62]]] },
  season: { d: "M188 236 C200 196 238 178 290 150 C236 166 186 178 176 222 Z", label: [306, 92], twigs: [[[284, 153], [310, 134]]] },
}
function Leaves({ at: [x, y], tilt }: { at: P; tilt: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt})`} fill="var(--series-green)">
      {[-58, 0, 58].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 4 C-9 -6 -7 -19 0 -27 C7 -19 9 -6 0 4 Z" opacity={r ? 0.75 : 1} />)}
    </g>
  )
}

/** The reader's tree so far: roots after step 1, trunk and limbs after 2, leaves after 3. Labels hide during the test. */
function Tree({ stage, hideLabels }: { stage: number; hideLabels: boolean }) {
  const said = stage === 0 ? "Bare ground. Nothing planted yet." : `A tree with roots${stage > 1 ? ", a trunk and three limbs" : ""}${stage > 2 ? ", and leaves on each limb" : ""}.${hideLabels ? " The labels are hidden." : ""}`
  const grow = "motion-safe:transition-opacity motion-safe:duration-500"
  const show = (n: number) => ({ opacity: stage >= n ? 1 : 0 })
  return (
    <figure className="stage rounded-3xl p-3">
      <svg viewBox="0 0 360 400" className="block h-auto w-full" role="img" aria-label={said}>
        <line x1="24" x2="336" y1="318" y2="318" stroke="var(--border)" strokeWidth="2" />
        <g fill="none" stroke="var(--series-amber)" strokeWidth="4" strokeLinecap="round" className={grow} style={show(1)}>
          <path d="M172 318 C164 340 138 342 104 356 M150 339 C142 350 134 358 126 372" />
          <path d="M180 318 C180 346 184 360 178 386" />
          <path d="M188 318 C196 340 222 342 256 356 M210 339 C218 350 226 358 234 372" />
        </g>
        <g className={grow} style={show(2)}>
          <path d="M160 319 C170 300 168 262 171 220 L189 220 C192 262 190 300 200 319 Z" fill="var(--foreground)" />
          {(Object.keys(LIMB) as Idea[]).map((k) => (
            <g key={k}>
              <path d={LIMB[k].d} fill="var(--foreground)" />
              <text x={LIMB[k].label[0]} y={LIMB[k].label[1]} textAnchor="middle" fontSize="17" fill="var(--foreground)" style={{ fontWeight: 600 }}>{hideLabels ? "?" : IDEA[k].short}</text>
            </g>
          ))}
        </g>
        <g className={grow} style={show(3)}>
          {(Object.keys(LIMB) as Idea[]).flatMap((k) => LIMB[k].twigs.map(([p, q], i) => (
            <g key={k + i}>
              <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="var(--foreground)" strokeWidth="2.5" strokeLinecap="round" />
              <Leaves at={q} tilt={(Math.atan2(q[0] - p[0], p[1] - q[1]) * 180) / Math.PI} />
            </g>
          )))}
          <g transform="translate(296 314) rotate(72) scale(.8)"><path d="M0 4 C-9 -6 -7 -19 0 -27 C7 -19 9 -6 0 4 Z" fill="none" stroke="var(--muted-foreground)" strokeWidth="2" strokeDasharray="3 3" /></g>
        </g>
      </svg>
      <figcaption className="px-1 pb-1 text-[13px] leading-[1.5] text-muted-foreground">
        {["Nothing planted yet.", "Roots: a reason to keep going.", "Three ideas now hold up the rest.", hideLabels ? "Labels hidden. Can you still name them?" : "Every leaf has a limb. The one on the ground can wait."][Math.min(stage, 3)]}
      </figcaption>
    </figure>
  )
}

export function LearnAnything() {
  const s = useLearn(KEY)
  const [trunk, setTrunk] = useState<Set<number>>(new Set())
  const [sorted, setSorted] = useState<Record<string, Slot>>({})
  const [test, setTest] = useState<Set<number>>(new Set())
  if (!s) return <div className="min-h-[600px]" />

  const p = s.predictions
  const goal = (p.goal as Goal) || "make", by = (p.by as By) || "30", when = (p.when as When) || "evening"
  const set = (k: string, v: string) => learn.setPrediction(KEY, k, v)
  const myTrunk = parsePicks(p.trunk, TRUNK), myTest = parsePicks(p.test, TEST)
  const mySort = p.sort ? (JSON.parse(p.sort) as Record<string, Slot>) : null
  const score = DETAILS.filter((d) => mySort?.[d.id] === d.to).length
  const stage = !p.reason ? 0 : !myTrunk ? 1 : !mySort ? 2 : 3
  const t0 = Number(p.reason) || now()
  const reason = `I'm learning [subject] so I can ${GOAL[goal].can} by ${date(t0, Number(by))}.`
  const habit = `${WHEN[when].cue}, I'll sit down with it for 20 minutes.`
  const tree = <Tree stage={stage} hideLabels={stage === 3 && !myTest} />
  const inline = <div className="mx-auto w-full max-w-[300px] lg:hidden">{tree}</div>

  const days: [string, string][] = [
    ["Reason", GOAL[goal].day1],
    ["Trunk", "Compare the contents pages of three beginner books. What's in all three is your first guess at the trunk. Cut it to five ideas at most."],
    ["Trunk", "Close everything. Explain each idea out loud in two sentences. Study only the ones where you stopped."],
    ["Limbs", "Pick the one idea your goal needs first. Learn that one properly and leave the others."],
    ["Leaves", "Collect the details you need this week. Hang each one on an idea. Park whatever fits nowhere."],
    ["Test", "Make up three small situations and answer them without notes. Then check."],
    ["Feedback", "Show someone what you've made. Ask: which part is weakest?"],
  ]
  const plan = [reason, habit, "", ...days.map(([k, d], i) => `Day ${i + 1}, ${date(t0, i)} (${k}): ${d}`), "", `Test yourself on the main ideas again on ${GAPS.map((g) => date(t0, 6 + g)).join(", ")}.`].join("\n")

  return (
    <div className="mt-10 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
      <div className="grid min-w-0 gap-6">
        <Step n={1} title="Give it a reason and a time" lead="“Learn Spanish” is easy to drop. “Order dinner in Spanish on the 12th” isn't. Pick what you want to be able to do. You can fill in the blanks later."
          evidence={<>In a randomised trial, students who connected science lessons to their own lives became more interested and got better grades, if they had started out expecting to do badly <Ref n={1} />. Deciding in advance when, where and how you'll act also helps: across 94 tests the effect was medium to large <Ref n={2} />.</>}>
          <Row label="I want to"><Segmented value={goal} onChange={(v) => set("goal", v)} options={(Object.keys(GOAL) as Goal[]).map((value) => ({ value, label: GOAL[value].label }))} /></Row>
          <Row label="Within"><Segmented value={by} onChange={(v) => set("by", v)} options={(["14", "30", "90"] as By[]).map((value) => ({ value, label: BY[value] }))} /></Row>
          <Row label="My 20 minutes a day"><Segmented value={when} onChange={(v) => set("when", v)} options={(Object.keys(WHEN) as When[]).map((value) => ({ value, label: WHEN[value].label }))} /></Row>
          <p className="rounded-xl bg-muted/60 p-3.5 text-[16px] leading-[1.6]">{reason} {habit}</p>
          {!p.reason && <Button variant="primary" className="w-fit" trailingIcon={heroIcons["arrow-right"]} onClick={() => set("reason", String(now()))}>That's my reason</Button>}
        </Step>

        {stage >= 1 && (
          <Step n={2} title="Find the trunk" lead="Let's practise on something small: keeping houseplants alive. Which three of these would explain the most about the rest?"
            evidence={<>Experts see a subject this way. Asked to sort physics problems, they grouped them by the principle involved, while beginners grouped them by what the problems looked like <Ref n={3} />. A caution: that shows how experts think, not that starting this way always teaches you faster. A review of 8,776 results found that knowing more beforehand helps in some cases and hurts in others <Ref n={4} />.</>}>
            {!myTrunk ? (
              <>
                <p className="font-mono text-[12px] text-muted-foreground">Pick three · {trunk.size} chosen</p>
                <ChoicePicker options={TRUNK} picked={trunk} onToggle={(i) => setTrunk((x) => togglePick(x, i, true))} />
                <Button variant="primary" className="w-fit" disabled={trunk.size !== 3} trailingIcon={heroIcons["arrow-right"]} onClick={() => set("trunk", savePicks(trunk, TRUNK))}>Check my three</Button>
              </>
            ) : (
              <>
                <ChoiceResults options={TRUNK} picked={myTrunk} />
                <p className="text-[16px] leading-[1.6]">The test for a trunk idea is simple: <b style={{ fontWeight: 600 }}>if I knew this, which other facts could I work out?</b> If the answer is none, it's a leaf.</p>
                {stage === 2 && inline}
              </>
            )}
          </Step>
        )}

        {stage >= 2 && (
          <Step n={3} title="Hang the leaves" lead="Now the details. For each one, ask which idea explains it. If none does, it's too early to learn it."
            evidence={<>Asking “why is this true?” of a fact is one of the study habits that a large review rated moderately useful: better than rereading or highlighting, not as strong as testing yourself <Ref n={5} />.</>}>
            <ul className="grid gap-3">
              {DETAILS.map((d) => {
                const mine = mySort?.[d.id], right = mine === d.to
                return (
                  <li key={d.id} className="grid gap-2 rounded-2xl border border-border p-3">
                    <p className="text-[15px] leading-[1.5]">{d.t}</p>
                    {!mySort ? (
                      <div className="flex flex-wrap gap-1.5" role="group" aria-label={`Where does this belong: ${d.t}`}>
                        {SLOTS.map((o) => <Button key={o.value} size="compact" variant={sorted[d.id] === o.value ? "primary" : "secondary"} aria-pressed={sorted[d.id] === o.value} onClick={() => setSorted((x) => ({ ...x, [d.id]: o.value }))}>{o.label}</Button>)}
                      </div>
                    ) : (
                      <p className="text-[14px] leading-[1.55] text-muted-foreground">
                        <span className={right ? "text-[var(--series-green)]" : "text-destructive"}>{right ? "Yes, " : `You said ${SLOTS.find((o) => o.value === mine)?.label.toLowerCase()}. It's `}{SLOTS.find((o) => o.value === d.to)!.label.toLowerCase()}.</span> {d.why}
                      </p>
                    )}
                  </li>
                )
              })}
            </ul>
            {!mySort
              ? <Button variant="primary" className="w-fit" disabled={Object.keys(sorted).length < DETAILS.length} trailingIcon={heroIcons["arrow-right"]} onClick={() => set("sort", JSON.stringify(sorted))}>Hang them up</Button>
              : <p className="text-[16px] leading-[1.6]">You got {score} of {DETAILS.length}. {score >= 4 ? "You worked those out from three ideas, without memorising anything. That's what the trunk is for." : "That's normal on a first try. Read the reasons once more: each one starts from light, water or seasons."}</p>}
          </Step>
        )}

        {stage >= 3 && (
          <Step n={4} title="Use it without looking" lead="Don't scroll up. A friend's fern has soft yellow leaves in January. They water it as much as they did in July. Which of your ideas help?"
            evidence={<>Testing yourself and spreading it out are the two study techniques that review rated most useful <Ref n={5} />. The best gap between tests grows with how long you want to remember <Ref n={6} />, which is why these dates drift apart. The exact days are ours.</>}>
            {!myTest ? (
              <>
                {inline}
                <p className="font-mono text-[12px] text-muted-foreground">Select all that apply</p>
                <ChoicePicker options={TEST} picked={test} onToggle={(i) => setTest((x) => togglePick(x, i, true))} />
                <Button variant="primary" className="w-fit" disabled={!test.size} trailingIcon={heroIcons["arrow-right"]} onClick={() => set("test", savePicks(test, TEST))}>Check</Button>
              </>
            ) : (
              <>
                <ChoiceResults options={TEST} picked={myTest} />
                <p className="text-[16px] leading-[1.6]">Nobody told you about yellow leaves in January. You worked it out. Now do the same again after you've started to forget:</p>
                <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {GAPS.map((g) => <li key={g} className="rounded-2xl border border-border p-3"><p className="font-mono text-[12px] text-muted-foreground">{g === 1 ? "1 day" : `${g} days`}</p><p className="text-[15px]">{date(now(), g)}</p></li>)}
                </ol>
              </>
            )}
          </Step>
        )}

        {myTest && (
          <Step n={5} title="Take your plan" lead="Here is the same tree for your own subject, twenty minutes a day. Replace the words in brackets."
            evidence={<>Day 7 asks about the work on purpose. Feedback helped on average across 607 results, but in more than a third it made things worse, and it worked less well the more it turned attention to the person <Ref n={7} />.</>}>
            <div className="grid gap-3 rounded-2xl bg-muted/50 p-4">
              <p className="text-[16px] leading-[1.6]">{reason} {habit}</p>
              <ol className="grid gap-2.5">
                {days.map(([k, d], i) => (
                  <li key={i} className="grid gap-x-3 text-[15px] leading-[1.55] sm:grid-cols-[7.5rem_minmax(0,1fr)]">
                    <span className="font-mono text-[12px] leading-[23px] text-muted-foreground">{i + 1} · {date(t0, i)}</span>
                    <span><b style={{ fontWeight: 600 }}>{k}.</b> {d}</span>
                  </li>
                ))}
              </ol>
              <p className="text-[15px] leading-[1.55]">Then test yourself on the main ideas on {GAPS.map((g) => date(t0, 6 + g)).join(", ")}.</p>
              <div><Copy text={plan} label="Copy the plan" /></div>
            </div>
            <div className="grid gap-2">
              <p className="text-[16px] leading-[1.6]">If you study with an AI, these four prompts keep the thinking on your side. Check its facts against a book.</p>
              {prompts.map((x) => (
                <div key={x.t} className="grid gap-2 rounded-2xl border border-border p-3.5">
                  <div className="flex items-center justify-between gap-3"><p className="text-[15px]" style={{ fontWeight: 600 }}>{x.t}</p><Copy text={x.p} /></div>
                  <p className="whitespace-pre-line text-[14px] leading-[1.6] text-muted-foreground">{x.p}</p>
                </div>
              ))}
            </div>
            <Button variant="ghost" className="w-fit" leadingIcon={heroIcons["rotate-ccw"]} onClick={() => { learn.import(KEY, "{}"); setTrunk(new Set()); setSorted({}); setTest(new Set()); window.scrollTo({ top: 0 }) }}>Start again</Button>
          </Step>
        )}
      </div>
      <aside className="sticky top-20 hidden lg:block" aria-label="Your tree so far">{tree}</aside>
    </div>
  )
}
