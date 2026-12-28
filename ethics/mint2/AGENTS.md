# AGENTS.md: mint 1.1 (the `mint2` project)

A plan, written 6 December 2026, for the next version of the MINT follow-up
study, to run next semester (spring 2027). Nothing in it is approved or built
yet. The notes on the app itself are in the root `AGENTS.md`.

**The application is drafted** (15 December 2026): every answer in
`application_draft.md`, in the current form's numbering, and the uploads beside
it (`consent_form.docx`, `debrief.docx`, `advert.docx`, `items_core.docx`,
`items_optional.docx`). It is submitted on the portal (project 3860) and locked
until it is reviewed (28 December 2026). **What changed in the app since is in
`amendment.md`**, to be submitted after the review: until that is approved,
`mint2` may ask only what was submitted. This file is why the study is what it
is, and how to build it.

## What it is

A **new ethics application**, submitted by the placement student, Ada Erdem,
for an extended version of the approved MINT follow-up (2026-2817-3620, see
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
  with the KSE-G), **Archetypes** (OSAI-PM) and **The World** (PI-18 and the
  five tertiary primals; decided 14 December 2026). All three are already
  approved as optional in 1.0. Only their place changes. **If the core runs
  too long, The World goes back to optional**, which the author judges needs
  no amendment, since it is approved as optional already. **Also a change to
  an existing level** (decided 14 December 2026): Mood & Health's health
  questions gain one screen of diagnosed physical conditions, out of the
  medical history commented out there (see **The physical conditions**,
  below). **And a change to the BAIT** (AI
  Attitudes, already core): the item changes planned on 13 December 2026
  under PLANNED ITEM CHANGES in `content/block_bait.js`, 31 new statements and
  7 dropped, 27 items becoming 51 during the bridge (ten fewer for somebody
  who never uses AI).
- **Optional** (after the interim, unrewarded): three levels no approved
  application covers, **Your Hyborian Hero**, **Sexuality** and **The
  Unknown** (`lovecraftian`, added 15 December 2026, the day it was built),
  beside what is already approved: what is left of 1.0's optional set (Mind &
  Heart and Where You Stand), **How You Think** (the ICAR-16, approved as
  optional in the parent and left out of 1.0; back on 14 December 2026, now
  in four rounds from easy to hard, skippable as a whole and **always the
  last optional level**, outside the fork, so that a problem test met early
  cannot lose somebody from the rest of the run; all three under Other minor
  changes) and **Storm & Calm** and **Truth & Lies**, which the emoreg
  application covers (approved 14 December 2026, 2026-3537-4402, which this
  application cites).

**Length.** (Checked on 15 December 2026 against the 1.0 runs: the core's median,
results screens included, is 16 minutes over 122 runs, and 25.5 with the three
levels added over the 20 runs that answered them all, so about 29 to 30 with
their results screens and the new questions. About a quarter would take over
35.) By the timeline's `minutes` (a third of the way up the pilots'
times, so a little under the median) the current core is 22 minutes and runs
at about 15 on SONA. Character, Archetypes and The World add 5, 4 and 6, so
the new core would be about 37 by `minutes` and about 30 in practice (about 24
without The World). The BAIT's 24 extra statements and the physical
conditions add about 2 minutes more. The description says about 30 minutes
for 2 SONA credits, the 1.0 rate. It wants checking on the first runs, and
The World is what goes optional if it is over. The optional set would be
about 40 minutes by `minutes`, How You Think's 7 and The Unknown's 3 included
(The Unknown's a guess from its twenty-five items, no run having timed it).

## What the application has to cover beyond the parent's

- **4.0.1 and the consent form**: the new duration and credit.
- **4.1.1**: the new core and optional sets.
- **5.7.1, Article 9**: sex life and sexual orientation (Sexuality), and
  religious or philosophical belief (the Hyborian level's Afterlife and
  Indifference items ask about gods and life after death), beside the health
  and political items the parent already declares. **The Unknown adds no
  category**: its two cyberchondria items (looking up a bodily sensation
  online, feeling worse after reading about symptoms) are health, declared
  already, its six on the supernatural ask whether the occult, exorcism or
  witchcraft would interest somebody, not what they believe, and its question
  on life after death asks whether you would want to know, not whether there
  is one.
- **5.11.1, the low-risk case, for Sexuality** (5.9.1 on the version of the form
  the parent used): explicit items (kinks including
  consensual non-consent and humiliation, partner counts), none of which has
  to be answered ("I'd rather not say" on most, a blank on the partner counts,
  "This doesn't apply to me" on the masculine-feminine scale), in the optional
  set, which can be left at any point, and a consent statement of its own.
  Since 14 December
  2026 the level can also be skipped as a whole: its first screen offers
  "Skip this level" beside Continue, outside the core (`skipLevel`
  in `js/app.js`), so somebody who goes on with the optional set is
  never made to answer it. **Precedent at Sussex**
  is in `examples/`: two applications from Zoltan Dienes's lab on sexual
  fantasies. 2026-1468-2405 is approved (2026-3648-4230 says it is an exact
  duplicate of it, "which has already been approved"), and 2026-3648-4230,
  dated 3 December 2026, the author reports approved. Both show participants
  erotic videos with dominant, submissive and promiscuous themes after a
  relational-anxiety induction. **Both ticked No to being considered low
  risk** (5.9 and 5.11, checked on the rendered pages), so they went through
  high-risk review. The description cites them as approved studies that go
  much further than this one, and does not call them low risk. **mint2 asks
  for low risk all the same** (decided 15 December 2026); the committee can
  disagree, and it then goes to full review.
- **What is shown back**: the parent promises no score, percentile or ranking
  on the symptom measures and the political items. The sexuality level shows
  one standing ("kinkier than 63% of people"). 4.1.1 and 5.11.1 also describe
  one on arousal, the volcano's, which has been hidden since 24 December 2026.
  The Hyborian card shows none, and nor does The Unknown's: a role out of
  eight, and three stats each placed along its own scale, against nobody (the cyberchondria items are shown nowhere,
  and the card never says "madness" or "sanity"). Storm & Calm and Truth &
  Lies are as emoreg's application describes them.
- **The BAIT's twelve statements on relating to AI** (Companion, Oracle,
  Consciousness, Presence) sit near mental health ("AI psychosis" is where
  the plan comes from) and nothing in the parent is like them. They are
  described in plain words, as how people relate to AI chatbots, and not by
  where they come from. They add no Article 9 category.
- **"No item asks about suicidal ideation, self-harm or illegal activity"**
  (the parent's 5.9.1) is kept as it stands, and so is "Sex in public, where
  you might be seen" (`Sex_Kink_Public`). Decided on 14 December 2026: the
  item asks about a public place, not about sex in front of unwilling people.
  (Raised because sex where others might see can be an offence in England,
  outraging public decency.) Light & Dark's deeds would not pass that
  sentence (theft, hitting somebody, criminal damage), which is one reason
  they are not in `mint2`.
- **Accounts: none** (decided 15 December 2026). The application says no name,
  email address or IP address is recorded, so `mint2`'s links must never carry
  `?account`, which keeps the run on the hub, where an email can be added.
- **Prolific's personality scores are not mentioned** (decided 15 December
  2026). 9.5.3 says the platform's code matches a run to the platform's own
  records, for instance to confirm its credit or payment.
- **The item list**: `items_core.docx` (the whole core, what is new marked) and
  `items_optional.docx` (the three new levels). The `docs/` table describes
  `mint` (`data/synthetic/codebook.js` walks it by default), and wants rows in
  `ROWS` for the new levels' questionnaires only if it is ever to describe
  `mint2`.

## The physical conditions

Decided on 14 December 2026: they go in, as described below (the reasoning
was written on 6 December, when it was still a proposal). The 1.0 health block's medical history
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
interoception and anxiety is a Sussex one), high blood pressure (the
silent control, though young samples will have few cases) and migraine (the
felt control, added 16 December 2026: common, diagnosed, of no organ the MINT
asks about, and null in study 2 with the PHQ-4 controlled, so a null it should
replicate where high blood pressure has too few cases to show one), with
"Something else", "None of these" and "I'd rather not say". Everything that had fewer
than five cases in study 2 is left out. About fifteen seconds.

**For the application**: health data are declared already (the mental health
history, the HiTOP-BR), so 5.7.1 gains no new category. It is described as a
change to an existing questionnaire, the health questions, with a bullet and
a paragraph of its own in the description below, rather than as a new
questionnaire.

## The study description

In `application_draft.md`, split between 4.0.1 (the changes from the approved
study) and 4.1.1 (what is asked). Settled on 14 December 2026: The World goes
in the core, the physical conditions go in, the length is about 30 minutes for
2 SONA credits, and what else changed is one list under "Other minor changes".

**What "Other minor changes" covers**, being everything else that changed in
the approved questionnaires since 23 October 2026: the archetypes' and the
CERQ's attention checks spell out "two" instead of the digit, the CERQ's then
asking for four (15 December 2026) so that the two differ, and the RESS's
(Storm & Calm, approved under emoreg) names "Most of the time" in plain words
where it asked for "Sometimes" in quotation marks; one sentence of
the archetypes' introduction is reworded, and the interim and the closing ask
the comparison question (12 December 2026; the approved form says the same two
questions are asked again at the end, and there are now three). It also says
that the ICAR-16, approved as optional and left out of 1.0, comes back in a
fixed order from easy to hard (`icarRounds` in `content/block_icar.js`) and
skippable, and that the consent form and debrief are updated. The approved 4.1.1 names "five
further scales of the Primals Inventory" but not the PI-18 itself, though the
item list it links to does, so the draft above names both.

## Building it (after approval, and never before 11 December 2026)

- **A new timeline**, `TIMELINE_MINT2`, named `mint2` in `BATTERIES` and
  asked by `?project=mint2`. **Leave `TIMELINE_MINT` as it is**, so that 1.0
  runs stay readable. The two are told apart by project and not by the app's
  `version`, which emoreg runs would share. The name is a word on purpose: a
  number sorts first among the projects and R and Excel read it as a number.
  The ASIDE levels can be written on it: ASIDE is taken off `all` alone. The Unknown goes in its optional fork like the other new levels: `all` writes it after its fork only so that its draws stay put, and a new timeline has no kept runs to protect. How You Think (`icar`) is on no timeline today, its line on `all` commented out, so `TIMELINE_MINT2` writes it itself, **after the optional fork and outside it**, as the last level before the closing (decided 14 December 2026: a problem test met early may lose somebody from the whole run). It costs little: on the December runs 20 of the 27 that went past the core finished the run. The other way, weighed and left, was to keep it in the fork but never offer it at the first choice nor mark it recommended, which wants a change to how the cards are drawn.
- **Not before 11 December 2026**: a new timeline adds random draws at load,
  which would make kept runs of the live `mint` SONA study start again.
- **The physical conditions are a change to the `health` block**:
  `somatic` in `content/block_health.js` uncommented and cut from seven
  screens to one item. It wants its row in `ROWS` in `docs/build_slides.py`.
  **`health` is asked by every timeline**, `mint` and `emoreg` included, so
  the change reaches them too. `emoreg` was approved without it (14 December
  2026), so either it is asked on `mint2` alone (a block of its own named only
  on `TIMELINE_MINT2`) or `emoreg` is amended.
- **Two wordings to take from `items_core.docx`**: the physical conditions
  question, and the instruction over the BAIT's statements, which loses "for AI
  as it exists today".
- **The BAIT's new items have the same problem, and harder.** The `bait`
  block is asked by `mint`, `emoreg` and `all`, and `emoreg` was approved with
  the BAIT as it is. The new statements are meant to be shuffled in among the
  old ones, so they belong in the same questionnaire, and a copy of the block
  would need a questionnaire key other than `bait`, which `ARCHETYPE_OF`, the
  norms and the cleaning all name. The likeliest way is for `block_bait.js` to
  include the new items only when the run's project is `mint2`, decided at
  load the way `formatMint` is drawn there. The other way is an amendment to
  `emoreg` (and to 2026-2817-3620 if `mint` is ever asked again).
- **The interim**: its debrief (`content/block_interim.js`) describes 1.0 and
  wants a 1.1 version (`debrief.docx`, which adds Rape Crisis to the sources of
  support). `debriefOf` already picks a debrief by project
  (`run.project`, added for emoreg), so this is one more entry.
- **SONA**: `SONA_CREDIT` is the completion link of experiment 2102, which
  closed on 11 December 2026. A SONA study for `mint2` wants its own link
  encoded there (and 2102, and the emoreg study if there is one, as
  disqualifiers). If emoreg and `mint2` are both on SONA at once it has to
  become one link per project.
- **Consent form**: the reference and the paragraph on the core depend on the
  project (`data-project` in `index.html`), so `mint2` needs its own, from
  `consent_form.docx`. **Its statement on the sexuality level replaces the one
  in `index.html`** (`data-block="sex"`), which promises "I'd rather not say"
  on every question, and the partner counts and the masculine-feminine scale
  do not offer it.
- **Data**: `data/collected/cleaning.qmd` writes `clean/mint2.csv` on its
  own. It is published only once a line in `.gitignore` lets it through, and
  that line goes in only when the approval covers publishing. **A shared
  link can be matched to a row of a published file**: it carries the level's
  scores to three decimals, and in the 150 rows of `clean/mint.csv` those are
  unique to one person on every level but AI Attitudes (121 of 138). Both
  stay all the same (the author's decision, 15 December 2026): the sexuality
  level can be shared, and its answers go in the public file.
- **Recruitment**: links carry `?project=mint2`, recorded in
  `data/collected/recruitment.md`.

## Its relation to emoreg

The emoreg application (`../emoreg/`, Storm & Calm and Truth & Lies in the
core of `?project=emoreg`) was approved on 14 December 2026, reference
2026-3537-4402. Its core is the 1.0 core plus those two levels. `mint2` asks
the same two levels as optional and describes them by citing that approval
rather than again. It shares the `bait` and `health` blocks with `mint2`, so
neither may change under it (see Building it).

## Still to decide

- How the BAIT's new items are kept off `emoreg` (see Building it).
- Which study gets SONA next semester: emoreg, `mint2` or both (see SONA,
  above).
- Whether the core's length holds on the first runs (The World goes optional
  if not).

Settled on 15 December 2026: low risk is asked for, no accounts, the sexuality
level's results can be shared and its answers go in the public data file (see
Data, above), and The Unknown's name and items are final (the
application names the instruments, so changing one now wants an amendment).
