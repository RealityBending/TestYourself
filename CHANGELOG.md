# Changelog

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
  participant code, and a button that writes the email entering it to the two students, the code in its subject.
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
- **The Unknown**, a first version of a level in Lovecraft's dress, reached only by `?start=lovecraftian`: sixteen
  items (the 5DCR's Deprivation Sensitivity, the IUS-4, the Morbid Curiosity Scale's Paranormal Danger and two items
  of the CSS-12), closing on which of eight roles somebody would play in a tale of cosmic horror, as a witness's
  charcoal drawing and a page of notes beside it. No battery asks it and it draws nothing, so no run a participant
  is on changes. A link to `start/lovecraftian/` opens on it and unfurls with a preview card of its own.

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
