# What else makes technical learning stick and transfer: evidence log

Compiled 2026-12-11 to plan features beyond what `/method` already does (pretesting, closed-book retrieval with auto-graded choice questions, successive relearning on a fixed 1/3/7/16/35/90/180-day ladder, confidence ratings, interleaved review, discrimination scenarios, predict-before-you-see figures, design drills as choices).

**Access tag on every entry.** `FULL` = I read the full text (PDF or HTML). `ABSTRACT` = I read the published abstract only (via the publisher, Semantic Scholar, OpenAlex, Europe PMC or a verbatim journal-abstract repost). Numbers below come only from what the tag says I read. Nothing here is cited from memory. Sources I could not open are listed at the end with no numbers attributed to them.

**The overall picture.** Every effect below is a modest, bounded shift. The large ones (d around 0.7 to 1.0) are subgroup or moderator estimates, often from lab studies with short delays. Several shrink sharply after publication-bias correction (Pan & Rickard's transfer intercept goes to about zero; the sleep benefit goes from g = 0.44 to 0.28). Nothing here supports "exponential" improvement. What the evidence supports is that stacking several well-supported, moderate effects (retrieval, spacing, feedback that explains, examples before problems for novices) beats any single one, and that the order and fit to the learner's level matter as much as the technique.

---

## A. Retrieval practice: transfer, format and complex material

### [S01] Transfer of test-enhanced learning: Pan & Rickard (2018), Psychological Bulletin 144(7) `FULL`
URL: https://sc-pan.github.io/pdf/PR_2018.pdf (author copy), DOI 10.1037/bul0000151
Finding: 192 transfer effect sizes from 122 experiments, 67 articles, N = 10,382. Testing vs a nontesting re-exposure control produced transfer of d = 0.40, 95% CI [0.31, 0.50]. Transfer was greatest across test formats (category d = 0.58, CI [0.43, 0.73], k = 56), to application and inference questions, to medical diagnosis problems, and to mediator cues. It was weakest to rearranged stimulus-response items, to untested material seen during study, and to problems involving worked examples. In the application and inference category (41 effect sizes, 17 papers): d = 0.32, CI [0.085, 0.56]. Two moderators drove transfer overall. Response congruency (the same answers on the practice and final tests) added d = 0.35, and elaborated retrieval practice added d = 0.22. With both present the estimate was d = 0.78; with neither, d = 0.21. In the application/inference category, correct-answer-only feedback was a *negative* moderator, while elaborated feedback (restudying the whole passage or explanatory feedback) was positive.
Caveats: PEESE detected publication bias. The bias-corrected intercept (the effect when neither moderator is present) was "effectively zero". The moderator effects survived the correction (+0.36 and +0.18). Most studies are lab studies with college students.
Without typing: **direct evidence, and it cuts against choices.** The test-format category pools six combinations of initial and final formats. Within it, "multiple-choice versus not multiple-choice on the initial test" was significant in the simultaneous random-effects fit (ps ≤ .048) and remained "potent" after PEESE bias correction. The direction is "reduced transfer for the multiple-choice case". It was not significant as a single moderator. I didn't extract the coefficient reliably from the table layout. Two things partly offset this. First, response congruency and elaborated feedback (both format-neutral) were the strongest overall moderators. Second, choice items still produce positive transfer, just less. Practical reading: choices are a real handicap for transfer. Offset it with explanatory feedback, application-type stems, and the same correct answer appearing across review variants.

### [S02] Retrieval practice & Bloom's taxonomy: Agarwal (2019), Journal of Educational Psychology 111(2) `ABSTRACT`
URL: https://doi.org/10.1037/edu0000282
Finding: middle-school and college students did retrieval practice with fact questions, higher-order questions, or a mix. In lab and K-12 settings, retrieval practice beat rereading or no quizzes on delayed tests. Higher-order and mixed quizzes improved higher-order test performance; fact quizzes did not.
Caveats: abstract only, so I have no effect sizes or sample sizes. Single author, a small number of experiments.
Without typing: the abstract doesn't specify the response format, so there is no direct evidence on choices from this source. The practical point carries over regardless: if the goal is application, practise with application questions, not definition recall.

### [S03] Testing boosts classroom learning: Yang, Luo, Vadillo, Yu & Shanks (2021), Psychological Bulletin `ABSTRACT`
URL: https://doi.org/10.1037/bul0000309
Finding: 222 independent studies, 48,478 students, classroom settings only. Quizzing raised achievement by g = 0.499. The effect was moderated by the control condition, test-format consistency, material matching, corrective feedback, number of test repetitions, where and when the test was given, treatment duration and design.
Caveats: abstract only, so I have no per-moderator numbers.
Without typing: the abstract names "test format consistency" as a moderator. Practising in the same format as the target test helps, but I can't say from the abstract which format is better.

### [S04] Rethinking the use of tests: Adesope, Trevisan & Sundararajan (2017), Review of Educational Research 87(3) `ABSTRACT`
URL: https://doi.org/10.3102/0034654316689306
Finding (abstract): practice tests beat restudying and all other comparison conditions. Effects were moderated by practice-test features, participant and study characteristics, outcome constructs and methodology.
Caveats: the abstract gives **no numbers**. Secondary sites claim an overall g = 0.70 and that multiple-choice was the most effective single format. I could not open the full text (the WSU copy returned 403), so **those claims are not verified here** and should not be used until someone reads Table 3 of the paper.
Without typing: potentially the most important source for this site's "no typing" rule. It is worth getting the full text before making claims about MC versus recall.

### [S05] "The testing effect decreases or even disappears as complexity increases": van Gog & Sweller (2015), Educational Psychology Review 27(2) `ABSTRACT`
URL: https://doi.org/10.1007/s10648-015-9310-x
Finding: this is a special-issue editorial. It argues that the testing effect shrinks as element interactivity (the number of elements that must be processed together) rises, and that studies in the issue suggest it "may even disappear" for very complex material.
Caveats: **contested.** Karpicke & Aue (2015) and Rawson (2015) replied in the same issue that it is alive with complex materials; I could not open either reply (see the end of this file). Pan & Rickard [S01] independently found weak transfer to worked-example problems, which is consistent with van Gog & Sweller for procedural, problem-solving material specifically.
Without typing: n/a. The live question is whether, for *problem-solving procedures*, retrieval should give way to studying worked examples (see S06 to S08).

### [S06] Retrieval helps facts, examples help skills: Carvalho, Rachatasumrit & Koedinger (2022), Proc. CogSci 44 `FULL`
URL: https://par.nsf.gov/servlets/purl/10383009 (eScholarship: https://escholarship.org/uc/item/5cm7582q)
Finding: a lab study with naturalistic geometry-area materials and a multiple-choice pre- and post-test. Practice-only vs study-then-practice conditions, crossed with learning facts (the formula) vs skills (computing the area). Concept type × training type interaction: beta = 0.41, p = .038, d = 0.38. More retrieval practice helped facts; more example study helped skills. There was no 3-way interaction with question type, so some benefit crossed over between fact and skill questions.
Caveats: a single conference paper, a short retention interval with uncontrolled length, typed answers during training, no feedback during training.
Without typing: the training responses were typed. The outcome tests were multiple-choice, which shows choice items can detect the difference. For the site, the implication is about *what to show*, not the response format: for procedures, put a worked example before asking for retrieval.

---

## B. Worked examples, fading, expertise reversal, cognitive load

### [S07] Worked-examples effect on math: Barbieri, Miller-Cotto, Clerjuste & Chawla (2023), Educational Psychology Review 35, art. 11 `ABSTRACT`
URL: https://doi.org/10.1007/s10648-023-09745-1. Abstract read verbatim at https://ifp.nyu.edu/?p=1659284. Earlier poster (full): https://www.cehd.udel.edu/wp-content/uploads/2022/02/Worked-Examples-Meta-Poster_022722_SC.pdf
Finding: 43 articles, 55 studies, 181 effect sizes, from elementary through postsecondary. Worked examples improved math performance by g = 0.48 (RVE, p = 0.01). Adding self-explanation prompts to examples produced a *negative* effect relative to examples without prompts. Correct examples alone beat incorrect examples alone or mixed correct and incorrect. The effect was medium whether examples were used for practice or for initial skill acquisition. The earlier poster reported g = 0.43, CI [0.31, 0.55], I² = 94.46%, with no significant moderators at that stage.
Caveats: very high heterogeneity, math only, and I read the abstract only for the published version.
Without typing: studying an example needs no typing. Note the self-explanation finding: bolting "explain this step" prompts onto examples may hurt.

### [S08] Expertise reversal effect: Kalyuga (2007), Educational Psychology Review 19, 509–539 `FULL`
URL: https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf
Finding: methods that help novices (fully worked examples, integrated explanations) lose their advantage or reverse as knowledge grows. Examples:
- Kalyuga & Sweller (2004, Exp. 3): less knowledgeable students gained more from worked examples, more knowledgeable ones from problem solving.
- Reisslein et al. (2006), electrical circuits: novices did best with example-then-problem pairs; more expert students did best with problem-then-example pairs and backward-faded examples, in which steps are removed from the end one at a time.
- Reisslein (2005): low-knowledge learners did best with slow fading; high-knowledge learners with fast or immediate transition to problems.
Rapid diagnostics:
- "First-step" method: show a task briefly and ask for the first step. It correlated up to .92 with traditional tests and cut testing time by factors of up to 4.9.
- **"Rapid verification"**: show candidate solution steps and ask whether each is correct. It correlated .71 and .75 with observed problem solving in kinematics and graph transformation, with testing time cut by factors of 3.2 and 3.5, and it is "easier to implement in online learning environments".
- Adaptive tutorials used these diagnostics to drop guidance stage by stage, compared against yoked or full-set non-adapted controls:
- Kalyuga & Sweller (2004), with first-step diagnosis: knowledge gains effect size 0.46.
- Kalyuga & Sweller (2005), with first-step plus mental-effort efficiency: knowledge gains 0.55, efficiency gains 0.69.
Caveats: a narrative review of mostly small lab and school studies by the effect's main proponents. Effect sizes are in a table I didn't extract.
Without typing: **direct evidence that a no-typing format works as a diagnostic.** Rapid verification (judge whether a step is correct) is a choice task, validated against problem solving. Backward fading can also be choice-based: pick the missing step from options.

### [S09] Cognitive load theory, 20 years on: Sweller, van Merriënboer & Paas (2019), Educational Psychology Review `ABSTRACT`
URL: https://doi.org/10.1007/s10648-019-09465-5
Finding: summarises CLT. Novel information passes through a capacity- and duration-limited working memory. Once it is stored in long-term memory those limits disappear, which motivates guidance for novices and less guidance as knowledge grows.
Caveats: abstract only, theory overview with no effect sizes. CLT's cognitive-load measures are themselves debated (not covered here).
Without typing: n/a (a framing for S07, S08 and S15).

---

## C. Self-explanation, elaborative interrogation, generation, errors

### [S10] Inducing self-explanation, a meta-analysis: Bisra, Liu, Nesbit, Salimi & Winne (2018), Educational Psychology Review 30(3) `FULL`
URL: https://www.gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf, DOI 10.1007/s10648-018-9434-x
Finding: 69 effect sizes from 64 reports. Overall g = .55, CI [.45, .65]. Self-explanation beat instructor-provided explanations (g = .35) and beat no extra explanation (g = .67). Anticipatory self-explanations (predicting the next step) gave g = 1.37, but from one study only. When self-explaining took more time than the comparison condition, g = .72; at similar time, g = .41 (difference not significant). Fail-safe N = 274.
Caveats: time-on-task was often not controlled or reported. East Asian studies had larger effects, likely confounded with text tasks and weak controls.
Without typing: **direct evidence, and it is negative.** Multiple-choice self-explanation prompts gave g = .24, not significantly different from zero, with k = 2. The authors suggest MC's stronger cue may undermine the effect, and that strongly cued prompts may suit beginners better. Metacognitive prompts and essay outcomes also showed no reliable effect. So "pick the best explanation" is weakly supported at best. Combined with S07's negative interaction between self-explanation prompts and worked examples, this is not a strong candidate for the site.

### [S11] Strengthening the student toolbox: Dunlosky (2013), American Educator (AFT), Fall 2013 `FULL`
URL: https://www.aft.org/ae/fall2013/dunlosky
Finding: the practitioner version of the Dunlosky et al. (2013) monograph. It puts practice testing and distributed practice at the top, and elaborative interrogation, self-explanation and interleaved practice in a "much promise" tier.
- Elaborative interrogation (explaining *why* a stated fact is true): most studies used isolated facts, only a couple showed better comprehension, and few were run in classrooms. It is hard or impossible for learners without relevant background knowledge.
- Self-explanation: in one logical-reasoning study, final scores were roughly 90% for self-explainers vs under 30% for others. Paraphrasing doesn't count as explaining.
- Interleaving: in one study, interleaved practice on solid-volume problems scored about three times higher a week later. Interleaving did not help with category-grouped French vocabulary or with comma rules.
Caveats: a practitioner article, not peer-reviewed. Its figures are illustrative single studies. The full PSPI monograph (DOI 10.1177/1529100612453266, abstract read via OpenAlex) is the authoritative source, but I read only its abstract.
Without typing: there is no direct evidence on choice formats for elaborative interrogation.

### [S12] The generation effect, a meta-analysis: Bertsch, Pesta, Wiscott & McDaniel (2007), Memory & Cognition 35(2) `FULL`
URL: https://mcdaniel97.github.io/Publications/Bertsch%20et%20al.%202007.pdf
Finding: 445 effect sizes over 86 studies. Generating rather than reading improved memory by d = .40, about a 9% raw advantage. By test type: recognition .46, cued recall .55, free recall .32. In a matched sub-comparison, recall (d = .33) was lower than recognition (about 10%, d = .47). The effect was larger under incidental learning (.65) than intentional learning (.32), and in within-subjects designs (.50).
Caveats: mostly word-list lab tasks (synonyms, rhymes, word fragments) with short delays, far from technical concepts.
Without typing: the effect *shows up on recognition tests*, but the manipulation itself is producing an item, not picking one. Choosing from options is closer to "reading" than "generating". Generation evidence doesn't transfer directly to choice UIs; it supports the site's existing pretesting more than any new feature.

### [S13] Unsuccessful retrieval attempts enhance learning: Kornell, Hays & Bjork (2009), JEP:LMC 35(4) `ABSTRACT`
URL: https://pubmed.ncbi.nlm.nih.gov/19586265/
Finding: six experiments. Trying to answer before seeing the answer (and failing) improved later learning compared with studying the question and answer together. This held for fictional trivia and for weak word associates.
Caveats: lab, word and trivia materials.
Without typing: the site already does this (pretesting). Nothing new to build.

### [S14] Learning from errors: Metcalfe (2017), Annual Review of Psychology 68 `ABSTRACT`
URL: https://doi.org/10.1146/annurev-psych-010416-044022
Finding: errorful learning followed by corrective feedback is beneficial. High-confidence errors are corrected more readily (hypercorrection). Feedback that analyses the reasoning behind the mistake is "crucial".
Caveats: a review with no pooled number in the abstract. A related classroom study (Metcalfe et al., 2025, BJEP, abstract read via Europe PMC, DOI 10.1111/bjep.12651, about 88 students per cohort) found the learning-from-errors benefit was *inconsistent across teachers*. It worked when teachers engaged students in why the error happened, not when they just lectured the correction.
Without typing: the site already does errors plus confidence. What is new here is *feedback that analyses the reasoning*, which needs no typing (see S16 and S01).

---

## D. Feedback: content and timing

### [S15] The power of feedback revisited: Wisniewski, Zierer & Hattie (2020), Frontiers in Psychology 10:3087 `FULL`
URL: https://www.frontiersin.org/articles/10.3389/fpsyg.2019.03087/pdf
Finding: 435 studies, k = 994, N > 61,000. Feedback overall: d = 0.48 (random effects, extreme values removed). By content:
- reinforcement or punishment: d = 0.24 [0.06, 0.43], k = 39
- corrective feedback: d = 0.46 [0.39, 0.55], k = 238
- **high-information feedback** (task information plus process or self-regulation information): **d = 0.99 [0.82, 1.15], k = 42**

The authors conclude feedback works best when it tells learners not just what was wrong but why, and what to do next time.
Caveats: very heterogeneous. High-information feedback is only 42 effect sizes. Effects were higher on cognitive and motor outcomes than on motivational ones. Includes all kinds of feedback, not just quiz feedback.
Without typing: feedback is *read*, not typed, so the evidence fully applies. A per-option "why this is wrong" explanation is high-information feedback.

### [S16] Type and timing of feedback on MC tests: Butler, Karpicke & Roediger (2007), JEP: Applied 13(4) `FULL`
URL: https://pcllab.github.io/downloads/2007/2007_Butler_Karpicke_Roediger_JEPA.pdf
Finding: participants read 12 prose passages, then took a **six-alternative multiple-choice test**. Final test was cued recall.
- Feedback vs no feedback, Exp. 1: .70 vs .51, d = .91.
- Delayed vs immediate feedback, Exp. 1 (feedback 10 minutes later, test 1 day later): .73 vs .68, d = .28. **Not statistically significant.**
- Delayed vs immediate feedback, Exp. 2 (feedback 1 day later, test 1 week later): .70 vs .60, d = .47, p_rep = .93.
- Answer-until-correct feedback equalled standard feedback (.71 vs .71 in Exp. 1; .64 vs .65 in Exp. 2).
Caveats: lab, general-knowledge prose, college students. The authors attribute the delay benefit to spacing. Only the longer delay produced a reliable advantage.
Without typing: **directly on MC tests.** Giving feedback matters far more (d = .91) than when it's given. A reliable timing benefit appeared only with a 1-day delay. Letting learners keep picking until correct neither helped nor hurt.

### [S17] Feedback with MC testing: Butler & Roediger (2008), Memory & Cognition 36(3) `FULL`
URL: https://mrbartonmaths.com/resourcesnew/8.%20Research/Formative%20Assessment/Feedback%20enhances%20the%20positive%20effects%20and%20reduces.pdf
Finding: MC testing can teach false "lure" answers. Both immediate and delayed feedback increased correct answers and reduced lure intrusions on a 1-week cued-recall test, compared with no feedback. Feedback was shown for 10 seconds, either right after each response or at the end of the test. Delayed (end-of-test) feedback beat immediate: overall M = .56 vs .45 (main effect of feedback condition F(2,138) = 66.79, η²p = .49).
Caveats: lab, prose passages.
Without typing: directly relevant to MC. Always give feedback (MC without it can plant wrong answers), and showing it at the end of the set beat showing it after each item.

---

## E. Spacing, relearning dose and schedulers

### [S18] How much is enough? Rawson & Dunlosky (2011), JEP: General 140 `ABSTRACT`
URL: https://doi.org/10.1037/a0023956 (abstract via Europe PMC, PMID 21707204)
Finding: three experiments, 533 students, conceptual definitions, more than 100,000 hand-scored short-answer recalls. Items were practised to 1 to 4 correct recalls in the first session, then relearned to 1 correct in 1 to 5 later sessions. Retention was tested 1 to 4 months later. Initial criterion and relearning were subadditive: criterion mattered a lot before relearning and little after it. Relearning gave big retention gains at small extra cost. Recommendation: **3 correct recalls initially, then 3 widely spaced relearning sessions.**
Caveats: abstract only. Recall was typed, so it isn't known whether "correct on a choice item" carries the same dose-response.
Without typing: **no direct evidence.** A correct MC response is easier than a correct recall, so 3 correct choices is probably a weaker dose than 3 correct recalls. Shuffling options and rotating item variants between repeats would at least stop learners passing by remembering where the answer sat.

### [S19] Successive relearning, guide for educators: Dunlosky, Wissman, Greve et al., in *In Their Own Words* (APA Div. 2, 2023) `FULL`
URL: https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-successive-relearning-dunlosky-greve-badali-wissman-rawson.pdf
Finding (classroom studies summarised):
- Rawson et al. (2013): successive relearning raised exam scores by over 10% vs business-as-usual. The exam asked students to *apply* the concepts (near transfer). Twenty-four days later, students recalled over 60% of successively relearned concepts vs under 20% of self-studied ones.
- Janes et al. (2020): about a 10% exam boost in biopsychology.
- Higham et al. (2022), time-matched against restudy: more recall of practised terms at 42 and 68 days, but "the benefit was minimal for transfer and new questions".
- Problem-solving study: d = .28 on novel problems.
- Relearning is fast: 30 to 40 minutes to learn 8 to 10 definitions, about 15 minutes for the first relearning session, under 5 for the next.
Caveats: written by the technique's proponents. Effects on far transfer are small.
Without typing: these studies used self-scored recall. There is no evidence here on choice formats. The Higham result is a warning: repeating the *same* items builds retention of those items, not transfer.

### [S20] Expanding vs uniform spacing: Latimier, Peyre & Ramus (2021), Educational Psychology Review `ABSTRACT`
URL: https://doi.org/10.1007/s10648-020-09572-8. Abstract read verbatim at https://ifp.nyu.edu/2020/journal-article-abstracts/s10648-020-09572-8/
Finding: 29 studies. Spaced vs massed retrieval practice: g = 0.74 (39 effect sizes). **Expanding vs uniform schedules: g = 0.034, not significant (54 effect sizes).** Expanding schedules did better the more times an item was tested. Conclusion: the widely held belief that intervals should keep increasing is not supported.
Caveats: abstract only. Most studies are short-term lab studies.
Without typing: n/a. For the site, this means the exact *shape* of the 1/3/7/16/35/90/180 ladder matters much less than having spacing at all. Rewriting the scheduler is not where the learning gains are.

### [S21] Spacing vs repetition under a time budget: Cao, Yan, Sana & Carvalho (2025), Proc. CogSci 47 `FULL`
URL: https://par.nsf.gov/servlets/purl/10620812 (https://escholarship.org/uc/item/61p4p686)
Finding: two experiments, N = 1,589, Indonesian vocabulary, fixed study time. Trading spacing for more repetitions *improved immediate test performance*, especially for hard items. Spacing pays off only once learners have had enough repetitions to retrieve successfully.
Caveats: vocabulary, and the outcome was the immediate test. Not a test of long-term retention.
Without typing: n/a. This supports keeping a firm in-session "repeat until right" step before items enter the spaced ladder, which the site already does.

### [S22] Open spaced-repetition benchmark (FSRS and the DSR model): open-spaced-repetition/srs-benchmark (accessed 2026-12-11) `FULL`
URL: https://github.com/open-spaced-repetition/srs-benchmark (README), plus https://expertium.github.io/Benchmark.html
Finding: dataset of about 727 million Anki reviews from 10,000 users (9,999 collections evaluated). The task is predicting the probability of recall on the next review. Metrics: log loss, RMSE(bins), AUC. Rows I read from the README table **"without same-day reviews"**:

| Model | Log loss | RMSE(bins) | AUC |
| --- | --- | --- | --- |
| FSRS-7 | 0.3401 | 0.0634 | 0.7167 |
| FSRS-7, default parameters (no per-user fit) | 0.3620 | 0.0910 | 0.7029 |
| FSRS-6 | 0.3460 | 0.0653 | 0.7034 |
| FSRS-4.5 | 0.3625 | 0.0764 | 0.6891 |
| HLR | 0.4694 | 0.1275 | 0.6369 |
| AVG (constant baseline) | 0.3945 | 0.1034 | 0.4997 |
| LSTM | 0.3332 | 0.0538 | 0.7329 |

DSR stands for Difficulty, Stability and Retrievability, where retrievability is p(recall). The Expertium page says FSRS-6 beats SM-2 for 99.6% of users but calls that comparison "not fully fair", because SM-2 doesn't output probabilities. **I saw no SM-2 row in the README table.**
Caveats: this measures **prediction of recall on Anki flashcards, not learning outcomes.** The README includes a deliberately gamed model ("RMSE-BINS-EXPLOIT") that gets the best RMSE(bins) with a terrible log loss, so the metric can be exploited. Neither source shows that better prediction produces better retention.
Without typing: FSRS needs a grade per review. The site's Guessing/Unsure/Sure rating plus correctness could serve as that grade. A better scheduler's benefit is **efficiency** (fewer reviews for a target retention), not a proven retention gain. Combined with S20, this is lower priority than content features.

### [S23] Sleep between learning and relearning: Mazza et al. (2016), Psychological Science 27 `ABSTRACT`
URL: https://doi.org/10.1177/0956797616659930 (abstract via Europe PMC, PMID 27530500)
Finding: 40 participants learned foreign vocabulary to perfect performance, then relearned 12 hours later. One group slept between the sessions; the other had a waking day between them. Sleeping between sessions halved the practice needed and gave much better retention at 1 week and 6 months.
Caveats: n = 40, vocabulary, abstract only.
Without typing: n/a. The site's first review at 1 day already spans a night's sleep, so there is little to add beyond perhaps suggesting evening learning sessions.

### [S24] Sleep benefit in episodic memory: Shakoor & Erdfelder, meta-analysis (PsyArXiv preprint, 2022 version) `ABSTRACT`
URL: https://doi.org/10.31234/osf.io/r2an6 (abstract via Europe PMC)
Finding: 823 effect sizes, 271 samples, 177 articles. Sleep vs equal wake: g = 0.44. After correcting for selective reporting, g = 0.28. The benefit was larger when items were studied more than once, for free recall, and for natural night sleep.
Caveats: preprint record (the authors are listed as in Europe PMC). Episodic and word memory, not technical skill.
Without typing: n/a. This is not a feature the site can build beyond scheduling nudges.

---

## F. Interleaving and desirable difficulties

### [S25] Randomised controlled trial of interleaved math practice: Rohrer, Dedrick, Hartwig & Cheung (2020), Journal of Educational Psychology `ABSTRACT`
URL: https://doi.org/10.1037/edu0000367
Finding: a preregistered cluster RCT in 54 seventh-grade math classes over 4 months. On an unannounced test a month later, the interleaved group scored 61% vs 38% for the blocked group, d = 0.83. Teachers implemented it without training.
Caveats: math problem types that need *choosing a strategy*; "important caveats remain" (the authors). Abstract only.
Without typing: there is no direct evidence on format. The mechanism is choosing which strategy applies, which the site's "which one fits?" discrimination items already train. **Already on the site.**

### [S26] Desirable difficulties: Bjork & Bjork (2011) chapter, and Bjork & Bjork (2020), JARMC 9(4) `FULL`
URL: https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf ; https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2021/01/RABjorkELBjorkJARMAC2020ForPostingSingleSpaced.pdf
Finding: the desirable difficulties are varying the conditions of practice, interleaving, spacing, generation and testing. They are desirable only when the learner has the background to respond successfully; otherwise they become undesirable difficulties. Varying conditions helps most when the final test is under novel conditions.
Caveats: a conceptual review with no pooled numbers.
Without typing: **varying the conditions** (different surface scenario, wording, diagram for the same concept on each review) is the desirable difficulty the site doesn't yet do systematically. The "must be able to succeed" boundary argues for matching difficulty to the learner (see S08).

---

## G. Multimedia and dual coding

### [S27] Multimedia design for learning, a meta-meta-analysis: Noetel et al. (2022), Review of Educational Research `FULL` (preprint)
URL: https://doi.org/10.31234/osf.io/pynzr (published DOI 10.3102/00346543211052329)
Finding: 29 reviews, 1,189 studies, 78,177 participants. Eleven principles had significant positive effects on learning:
- spatial contiguity (labels on the diagram, not in a legend): g = 0.63 [0.55, 0.71], k = 58
- contiguity overall: g = 0.74, k = 46
- temporal contiguity: g = 0.78, k = 13
- signaling (cues for where to look): g = 0.43 [0.35, 0.50], k = 209
- modality (narration vs on-screen text): g = 0.38, k = 86
- segmenting: g = 0.34 [0.30, 0.38], k = 123
- personalisation: g = 0.33
- removing seductive details: g = 0.33 [0.18, 0.48], k = 68
- animation vs static graphics: g = 0.23 [0.12, 0.33]
- pedagogical agents: g = 0.19

Good design mattered more for complex material and system-paced media than for self-paced pages.
Caveats: most included reviews scored low on quality criteria (only 2 of 29 reported duplicate screening, and only 1 did a formal quality assessment). Self-paced web pages benefit less.
Without typing: these are content and layout rules, not interactions. They apply directly to the site's figures and simulators.

---

## H. Metacognitive calibration

### [S28] Interventions for monitoring accuracy in problem solving: Janssen & Lazonder (2024), Educational Psychology Review `ABSTRACT`
URL: https://doi.org/10.1007/s10648-024-09936-4
Finding: 35 studies. All interventions combined improved monitoring accuracy slightly, g = 0.25. What helped: whole-task interventions, metacognitive knowledge, and **external standards** (comparing one's own answer against a standard). Interventions that changed the *timing* of judgments hurt. Effects were larger in the lab than in classrooms, and for retrospective confidence judgments than for judgments of learning.
Caveats: small effect, abstract only.
Without typing: the site's confidence rating plus "how often Sure was right" is an external-standard, retrospective-confidence design, which is the kind this meta-analysis found works. **Already on the site.** Expect modest gains.

### [S29] Tools that foster monitoring: Dignath, van Ewijk, Perels & Fabriz (2023), Educational Psychology Review `ABSTRACT`
URL: https://doi.org/10.1007/s10648-023-09718-4
Finding: 32 intervention studies, 109 effect sizes, 3,492 participants. Monitoring tools (journals, portfolios, rubrics) improved achievement by d = 0.42, self-regulated learning by d = 0.19 and motivation by d = 0.17. Effects were highest when the tool covered both content and learning behaviour, prompted metacognitive monitoring, and ran in shorter studies.
Caveats: abstract only. The tools are mostly written journals and rubrics.
Without typing: no direct evidence for choice-only tools.

---

## I. Deliberate practice

### [S30] Deliberate practice and performance, a meta-analysis: Macnamara, Hambrick & Oswald (2014), Psychological Science 25(8) `FULL`
URL: https://www.psychologie.uzh.ch/dam/jcr:658d39fe-2f4b-467f-9ae2-ffeb25caf2b6/McNamara.PsychSci.25.2014.pdf
Finding: overall r = .35, so deliberate practice explained 12% of performance variance. By domain: games 26% (r = .51), music 21% (r = .46), sports 18% (r = .42), **education 4% (r = .21)**, professions under 1% (r = .05, not significant). It explained more in highly predictable activities (24%) than in unpredictable ones (4%).
Caveats: correlational, mostly retrospective practice logs. **A corrigendum was published in 2018** (DOI 10.1177/0956797618769891, seen in Europe PMC; I didn't read it). Contested by Ericsson's camp. Follow-up: Macnamara & Maitra (2019, Royal Society Open Science, `ABSTRACT`, https://doi.org/10.1098/rsos.190327) failed to replicate Ericsson et al. (1993)'s core violin finding, with an effect "considerably smaller than the original".
Without typing: n/a. The takeaway is negative: "deliberate practice" isn't a reliable lever for academic learning. Its useful ingredients (targeted practice on weaknesses, immediate informative feedback) are already covered by retrieval, relearning and feedback.

---

## J. Mastery learning and tutoring

### [S31] The 2 sigma problem: Bloom (1984), Educational Researcher 13(6) `FULL`
URL: https://web.mit.edu/5.95/readings/bloom-two-sigma.pdf (OCR'd copy read at https://www.gwern.net/doc/psychology/1984-bloom.pdf)
Finding: in studies by Bloom's students (Anania, Burke; grades 4, 5 and 8; probability and cartography), the average tutored student scored about 2 SD above conventional class instruction (above 98% of the control class). Mastery learning was about 1 SD above (84th percentile).
Caveats: a few short, small dissertation studies with experimenter-made tests. Tutoring was combined with mastery learning (formative tests plus corrective feedback), so "2 sigma" is not tutoring alone. Not borne out by later syntheses (S32, S34).
Without typing: n/a.

### [S32] Mastery learning reconsidered: Slavin (1987), Review of Educational Research 57(2) `FULL`
URL: https://www.gwern.net/doc/psychology/1987-slavin.pdf
Finding: a best-evidence synthesis of group-based mastery learning in K-12 over at least 4 weeks. It found "essentially no evidence" of effects on standardized achievement tests. Effects on experimenter-made tests were generally positive but moderate, with little evidence that they lasted. Slavin reports that earlier meta-analyses claimed 0.52 (pre-college) and 0.54 (college) (**Kulik et al. 1986**), and 0.94, 0.72 and 0.65 by level (Guskey & Gates 1985).
Caveats: older, school-based, group-paced mastery learning. Slavin argues the cost is coverage versus mastery.
Without typing: n/a. For the site, mastery gating's effect depends heavily on whether the test measures exactly what was drilled.

### [S33] Effectiveness of mastery learning programs: Kulik, Kulik & Bangert-Drowns (1990), Review of Educational Research 60(2) `ABSTRACT`
URL: https://doi.org/10.3102/00346543060002265 (abstract via OpenAlex)
Finding: 108 controlled evaluations found positive effects on exam performance in college, high school and upper elementary. Effects were stronger for weaker students and varied with the mastery procedures, design and content. Mastery may increase time on task, and self-paced mastery programs often reduce college completion rates.
Caveats: abstract only. **No effect size is attributed here**: the 0.52 figure I saw sourced to this paper belongs to Kulik et al. (1986) per S32, and the 1990 paper's own number I did not read.
Without typing: n/a. The completion-rate warning matters for a self-paced site: strict gates can make people quit.

### [S34] Human tutoring vs intelligent tutoring systems: VanLehn (2011), Educational Psychologist 46(4) `ABSTRACT`
URL: https://doi.org/10.1080/00461520.2011.611369 (abstract via OpenAlex)
Finding: the field expected answer-based systems, intelligent tutoring systems and human tutors to reach d = 0.3, 1.0 and 2.0 respectively. The review found human tutoring at d = 0.79 and intelligent tutoring systems at 0.76, "nearly as effective as human tutoring".
Caveats: abstract only. Search snippets give answer-based (0.31) and substep-based (0.40) figures, which I could **not verify** and don't attribute here.
Without typing: the abstract's distinction is the *granularity* of interaction (step-based vs answer-based). That suggests step-level choice tasks (S08: verify or choose the next step) could carry more of the tutoring benefit than whole-answer MC. This is an inference, not a tested claim.

---

## K. Knowledge tracing

### [S35] Deep knowledge tracing: Piech et al. (2015), NeurIPS `FULL`
URL: https://arxiv.org/pdf/1506.05908
Finding: RNNs predicted student correctness better than earlier models across knowledge-tracing datasets. The paper claims "a 25% gain in AUC over the best previous result". Its Table 1 shows BKT at 0.67 vs DKT (LSTM) at 0.86 on ASSISTments, and 0.85 on Khan Academy data. It also proposes using the model to choose the curriculum.
Caveats: this is a prediction metric. The curriculum experiments were simulations, not learning trials with students.
Without typing: n/a (it works on correct/incorrect logs, which choice items provide).

### [S36] How deep is knowledge tracing? Khajah, Lindsey & Mozer (2016), EDM `FULL`
URL: https://arxiv.org/pdf/1604.02416
Finding: classic BKT reached AUC 0.73 on ASSISTments (not the 0.67 reported by Piech et al.; the gap traces to how AUC was computed). BKT with forgetting and other published extensions (BKT+F reached 0.83) matched DKT. The authors conclude DKT's gains "do not come from the discovery of novel representations".
Caveats: also prediction only.
Without typing: for a site this size, a per-concept mastery estimate (BKT-style, with forgetting) is enough. Deep models aren't justified. No source here shows knowledge tracing *improves learning* by itself; its value is deciding what to show next.

---

## Topic coverage check

| Requested topic | Entries |
| --- | --- |
| Worked / faded examples, expertise reversal | S07, S08, S06 |
| Self-explanation | S10, S11 |
| Elaborative interrogation | S11 (practitioner piece; PSPI abstract only) |
| Generation effect | S12 |
| Concrete examples | **No source opened** (see below) |
| Dual coding / Mayer multimedia | S27 |
| Feedback timing and content | S15, S16, S17, S01 |
| Retrieval for transfer / application (Agarwal, Pan & Rickard) | S01, S02, S03, S04 |
| Successive relearning dosing | S18, S19, S21 |
| Spacing schedules, FSRS / DSR | S20, S22 |
| Desirable difficulties | S26 |
| Interleaving of problem types (Rohrer) | S25, S11 |
| Metacognitive calibration interventions | S28, S29 |
| Errorful generation | S13, S14 |
| Testing effect on complex materials | S05, S06, S01 |
| Cognitive load theory | S09, S08 |
| Deliberate practice (Macnamara) | S30 |
| Sleep / consolidation | S23, S24 |
| Mastery learning, Bloom 2-sigma, critiques, VanLehn | S31, S32, S33, S34 |
| BKT / DKT | S35, S36 |

## Could not open (no numbers attributed)

- **Karpicke & Aue (2015)**, "The testing effect is alive and well with complex materials", Educational Psychology Review 27, 317–326, DOI 10.1007/s10648-015-9309-3. Springer bot challenge; no abstract in OpenAlex, Semantic Scholar or Crossref.
- **Rawson (2015)**, "The status of the testing effect for complex materials: still a winner", same issue. Not attempted beyond the search.
- **Rawson, Thomas & Jacoby (2015)**, "The power of examples", Educational Psychology Review 27, 483–504, DOI 10.1007/s10648-014-9273-3 (concrete examples). Springer bot challenge, no abstract in any index, ouci mirror returned 403. **Concrete examples therefore have no verified source in this file.**
- **Adesope et al. (2017)** full text: the WSU PDF returned 403. Only the abstract (S04) was read, so the per-format effect sizes are unverified.
- **Barbieri et al. (2023)** full text: Springer bot challenge. Abstract read via repost (S07).
- **Dunlosky et al. (2013)** PSPI full monograph: the SAGE and Charles University links returned HTML or login pages. Abstract only, plus the AFT practitioner version (S11).
- **VanLehn (2011)** full text: no open copy found; ERIC returned ECONNRESET.
- **Kulik, Kulik & Bangert-Drowns (1990)** full text: Typeset returned HTML, JSTOR not attempted. Abstract only (S33).
- **Latimier et al. (2021)** full text: no preprint found. Abstract only (S20).
- PMC pages (e.g. PMC7567101) returned a bot-verification page and weren't used.
