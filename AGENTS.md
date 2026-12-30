# AGENTS.md

The notes on this project. `CLAUDE.md` points here: write here and nowhere else.

**This file is a map.** Detail lives where the thing is built: a mechanism in the comments of the
code that does it, a level in its block file's header, a figure in its figure file's header, a step
of the data pipeline at the head of its script. What belongs here is only what no single file owns:
where things are, rules that cut across files, and traps you would not see from where you stand. A
new note is a rule and its reason, said once; if one file owns it, write it in that file instead.

## The app

The Abyss Test: a single-page survey dressed as a descent, each level of questions closing on a
reading of the answers that the participant votes on. No build, no framework, no tests, and one
vendored dependency. Serve the folder (`testyourself` in `.claude/launch.json`, port 8123) and
reload to see a change.

**Nothing is a module.** Each script adds globals that the next one reads, so the order of the tags
in `index.html` is the only thing holding the page together, and a new file needs its own tag in the
right place: DataPipe's client, `js/account.js`, `js/resume.js` (the seed every draw comes off, so
before the content), `content/timeline.js`, the `content/block_*.js`, `js/draw.js`, `js/snapshot.js`,
`js/figures/*.js`, `js/results.js` and `js/app.js` last.

## Where things live

| | |
|---|---|
| `content/timeline.js` | What is asked and in what order: a timeline per project (`BATTERIES`), each a list of levels naming their blocks. **Its head documents every field a block may carry: read it before editing `content/`.** |
| `content/block_*.js` | One block each (a stretch of the run that moves as a piece), with the instruments, sources, adaptations, origin of the norms and open questions in its header. **Content changes go here and nowhere else.** `block_UNUSED.js` and `block_pcs.js` have no tag. |
| `js/app.js` | The engine: one IIFE in labelled sections, from who is taking it to the way in. |
| `js/results.js` | `makeResults(engine)`: everything that reads a score back (standings, spider, results sections, teasers, profile, card, badges, votes, stars). |
| `js/figures/*.js` | One figure per file, each a `makeX(shared)`. Each header says how its figure is drawn and what it must never show. `faces.js` and `mandala.js` have no tag. |
| `js/resume.js` | A run kept in the browser, and the seeded `chance()`. |
| `js/account.js` | **A copy of the lab hub's client (`RealityBending/me`), edited there and never here.** The hub's own `AGENTS.md` documents accounts. |
| `js/draw.js`, `js/snapshot.js` | Stateless helpers: SVG drawing shared by `app.js` and `results.js`, and a piece of the page turned into an image. |
| `js/vendor/` | DataPipe's client, the one file that is not ours, pinned in `index.html`. |
| `css/` | `style.css` (the shell), `intro.css` (the landing page), `results.css` (what a level opens), cascading in that order. |
| `assets/` | Pictures for the figures, link previews and README. Each folder is made by a script in it (its header says how), run by hand, and its output is committed. |
| `start/`, `p/` | Pages that unfurl a shared link with a level's card and forward to the app. `start/<block>/` brings that level forward; `p/<name>/` changes only the preview. |
| `data/norms/` | One R script per questionnaire, printing real norms to paste into `content/`. |
| `data/synthetic/` | Runs answered by Claude in a persona (see its `README.md`). `codebook.js` is **the one reader of the questions outside the app**, used by `synthesize.py`, `cleaning.qmd` and `docs/build_slides.py`. |
| `data/collected/` | The answers coming back: `download.py` → `preprocess.R` → `cleaning.qmd`, each documented at its head; `recruitment.md` has every channel's post and its `source`. |
| `docs/` | The documentation page (`docs/README.md`), the earlier slide deck, `docs/collab/` for prospective collaborators, and `build_slides.py`, which generates the Content table. |
| `ethics/` | One folder per study: application, approval and approved documents. `ethics/mint2/AGENTS.md` holds that draft's notes. |
| `README.md` | The author's notes: levels with their links, the link options (**Options**), and ideas nobody has started yet. Once an idea is started, it moves into the file it is built in. |
| `CHANGELOG.md` | One entry per `APP_VERSION`, which is saved in every file. |

**Two seams.** `app.js` hands `makeResults()` a single object, `engine`, which is all that crosses
into `results.js`. It is read-only, except for `visit` (a shared link's results on screen) and
`noted` (stage a frame now). `results.js` hands each figure `shared`, which is all a figure may
reach. Keep both small, and add only what several callers want.

## How a run is put together

The model to hold in your head; the detail is in the code each line names.

- **Four nested lists**: a timeline of levels, a level of blocks, a block of entries (briefings and
  questionnaires), and a questionnaire of items. Each entry carries its own `key`.
- **The link picks the timeline once** (README's **Options**), giving `PLAN`, which everything
  reads instead of the timeline. **A level's number is its place in one person's run**: drawn,
  partly chosen by the participant and cut by the link, so it means nothing without the saved
  file's `levels`. Anything filed per level is keyed by the level's `key`.
- **Order**: the questionnaire is the only unit shuffled. `shuffle()` in a timeline draws an order
  of levels, and `fork: n` lets the participant pick the next level (`FORKS`, `swapLevels`).
  The demographics and the interim belong to places in the run, not to levels.
- **Every draw comes off `chance()`**, seeded once and kept with the run, so a reload deals the same
  run. `Math.random()` must never shape a run.
- **Norms are what put a dimension on a results screen.** The exceptions are the few figures that
  read without norms on purpose (`dimensionsIn`). `percentile()` is the one place a standing is
  worked out.

## Where this is heading: the general profile

The whole-run web (`PROFILE` in `results.js`) should say more about the person and be a reason to
go on to the next level. Today it does little of either: most levels add nothing to it, and the
screen where most people stop never shows it. **Wait for more data before redesigning it** (decided
26 December 2026): the answers may hold profiles (kinds of people) or a few higher dimensions over
its axes, and either would change what it should draw. The numbers, what to look for and the ideas
so far are in `README.md`, **General Profile Improvement**.

## The studies

What each project asks is its timeline in `content/timeline.js`.

| Project | | Ethics |
|---|---|---|
| `all` | The default for no `?project=` or an unknown one. It holds the `ASIDE` levels, asked only when a link names them | none of its own |
| `mint` | The MINT follow-up. Every recruitment link says `?project=mint` | 2026-2817-3620, `ethics/mint_followup/` |
| `emoreg` | `mint`, with Storm & Calm and Truth & Lies added to the core, for the students | 2026-3537-4402, `ethics/emoreg/` |
| `fakegen` | Prototype: another repository's task in a frame | none |
| `mint2` | The next `mint`, not built yet | draft, `ethics/mint2/` |

### The students

Three dissertations in 2026–27, each read against `emoreg`'s core: **Emily**, deception and
interoception (Truth & Lies; Light & Dark is parked); **Rowan**, emotion regulation, interoception
and the HiTOP-BR spectra (Storm & Calm); **Rashi**, attitudes to AI and loneliness (the BAIT and the
ONS loneliness measure). Each recruits under their own `source` (`es`, `rw`, `rm`), with no credit.
The prize draw goes to them and never to the PI. Two things are still `mint`'s: the SONA credit link,
and `codebook.js`'s default walk.

## Data

### Saved data

`container()` in `app.js` is the file. The saved response is the words shown on screen, not a
value: scoring is left to the analysis. No score is saved. `preprocess.R`'s header says what each
field becomes.

### Where it goes

DataPipe files each run into a Zenodo draft deposit twice: record by record as it is answered,
which leaves a `.partial.json` if the run stops, and whole at the end, which is the file that counts.
The saving section of `app.js` has the detail.
A staged record cannot pass 16,384 characters, so FakeGen's list goes one record at a time (`stageParts`).
FakeGen's webcam files go to a DataPipe experiment and a deposit of their own (`DATAPIPE_WEBCAM`). **Count runs from the deposit, not from the screen**,
and don't publish the deposit while collection is running.

### Rules that protect participants

- `data/collected/raw/`, `preprocessed/`, `ids.csv` and `issues.csv` hold real data. They are
  git-ignored and never committed. A `clean/<project>.csv` is published only through its own line in
  `.gitignore`, once that project's ethics approval covers it.
- `preprocess.R` backs `ids.csv` and `issues.csv` up to the University's Box (`Box/Data/TestYourself`)
  each time it writes, and says so when it could not. **When the raw files are deleted, that copy goes
  too.**
- **`Demographics_BirthDay` is never released.** It becomes a star sign before any table is made,
  and no share link carries it.
- The Zenodo token stays in `ZENODO_TOKEN` or `~/.zenodo_token`, never in the repository.
- Free text is read by a person before anything is published.
- **While a study is running, `content/` is frozen.** Any change to what is dealt, even one extra
  `shuffle()`, drops every run kept partway through (`dealt`).
- **The consent form in `index.html` is approved text.** Changing it needs an ethics amendment first,
  and the study's `consent_form.docx` must be changed with it. Its comments say which parts are
  shown on which runs.
- Nothing the committees were told mentions that a copy of a run is kept on the device: a week in
  the browser, or a month on an account.

## Conventions

- Comments explain why, in prose, above the code. British spelling. Match the style around you.
- **Two registers.** What the participant reads may frame a construct to engage them, for example
  four reasoning subtests presented as "cognitive styles". The code, comments, these notes, the
  Content table and the saved file state what the instrument really measures.
- In the app's own words: items end without a full stop, and there is no Oxford comma. An item
  copied verbatim from an instrument keeps the instrument's punctuation.
- **The stem goes over the box**: a lead-in shared by a questionnaire's items is its `instructions`,
  never written into each item.
- **Adapt an item whose wording is poor.** Quote the source wording and the reason in a comment,
  keep the source's key prefix, say so at the head of the questionnaire, and never pool it with the
  source's data as the same item.
- **Prefer adding to `content/` over branching the scripts.** Only `CHARTS` in `app.js` and the
  constant at the head of each figure file name a questionnaire.
- **After changing `content/`, run `python docs/build_slides.py`.** A new questionnaire needs its
  row in `ROWS` first.
- **Adding a figure** takes: a file in `js/figures/`, its tag before `results.js`, a call in
  `makeResults`, a branch in `renderResults` and in `feedbackKeys`, and its vote key in
  `FIGURE_VOTES` in both `synthesize.py` and `cleaning.qmd`. Its locked rendering must show no
  number. Then check its badge and its copied image by eye.
- **No dependencies and no build.** A second dependency would have to be vendored, pinned and
  optional, as DataPipe's is.
- Bump `APP_VERSION` and add a `CHANGELOG.md` entry only when participants could meet the change or
  the data could differ.

## Gotchas

- **Words with two meanings.** "Block" is a file of questions, and also a results section in
  `results.js`; "section" only ever means a results section (the pause inside a level is a
  briefing). "Archetype" is both the BAIT's robot (`AIArchetype`) and the twelve-petal wheel
  (`Archetype`).
- **Never rename a feedback key or a level's `key`.** Votes and ratings from every run accumulate
  under them.
- **A dimension name is shared across the whole run.** Two questionnaires using the same name are
  averaged into one score, so an instrument covering familiar ground needs names of its own.
- **A key's middle segment is not always the scored dimension.** Which dimension a key belongs to is
  defined in `content/`, and read through `codebook.js`.
- **Norms are invented placeholders**, except the MINT's, the BAIT's and the HiTOP-BR's (from
  `data/norms/`) and the SIS/SES-SF's. Keep the flags that say so. The archetypes have no norms on
  purpose.
- **A test run (`?test`) sends real files** (named `test_…`). To send nothing, set a stub on
  `window.DataPipe` after the page has loaded and before Start: a no-op `setBaseURL`, a
  `createSession` that synchronously returns `{sessionId, ready, record, flush, close}`, and a
  `saveData` returning `{ok: true}`. Reloading carries the run on and goes live before a stub can be
  set.
- **Reading data on this machine.** Participant codes can be all digits (SONA's), so read ids as
  text. A token file written by PowerShell starts with a byte-order mark, so read secrets as
  `utf-8-sig`.
- **A locked figure is blurred by a CSS rule that names it.** A figure drawn in HTML rather than SVG
  needs its own lines in `results.css`, for both the panel and the fork card, or its numbers can be
  read while it is locked.
- **A badge is a crop in its figure's own coordinates.** If you move a figure, its badge shows
  something else, so look at the badge afterwards.
- **`.result--sealed *` pauses animations in a sealed card**, but a later one-class rule that
  declares an `animation` overrides it.
- **Anything that schedules a move, or unlocks on a timer, needs the `turns` guard.** A stale turn
  can end the run with an item still unanswered.
- **Comparing results with a friend has to wait for accounts.** With links alone, every friend is a
  separate run, which gives a wrong n, and a link can neither carry a name safely nor be taken back.
