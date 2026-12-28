# Changelog

## 1.1.3 — 21 December 2026

Wording and layout from a colleague's test run. What is asked, and every key, are unchanged, but for the Sexuality
level (24 December), which no study asks: only a link naming it reaches it.

- **The Unknown's briefing reads more smoothly**: "how you face the unknown: how much you want to know, how sure you
  like to be of what lies ahead and how hard you find it to leave a problem unsolved. There are no right answers." It
  read "what you do with not knowing: the problems that will not let you rest, how sure you like to be of what is
  coming. There is no right answer."
- **The Unknown's note on "perceived" medical conditions is on a line of its own** under its item (`CSS_Distress_1`),
  as every other item's note is. It ran straight on from "online", with no space between them.
- **"Results as you go."** heads the first of the landing page's reasons to take part, which read "You get told what
  it means."
- **No landmarks where the gauge is horizontal** (24 December): at 760px and under, the gauge no longer has the pins
  of what the descent passes (the deepest scuba dive, the Titanic), nor the cards that popped out of them. A place on
  a line along the foot does not read as a depth, and the cards opened over the answers and the Previous button. A
  wider window has them as before.
- **The profile's web has an order of its own** (26 December), the same for everybody: neighbouring axes are dimensions
  that go together in the answers collected (`WEB_ORDER` in `js/results.js`), each questionnaire's still side by side.
  They stood in the order of each run's levels, so two people's webs could not be compared by eye. The card and the
  landing page's example follow. Scores, links already shared and saved files are unchanged.
- **Honesty-Humility is called Humility** (26 December), two of its three items being about status and money and one
  about sincerity. Its items, their keys and its vote (`Feedback_HonestyHumility`) are unchanged. A link shared before
  carries the old name, and opens without that score.
- **Runs of FakeGen left partway keep all their records** (28 December). The list of its records was staged whole each
  time, and DataPipe refuses a staged record over 16,384 characters, so nothing after some 45 images reached the
  `.partial.json`. Each record is now staged on its own, as a `part`, and `preprocess.R` puts the list back together.
  Finished runs are unchanged.
- **FakeGen asks for a webcam** (28 December), to record where people look, and goes on without one. The recordings are
  saved apart from the runs, one file per block, in a DataPipe experiment and a deposit of their own.
- **A link of its own for Character** (28 December): `start/hexaco/` opens on it and unfurls with a card of its own.
- **The minutes a level is said to take are timed** (28 December), a third of the way up the runs so far, where they
  stood on one to five pilots and said too much: General 2 (it said 3), Brain-Body Axis 3 (8), AI Attitudes 2 (3), Mood
  & Health 4 (8), Character 2 (5), Archetypes 3 (4), The World 3 (6), Mind & Heart 2 (7), Truth & Lies 2 (3) and Storm &
  Calm 4 (6). Where You Stand stays at 5. They are on the cards a next level is picked from, so the choices made before
  and after were made on different numbers.
- **The Sexuality level, after its pilot** (24 December). A file from before has the old words in it, and fourteen
  `SISSES_` items.
  - *Desire asks twelve items*, three for each score, where it asked fourteen: gone are `SISSES_Excitation_2`, `_3` and
    `_5`, `SISSES_Performance_2` and `SISSES_Consequences_3`. Three are reworded to be read once
    (`SISSES_Performance_1`, `SISSES_Consequences_1` and `_2`; the old wordings are beside them in
    `content/block_sex.js`). The norms are moved to the items asked (`data/norms/norms_sisses.R`). Four points, as
    before.
  - *Arousal by the imagination is a score of its own*, `Sexual Excitation: Imagination`: `SISSES_Excitation_4`
    (fantasising, which counted towards `Sexual Excitation`) and two new items, `Sex_Imagination_1` and `_2`. `Sexual
    Excitation` is now arousal by somebody who is there, with "When I see a very attractive person" (the new
    `SISSES_Excitation_7`) for "When I think of" one. Its norm is an estimate.
  - *The volcano is hidden*, and the level closes on the kinks alone. Desire is asked, scored and saved as above and
    read back by nothing (`results: false`): no section, no `Desire` vote in the file, none of its scores in a shared
    link, and the level's badge is the kinks'. The figure is kept, with a fourth part for the Imagination (the chamber
    deep below), for if it comes back.
  - *The kinks' table* says "I'm open to it" for "I'm fine with it", and "Once or a few times" for "Once or twice".
  - *A new crowd for the kinks*, still a placeholder: the Big Kink Survey's adults scored as the level scores its own
    (`data/norms/norms_kinks.R`). The old one was far too kinky: five turn-ons are now kinkier than 49% of people,
    where they were 19%.
  - *The reading always says "kinkier than"*, and no longer "more vanilla than" below the middle. The score is still the
    turn-ons alone.
  - *Three new items* (28 December), saved and read back by nothing: satisfaction with one's sex life over the past year
    (`Sex_Satisfaction`), straight after the relationship status, and how often sex with a partner
    (`Sex_OrgasmPartner`) and masturbating (`Sex_OrgasmSolo`) end in a really satisfying orgasm in general, after the
    partner counts, each on a line from never to every time and saved as the percentage. The partnered one is not asked
    of somebody whose counts say nobody.
- **FakeGen's level is called "What moves you?"** (28 December), the title of the task's own first page, and is said to
  take 35 minutes, an estimate. It was "The Gallery", at 8 minutes, from when the task had only paintings; it now has
  faces, scenes and couples too. Only `?project=fakegen` reaches it. Its keys are unchanged.

## 1.1.2 — 20 December 2026

- **Storm & Calm's attention check is an instruction**: "Whatever you do when upset, please answer most of the time
  to this one, to show that you are reading". Since 15 December it read "Choosing most of the time for this one, to
  show that I am reading these", which under the lead-in (how often did you do this in response to a negative
  emotion?) is honestly answered "Never", as both of the first two `emoreg` participants answered it. It still asks
  for "Most of the time" (4) under the same key, so nothing else changes; `data/collected/cleaning.qmd` counts
  "Never" on a 1.1.1 file from 15 December on as passed, in its new manual fixes.

## 1.1.1 — 14 December 2026

The SONA credit is harder to miss, and `emoreg` is ready for its students' links, its ethics application approved
the same day (2026-3537-4402). On 15 December `mint` gained two optional levels; its core asks what it asked. The
14 December deploy carried on a run kept partway through, and the 15 December one let it go.

- **The credit comes first on the screen that ends the core**, as "Step 1 · before you go on", in a green box over
  the debrief, with "What next?" and the cards as "Step 2 · optional" under it. It stood between the debrief and the
  cards, below the fold on a laptop and more than a screen down on a phone. Once its link is pressed, the box says
  "Credit claimed" and keeps the link as a way to press it again.
- **A SONA run that goes on without pressing it is reminded**: a "Claim your credit ↗" pill on the banner, on every
  screen after, until it is pressed. A press there is saved in `timeCredit` like one in the box.
- **`emoreg`'s own consent sheet**: its runs read the sheet approved for it, which is `mint`'s but for five parts:
  its aim (lying, emotion regulation and interoception), the paragraph on levels `all` reads, a paragraph on the
  prize draw, its contacts (Rowan Wood and Emily Squire beside Dominique Makowski) with its own reference, and its
  own "About this study" at the foot.
- **`emoreg`'s own debrief** on the screen that ends the core, as approved, naming the same contacts.
- **A prize draw for a £50 voucher** on `emoreg`, on that screen first and again under the profile at the end of the run: the
  participant code and the two students' addresses, to be copied into an email entering it. A button writing the
  email for them was dropped before any participant met it (18 December): in the pilot it opened an empty tab.
  `mint` and `all` are offered no draw.
- **"Skip this level"** beside Continue on the first screen of the sexuality level and of How You Think, outside a
  project's core: the level is passed with nothing on it asked and no results, and the briefing is saved as
  answered "Skip this level". Going back to that screen and pressing Continue takes the level after all. No live
  project asks either level, so it is met only on a run a `?start=sex` link brings the sexuality level into.
- **How You Think is in four rounds from easy to hard**, each round one problem of each kind, by the share right in
  Condon & Revelle (2014), where it was shuffled; its briefing says the problems get harder. It is on no timeline yet,
  so nobody meets it.
- **Two more optional levels on `mint`** (15 December): Truth & Lies (the LPQ) and Storm & Calm (the DERS-16, the
  ONS's loneliness measure and the RESS), approved under `emoreg`'s application, join the levels after the interim.
  A `mint` run's optional set is seven levels, offered three at a time as before, and the run is eleven scored levels,
  the first seven in the water. Pushed first as a fork of two among the fork of three, which stopped most `mint`
  pages from starting (Start did nothing) from 09:06 to 09:13 UTC. The two extra draws let go of every run kept
  partway through, on every project.
- **The Unknown**, a first version of a level in Lovecraft's dress, reached only by `?start=lovecraftian`:
  twenty-five items (four "Would you want to know…?" questions of Gigerenzer & Garcia-Retamero, answered yes or no,
  the 5DCR's Deprivation Sensitivity on seven numbered circles, the IUS-4, ten items of the Morbid Curiosity Scale,
  two of the CSS-12 and an attention check asking for five), closing on which of eight roles somebody would play in
  a tale of cosmic horror, as a witness's charcoal drawing and a page of notes beside it. No battery asks it and it
  draws nothing, so no run a participant is on changes. A link to `start/lovecraftian/` opens on it and unfurls with
  a preview card of its own. The level grew the same day, so a run that met it in the morning has sixteen items and
  the 5DCR's seven labels stacked.
- **A word too long for its button is broken** on a phone, where five labels in a row leave a button about sixty
  pixels wide: "Sometimes", on the DERS-16 and the RESS (Storm & Calm), the ASRS items (Mind & Heart) and the
  CSS-12 (The Unknown), ran out of its button. It breaks as "Some-times" where the browser can hyphenate English,
  as phones do, and without the hyphen where it cannot. The buttons of such a row also have less padding on a phone.
- **No two attention checks ask the same thing**: Mind & Heart's asks for four where it asked for two, the
  Archetypes' number in the same sentence, and Storm & Calm's names "Most of the time" in plain words ("Choosing
  most of the time for this one, to show that I am reading these") where it asked for "Sometimes" in quotation
  marks, which stood out among the items. Same keys. The count of failed checks a file saves is worked out against
  what that run was asked, so files from before read as they did; a script reading a check's own column wants the
  version.
- **A crowded gauge shows dots**: where the line has less room a level than a numbered stop wants (a phone with
  more than about eight levels, a laptop window too short for the levels it holds), only the level being answered keeps
  its numbered stop, and the others shrink to dots, gold once finished and dim ahead. Pointing at a dot brings its
  stop and card back, and a dot is pressed anywhere in its stretch of the line.
- **Less work on every answer**, with nothing saved or shown changing: an answer is staged without the whole file
  being built to pick its entry out, the gauge and the shelf count each level's progress once rather than four times,
  and the spray is measured before they are redrawn, so the page is not laid out twice. About 1.5 ms of work an
  answer on a desktop, where it was 6 to 12. The landing page's figures are drawn only on a load that can show it,
  and stop cycling once the run begins. Dead code and styles are out (`metres()`, the kept run's `done` and `of`,
  the check for runs kept before 10 October, `.compass__note`, and the faces' styles, kept now in
  `js/figures/faces.js`), and `content/block_UNUSED.js`, which holds no code, is no longer loaded.
- **A link that leaves nothing for the profile web** (`?only=fipi`, say) no longer opens the landing page's figures on an
  empty frame, nor logs a drawing error each time the web is drawn.
- **The students' links unfurl with their own level's picture** (18 December): `p/bait/` with AI Attitudes' four
  robots, `p/lies/` with Truth & Lies' chameleon and `p/emoreg/` with Storm & Calm's chart, in place of `p/mint/`'s
  body. The run they lead to is the plain `emoreg` link's, which each student can share as well.

## 1.1.0 — 12 December 2026

Between semesters, after the first SONA collection of the MINT follow-up closed. `mint` asks what it asked under
1.0.0 but for the wording of two attention checks and one question added after each "did you take it seriously?",
so the two versions pool. **Deploying it lets go of every run
kept partway through**, in a browser or on an account: the new `emoreg` timeline draws one more order as the page
loads, so a kept run no longer deals out the same and its person starts again.

- **A new project, `emoreg`** (`?project=emoreg`), for the dissertations of 2026–27: `mint` with Storm & Calm and
  Truth & Lies added to its core, a fork of two over five levels, then `mint`'s interim and optional levels. It is
  in no approved application yet and nothing links to it: its debrief and its SONA credit are still `mint`'s, and
  its consent form reads `mint`'s paragraph on the core.
- **The SONA credit link's presses are saved**, as `timeCredit` (every moment it was pressed, `[]` if never;
  absent from files before this version).
- **Two attention checks spell their number out**: the Archetypes' and the CERQ's ask for "two" where they asked
  for "2", so that a digit does not give them away among the statements. Same keys, same answer.
- **How carefully, against other surveys**: whoever says they took the test seriously, at the interim and at the
  end, is then asked how carefully they answered it compared with other online surveys, five labels from "Much
  less carefully" to "Much more carefully" and "I rarely take online surveys" under them. Keyed
  `Interim_SurveyComparison` and `Closing_SurveyComparison`, absent from files before this version. The interim's
  thank-you now says "a few quick questions" where it said two.
- **A labelled row with a way out under it is laid out as a row**: the SIS/SES-SF's four points over "I'd rather
  not say", which were a list, and Gender's Male and Female, which now match the pairs after them.
- **Storm & Calm asks the ONS's measure of loneliness** (the Three-Item Loneliness Scale, then its direct
  question), keyed `ONS_Loneliness_*`, in place of one placeholder item, `Loneliness_Direct`.
- **A shorter privacy paragraph** in the Light & Dark, Truth & Lies and Sexuality briefings, and Truth & Lies opens
  a little differently. None of the three is on `mint`.
- **ASIDE is taken off `all` alone**, so a study's timeline that writes one of those levels asks it. `mint` and
  `all` ask what they asked.

In `data/collected/`, which is not the app but changed with it:

- **`clean/` is not what it was.** `preprocess.R` writes into `preprocessed/` and keeps every run, the pilots
  included; which runs count is decided by the new `cleaning.qmd`, which writes `clean/<project>.csv`. A script
  reading `clean/data.csv` now wants `preprocessed/data.csv` or its project's file. `responses.csv` is always
  written, and `--include-pilot` and `--long` do nothing.
- **`overview.qmd` is merged into `cleaning.qmd`**, one page to render.
- **`preprocess.R` reads `timeCredit`** as `time_credit`, and lists a platform's participants to check (several runs
  under one id) in `issues.csv`.

## 1.0.0 — 23 October 2026

The first release, and the version the MINT follow-up study runs on (`?project=mint`, ethics reference
2026-2817-3620). Everything saved before it is a pilot, and `data/collected/preprocess.R` leaves it out
unless asked (`--include-pilot`).

- **How You Think (the ICAR-16) is out**, on both timelines: too long for where it sits, to be thought again. Its
  block, figure and pictures are kept, so a run of this version asks one optional level fewer than the ethics
  application lists.
- **The consent form carries the ethics reference**, and fits the run: a link naming no project walks `all`, which
  has no core and no interim, so its runs are told they can stop after any level and are debriefed at the foot of
  the form.
- **The old link words are gone**: `?battery=` and `?b=` (now `?project=` and `?p=`) and `?sub=` (now `?pid=`)
  are no longer read, so a pilot's link carrying them walks `all` under a code of the app's own.

## 0.0.1 — pilots

Work in progress, up to 23 October 2026. Not logged.
