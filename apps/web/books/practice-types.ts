/** A closed-book question. Each one becomes a card in the spaced review queue. */
export type Recall = {
  /** Stable forever: review history in the browser is keyed to it. Never reuse or renumber. */
  id: string
  q: string
  /** Model answer, shown after the attempt. */
  a: string
  /** The ideas a complete answer covers. */
  points: string[]
  /**
   * The question as asked: 4–6 statements, graded automatically. One correct = single choice;
   * several correct = "select all that apply". Wrong ones are plausible misconceptions.
   */
  options: Option[]
}

export type Option = {
  t: string
  ok: boolean
  /** Why it's right or wrong; shown after answering. Required on wrong options. */
  why?: string
}

export type SectionPractice = {
  /** Asked before the section is shown. The learner must commit a guess first. */
  attempt: string
  /** The guesses to choose from; graded with reasons once the section has been read. */
  attemptOptions: Option[]
  /** 2–3 closed-book questions asked after reading, with the page hidden. */
  recall: Recall[]
}

/** A "design it before you read it" exercise for a whole chapter. */
export type DesignDrill = {
  brief: string
  /** Design decisions asked as choices before the chapter; graded after its last section. */
  steps: Choice[]
}

/** A question asked as choices. Ends in " (select all that apply)" when several options are right. */
export type Choice = { q: string; options: Option[] }

export type ChapterPractice = {
  sections: Record<string, SectionPractice>
  drill?: DesignDrill
}

/** Interleaved discrimination card: which idea solves this situation? */
export type Scenario = { id: string; situation: string; answer: string; why: string; options: string[] }
