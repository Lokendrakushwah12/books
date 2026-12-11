/** A closed-book question. Each one becomes a card in the spaced review queue. */
export type Recall = {
  /** Stable forever: review history in the browser is keyed to it. Never reuse or renumber. */
  id: string
  q: string
  /** Model answer, shown after the attempt. */
  a: string
  /** The ideas a complete answer covers; the learner ticks the ones they got. */
  points: string[]
}

export type SectionPractice = {
  /** Asked before the section is shown. The learner must commit an attempt first. */
  attempt: string
  /** 2–3 closed-book questions asked after reading, with the page hidden. */
  recall: Recall[]
}

/** A "design it before you read it" exercise for a whole chapter. */
export type DesignDrill = {
  brief: string
  /** Prompts that structure the learner's own design. */
  steps: string[]
  /** What a strong design covers; ticked after comparing. */
  rubric: string[]
}

export type ChapterPractice = {
  sections: Record<string, SectionPractice>
  drill?: DesignDrill
}

/** Interleaved discrimination card: which idea solves this situation? */
export type Scenario = { id: string; situation: string; answer: string; why: string; options: string[] }
