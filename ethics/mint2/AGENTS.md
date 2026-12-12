# AGENTS.md: mint 1.1 (the `mint2` project)

A plan, written 6 December 2026, for the next version of the MINT follow-up
study, to run next semester (spring 2027). Nothing in it is approved or built
yet. The notes on the app itself are in the root `AGENTS.md`.

## What it is

A **new ethics application**, submitted by the placement student, for an
extended version of the approved MINT follow-up (2026-2817-3620, see
`../mint_followup/`). It is connected to that study under 2.2 and reuses most
of its answers, the way `../emoreg/application_answers.md` does.

**Why a new application rather than an amendment**: the current study
(`mint`, 1.0, this semester, SONA experiment 2102) stays as it was approved,
with its own data, consent form and reference, so the two versions can be told
apart. The sexuality level changes the risk case and is better argued in an
application of its own than slipped into an amendment. A new application also
gets its own consent form, on which the placement student can be named.

## What it asks

- **Core** (all participants, credited): the current `mint` core (General,
  Brain-Body Axis, AI Attitudes, Mood & Health) plus **Character** (HEX-ACO-18
  with the KSE-G), **Archetypes** (OSAI-PM) and perhaps **The World** (PI-18
  and the five tertiary primals). All three are already approved as optional
  in 1.0. Only their place changes. **Perhaps also a change to an existing
  level**: Mood & Health's health questions gain one screen of diagnosed
  physical conditions, out of the medical history commented out there (see
  **A medical history, perhaps**, below).
- **Optional** (after the interim, unrewarded): two levels no approved
  application covers, **Your Hyborian Hero** and **Sexuality**, beside what is
  already approved: what is left of 1.0's optional set (Mind & Heart, Where You
  Stand, and The World if it stays optional) and **Storm & Calm** and **Truth &
  Lies**, which the emoreg application covers. So this application is
  submitted once emoreg's is approved, and cites its reference.

**Length.** By the timeline's `minutes` (a third of the way up the pilots'
times, so a little under the median) the current core is 22 minutes and runs
at about 15 on SONA. Character, Archetypes and The World add 5, 4 and 6, so
the new core would be about 37 by `minutes` and about 30 in practice (about 24
without The World). That is still roughly what 2 SONA credits pay for, but it
wants checking on the first runs. The optional set would be about 30 minutes
by `minutes`.

## What the application has to cover beyond the parent's

- **4.0.1 and the consent form**: the new duration and credit.
- **4.1.1**: the new core and optional sets.
- **5.7.1, Article 9**: sex life and sexual orientation (Sexuality), and
  religious or philosophical belief (the Hyborian level's Afterlife and
  Indifference items ask about gods and life after death), beside the health
  and political items the parent already declares.
- **5.9.1, the low-risk case, for Sexuality**: explicit items (kinks including
  consensual non-consent and humiliation, partner counts), "I'd rather not
  say" on every item there, met only by choice since it is optional, and the
  consent statement already written for it (`data-block="sex"` in
  `index.html`, not yet approved). Its own blockers are listed at the head of
  `content/block_sex.js`.
- **What is shown back**: the parent promises no score, percentile or ranking
  on the symptom measures and the political items. The sexuality level shows
  standings ("kinkier than 63% of people", the volcano's three), and the
  application has to describe them. The Hyborian card shows none. Storm & Calm
  and Truth & Lies are as emoreg's application describes them.
- **The item list**: the parent's 4.1.1 links to the Content table in `docs/`,
  which describes `mint` 1.0 (`data/synthetic/codebook.js` walks `mint` by
  default). The new application needs a table or PDF of what `mint2` asks.

## A medical history, perhaps

Not decided (6 December 2026). The 1.0 health block's medical history
(`somatic` in `content/block_health.js`) is commented out: as written it was
seven screens, one an organ, too long for what it gave. **One screen of it
would be worth bringing back to the core**, on the evidence of the MINT's own
second validation study (`RECHERCHE/Studies/InteroceptionScale/study2`,
N = 737 after cleaning), which asked a longer form of the same checklist.

**What study 2 shows** (Cohen's d against everybody without the condition,
the MINT scored the app's way; a positive d is more sensitive to, or more
confused by, that organ):

| Condition | n (%) | The facet of the same organ |
|---|---|---|
| Cardiac arrhythmia (palpitations) | 28 (3.8%) | heart 1.39; Bodily Sensitivity OR 3.6 with sex, age and the PHQ-4 controlled, p < .001 |
| Irritable bowel syndrome | 86 (11.7%) | gut 0.63, urinary and bowel confusion 0.52 |
| Eczema | 98 (13.3%) | skin 0.48 |
| Psoriasis | 39 (5.3%) | skin 0.68, every other facet near 0 |
| Asthma | 70 (9.5%) | breathing 0.22, weak |
| High blood pressure, sleep apnoea, reflux | 27 to 64 | none over 0.3 |

A diagnosis of one organ goes with the facet of that organ and not the
others, and conditions that cannot be felt go with nothing: a known-groups
test of convergent and discriminant validity, which is one of the follow-up's
aims, and a test of whether it replicates. On top of that, the number of
conditions goes with lower Bodily Clarity (z = -8 with the PHQ-4 controlled).
Fibromyalgia, migraine and endometriosis showed nothing once the PHQ-4 was
controlled. **Caveats**: study 2 is partly the sample the 33 items were chosen
in, and of the 33 conditions tested only arrhythmia clearly survives a
Bonferroni correction (IBS and eczema miss it narrowly). The strongest broad
effects were three symptoms in the old list (dizziness, frequent urination,
shortness of breath), left out because they nearly restate MINT items; the
HiTOP-BR's Bodily Complaints asks about symptoms already. The analysis was a
one-off and its script is not in the repository.

**What it would ask**: the commented-out `somatic` questionnaire in the
`health` block, brought back and cut to one multi-select item, after the
psychiatric history and shaped like it: cardiac arrhythmia, irritable bowel
syndrome, eczema, psoriasis, asthma, chronic fatigue syndrome, joint
hypermobility syndrome
(weak in study 2, n = 17, but the hypothesis linking hypermobility,
interoception and anxiety is a Sussex one) and high blood pressure (the
silent control, though young samples will have few cases), with "Something
else", "None of these" and "I'd rather not say". Everything that had fewer
than five cases in study 2 is left out. About fifteen seconds.

**For the application**: health data are declared already (the mental health
history, the HiTOP-BR), so 5.7.1 gains no new category. It is described as a
change to an existing questionnaire, the health questions, under the draft's
"minor changes" bullet (the bracketed text under Other changes below), rather
than as a new questionnaire.

## The study description (draft)

Organised as the changes from the approved study, then what is asked. The form
takes plain text only. Square brackets are still to settle: the emoreg
reference, whether The World goes in the core, the medical history, the length
and the credit. The
title is the approved form's own (2.1).

```
This application proposes the following improvements and changes to the
study "Placement Project: MINT questionnaire validation follow-up" (ref.
2026-2817-3620):

- Making questionnaires previously approved as optional part of the
  mandatory core: the fuller personality inventory (HEX-ACO-18) with the short
  social desirability scale (KSE-G), the questions inspired by the
  Pearson-Marr archetype indicator[, and the Primals Inventory].
- Adding new optional questionnaires (see below).
- Making some minor changes to existing questionnaires (see below).

Mandatory questionnaires

The core set, completed by all participants and the only part rewarded with
credit or payment, is:

- The MINT, the instrument under validation.
- A brief personality inventory (Five-Item Personality Inventory; Gosling et
  al., 2003) and a set of single-item trait scales measuring self-esteem,
  self-concept clarity, self-efficacy, meaning in life, life satisfaction,
  narcissism, self-rated health, perceived stress and the valuing and seeking
  of beauty, and two self-placements (how intelligent and how attractive the
  participant thinks they are, compared with other people).
- A questionnaire on beliefs about artificial intelligence technology (BAIT).
- Symptom measures: the PHQ-4, a single-item measure of sleep quality,
  reported mental [and physical] health history, and the HiTOP Brief Report
  (Simms et al., 2026), which measures six dimensions of psychopathology over
  the past twelve months.
- Previously optional: a fuller personality inventory (HEX-ACO-18; Olaru &
  Jankowsky, 2022) together with a short social desirability scale (KSE-G;
  Kemper et al., 2014).
- Previously optional: questions inspired by the Pearson-Marr archetype
  indicator (PMAI).
- [Previously optional: the short form of the Primals Inventory (PI-18;
  Clifton & Yaden, 2021) and five further scales of the Primals Inventory
  (Clifton et al., 2019).]

The procedure is as approved: the survey opens with demographic questions and
the brief trait scales, and the participant then chooses the order of the
remaining parts of the core set, two of them, drawn at random, being offered
at each step. The core set takes about [30] minutes and is rewarded as before
([2 SONA credits]).

New optional questionnaires

- A set of 24 statements written for this study on values and beliefs
  (honour, ambition and luxury, civilisation, living briefly and intensely,
  fate and the gods, what comes after death, inborn gifts and bodily
  pleasure), framed around the fictional Hyborian Age of Robert E. Howard's
  stories. The feedback names which of eleven fictional hero types the answers
  are closest to.
- A set of questions on sexuality: relationship status, sexual orientation,
  the number of sexual partners, a masculine-feminine self-placement, the
  short form of the Sexual Inhibition/Sexual Excitation Scales (SIS/SES-SF;
  Carpenter et al., 2010; 14 items, slightly adapted), and fifteen sexual
  interests and practices ranging from common to rare (sexting, rough sex,
  anal sex, power exchange, bondage, sex toys with a partner, group sex, sex in
  public, consensual non-consent role-play, pain, filming oneself with a
  partner, humiliation, orgasm control, watching a partner with someone else
  and being treated as an object), nine of them asked from both sides, each
  answered as how appealing it is and how often it has been done. Every
  question in this set can be declined with "I'd rather not say". These are
  data about sex life and sexual orientation and are treated as special
  category data (see 5.7.1 and 5.9.1); they are collected anonymously like the
  health and political items.

The rest of the optional set is as already approved: the brief measures of
attention and self-control, emotional reactivity and coping and the questions
on social and political views[, and the Primals Inventory] (approved in
2026-2817-3620), and the emotion regulation and loneliness questionnaires and
the Lying Profile Questionnaire (approved in [emoreg reference]).

Other changes

[The health questions of the core, which ask about diagnosed mental health
conditions and their treatment, gain one question on diagnosed physical health
conditions: which of a short list the participant has been diagnosed with
(cardiac arrhythmia, irritable bowel syndrome, eczema, psoriasis, asthma,
chronic fatigue syndrome, joint hypermobility syndrome and high blood
pressure), with "Something else", "None of these" and "I'd rather not say". A
longer version of this list was asked in the previous validation study of the
MINT, where diagnosed conditions of an organ went with higher scores on the
MINT's questions about that organ; asking it again tests whether this
replicates. Like the mental health history, these are health data, already
declared as special category data (see 5.7.1).]
```

**What has changed in the approved questionnaires since 23 October 2026**,
for deciding whether "minor changes" is worth its bullet: the archetypes' and
the CERQ's attention checks spell out "two" instead of the digit, and one
sentence of the archetypes' introduction is reworded. Nothing in what is
asked or how it is scored has changed. The medical history, if it goes in, is
the one change of substance, and keeps the bullet. **The ICAR-16**, approved
as optional, is not asked (out of 1.0), so it is left out of the optional set
above, and a line under Other changes could say so. And the approved 4.1.1
names "five further scales of the Primals Inventory" but not the PI-18
itself, though the item list it links to does, so the draft above names both.

## Building it (after approval, and never before 11 December 2026)

- **A new timeline**, `TIMELINE_MINT2`, named `mint2` in `BATTERIES` and
  asked by `?project=mint2`. **Leave `TIMELINE_MINT` as it is**, so that 1.0
  runs stay readable. The two are told apart by project and not by the app's
  `version`, which emoreg runs would share. The name is a word on purpose: a
  number sorts first among the projects and R and Excel read it as a number.
  The ASIDE levels can be written on it: ASIDE is taken off `all` alone.
- **Not before 11 December 2026**: a new timeline adds random draws at load,
  which would make kept runs of the live `mint` SONA study start again.
- **The medical history, if it goes in, is a change to the `health` block**:
  `somatic` in `content/block_health.js` uncommented and cut from seven
  screens to one item. It wants its row in `ROWS` in `docs/build_slides.py`.
  **`health` is asked by every timeline**, `mint` and `emoreg` included, so
  the change reaches them too: it goes in once `mint` is no longer recruited
  (the SONA study 2102 closed), and once `emoreg`'s approval covers it, by
  naming it in that application before it is sent or by an amendment after.
- **The interim**: its debrief (`content/block_interim.js`) describes 1.0 and
  wants a 1.1 version. `runFacts` hands a text the participant and the source
  but not the project, so it has to be added if the debrief is to depend on
  it.
- **SONA**: the app has one credit link (`SONA_CREDIT`), assuming one SONA
  study live at a time. If emoreg and `mint2` are both on SONA next semester it
  has to become one link per project.
- **Consent form**: the reference and the paragraph on the core depend on the
  project (`data-project` in `index.html`), so `mint2` needs its own.
- **Data**: `data/collected/cleaning.qmd` writes `clean/mint2.csv` on its
  own. It is published only once a line in `.gitignore` lets it through, and
  that line goes in only when the approval covers publishing.
- **Recruitment**: links carry `?project=mint2`, recorded in
  `data/collected/recruitment.md`.

## Its relation to emoreg

The emoreg application (`../emoreg/`, Storm & Calm and Truth & Lies in the
core of `?project=emoreg`) is submitted first. Its core is the current core
plus those two levels. `mint2` asks the same two levels as optional and
describes them by citing emoreg's approval rather than again, so it waits for
that approval and cites its reference.

## Still to decide

- Whether The World goes in the core.
- Whether the health questions gain the medical history, and with which
  conditions (see **A medical history, perhaps**).
- Whether the description keeps its "minor changes" bullet (it does if the
  medical history goes in), and whether it says the ICAR-16 is dropped.
- Which study gets SONA next semester: emoreg, `mint2` or both (see SONA,
  above).
- The credit, once the new core's length is known.
- What the sexuality level shows back, and whether its results can be shared
  (one of its blockers).
