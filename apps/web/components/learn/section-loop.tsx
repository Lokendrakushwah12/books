"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { CheckboxGroup, CheckboxItem } from "@/components/ui/checkbox-group"
import { Card, CardContent, CardEyebrow, CardGroup, CardHeader } from "@/components/ui/card"
import { LinkButton } from "@/components/link-button"
import { ChoicePicker, ChoiceResults, RecallSession, isMulti, shuffled, togglePick, type SessionResult } from "@/components/learn/recall"
import type { DesignDrill, Option, SectionPractice } from "@/books/practice-types"
import { learn, useLearn } from "@/lib/learn-store"
import { heroIcons } from "@/lib/icons-hero"

type Phase = "attempt" | "read" | "recall" | "done"

type Props = {
  book: string
  chapter: string
  sectionKey: string
  practice?: SectionPractice
  /** Chapter-level design exercise: asked before the first section, reviewed after the last. */
  drill?: { spec: DesignDrill; at: "start" | "end" }
  next?: { href: string; title: string }
  children: React.ReactNode
}

export function SectionLoop(props: Props) {
  const state = useLearn(props.book)
  if (!props.practice) return <>{props.children}</>
  // Progress lives in this browser only; render nothing interactive until it's read.
  if (!state) return <div className="min-h-[40vh]" />
  return <Loop key={props.sectionKey} {...props} practice={props.practice} initial={state.done[props.sectionKey] ? "done" : state.attempts[props.sectionKey] !== undefined ? "read" : "attempt"} />
}

function Loop({ book, chapter, sectionKey, practice, drill, next, children, initial }: Props & { practice: SectionPractice; initial: Phase }) {
  const state = useLearn(book)!
  const [phase, setPhase] = useState<Phase>(initial)
  const [results, setResults] = useState<SessionResult[] | null>(null)
  const startDrill = drill?.at === "start" ? drill.spec : undefined
  const attempt = state.attempts[sectionKey]
  const options = useMemo(() => shuffled(practice.attemptOptions, sectionKey), [practice, sectionKey])
  const guess = parseGuess(attempt, options)

  return (
    <>
      {phase === "attempt" && (
        startDrill
          ? <DrillGate spec={startDrill} onSubmit={(t) => { learn.setDrill(book, chapter, t); learn.setAttempt(book, sectionKey, t); setPhase("read") }} />
          : <AttemptGate q={practice.attempt} options={options} onSubmit={(t) => { learn.setAttempt(book, sectionKey, t); setPhase("read") }} />
      )}

      {phase === "read" && attempt && (
        <div className="not-prose mb-8 rounded-2xl border border-border bg-muted/40 px-4 py-3 text-[15px]">
          <p className="text-[13px] text-muted-foreground">Your guess before reading. Was it right? You'll find out at the end.</p>
          {guess ? (
            <ul className="mt-1.5 grid gap-1">{[...guess].map((i) => <li key={i}>· {options[i].t}</li>)}</ul>
          ) : (
            <p className="mt-1.5 whitespace-pre-wrap">{attempt}</p>
          )}
        </div>
      )}

      <div hidden={phase === "attempt" || phase === "recall"}>{children}</div>

      {phase === "read" && (
        <Gate
          eyebrow="Close the page"
          title="Now say it back without looking."
          body={`${practice.recall.length} question${practice.recall.length > 1 ? "s" : ""}. The page hides while you answer. Pulling it out of memory is what makes it stay; rereading feels productive but mostly isn't.`}
        >
          {guess && (
            <div className="grid gap-2">
              <p className="text-[14px] text-foreground">First, how your guess held up: {practice.attempt.replace(/\s*\(select all that apply\)\s*$/i, "")}</p>
              <ChoiceResults options={options} picked={guess} />
            </div>
          )}
          <Button variant="primary" leadingIcon={heroIcons["corner-down-right"]} onClick={() => { setPhase("recall"); window.scrollTo({ top: 0 }) }}>
            Start recall
          </Button>
        </Gate>
      )}

      {phase === "recall" && (
        <div className="not-prose">
          <RecallSession
            book={book}
            items={practice.recall}
            onComplete={(r) => { learn.markDone(book, sectionKey); setResults(r); setPhase("done"); window.scrollTo({ top: 0 }) }}
          />
        </div>
      )}

      {phase === "done" && (
        <Summary results={results} cards={practice.recall.length} next={next} onRetest={() => { setPhase("recall"); window.scrollTo({ top: 0 }) }}>
          {drill?.at === "end" && <DrillReview spec={drill.spec} draft={state.drills[chapter]} />}
        </Summary>
      )}
    </>
  )
}

function Gate({ eyebrow, title, body, children }: { eyebrow: string; title: string; body?: string; children: React.ReactNode }) {
  return (
    <CardGroup border="outlined" fluidHover={false} className="not-prose my-10 bg-muted/40">
      <Card>
        <CardHeader className="pb-1">
          <CardEyebrow className="font-mono uppercase tracking-[0.08em] text-[var(--fluid-accent)]">{eyebrow}</CardEyebrow>
          <p className="text-[20px] leading-[1.35] text-foreground" style={{ fontVariationSettings: "'wght' 600, 'opsz' 22, 'ROND' 15" }}>{title}</p>
          {body && <p className="text-[15px] leading-[1.6] text-muted-foreground">{body}</p>}
        </CardHeader>
        <CardContent className="grid gap-3 pb-4">{children}</CardContent>
      </Card>
    </CardGroup>
  )
}

/** The stored guess is the picked options' texts, one per line; older typed attempts don't parse. */
function parseGuess(attempt: string | undefined, options: Option[]): Set<number> | null {
  if (!attempt) return null
  const lines = attempt.split("\n")
  const idx = lines.map((l) => options.findIndex((o) => o.t === l))
  return idx.every((i) => i >= 0) ? new Set(idx) : null
}

function AttemptGate({ q, options, onSubmit }: { q: string; options: Option[]; onSubmit: (t: string) => void }) {
  const [picked, setPicked] = useState<Set<number>>(new Set())
  const multi = isMulti(options)
  return (
    <Gate
      eyebrow="Before you read"
      title={q.replace(/\s*\(select all that apply\)\s*$/i, "")}
      body="Make a real guess first. A wrong guess now makes the right answer stick better once you read it. You'll see how it held up at the end."
    >
      <p className="font-mono text-[12px] text-muted-foreground">{multi ? "Select all that apply" : "Pick one"}</p>
      <ChoicePicker options={options} picked={picked} onToggle={(i) => setPicked((p) => togglePick(p, i, multi))} />
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={!picked.size} onClick={() => onSubmit([...picked].sort().map((i) => options[i].t).join("\n"))} trailingIcon={heroIcons["arrow-right"]}>
          Lock in my guess and read
        </Button>
        <Button variant="ghost" onClick={() => onSubmit("")}>I have no idea yet</Button>
      </div>
    </Gate>
  )
}

function DrillGate({ spec, onSubmit }: { spec: DesignDrill; onSubmit: (t: string) => void }) {
  const [answers, setAnswers] = useState(spec.steps.map(() => ""))
  const filled = answers.filter((a) => a.trim().length >= 10).length
  return (
    <Gate eyebrow="Design it yourself first" title={spec.brief} body="Before reading how anyone else does it, design it. 10 to 15 minutes. You'll check your design against a rubric when you finish the chapter.">
      {spec.steps.map((s, i) => (
        <label key={s} className="grid gap-1.5">
          <span className="text-[14px] text-foreground">{i + 1}. {s}</span>
          <Textarea value={answers[i]} onChange={(e) => setAnswers((a) => a.map((x, j) => (j === i ? e.target.value : x)))} className="text-[15px]" />
        </label>
      ))}
      <div className="flex flex-wrap items-center gap-2">
        <Button variant="primary" disabled={filled < Math.ceil(spec.steps.length / 2)} onClick={() => onSubmit(spec.steps.map((s, i) => `${i + 1}. ${s}\n${answers[i].trim()}`).join("\n\n"))} trailingIcon={heroIcons["arrow-right"]}>
          Commit design and read
        </Button>
        <span className="ml-auto font-mono text-[12px] text-muted-foreground">{filled} / {spec.steps.length} answered</span>
      </div>
    </Gate>
  )
}

function DrillReview({ spec, draft }: { spec: DesignDrill; draft?: string }) {
  const [ticked, setTicked] = useState<Set<number>>(new Set())
  return (
    <div className="grid gap-3">
      <p className="text-[15px] text-foreground" style={{ fontVariationSettings: "'wght' 600, 'opsz' 16, 'ROND' 15" }}>Back to the design you wrote before the chapter</p>
      {draft ? <pre className="max-h-[320px] overflow-auto whitespace-pre-wrap rounded-xl bg-muted/60 p-3.5 font-sans text-[14px] leading-[1.6]">{draft}</pre> : <p className="text-[14px] text-muted-foreground">No design saved for this chapter.</p>}
      <p className="text-[13px] text-muted-foreground">Which of these did your design handle? Each unticked one is the thing to remember from this chapter.</p>
      <CheckboxGroup checkedIndices={ticked}>
        {spec.rubric.map((r, i) => (
          <CheckboxItem key={r} index={i} label={r} checked={ticked.has(i)} onToggle={() => setTicked((t) => { const n = new Set(t); if (n.has(i)) n.delete(i); else n.add(i); return n })} />
        ))}
      </CheckboxGroup>
      <p className="font-mono text-[12px] text-muted-foreground">{ticked.size} / {spec.rubric.length} covered</p>
    </div>
  )
}

function Summary({ results, cards, next, onRetest, children }: {
  results: SessionResult[] | null; cards: number; next?: { href: string; title: string }; onRetest: () => void; children?: React.ReactNode
}) {
  const clean = results?.filter((r) => r.first === 2).length ?? 0
  const confidentMisses = results?.filter((r) => r.first < 2 && r.conf === 2).length ?? 0
  return (
    <Gate
      eyebrow={results ? "Section complete" : "Already done"}
      title={results ? `${clean} of ${cards} recalled cleanly on the first try.` : "You've finished this section. Its cards are in your review queue."}
      body={results ? `${cards} card${cards > 1 ? "s" : ""} scheduled: clean ones come back in a few days, shaky ones tomorrow.${confidentMisses ? ` ${confidentMisses} confident miss${confidentMisses > 1 ? "es" : ""}: those are worth a second look now.` : ""}` : undefined}
    >
      {children}
      <div className="flex flex-wrap gap-2">
        {next && <LinkButton href={next.href} variant="primary" trailingIcon="arrow-right">Next: {next.title}</LinkButton>}
        <Button variant="secondary" onClick={onRetest} leadingIcon={heroIcons["rotate-ccw"]}>Test me again</Button>
      </div>
    </Gate>
  )
}
