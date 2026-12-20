# AGENTS.md

The one set of notes on this project. `CLAUDE.md` is a pointer to this file, not
a second copy — write here and nowhere else, or the two will drift.

Single-page survey app, with no build, no framework and no tests, and one
dependency, vendored (see `js/vendor/`). `index.html` loads DataPipe's client
first (read by nothing at load), then `js/account.js` (the participant's account
on the lab's hub, a pilot asked for by `?account` alone), then `js/resume.js` (a
run kept in this browser, and the seed every draw of the run comes off), then
the content (`content/timeline.js`, then a `content/block_*.js` per block of
questions), then `js/draw.js` (stateless drawing helpers everything below it
uses), then `js/snapshot.js` (a piece of the page turned into a picture), then
`js/figures/*.js` (one file per figure a level closes on), then `js/results.js`
(reads scores back), then `js/app.js` (the engine) — and three stylesheets in
cascade order: `css/style.css` → `css/intro.css` → `css/results.css`. Nothing is
a module: each file adds to the globals the next one reads, so **the order of
the tags in `index.html` is the only thing holding it together**. A new file
means a new tag in the right place.

Run it: the `testyourself` config in `.claude/launch.json` serves the folder on
port 8123 (`python -m http.server`). Open a file change in the browser by
reloading — there is nothing to compile.

## Where things live

Three folders and the page that loads them: the questions, the code, the look.
A change usually needs one file out of one of them.

| | |
|---|---|
| `content/timeline.js` | **The frame the rest of `content/` is written into, and what is asked when.** Its head is an annotated skeleton of every field a block may carry: **read it before editing anything in `content/`**; it says what the fields are, and this file says why. Then `defineBlock()` and the `QUESTIONNAIRES` and `BLOCKS` the block files fill, `answerKey()` (see **Right answers**), `shuffle()` (see **The drawn order**), `WATER_SHARE` (see **Beneath the floor**) and **a timeline per battery** (see **Batteries**): `TIMELINE_MINT`, `TIMELINE_EMOREG` and `TIMELINE_ALL`, each written out in full, `TIMELINE_FAKEGEN`, which copies `all`'s fork rather than drawing its own, and `BATTERIES` naming them, beside `ASIDE`, `HELD_TOGETHER` and `DEMOGRAPHICS` (see **The demographics open places**). A timeline is one entry per level, in order, naming that level's blocks, so moving a block is moving its name from one line to another and a block named nowhere is never asked; an entry written `interlude: true` is no level (see **The interim**), and a run of levels wrapped in `shuffle()` is drawn, which is why a timeline ends `.flat()`. A level carries a `key`, what the saved file is written under, which never changes for the sake of the person reading it, and a `name`, the prose the gauge, the level screen and the results call it (`levelName`, `levelTitle` in `app.js`), which may; `minutes` (see **How long a level takes, on the way to it**); and perhaps `fork: n` (see **The fork**). Its colour on the gauge is not content (`levelColour`). |
| `content/block_*.js` | Every question, scale, colour and norm, **split by block** — one stretch of the run that moves as a piece — so the file to open is the thing being changed rather than the position it happens to be asked in. **Content changes go here and nowhere else.** Each is one `defineBlock("name", [ … ])` over an ordered list of entries, briefings and questionnaires, each carrying its own `key`. |
| `content/block_UNUSED.js` | Questionnaires written but not asked (`gjs`), commented out, waiting on whatever they want before they can go in. It defines no block and has no tag in `index.html`, so waking one is moving it, uncommented, into a block file of its own with a tag, and naming it on a level. |
| `content/block_fakegen.js` | **A study whose task lives in another repository** (a prototype): FakeGen's paintings, run in a frame from `realitybendinglab.com/FakeGen/experiment/` (see **A task in a frame**), its instructions on its own page and the interlude after it (`fakegen_interim`, the credit; the debrief is the task's own last screen, in FakeGen's repository). Asked by `?project=fakegen` alone, which opens straight on the task (see **Batteries**). |
| `content/block_pcs.js` | **Notes towards a level on phenomenological control, and nothing else yet**: it defines no block and has no tag, so nothing loads it. Its header is the literature (what PC is, cold control theory, the PCS's ten items, scoring and norms, correlates) and the plan for an everyday trait questionnaire of PC to ask in the PCS's place, the PCS being a recorded procedure this test cannot run (the idea is under **Control** in `README.md`). Waking it is a `defineBlock`, a tag and a name on a level. |
| `content/block_lovecraftian.js` | **The Unknown, a level on not knowing in Lovecraft's dress**, a first version asked by no battery (see its row in **What is asked, and where**). Its header holds the level's measures and the questionnaires they are asked as, where the wordings were read, the cuts and what is open, then the eight roles; the prompts its cards were made from are in `assets/lovecraftian/source/prompts.md` (see `assets/`). The longer plan is still under **The unknown** and **Beyond Madness** in `README.md`, and wants moving into the block file. |
| `js/account.js` | **The participant's account on the lab's hub, a copy of the hub's client** (`RealityBending/me`), **edited there and never here** (see **The account is the lab's, not this test's**). One global, `ACCOUNT`, plain `fetch` against Firebase and no SDK, its tag naming the app (`data-app="abyss"`). This test calls `on` (the link carries `?account`, a pilot no participant meets), `signIn`, `claim`, `save` (the state and the dashboard's summary in one request), `loadState`, `dropState`, `code` (written into every file as `account`), `who`, `email` and `offersEmail`. Loaded before `js/resume.js`, whose `forgetRun` drops the account's copy of a run with the browser's. |
| `js/resume.js` | **A run left partway through, kept in this browser, and the seed every draw of a run comes off** (see **Carrying on**). Loaded before `content/`, since the seed has to be known before the timeline draws anything: it reads the kept run out of `localStorage` (`KEPT_RUN`, dropped once a week old or of another `RESUME_SHAPE`), decides whether this load carries it on (`RESUMED`), seeds `chance()` from it or afresh (`RUN_SEED`) and gives `forgetRun()`. What is kept and put back is `keep()` and `restore()` in `app.js`. Not an IIFE, for `draw.js`'s reason. |
| `js/draw.js` | Helpers that draw rather than decide — `SVG`, `draw()` (an SVG element with its attributes on it), `mix()` (a colour between two others, reading a `#rrggbb` out of `content/` or its own `rgb(…)` back, so a tint can be darkened in a second pass) and `channelsOf()`, its reader — held in common by the files below it. It reads nothing and keeps nothing, so it can sit under both `app.js` and `results.js`; **nothing else belongs in it**, and a helper only moves down here because both want it. Not an IIFE: its names are globals every file shares, so nothing in `content/` may take them. |
| `js/snapshot.js` | **A piece of the page turned into a picture**, which is how a level's results are copied as an image (see **Sharing a level**). One global, `snapshot(element, {skip, ratio})`, resolving to a canvas: the element is cloned with every style it is drawn with written on as computed, put in an SVG `<foreignObject>` and drawn onto a canvas. It reads nothing of the run, like `draw.js`, but is not in it, since only `results.js` wants it. Its comments say what it has to get right: defaults read on a blank page of its own, an inherited value kept, anything still arriving finished first, the layout box rather than a scaled one, one-line text held to one line, an auto margin (which Chrome reports on a grid item as `0px`) recovered from the page's rules, and every picture in the element read out as a data URL first, which is why it is `async`. |
| `js/app.js` | The engine, one IIFE, in labelled sections: who is taking it → forks → build the run → test mode → branching → quality control → scoring → rendering, the curve, the slider → the sidebar → the shelf → panels → finishing a level → flow → saving → carrying on → results → wiring → the way in. |
| `js/results.js` | `makeResults(engine)`, a factory returning the handful of functions `app.js` calls. What every figure has in common — reading a score against its norm (`dimensionsOf`, `normOf`, `reachOf`, `standFrom`, `teaseValue`), the tooltip, the votes (`pickButtons`, `voteButtons`, `filed`), the holder a figure sits in (`figureHolder`) — then the spider chart, the results sections and their rows (`renderResults`, `renderTeaser`), the staged opening of a finished level, the profile and the card, the showcase of stand-in figures the landing page cycles (`renderShowcase`) and `renderBadge(level)`, which crops one figure to a square for the shelf (see **The shelf**). Reads scores; records nothing but the agree/disagree `feedback` on a prediction and the stars a level's results are given (`starRating`, see **What the level was worth**), and, when it is built, the full set of keys feedback can be filed under (`feedbackKeys`). |
| `js/figures/*.js` | **The figures a level closes on, one file each**, every one a factory `makeX(shared)` called from `makeResults`, handed `shared` (the helpers above and nothing else) and returning what `renderResults` needs to place it: the questionnaire it stands in for, its vote key, its render function and, where its section has nothing to crop, a `badge()` (see **The shelf**). A figure reads scores only through `shared` and nothing of `app.js` or another figure (`archetype.js` reads the wordings it quotes out of `QUESTIONNAIRES`, shared ground, as `results.js` does); what it is drawn with (the signs, the archetypes, the colours, the readings) lives in its own file, being how it is drawn and not anything asked. `soma.js` (the MINT as a brain, its nerves and the organs they reach), `theories.js` (the star sign and the temperament), `archetype.js` (the AI archetype), `wheel.js` (the twelve archetypes), `sea.js` (the world), `climb.js` (the last year as a hill), `reasoning.js` (the four kinds of reasoning as a compass, its level parked), `heads.js` (Mind & Heart as four bars under a bulb and a heart), `stance.js` (Where You Stand as a plane and its spectra), `kinks.js` and `volcano.js` (the sexuality level's crowd of kinks and its volcano, a prototype), `hyborian.js` (the hero's painted card and the person's stats), `lovecraftian.js` (The Unknown as two loose pages out of a witness's sketchbook), `balance.js` (Light & Dark as a pair of scales) and `chameleon.js` (Truth & Lies as a chameleon among leaves). **On disk with no tag**: `faces.js` (Mood & Health as faces, its styles kept in its header until it is woken) and `mandala.js`, a prototype reward for finishing the whole run (see **The mandala**). **A new figure** wants, beyond what **Conventions** lists, its vote key in `FIGURE_VOTES` in both `data/synthetic/synthesize.py` and `data/collected/cleaning.qmd`, which restate `feedbackKeys()`, or its votes are left out of those files. |
| `css/style.css` | The shell: tokens on `:root`, the water, the banner, the sidebar the descent runs down (the gauge: down the right on a wide screen, along the foot on a phone) and the shelf the badges collect on (down the left, along the top on a phone), screens, panels, buttons, the survey, particles. Also the animations the other two sheets share (`fade`, `rise`). |
| `css/intro.css` | The landing screen (hero, the case for doing this and the Jung line under it, consent form) and the gaze layer, the Nietzsche quote on the way in, which the crossings wear again. |
| `css/results.css` | The water that breaks on a finished level, the level screen, results sections, charts, the interoception body, bars, the profile, card. |
| `js/vendor/datapipe-client.js` | **The one file on the page that is not ours**: DataPipe's client, pinned and kept here rather than fetched from a CDN, through which the answers go out as they are given and again whole at the end. Nothing reads it at load; `app.js` asks for it by name (`window.DataPipe`) when the test begins, and does without it if it is not there. **Where it goes** says what it does, why it is vendored, which version this is and how to update it. Nothing else belongs in `vendor/`, and nothing of ours does. |
| `index.html` | The static skeleton, and the load order above. Screens and panels are markup; everything inside them is filled in by the scripts via `$(id)`. Its head carries, each with its reason beside it, the `<title>` and description **written for search** (what people look for, where the Open Graph tags keep the name alone), a `rel=canonical` **added by a script** and naming the deployed root, so that `?source=`, `?start=` and `?card=` links are ranked as one page (as a tag, Facebook, whose crawler runs no script, would read it as the address being shared), the Open Graph tags (see `assets/preview/`), the favicon as an inline SVG and `DIRECT_PROJECTS` (see **Batteries**). `data/synthetic/codebook.js` finds the content files by its `<script src="content/…">` tags, in their order. |
| `assets/` | The logos on the hero and the consent form (named from `index.html`) and the pictures the figures and the link previews are made of. Each folder's script is **run by hand when what it reads changes, and what it writes is committed**; its header says how it works and what it needs, none of which is a dependency of anything that runs. **No stylesheet reaches for a file**: a picture is an `<img>` or an SVG `<image>`, which `snapshot()` carries into a copied image where a CSS background would be lost. `assets/icar/`: the reasoning level's matrix and rotation items, a problem and its candidates apiece, cut out of the eight published figures by `source/cut.py` and named in `content/block_icar.js` (an `<img>` in an item's `text`, `image:` on its options). `assets/theories/`: level 1's four public-domain pictures (Dürer's northern sky, a German woodcut's twelve signs, Thurneysser's woodcut of the humours, Lavater's four heads), cut by `source/cut.py`, which **fetches any original it lacks** off Wikimedia Commons (the originals git-ignored) and prints `CROSS` and `SKY_RING` for `js/figures/theories.js`; the two drawn as masks (`sky.jpg`, `woodcut.jpg`) are inverted, white ink on black, and the one thing read by eye is where each zodiac figure stands on Dürer's ring (`sky` on each of `SIGNS`). `assets/hyborian/` and `assets/lovecraftian/`: one JPEG a hero, and one a role with `paper.jpg` (a page with nothing drawn on it, for the witness's notes), cut by each folder's `source/cut.py` out of generated pictures that are git-ignored and **live in Dropbox alone**, nothing fetching them again; the Hyborian prompts are at the foot of `content/block_hyborian.js` and the Lovecraftian in `source/prompts.md`; which try is a role's card is `ROLES` in its script. A hero without a picture is drawn as its emblem. `assets/mint/`: `brain.png`, one coronal slice of the MNI152 template with its brain mask as alpha, cut by `source/cut.py`, which fetches the template from TemplateFlow when it is missing (git-ignored) and prints `ASPECT`, `INSULA` and `STEM` for `js/figures/soma.js`. The template's licence asks for the McConnell Brain Imaging Centre's notice in all copies: the script carries it, and **nothing on screen credits it, on purpose**, the credit belonging wherever the picture is described in print. `assets/preview/`: **the pictures a shared link unfurls into**, 1200×630: `card.jpg` for the test, named by the `og:image` in `index.html`, and a card a level for the pages under `start/` and `p/`. `make.py` photographs each `*.html` beside it into a JPEG of its name (Edge or Chrome headless, then Pillow, a PNG being over what WhatsApp shows; `python assets/preview/make.py opinions` does one), and **whenever a picture changes, the `?v=` on the `og:image` naming it is raised**, since apps cache a preview by its address. `card.html` and `opinions.html` restate the hero and the opinions plane by hand, so a change to either is copied across; `mint.html`, `sexuality.html`, `archetypes.html`, `lovecraftian.html`, `bait.html`, `lies.html` and `emoreg.html` set a figure's own render beside the name (`soma.png`, `kinks.png`, `wheel.png`, `notes.png`, `robots.png`, `chameleon.png`, `storm.png`), saved by `still.py` from the page on port 8123 at stand-in answers (`FIGURES`), so a changed figure wants `still.py` and then `make.py` (it photographs a figure drawn with SVG filters directly, `snapshot()` banding them headless); `hyborian.html` and `lovecraftian.html` use the level's own pictures. A card's duration is read out of the timeline (`minutes.js`; see **How long a level takes, on the way to it**). Crawlers run no script, so every link to `index.html` unfurls alike whatever its query, and a card per person, with their own scores, would want a server. **There is no `og:url`, on purpose**: Facebook treats it as the address being shared, which would take `?source=` and `?start=` off every link. The image's address is absolute, so a new card shows nothing until it is pushed. `assets/readme/`: the pictures in `README.md`'s table of levels, one a scored level named by its `key` in lower case, each the level's results as a shared level link opens them, at stand-in scores hashed from the dimensions' names so that a rerun draws the same, photographed by `make.py` (`python assets/readme/make.py BrainBody AIExpertise` does those two). `assets/recruitment/`: **the clip the archetypes level is advertised with** (`archetypes.mp4`, a `.gif` and a `.jpg` still), filmed by `record.py` walking the real app on port 8123 in headless Edge on a phone-sized screen; **nothing it answers leaves the page**, every request off localhost being refused and DataPipe stubbed. Its posts are in `data/collected/recruitment.md`. |
| `data/norms/` | A workbench, not part of the page: **one script a questionnaire**, `norms_<questionnaire>.R`, each runnable on its own and printing, ready to paste, norms that are **not** invented — `norms_hitop.R` (the HiTOP-BR's development-sample means and SDs, out of the {hitop} package), `norms_mint.R` (the MINT's, from the raw answers of the studies that have asked it, scored as `content/block_mint.js` scores them) and `norms_bait.R` (the BAIT's, from the eight studies of its pooled validation, with the two blocks the robot in `js/figures/archetype.js` holds) — each with its `distribution` (`distribution_of` in `common.R`, the printing they share) and never the `interpretations` beside them, which are the app's own prose. `make_norms.R` runs them all, each in an environment of its own so that an error costs one questionnaire, but those it names `TENTATIVE`: `norms_bks.R`, the structure of the Big Kink Survey's public subsample (fetched into the git-ignored `bks/`), read for the sexuality level, which is not decided on, and printing no paste lines. A new questionnaire's norms are a new `norms_*.R` and nothing else. R is a dependency of nothing that runs. |
| `data/synthetic/` | A second workbench, not part of the page: **runs of the test answered by Claude in a sampled persona**, written in the exact shape `container()` saves so that an analysis reads them with the same code as a real run, and **never sent to DataPipe or pooled with participants**. Its `README.md` says how to run it and why, what a persona is told and shown, the conditions a batch is generated under, what it costs and the plan. **`codebook.js`** (bun or node) is **the one reader of the questions**: it loads the content files `index.html` names, in its order, and walks a battery (`mint`, or the one named as its argument) the way `app.js` flattens it, so that `synthesize.py`, `cleaning.qmd` and `docs/build_slides.py` cannot drift from what is asked. `synthesize.py` writes `out/synthetic-<code>_<draw>.json`, a file an answering of a persona, its `synthetic` field saying how it was made and its times, votes and stars null. **Rules of the page restated here, which move with it**: where `PLAN` puts the demographics and an interlude, and which levels are `beneath` (`WATER_SHARE`), in `codebook.js`; the drawn order and `settle()`'s dealing (`drawn_levels`, `dealt`) and `feedbackKeys()` (`FIGURE_VOTES`), in `synthesize.py`. `work/` and `out/` are git-ignored. |
| `data/collected/` | **A third workbench, and the way the answers come back**, in three steps, each into a folder of its own and each saying at its head how it works: `download.py` fetches the deposit into `raw/`, `preprocess.R` puts the runs together and de-identifies them into `preprocessed/` (every run kept, nothing excluded) and `cleaning.qmd` decides which runs count and writes **`clean/<project>.csv`, one file a project** (`python data/collected/download.py`, `Rscript data/collected/preprocess.R`, `quarto render data/collected/cleaning.qmd`). `raw/` and `preprocessed/` hold **real participant data that must never be committed** and are git-ignored, and so is `clean/`, **but for the projects let through by name**: a project is published by one line in `.gitignore` (`!data/collected/clean/<project>.csv`), added only once its ethics approval covers publishing its de-identified data, which so far is `mint` alone. A study reads its project's file (by path, or by URL off the repository, pinned to a commit) rather than cleaning a copy of its own. **`download.py`** (standard library alone) fetches the deposit's files, checking each against its checksum, unpacks DataPipe's `datapipe-batch-NNNN.zip` archives and runs again safely, which makes it the way to pull a study down each morning. The deposit is a draft for the whole of a study, readable by its owner alone, so its token is wanted throughout: in `ZENODO_TOKEN` or `~/.zenodo_token`, **never in this repository**. Its report keeps test runs out of the count and names any run with **both** a complete file and a partial, one person and not two (see **Where it goes**). **`preprocess.R`** ({jsonlite} and base R) reads both shapes out of the deposit (a finished run's `container()` and a partial, a bare JSON array of the staged records put back together by the rule they were staged under), checks rather than trusts and **prints** what fails rather than filing it, drops a partial whose run also finished, keeps the fullest of the partials of a run carried on, keeps test and synthetic runs out unless asked (`--include-test`) and keeps the pilots, setting a run aside being `cleaning.qmd`'s to do. It writes **`data.csv`, one row a run and everything in it**, some seven hundred columns: the run's own fields in snake case (`participant`, `file`, `completed`, `version`, `battery`, `source`, … `time_credit`), the two sequence columns `levels_walked` and `order_walked` (joined with a spaced bar), a `Feedback_<reading>` a reading, a `Rating_<level key>` and four `QC_<level key>_*` a level (`RT_Mean`, `RT_SD`, `ChecksFailed`, `TimeFinished`), three `Level_<N>_*` a fork choice (`Offered`, `Recommended`, `Chosen`) and a column an item holding the words on screen with its time beside it in `<item>_RT`; and `responses.csv`, the same answers one row an item, the one place the time each item was shown is kept. Its header holds the rest an analysis depends on: the naming rule (`content/`'s own: what the run says of itself in lower case, every measure `Prefix_Subject_Field`, times in milliseconds), **a row is a run, not a person** (`file` is the key), **`NA` is not `""`** (an item never shown, against an optional one left blank) and **nothing is worked out that the file does not already say**, and it does not score. **A share of an instrument answered wants care**: a partial holds only what was answered, so a share worked out from one is 1 for every instrument it touched, however little was reached, the denominator being the instrument's length, which is in `content/` and in no saved file. **A new item wants a key that is not already a column**: nothing called `minutes` or `completed`, nothing ending `_RT`, nothing starting `done_`, `Feedback_`, `Rating_` or `QC_`; the `PREFIX_Name` convention keeps that true, and there is deliberately no guard. **It takes out who a run was before making any table of it**, as the ethics application's 9.8 promises: `participant` and `account` become one number, `S000001` on, out of a ledger (`ids.csv`) in which **a number once given never moves**, so a person's later run is their next row under the same number; `file` is rebuilt with the number in the id's place; `Demographics_BirthDay` becomes `Demographics_StarSign`; the free text is left as typed, to be read before anything is published, so `preprocessed/` is de-identified but for it. The ledger is git-ignored, kept in Dropbox with `raw/` and **deleted with `raw/`**, so no way back outlives the study (`--from` another folder numbers afresh and keeps none, and `--check` writes nothing). **It also says which of a platform's participants somebody should check, to make sure they are compensated, and once**: the same platform id on several runs kept is said last, under `!!`, with each run's start and answers, whether it reached the credit screen and whether the credit link was pressed (`timeCredit`, recorded since December 2026), and is kept in `issues.csv` (git-ignored, in Dropbox, deleted with `raw/`), said as NEW once and as open after **until somebody writes what was done in its `resolved` column**. **A credit is granted only for a core finished**: a participant none of whose runs reached the credit screen is granted none, however much they answered. What it cannot see is a credit granted or missing on the platform itself; a new kind of issue is a block adding rows to `found`. Prolific's own Big Five for its participants is not read yet: it would be joined here, by the Prolific id, before the id is taken out (see Prolific in `recruitment.md`). **`cleaning.qmd`** (Quarto, base R with the plotting and table packages its header names, and bun for the codebook) is the one place a run is decided on, the rules and their thresholds at its head and the reasons on its page; **no exclusion is made by hand**, and its measures are the only ones worked out anywhere in the pipeline. **It is also the one place the data are changed**: its manual fixes (the `fixes` chunk, run straight after the data are read, and said first under **Cleaning**) correct a value a run saved where it would mislead an analysis, in `wide` and `long` alike before anything is measured, each a rule rather than a list of people with its reason beside it, and each for a fault of the test's, never an answer given as meant (so far Storm & Calm's check of 1.1.1). A run that is **not a participant's** (pilot, empty, glance, scripted, no source, test link, unknown project, not data) or is **no new data** (a duplicate, or too soon: under `REPEAT_DAYS`, a week, after the same person's last run of any project, the first go being kept) is left out of every file. **A run a link narrowed (`?only=`, `?skip=`) is not set aside**: telling one by its number of levels dropped every run from before a timeline grew, and testers' are caught by the other reasons (should they become common, have the app save what the link left out). A participant who **answered badly** stays, **excluded by default a level at a time**, so that what was answered well is kept: the level rather than the questionnaire, since a level carries one attention check at most and is long enough for a median and a straight line. A level is flagged `toofast`, `failedcheck` or `straightlined`, a run as a whole only `saidrandom` or `retest`. Excluding only the level trusts the levels passed, a check being passed by chance one time in five to seven; excluding a run whole once half its levels are flagged is the rule to add if that proves too trusting. **What leaves cleaning is the decision, not the measures**: one column, `exclude`, "No" or each flagged level's item-key prefixes with its one-word reasons, the levels parted by a spaced bar as in `levels_walked` and a run excluded whole named first as `ALL`, so that a measure is excluded wherever its prefix or `ALL` is named as a whole word (the page gives the exact form and the R that reads it; the word boundary relies on no prefix being a whole word inside another). The demographics go with the level they opened, named by their full keys. A study wanting another rule changes a threshold here rather than working one out of its copy; the measures are on the page and in `preprocessed/screened.csv` and `screened_levels.csv`, which `preprocess.R` removes on its next run so that they cannot disagree with it. **Each project's file holds only the columns its own timeline asks**, read through `data/synthetic/codebook.js <project>` (a level a `?start=` link brought in off it is left out, and said on the page), **without the free text** (the text inputs, and keys ending `Comments`, `Other` or `GenderIdentity`, which the ethics application promises are read before anything is published), and **nothing is written unless every file passes its guards** (ledger numbers only, no platform id in a name or source, a star sign for the birthday, no free text, no pilot, test or synthetic run), since a public file once pushed stays in the history. The page's second half, **Overview**, is the dashboard over the runs the first half keeps and no others (`KEEP_EXCLUDED` counts those excluded whole too), reading `preprocessed/` for what the public files leave out: recruitment by channel (`CHANNELS` and `MILESTONES`, added to by hand), retention, how long a level takes, ratings, the comment boxes (the one place the free text is read), the fork choices (**Choices**), General's answers, item correlations and the archetypes' items. The rendered `cleaning.html` is git-ignored, its aggregates being of a handful of people. Rendered inside Dropbox it can end on an error removing `cleaning_files/`, which Dropbox is holding; everything has been written by then, and the folder can be deleted. **`recruitment.md`** is the one file here that is not a script: each channel's post, word for word, and the `source` its link carries, so that a run traces back to where it was found; what is posted stays with the approved advert (`ethics/mint_followup/advert.docx`). |
| `docs/` | **The documentation, for the people working on the app**: one page read by scrolling down it (`index.html`, `docs.css`, `docs.js`, `figures/`; nothing to build, install or serve to open it), whose `README.md` says how it works. A hero and four chapters: **The trouble with surveys**, **What the Abyss is**, **Content** and **Project: MINT follow-up**. The Content table and `items.js` are **generated** by `build_slides.py` (below); the rest is **written by hand and restates the app**, so it wants reading again when the app changes: each of the second chapter's twelve tiles restates a mechanism of these notes, the project chapter restates the `mint` run and its levels (`content/timeline.js`, `block_mint.js`, `block_bait.js`; its item counts are read out of the table) and the look is the app's restated rather than imported, so nothing here can break the app and a change to the app's look is brought across by hand. **The second chapter's two rows carry ids, `#motivation` and `#psychometrics`, which `docs/collab/` links to**, so they are not renamed without it. **`docs/presentation/` is the slide deck the page grew out of, kept whole** for the slides not yet brought across: the MINT, the BAIT and the HiTOP at length, and what a pilot's feedback should hold. They are written by hand too (the MINT's three formats restate `MINT_FORMATS` in `block_mint.js`, the HiTOP's spectra and items `content/block_hitop.js`), and the pilots' excerpts are their own words, cut and never reworded, with nobody named. `figures/hitop_model.png` is not ours (CC BY-SA 4.0): it is kept exactly as published and credited wherever it is shown. |
| `docs/collab/` | **The page sent to researchers who might run a study of their own in the Abyss**, read by scrolling like the documentation and **borrowing its `docs.css` and `docs.js`**, so a change to the documentation's look is a change here and `collab.css` and `collab.js` (the clip) hold only what it adds; its sections carry no chapter number and no copy-link `#`, at the author's asking. **Written by hand throughout**, its header saying what it restates: five comments from the comment boxes, in the participants' own words, spelling included, with nothing saying where they are from; what the Abyss is, linking into the documentation's `#motivation` and `#psychometrics` for the mechanisms, beside the recruitment clip; what using it involves, in five steps labelled by whose they are (they send the questionnaires, we design the levels and their results with them and build them, they send a link that asks only their levels and get one de-identified file); four levels' results (`assets/readme/`); and what the lab gains, one figure off the cleaning page (1 in 5 who finish the core go on), **to be rewritten as the data grow**. Its ways into the test carry `?source=collab`. **What it promises is a service, not a feature**: a project is a timeline we write into `content/timeline.js`, nothing lets a collaborator add a level themselves, and a Prolific completion link is not built (SONA's is). |
| `docs/build_slides.py` | **The Content table and `items.js`, written out of the app's own questions**, into both pages carrying the table's markers (`PAGES`: `docs/index.html` and `docs/presentation/index.html`), run by hand whenever `content/` changes (see **Conventions**); `--check` exits 1 when they are stale. It reads the app **through `data/synthetic/codebook.js`**, so there is one reader of the questions, and wants bun or node. **`ROWS` is the one hand-written thing in it** — a row's reference is nowhere in `content/`, and the table's unit is the instrument where the content's is the questionnaire — and it is **checked rather than trusted**: every item asked must be claimed by exactly one row and every row must claim at least one, or the script stops and says which. See `docs/README.md`. |
| `start/` | **Ways into the test that unfurl with a level's own preview**, a folder a level, named by the block it opens on: `opinions`, `archetypes`, `sex`, `hyborian` and `lovecraftian`, the last three opening on levels no battery asks and being how those levels are shared. Not part of the app and loading none of it: Open Graph tags naming the level's card in `assets/preview/` (no `og:url`, and a `?v=` on the image raised whenever it changes) and a line of script sending the person on to `../../?start=<block>` with the rest of the link's query, a `?start=` of its own kept behind its level; a crawler reads the tags and runs no script. A new one is a copy of a folder with the block, the fallback link, the image and the words changed, and a card of its own in `assets/preview/`. **Still to do**, one a scored level: General (`fipi`, the two old theories), Brain-Body Axis (`mint`, the body), AI Attitudes (`bait`, the robot), Mood & Health (`hitop`, the climb), Character (`hexaco`, the spider), The World (`primals`, the sea) and Mind & Heart (`regulation`, the bars). |
| `p/` | **Links that unfurl with a level's card and change nothing else**: `p/mint/` (the Brain-Body Axis's body, `assets/preview/mint.jpg`), and the three the students share their links through, a card a student's level: `p/bait/` (AI Attitudes' four robots), `p/lies/` (Truth & Lies' chameleon) and `p/emoreg/` (Storm & Calm's chart). Where a `start/` page brings its level forward, a `p/` page sends the person on to `../../` with the link's query exactly as it was, so `p/mint/?project=mint&source=X` is the run `?project=mint&source=X` with the MINT's picture in a chat: a preview chosen for an audience, not a different run. Its words and its card therefore promise no duration, which depends on the run (a `start/` card's is true only of a link starting on its level). A new one is a copy of the folder with its tags changed, worth making only for a level the runs it is shared for ask, never for one no project asks (the sexuality level, the Hyborian Age, Light & Dark, The Unknown). |
| `README.md` | **The author's own notes**, not documentation: the aim, the levels (with `assets/readme/`'s pictures and a link starting on each), the link options and a long list of questionnaire ideas that are not in the test; what is asked is the documentation's Content table, which its **Includes** points at. **It holds only ideas nobody has started** (the author's rule): once an idea is on its way to being built, its description moves into the file it will be built in, as a comment, and leaves the README, so that it is written in one place. |

**The seam.** `app.js` builds an `engine` object — the run, the scores and the
two pieces of chrome a result arrives with (`showScreen`, `burst`) — and hands
it to `makeResults()`. That object literal is the whole of what crosses between
them, in one direction, so keep it small: nothing in `results.js` walks the run
or writes to `responses`, and the two answers it reads as given (the birth month
and day, for the star sign) come through `engine.answer`, which is read-only.
(It reads `QUESTIONNAIRES` too, for norms and section names, but that is
`content/`'s, shared ground rather than `app.js` state.) **The one member that
writes is `visit`**: it tells the engine that somebody else's results, out of a
shared link, are on screen, and while they are `score`, `total` and `answer`
read the link's values rather than the run's (`visitor` in `app.js`, cleared by
"Take the test yourself" before anything can be answered; see **Sharing a
level**). **`noted`** is the other member that reaches back, and it changes
nothing: `results.js` calls it when a vote or a star is given or taken back, so
that the engine stages a frame without waiting for the level to be left (see
**Where it goes**).

**The second seam** runs from `results.js` down into `js/figures/`: `shared`,
one object literal in `makeResults`, is the whole of what a figure file may
reach — the readers of scores and norms, the tease, the votes, the tooltip, the
figure holder — and each figure hands back a small object of what
`renderResults` and `feedbackKeys` need. At some twenty members it is a bigger
bag than the engine seam, the price of reading and editing a figure on its own
rather than in one file of three thousand lines. Add to `shared` only what
several figures want; a helper one figure alone needs lives in its file.

## How it works

**Run order.** Four lists, each knowing only the one under it: the run's timeline (`BATTERIES[battery]`) is a
list of levels (an interlude among them being no level, see **The interim**), a level a list of block names, a
block a list of entries (briefings and questionnaires) and a questionnaire a list of items. Every entry of
every one of them carries its own `key` and is found by it, so adding, removing or moving anything is moving one
object in one list. `app.js` walks all four in order to flatten `questions`, stamping each item with the `level`
and `block` it came from, which is why nothing in `content/` carries a `level:` of its own. The same walk builds
`RUN`, the questionnaires in order, which is also the order a level's results read in. Only **the fork** (below)
changes that order afterwards: `takeFork` moves the levels in `PLAN`, `questions` and `RUN` at once and re-stamps
them.

**A questionnaire is the unit of shuffling, and the only one** (`settle` in `js/app.js`). Its items may come in
any order, but they come together; everything around them — the other questionnaires, the briefings, the blocks,
the levels — holds the timeline's order, and an item marked `shuffle: false` keeps its own place while the rest
move round it. **A follow-up goes where its item goes**: an item waiting (`showIf`) on another item of the same
questionnaire is placed straight after it, its own follow-ups after it, since shuffled loose it could be drawn
before the answer it waits on and be passed over for ever. A whole questionnaire is written `shuffle: false` where
its order belongs to the instrument: the PI-18 (validated in a fixed order), the ICAR-16 (easy to hard in four
rounds, `icarRounds` in `content/block_icar.js`) and the ONS loneliness items (the guidance's order). The
demographics, the interim, the closing, `psychiatric` and `sexuality`, whose follow-ups branch off earlier items,
are held as written too. Everything else shuffles, as a scale whose validation says nothing about order should.

So two instruments meant to be asked in among each other go in **one** questionnaire, since that is what makes
them one shuffled run: the `singles` are one questionnaire rather than eleven, and the KSE-G's six are items of the
HEXACO's, while the FIPI stays a run of five that nothing is dealt into. Two meant to stay apart go in two. And a
briefing, being an entry of the block rather than of any questionnaire, can never be crossed by anything.

**What is asked, and where.** On `mint`, twelve levels, eleven of them scored, out of nineteen blocks, one of them
the `interim` between the core and the rest, which is no level; the level numbers below are the places as `mint`
writes them. `emoreg` asks the same twelve with Storm & Calm and Truth & Lies in its core (levels 2–6) rather than
among the optional levels (see **The students**). `all` has no core and no interim: General, then the other levels
in one fork of three, holding those in `ASIDE` for their place, key and name and asking them only when a link
names them (see **Batteries**). `fakegen` is a task in a frame and then `all`'s levels less `ASIDE` (see
**A task in a frame**). How You Think (`icar`) is out of 1.0 and on no timeline. So this table is the map of
`content/timeline.js` and of the folder around it at once:

| | |
|---|---|
| Places 1–3 | **The demographics, which belong to places and not to levels** (`DEMOGRAPHICS`, see **The demographics open places**, below): `demographics1` (age, month of birth and then the day, one `BirthDay` item worded from the month and offering only its days; gender and what branches off it) at the head of level 1, `demographics2` (education, discipline, student, ethnicity, country) at the head of level 2 and `demographics3` (household financial comfort, MacArthur subjective social status) at the head of level 3, whatever the draw and the fork put there |
| Level 1 | `fipi` (the briefing that opens the whole test, then the FIPI's five items) and `singles` → General. `fipi` is read back as **two old theories and nothing else** (see **Two old theories**), no rows: Extraversion and Emotional Stability carry norms (invented) because the temperament is read off them, and the other three none, the HEXACO covering their ground in full, so it is out of `CHARTS` (a spider wants three axes) and `profile: false` |
| Level 2–4 | `mint` (a briefing, then 33 items and a check, on one of three formats drawn for each run, see **The MINT's three formats**) → Brain-Body Axis. **Real norms**, distributions and all, out of `data/norms/norms_mint.R`. One of the three levels of the core fork (`fork: 2` over a drawn order), so met second, third or fourth |
| Level 2–4 | `bait` → AI Attitudes (key `AIExpertise`): a briefing, three singles asked first (`BAIT_Knowledge`, `BAIT_Understanding` and `BAIT_Usage`; the understanding single has a key of its own so that it cannot stack onto the earlier samples' `BAIT_UnderstandingAI`), then the BAIT statements shuffled with `BAIT_AttentionCheck` (the union of the 2.1B and 2.2 administrations, under the pooled validation's harmonised names). Scored as the BAIT-8 — AI Realism, AI Enthusiasm, AI Apprehension — against **real norms** (`data/norms/norms_bait.R`); the other statements are asked and saved and feed nothing back. Read back as a robot on a plane, human-likeness from Realism and menace from the two attitudes, its quadrant naming one of four profiles (`js/figures/archetype.js`, see **The archetype**) |
| Level 2–4 | `mood` and `health` in a drawn order, then `hitop` → Mood & Health. `mood`: a briefing, `phq4` and `sleep` (the SQS single, asked and scored and shown nowhere, `results: false`); the CDS-2 and the PCL-2 sit commented out. `health`: a briefing, then `psychiatric` (`Psychiatric_Diagnoses`, `Psychiatric_Treatment`), asked and saved and scored nowhere; the SSS-8 and the `somatic` history sit commented out. `hitop`: a briefing widening the frame from the last few weeks to the last year, then the HiTOP-BR (`hitopbr`), 45 statements on a 4-point scale scored as six spectra under **plain names**, one for one — Bodily Complaints, Emotional Intensity, Unusual Experiences, Solitude, Impulsivity, Dominance for Somatoform, Internalizing, Thought Disorder, Detachment, Disinhibition, Antagonism (the mapping above the norms in the block file). `phq4` and `hitopbr` are read back together as **the climb** (see below), the level's one section, with no row a spectrum, which would read as a verdict. **The HiTOP-BR's norms are real**, the development-sample means and SDs of Simms et al. (2026); `profile: false`. Keys are the {hitop} package's item numbers under the app's prefix (`HITOP_01`…`HITOP_45`), so a saved file scores with `score_hitopbr()` once renamed `HBR_nn` |
| Between 4 and 5 | `interim`, on `mint` and `emoreg` — **no level**, an interlude between the core and the rest (see **The interim**): `Briefing_Interim`, then `Interim_SurveyAccuracy`, `Interim_SurveyComparison` and `Interim_Comments` (the closing's three questions under keys of their own), then `Briefing_Onward` (a SONA run's credit or an `emoreg` run's prize draw, the debrief and the cards on which the first optional level is chosen). Asked at the head of the first optional level, whatever stands there, and counted in none of its accounting |
| Level 5–11 | `hexaco` → Character: a briefing, then the HEX-ACO-18 (`hexaco18`, 18 items on its own 5-point scale), **read back in full** as a spider with a row per domain, its six domains taking axes on the whole-run web. The domains carry **plain names** — Honesty-Humility and Emotionality as published, Sociability, Patience, Diligence and Curiosity for eXtraversion, Agreeableness, Conscientiousness and Openness — because a dimension is one name across the run and the FIPI has the Big Five words (and the HEXACO's constructs are not the Big Five's anyway); the item keys still name the facet. **Dealt in among its items is the KSE-G** (`KSEG_Positive_1`…`KSEG_Negative_3`), six social-desirability statements, items of the same questionnaire so that they blend in, **with no `dimension`**: the total is taken at analysis time (the Negative three reversed), and one handed back would only teach the next answer. Norms invented. The Mini-IPIP6 (`ipip6`) and the BSDS sit commented out in the file |
| Level 5–11 | `archetypes` — a briefing, then the **Open Source Archetype Indicator – Pearson-Marr (OSAI-PM)**: twelve three-item scales after Pearson and Marr's twelve archetypes (Idealist, Sage, Seeker, Revolutionary, Magician, Warrior, Realist, Jester, Lover, Creator, Ruler, Caregiver), an open paraphrase written from public descriptions of the framework rather than from the PMAI's items, to be validated on its own. **Written without norms on purpose**, the twelve being read against each other rather than against other people, as a wheel (see below) |
| Level 5–11 | `primals` → The World: a briefing, then two questionnaires on one 0-5 agreement scale. The **PI-18** (`pi18`, Clifton & Yaden, 2021), eighteen statements, seven reverse-keyed, **in the fixed order it was validated in** (`shuffle: false`), read back as **the sea** (see below) and nothing else; then `primals_tertiary`, the five tertiary primals that cluster under none of its three (Acceptable, Changing, Hierarchical, Interconnected, Understandable), 22 items whole from the PI-99, after the PI-18 because the broader primals precede the narrower. Overall **Good** is a composite of PI-18 items (all six Safe, all seven Enticing, `PI_Alive_1` and `PI_Alive_4`) left to analysis time: the keys name the primal and count within it (`PI_Safe_1`) with Clifton's label beside each, so his code computes it after one rename. Safe, Enticing and Alive take axes on the whole-run web; the five tertiary primals are written `profile: false` and `results: false`, asked, scored and saved and fed back nowhere, since rows under the sea would be a second, plainer answer to what the picture answers. Norms invented |
| Level 5–11 | `regulation` → Mind & Heart (key `Regulation`): a briefing, then three questionnaires on one theme. `control` ("Attention & Self-Control"): eight items off four short scales, two apiece, in one questionnaire so that the pairs are dealt in among one another, each pair a two-item proxy on its own instrument's scale — the ASRS-v1.1 screener's first two (`ASRS_1`, `ASRS_2`) as Inattention, the CFQ's 10 and 21 (`CFQ_10`, `CFQ_21`) as Absent-Mindedness, the MW-S's 1 and 4 (`MWS_1`, `MWS_4`) as Mind Wandering, the BSCS's 1 and 2 (`BSCS_1`, `BSCS_2` reversed) as Self-Control. `ers` ("Emotional Reactivity"): six items of the Emotion Reactivity Scale, two a facet, as Emotional Sensitivity, Emotional Arousal and Emotional Persistence, the word in front keeping them off the MINT's and the HiTOP-BR's names. `cerq` ("Coping Strategies"): the CERQ-short, nine strategies of two items under the CERQ's own names in the app's spelling (see **Gotchas** on Catastrophising), the adaptive/maladaptive split left to analysis. **All three are read back together as one chart** (see **Mind and heart**), no rows, and **all three are `profile: false`**: sixteen more axes would double the whole-run web. Norms invented: nothing on the level reads them, but they are what puts the three on it (`dimensionsOf`). Its check, `CERQ_AttentionCheck`, asks for 4 (2 in files before 15 December 2026). Sources and item numbers are in the block file |
| Level 5–11 | `opinions` → Where You Stand (key `Opinions`): a briefing, then three questionnaires. **What the level is for** decides what belongs in it (the head of the block file): where somebody leans, in terms comparable with the field (the self-placement and the plane), and what they make of the questions their own society argues about that left and right answer badly (the spectra); a question belongs in the second half if people who share a place on the plane still divide over it. `leftright` is the **ESS left-right self-placement** (`Opinion_ESS_LeftRight`, 0-10), asked first so that no statement colours it, with no dimension or norms: saved for comparison with other surveys and read back to nobody. It is the one place on the level the words left and right appear (the ESS's "Don't know" is not offered, though a way out under numbered circles is one option away, see **Gotchas**). `cmq` is **three Conspiracy Mentality Questionnaire items**, adapted, on a slider (0-100%) as Suspicion. `views` is **every statement of the level in one questionnaire**, so that they are shuffled in among one another: thirty-four statements on the BSA's five labels (38 items on the level, no scale above four items or below three) — **Sharing** and **Order**, the plane, adapted from the British Social Attitudes left-right and libertarian-authoritarian scales; **Parity** (equal outcomes against equal chances between groups), **Enhancement**, **Heredity**, **Planet**, **Animals** and **Beauty**, custom; **Words**, adapted from the Words Can Harm Scale (WCHS); and three items with no dimension (`Opinion_Parity_Diversity`, `Opinion_Planet_Nuclear`, `Opinion_Animals_Diet`, the last held last with `shuffle: false`). The BSA-derived items open on "In the country I live in", written into the item rather than over it. Every item's source and why it was changed are beside it in the block file; the BSA and CMQ source wordings are checked and exact. **Every key starts `Opinion_`**, so the level is picked out of a saved file by prefix; the second segment is the item's scale (`Opinion_LeftRight_` for Sharing, `Opinion_LibAuth_` for Order, `Opinion_Conspiracy_` for Suspicion, the rest by name) and the third a word for what it asks, never a number, so which items a scale holds is read off `dimension` and never off the key; and **a source is named in a comment and not in a key**, the BSA and CMQ items being adapted, `Opinion_ESS_LeftRight` the one exception, as the ESS's item verbatim. **No attention check**: among political statements one would be the most jarring check there could be. **Read back as one figure** with two votes (see **Where you stand**). All three are `profile: false`: ten more axes would crowd the whole-run web, and a person's politics has no business on a card made to be shared. Norms invented, read only to mark the average person. **These are political opinions under UK GDPR Article 9**, whatever the screen calls them, and the ethics application's 5.7 and 5.7.1 have to say so. Its axes are not the Political Compass's, on purpose (the head of the block file says why) |
| Level 5–11 | `lies` → **Truth & Lies** (key `Lies`, `content/block_lies.js`): one of `mint`'s optional levels and in `emoreg`'s core, approved under `emoreg`'s application (2026-3537-4402; see **The students**); on `all` in `ASIDE`, met only through `?start=lies`. It was a block of Light & Dark until that level grew to twice its planned length and read none of the lying back; split, each ends in a figure of its own and the two are separate links (see **Batteries**). Its notes are still at the head of `content/block_dark.js`, where *the mask* is the chameleon. `Briefing_Lies` opens on everybody lying, to normalise before it asks, its first paragraph ending on the definition of a lie; **its privacy paragraph is `Briefing_Dark`'s and `Briefing_Sexuality`'s word for word**, so a change to one wants making in all three, and like them it does not say the committee has approved it. Then `lpq`: **the LPQ**'s sixteen items verbatim from the lab's own document, shuffled, on a slider from 1 to 10 between Disagree and Agree with no number on it (`reading: false`), keyed `Lie_Ability_1`…`_4`, `Lie_Frequency_`, `Lie_Negativity_` and `Lie_Contextuality_` likewise (counting within the subscale, the published number beside each) and scored as Lying Ability, Lying Frequency, Lying Negativity and Lying Contextuality, the mean of four, none reversed; and dealt in on the same slider, eight custom items, the LPQ turned outwards and never pooled with LPQ data: `Lie_Detection_1`…`_4`, each mirroring the Ability item of its number, as Lie Detection, and `Lie_Prevalence_1`…`_4`, mirroring Frequency, as Lie Prevalence, both drawn nowhere. Every key starts `Lie_`. **No norms**; `profile: false`. Older files may carry `Lie_Count` and `Lie_Count_Usual`, a daily lie count cut in November 2026. **It closes on the chameleon** (`chameleon.js`, `CHAMELEON_OF = "lpq"`, "How deceptive can you be?"): one gold animal among leaves, the scene the same for everybody, Frequency how much of it has turned, Ability how well what has turned matches — so skill shows only where the skin has turned — and Negativity its face; Contextuality is drawn nowhere. Reaches along each scale, not standings (`dimensionsIn`). Under it one line from Ability against Frequency and one vote (`Lying`); what each part means is said on hover, focus or a tap; its badge is `portrait()`. Being on `mint`, it is in the deck's Content table and the codebook |
| Level 5–11 | `emoreg` → **Storm & Calm** (key `EmoReg`, `content/block_emoreg.js`): one of `mint`'s optional levels and in `emoreg`'s core, approved under `emoreg`'s application (2026-3537-4402; see **The students**); on `all` in `ASIDE`, met only through `?start=emoreg`. A briefing (`Briefing_EmoReg`, carrying the RESS's instruction to answer for what is done rather than what ought to be), then four questionnaires in this order. The **DERS-16** (`ders16`), verbatim, keys `DERS_<subscale>_<n>`, its five subscales named for the difficulty, never its absence: Emotional Confusion (Clarity), Losing Focus (Goals), Losing Control (Impulse), Feeling Stuck (Strategies), Self-Reproach (Nonacceptance), its total left to analysis. **The ONS's national measure of loneliness, whole and verbatim**: `loneliness`, the Three-Item Loneliness Scale (Hughes et al., 2004) in the ONS's wording on its three answers (1 to 3), in its own order (`shuffle: false`), keys `ONS_Loneliness_1`…`_3`, scored as Loneliness, the mean (the published sum, 3 to 9, at analysis); then `loneliness_direct`, the direct question (`ONS_Loneliness_Direct`), after the three as the guidance has it, with no dimension; `^ONS_Loneliness` is the whole measure (a file from before may carry `Loneliness_Direct`, a placeholder from no instrument). The **RESS** (`ress`), verbatim, keys `RESS_<strategy>_<n>`, its six strategies as Keeping Busy (Distraction), Replaying (Rumination, the CERQ's dimension having that name), Rethinking (Reappraisal), Hiding (Suppression), Expressing (Engagement) and Calming Down (Relaxation), with `RESS_AttentionCheck` asking for "Most of the time", 4 (2, "Sometimes", in files before 15 December 2026), **worded as an instruction setting the lead-in aside**: worded as a thing done, as on 1.1.1, the lead-in turns it into a question honestly answered "Never", which `cleaning.qmd`'s manual fixes count as passed on those files. **It overlaps the `regulation` block, knowingly.** Read back as **one section that is one spider for all three** (one entry of `CHARTS`, see **Figures**): twelve axes split down the vertical middle (`split` in `drawSpider`), the DERS-16 and Loneliness in orange on the right and the RESS in blue on the left, named in the legend by `sidesNamed`; no rows, interpretations or votes, the points giving each standing on hover and the level rated by its stars alone. **Keep the two sides equal**, six and six, or the split leans. Every norm an invented placeholder, though real UK figures exist for loneliness; both sides `profile: false`. **Its points stand a person against other people on difficulties with emotion**, which the climb declines to do for its spectra, so an application asking it has to say what is shown back |
| Level 12 | `closing` — **fixed**, and the only level after the forks. Nothing scored in it, so it opens no results: `Demographics_SurveyAccuracy` (the one key there not `Closing_`), then, for whoever said yes, `Closing_SurveyComparison` (see **The interim**), then `Closing_Comments`, a free-text box (see **Typed answers**). Saved as given, `""` when skipped; nothing reads it back |
| — | `gjs` is commented out in `content/block_UNUSED.js`, a file with no tag in `index.html`, and named on no level, so it is never asked. Waking it takes uncommenting it, a tag and a name on a level, but first an employment item to hang its `showIf` on (see **Gotchas**). The `somatic` medical-history questionnaire sits commented out in `content/block_health.js`; one screen of it comes back in `mint2`'s draft (**The physical conditions** in `ethics/mint2/AGENTS.md`) |
| — | `sex` → **Sexuality** (key `Sexuality`, `content/block_sex.js`): **a level being looked into and not decided on**, asked by no battery: on `all`'s fork and in `ASIDE`, met only through `?start=sex` (`start/sex/`), so the hub's dashboard does not offer it. **Sex life and sexual orientation are special-category data under UK GDPR Article 9**; it is in no approved application (`mint2`'s draft proposes it as optional), and a run whose plan holds it reads one more consent statement (`data-block="sex"`, see **Gotchas**). The header of the block file gives what is locked in and **the four blockers**: a way past the level (answered: `Briefing_Sexuality` is `skippable`, see **Skipping a level**), Article 9, declining an item (solved: `declined`) and **whether a person's own results may be shared, still open**. It asks `Briefing_Sexuality`; `sexuality`, five items in their written order and scored nowhere (`Sex_Relationship`, here rather than in `demographics3` because the demographics are the group's shared set in the ethics application; `Sex_Orientation`, with `Sex_OrientationOther` after "Something else"; `Sex_PartnersWomen` and `Sex_PartnersMen`, asked by the orientation; `Sex_MasculineFeminine`, a slider with "This doesn't apply to me" under it); `Briefing_Desire`, the instrument's own instructions; `sisses`, **the SIS/SES-SF**'s fourteen items (Sexual Excitation, Sexual Inhibition: Performance, Sexual Inhibition: Consequences), **adapted** in two ways the block file gives and so never pooled with the published data as the same items, on its 4-point scale turned to run disagree to agree, with **its published norms** pooled over the sexes; `Briefing_Kinks`; and `kinks`, **Kinkiness**: twenty-four items, fifteen kinks on a ladder of prevalence, nine of them asked as their two sides (`Sex_Kink_<Name>_Giving`, `_Receiving`), each answered as one cell of a grid (`type: "grid"`, `KINK_GRID`, see **Types**): across It disgusts me / It's not for me / I'm fine with it / It turns me on, down Never / not yet, Once or twice, Many times, Part of my sex life. **Only the column is scored** (`score:`), 1 for "It turns me on", so Kinkiness is the share that turns somebody on; the row, Role (the giving items' turn-ons against the receiving items') and the disgust count stay in the words for the analysis, and "It disgusts me" is valued 3 so that the columns before it keep the values their cells were saved under. "I'd rather not say" is **declined** on the Desire items and the kinks alike (see **Scoring**), each dimension read while two thirds are answered (`enough`). The kinks' norm is a placeholder stretched from the Big Kink Survey's (a `distribution` with `n`). Everything on the level is `profile: false`. `liking` (Sexual Liking), the scenarios asked as fantasy and as experience (`SEX_SCENARIOS`), a TDDS and an SOI-R are SHELVED, commented out whole, and NOTES hold the thinking (the Big Kink Survey and `data/norms/norms_bks.R`, the dimensions considered, what comes next, THE KINKS, the figure). **It closes on two figures.** **How hot is your volcano?** (`volcano.js`, `VOLCANO_OF = "sisses"`, a prototype, its header the design): an island volcano in cross-section, the same size and shape for everybody, Excitation the colour of the magma, Inhibition: Performance the width of the conduit and Inhibition: Consequences how far lava spills, each a standing against the pooled norms, with a strip for each named Heat, Focus and Caution on screen, worded so that neither end is the worse; one vote, `Desire`; its summit is the level's badge. **It is kept out of the taste of the level** (`teaser` in `renderResults`; a locked panel still shows it blurred): a blurred suggestive shape is more suggestive than a sharp one. **How kinky are you?** (`kinks.js`, `KINKS_OF = "kinks"`): the crowd as a violin, a band for each count of the twenty-four, the person's band gold, with how many of their turn-ons they have lived out (`lived`) and their standing ("kinkier than 63% of people", the N from `n`); one vote, `Kinky`. **Nothing on it says which kinks**: a named kink gives an answer away, on a screen read over a shoulder and in anything shared. **A figure whose questions were mostly declined is drawn as its locked self** with "You chose not to answer these questions" and no vote (`declinedSection` in `results.js`, the balance's too); the stars are still asked, and the level's share is left off when every section on it is declined |
| — | `dark`, `deeds` and `wronged` → **Light & Dark** (key `Dark`; `content/block_dark.js`, `block_deeds.js`, `block_wronged.js`): the dark side of personality and ordinary wrongdoing, framed as a light side and a dark side, **in progress and parked** (its dissertation settled on Truth & Lies, see **The students**); asked by no battery (on `all`'s fork and in `ASIDE`, met only through `?start=dark`) and in no ethics application. The three blocks are held together (`HELD_TOGETHER`, see **Batteries**) and asked in that order, so that the deeds have been asked when `wronged` turns from what you have done to what was done to you. **`dark`**: a briefing, then `sd4`, one questionnaire on five numbered circles between Strongly disagree and Strongly agree: the Super-Short Dark Tetrad's sixteen items and the Short Dark Tetrad's item 27 (`SD4_<facet>_<nn>`, `SD4_Mach_02`), four TriPM Meanness items (`TriPM_Mean_1`…`_4`, the fourth reversed, from memory and to be checked), the GP-5's five scenarios made first-person statements (`GP5_1`…`_5`, heavily adapted, never pooled with GP-5 data) and `SD4_AttentionCheck` (2), scored as Cunning, Pride, Recklessness, Cruelty, Coldness and Scruples. **`deeds`**: twelve ordinary wrongs (`Deed_<Name>`) and twelve good deeds (`GoodDeed_<Name>`), shuffled together, each a grid (`type: "grid"`, its own `deedGrid` rather than `block_sex.js`'s `gridOf`, so the two blocks stay independent): across whether you have done it (Never, and I wouldn't / Never, but I would if it came to it / Once or twice / Many times), down how you feel about it (Guilty / Indifferent / Pleased; for a good deed Embarrassed / Indifferent / Proud, drawn in blue against the wrongs' ochre, red having read as a verdict on the answer). **Each deed feeds one side, off its column**: Dark Side, the share of the wrongs done, and Light Side, the share of the good deeds done, each read while two thirds of its deeds are answered (`enough`) against an invented crowd (`binnedNormal`); the rows stay in the words. **`wronged`**: `Briefing_Wronged`, then in a fixed order, the events before any statement that could colour their recall, `victim` (six wrongs received, `Victim_<Name>`, each the mirror of its `Deed_<Name>`, on the deeds' columns; Wrongs Received), `victimhood` (eight custom items, `Victimhood_<Face>_<Word>`; Grievance) and `hsns` (four Hypersensitive Narcissism Scale items, `HSNS_VulnerableNarcissism_02`, `_07`, `_10`, `_04`, from memory and to be checked; Thin Skin). Everything but the two sides has no norms and is shown nowhere, and all of it is `profile: false`. **Nothing on screen may call anybody a victim.** **It closes on the balance** (`balance.js`, `BALANCE_OF = "deeds"`, "Which way do your scales tip?"): the dark side's crowd in the left pan and the light side's in the right, each filled to the person's standing, the beam tipping to the heavier, so that strong in both is laden pans hanging level; each side's standing under its pan, one vote (`Sides`). **Nothing on it says which deeds**, though the level's share carries both sides' values. What is weighed is `SIDES` in `balance.js`. The plan, sources, what was cut and the Article 10 question the deeds raise are in the head of `content/block_dark.js`. Not on `mint`, so the deck's Content table and the codebook do not describe it; not the moral-alignment hook in `README.md`, on purpose |
| — | `hyborian` → **Your Hyborian Hero** (key `Hyborian`, `content/block_hyborian.js`): asked by no battery, on `all`'s fork and in `ASIDE`, met only through `?start=hyborian` (`start/hyborian/`), written to be shared in the Conan fandom; in no approved application (`mint2`'s draft proposes it as optional). A briefing, then `hyborian`: twenty-four custom statements, unvalidated, on a seven-point agreement scale, three to each of eight dimensions — four on how somebody would live in that world (Burning, The Code, Barbarism, Splendour) and four on what they take it to be (Indifference, Afterlife, The Gift at Birth, Sacred Pleasure). **Every item is a maxim and none says "I"**, the reading being which hero somebody would have been, so endorsement is the task; and **every item is contested**, two forward and one reversed a dimension with the cautious end never the silly answer, since the hero is read off a cut at a half (two forward and two reversed is the first change to make if the data say the cut is off). The Code is honour, never lawfulness. The rules are written over the items, and the dimensions left out in the header. **No norms, on purpose** (`dimensionsIn`), `profile: false`, no attention check. **It closes on a hand of two cards** (`hyborian.js`, `HYBORIAN_OF`): the hero, the nearest of eleven profiles, each a corner of the box of the first four reaches (two as near go to the first written in `HEROES`, so a reading always names one), as its painted card (`picture` on `HEROES`), beside the card's back with the person's four stats out of ten in rubies (positions, never standings) and four words it predicts; over the pair the hero's epigraph, Howard's own words (`NEMEDIAN` when locked, a stand-in hero's line giving it away); one vote, `Hero`. **"Conan" is a live trademark**, so no hero is named after a character and the name is on no screen. **The god is not shown**: the other four dimensions are asked and saved, and `GODS` and `god()` still read which god would claim somebody, but nothing draws it and `God` is out of `feedbackKeys`. The prompts the paintings were made from are after the block in its file |
| — | `lovecraftian` → **The Unknown** (key `Lovecraftian`, `content/block_lovecraftian.js`, a first version): what somebody does with not knowing, in Lovecraft's dress; asked by no battery, on `all`'s timeline and in `ASIDE`, met only through `?start=lovecraftian` (`start/lovecraftian/`); in no approved application (`mint2`'s draft proposes it as optional, `ethics/mint2/AGENTS.md`). **It is written after `all`'s fork and not in it**: one more level in that `shuffle()` would be one more draw off the seeded stream, moving every draw after it on every project and letting go of runs kept partway (see **Batteries**), and a link brings it to the front anyway. A briefing (`Briefing_Lovecraftian`), then twenty-five items in four questionnaires, a scale each, in this order: `knowing`, four of the "Would you want to know…?" questions of Gigerenzer & Garcia-Retamero (2017), yes or no (`Ignorance_Death`, `_Divorce`, `_Afterlife`, `_Football`, the last adapted), asked first so that nothing colours them, as Deliberate Ignorance, the share of No; `hunger`, the 5DCR's Deprivation Sensitivity (`FiveDCR_Deprivation_1`…`_4`) as Hunger to Know; `checking`, two CSS-12 items (`CSS_Excessiveness_1`, `CSS_Distress_1`) as Anxious Checking, **which ask about health**; and `dread`, the IUS-4 (`IUS_Prospective_1`, `_2`, `IUS_Inhibitory_1`, `_2`) as Need for Certainty, with the Morbid Curiosity Scale's Paranormal Danger six (`MCS_Paranormal_1`…`_6`) as Taste for the Dark and four items of its other facets (`MCS_Body_1`, `_2`, `MCS_Minds_1`, `MCS_Violence_1`) as Morbid Curiosity dealt in among them. Its check, `MCS_AttentionCheck` (5), is worded unlike every other check and keyed under a prefix the level already holds, so that it adds none to the cleaning's `exclude`. Deliberate Ignorance, Anxious Checking and Morbid Curiosity are shown nowhere. The 5DCR and the MCS are adapted in format (numbered circles between their end labels); sources, wordings and what is open are in the header of the block file. **No norms**, `profile: false`. **It closes on two loose pages** (`lovecraftian.js`, `LOVECRAFTIAN_OF = ["hunger", "dread"]`, drawn where the first falls in `RUN`, the climb's pattern): the role, one of eight, each a corner of Hunger to Know, Need for Certainty and Taste for the Dark, as a witness's charcoal drawing (`assets/lovecraftian/<role>.jpg`), and beside it the witness's notes with the three stats as tally marks out of ten (reaches, never standings). **Every corner is a role**, each dimension cut once (`CUTS`, in the scale's own units), and **the cut is drawn nowhere**, so a role is the only place it shows. Two cuts are published sample means (Hunger to Know 4.73 of 1-7, Taste for the Dark 3.18 of 1-6); **Need for Certainty's is the middle of its scale, 3.5**, the only published sample being people seeking psychological help, and wants a general sample's mean or the app's own. Over the pages the role's epigraph, Lovecraft's own words (`epigraph` on `ROLES`; `PLACID` when locked); one vote, `Role`; the badge the figure's head (`face` on `ROLES`, read by eye, so a drawing cut again wants it read again). The roles are archetypes, never a character's name, and **"madness" and "sanity" are never said on screen**: a card saying somebody would go mad is a verdict |
| — | `icar` → **How You Think** (key `Reasoning`): **out of 1.0**, on no timeline (a commented-out line on `all` brings it back), too long and too much like an exam where it sat; its block, figure and pictures are kept. Approved as optional in `mint`'s application (2026-2817-3620), and planned to come back in `mint2` as **the last level before the closing, after the fork and outside it**, so that a problem test met early cannot lose somebody from the rest of the run (`ethics/mint2/AGENTS.md`). A briefing, **`skippable`** (see **Skipping a level**), then the **ICAR-16 Sample Test** (`icar16`): sixteen problems with one right answer each, four of each of verbal reasoning, letter series, matrix reasoning and three-dimensional rotation, keyed by the ICAR's own item numbers (`ICAR_VR_04`, `ICAR_LN_07`, `ICAR_MR_45`, `ICAR_R3D_03`), untimed and **in a fixed order of four rounds from easy to hard** (`icarRounds`). **Scored right or wrong** (`correct:`, see **Right answers**), a dimension a kind under plain names framed as cognitive styles — Verbal, Logical, Visual, Spatial — and read back as **the compass** (see **The compass**, which says why its four carry invented norms and how the whole-run web words them): never a total, and never a standing on its own level. `profile: true`; no attention check, a right-answer test having no straight line to catch. Stems, options, pictures and the source of the key are in the block file |

**The demographics open places.** The three demographics blocks are named on no
level of any timeline but in `DEMOGRAPHICS` (`content/timeline.js`), and `PLAN`
puts them at the head of the run's first three places, one apiece and in order
(`demographics1` on the first, `demographics2` the second, `demographics3` the
third), as each place's `opening`, **whatever those levels hold**: everything
after General is drawn and then chosen, so a block written on a level would be
asked at a different depth by every person. **`opening` belongs to the place**,
as the level's number and depth do, so `swapLevels` moves only what is asked
there and leaves an item of a demographics block or an interlude (`placed`)
where it is. **A level `?start=` brings forward is a hook and opens on its own
questions**, the demographics opening the first three places after the hooks
(`?start=opinions` asks them on levels 2 to 4); when General is the hook
(`?start=fipi`), its results are read before there is a birthday, so its level
screen has no star card (the panel shows one once the birthday is given) and the
badge minted is the temperament plane. The closing is never a place unless there
is nowhere else, and a run of fewer than three places (`?only=`) puts what is
left at the head of its last. `?only=` and `?skip=` name them like any block;
`?start=` cannot. They are written `shuffle: false`, and the saved file's
`levels` lists a level's `opening` at the head of its `blocks`. **A timeline may
write them in an interlude instead** (`fakegen`), which asks all three there and
nowhere else; they still count towards the level after it, so `INTERLUDED`
leaves them out. `data/synthetic/codebook.js` restates both rules. The levels'
`minutes` were measured with the demographics on General, Brain-Body Axis and
Mood & Health, and want the next pilot's timings.

**The interim.** `mint` and `emoreg` are each a core asked of everybody and an
optional rest, and the interim (`content/block_interim.js`) is the line between
them, written between the two forks as an **interlude**
(`{ interlude: true, blocks: ["interim"] }`), which is no level. `PLAN` puts an
interlude at the head of the first place written after it, ahead of any
demographics there (never a place a link brought forward, never the closing, and
with only the closing after it not at all), so the interim follows the last core
level's results whichever level is then put there. Like the demographics it
belongs to the place (`placed`); **unlike them it belongs to no level**
(`between`): `askedIn` leaves its items out, so they fill no ring, move no
descent, stamp no `timeLevel<N>` and are no part of `qualityControl`, where the
comments box alone would put minutes into the next level's reaction times. The
other interlude is `fakegen`'s: its demographics and `fakegen_interim`
(`content/block_fakegen.js`).

It opens on `Briefing_Interim`, written `celebrate` (a milestone rather than a
pause, lit in gold: `.briefing--celebrate`); asks the closing's three questions
under keys of its own (`Interim_SurveyAccuracy`, `Interim_SurveyComparison`,
`Interim_Comments`), so that somebody who stops after the core has answered them
and each stretch of the run has its own answer; and ends on `Briefing_Onward`,
one screen since most people stop there: whatever the run is owed (the SONA
credit, `emoreg`'s prize draw, see **The students**), the debrief the ethics
application promises everybody who finishes (`debriefOf`, each study's own; a
run on `all`, with no interim, reads it at the foot of the consent form), and
"What next?", **whose way on is the choice of the first optional level**. Every
other briefing is written to hold wherever it is put; **an interlude's say where
they fall**, which is what they are for.

**The SONA credit** is offered to a run whose link says `?source=SONA` (any
case) and to nobody else, first on the screen ("Step 1 · before you go on"),
since credits were missed while it stood below the debrief; going on is said to
earn no further credit, as the consent sheet promises. **Its link**
(`SONA_CREDIT`; experiment 2102, its fields in `data/collected/recruitment.md`)
is SONA's completion URL with the participant code put on the end, **written
encoded** (reversed, then base64) because its credit token grants the credit and
the repository is public: obfuscation, `answerKey`'s reasoning, decoded only as
it is offered (`sonaCredit`); the comment over it says how to encode a new one.
SONA credits only its own survey code, so the study's link on SONA must carry
`?pid=%SURVEY_CODE%&source=SONA&project=mint`. **Every press is recorded**: a
click or middle click on a link written `data-credit` (the box's, the pill's) is
saved in `timeCredit` and staged at once, the tab often being closed straight
after (the right-click menu is not seen), and the box turns to "Credit claimed"
(`pressedCredit`; the text reads `run.credited`). **Until pressed it is offered
again**: once the briefing is left without a press, a pill on the banner
(`#unclaimed`, `drawUnclaimed`, reading the briefing's `credit`) offers the link
on every screen after it, drawn on every item and screen swap so that a run
carried on finds it. It fits beside the centred name from a 320px phone up, so a
longer word wants measuring again.

**The choice waits for the interlude.** A fork whose next slot opens on an
interlude with an `onward` briefing (`onwardIn`) is not offered on the level
screen before it, which has the one button and no taste of what comes next; the
cards are drawn under the onward briefing instead (`renderFork` into
`#briefing-paths`), its Continue hidden and Enter doing nothing until a card is
pressed (`goOnward`: `takeFork`, then on into the level chosen). Passed again,
the briefing keeps the choice as its answer. A briefing written `onward` outside
an interlude throws, and Enter on a link or a card in a briefing is the link's
or the card's. **In the saved file** `Briefing_Onward` answers with the choice
in the cards' words, the level screen before it (`Level_4` on a run no link
started) with "Continue the test →"; the `choice` stays on that level's entry in
`levels` (`takeFork` files it under the level before the slot), so
`preprocess.R` and the **Choices** of `cleaning.qmd` read it as ever.

**The comparison** (`Interim_SurveyComparison`, `Closing_SurveyComparison`)
follows each accuracy item for whoever said they answered as accurately as they
could: how carefully, against other online surveys (`SURVEY_COMPARISON`, in
`content/block_interim.js`, which the closing reads too). It is there for a
claim about the format, and **that claim is a perception, never an effect**:
asked inside the test that has just handed back results, of the people already
engaged, about surveys remembered loosely, it leans the flattering way. An
effect wants results randomised to come along the way or only at the end, as the
MINT's format is drawn, or the data's quality set against the MINT's and the
BAIT's earlier studies. Custom, scored by nothing and left out of the item
correlations.

A follow-up to an answer (`…Other`, `GenderIdentity`) is written directly after
the item it branches from. The `singles` block's one-item scales (narcissism,
health, stress, self-esteem, self-concept clarity, search for meaning,
self-efficacy, life satisfaction, aesthetic seeking and two self-placements) are
one questionnaire, so that they are dealt in among one another, and none is a
sixth FIPI item, which would put it on a chart it does not belong on; the file's
header says what earning norms would change. `gjs` waits, commented out, in
`content/block_UNUSED.js`, a file with no tag in `index.html`, and is named on
no level, since it asks everybody about a job without asking whether they have
one; that file's header says what waking it takes.

**Levels that score, and levels that don't.** A level with nothing scored in it
opens no results and has no level screen: `advance()` goes straight on into the
next level's first item. `scoredLevels` (the levels holding a dimension) is what
the gauge draws stops for, while the line runs over every item. That is what
`closing` is for: the last item of the run sits on a level of its own, so the
last scored level is opened and read *before* the test ends rather than instead
of it. **What the participant sees calls these levels**, and none is named or
numbered as a part. The run ends in `finale()`: three sprays out of the item
that ended it, then the profile.

**Branching.** An item with `showIf: { key, is }` is only asked once that answer
is given. `questions` still holds every item; `shown()` decides, and everything
that walks the run goes through `nextShown` / `previousShown` / `askedIn`
instead of `index ± 1`. `pruneBranches()` drops a branch's answers when the
answer that opened it changes, so a closed branch is indistinguishable in the
saved file from one never reached (`response` and `timeOnset` both null).

**An option may branch too**: an option carrying `showIf` is offered only while
that answer is given (a 30th and a 31st after a month that has them).
`offered()` is the one test, and the screen, the keyboard and test mode all go
through it; `question.options` still holds every option, so `said()` reads back
an answer whose option has since closed. Nothing prunes such an answer: a month
changed after the day leaves the day, which the star sign reads without harm.

**The item itself.** `text` is HTML, so an item may carry a quieter gloss under
the word asked about (`<small>`, 0.6em: the FIPI's "That is: sociable,
assertive…"). It comes from the block file it is written in and nowhere else.

**The stem belongs over the box, not in it.** The lead-in that frames a whole
questionnaire ("Over the last 2 weeks, how often have you been bothered by the
following problem?") is its `instructions`, quiet italic text over each item,
never written into the items, which would put the lead-in and what is asked in
one box, unlike every other scale. A lead-in different from the last one shown
lights up once (`instructions--new`, `leadShown`), since a changed lead-in over
items that look alike is easily read past. The commented-out CDS-2 and PCL-2
still carry theirs in their items, and want the move if they come back.

**A question may word itself from an earlier answer.** `text`, on an item or on
any of its options, may be a **function**, handed a read-only `answer(key)` and
the run (`runFacts`: `participant` and `source`, made safe where the link was
read, so they may go into an `href`; `credited`; `project`, the battery).
`worded()` in `app.js` is the one place either kind is read (the item, a
briefing's body, an option's label and `said()`, which puts the words in the
file), so nothing else in the engine knows the difference. One item can then be
asked several ways under one key (`BirthDay`: "On which day of February were you
born?"). An item worded from an answer should carry the `showIf` that waits on
it, so it is never drawn before that answer; wording a question is not answering
one. The interludes' onward briefings are the texts that read the run, for a
credit, `emoreg`'s prize draw and each study's debrief.

**Types.** Every item has a `type`, the whole of what decides how it is put on
screen: `"choice"`, `"input"`, `"multi"`, `"curve"`, `"slider"`, `"grid"`,
`"briefing"` and `"frame"`, the fields each takes being at the head of
`content/timeline.js`. `"choice"` and `"input"` are read off the format by
`typeOf()` and never written, a type written beside its format being a second
place for the two to disagree; the rest are written. **`SCALES` (a renderer per
type) and `SPRAYS` (what each type is answered by, where the spray comes out) in
`app.js` are the only places a type is dispatched on**, so a new way of
answering is a `type` in `content/`, a line in each, its own renderer and
stylesheet block and its line in the synthetic workbench, and nothing else
moves. `HOLDS` beside them keeps an answer on screen longer than `ADVANCE_DELAY`
for a type that needs it (the grid, whose beams have to meet), and `answer()`
says whether it took the answer, so that a renderer drawing on the press draws
nothing on one refused. A Likert scale and a list of countries are both
`"choice"`: nothing the engine does tells them apart.

A `"slider"` (`renderSlider`) claims nothing until it is touched, its thumb
hidden and Continue held, so the middle a range starts at is never an answer;
and **its line (`.slider__line`), not the range, takes the pointer**, as the
curve's figure does, since iOS moves a range's thumb only when the thumb itself
is dragged (the comments over it say the rest). Written `reading: false` it
shows no number anywhere. Its only options are ways out, valued off the line
(see **Gotchas**).

A `"grid"` (`renderGrid`: the kinks, the deeds) is one cell of a table, two
scales answered at one press. **The cells are written out as options by the
content** (`gridOf` in `content/block_sex.js`, `deedGrid` in
`content/block_deeds.js`, each carrying the `across` and `down` it stands at and
its column's `score:`), so the file, the codebook, test mode and `said()` see an
ordinary choice whose words are the two headers ("It turns me on · Once or
twice"), and only the renderer reads the table. The digits answer nothing, there
being more cells than digits. An answer is a beam along its row meeting one down
its column, placed on the table's own grid lines with both ends of every beam
written (an absolutely placed grid item's `auto` end is the table's edge). Its
words are a labelled row's size: the table is not zoomed to fill the width,
which made them larger than the rest of the run's.

**A task in a frame** (`type: "frame"`, `renderFrame`; a prototype) runs a whole
experiment of another of the lab's repositories as one item: its page, served
from its own site (`format.src`), in an `<iframe>` **over the whole window**
(`#takeover`, edge to edge, over the banner, the shelf and the gauge), met as a
page of its own rather than as a part of the descent. The page tells this one
about its trials by `postMessage`, signed with `format.task` and heard only from
the frame's own window: `trial`, one record, staged at once (into `log`, so the
item is not counted answered), and `end`, every record, the item's answer: **a
list of the task's own records, the one answer in the file that is neither a
value nor a list of values, which `preprocess.R` does not yet read**. The frame
is kept while its item is redrawn and is **a wall for the back button both
ways** (`backTo`), since leaving it drops the trials done and coming back starts
the task over, as a reload does. `?frame=<address>` points it at a local copy of
the task, honoured only when both are on localhost, and a test run passes
`?test=true` on. The one there is FakeGen's paintings
(`content/block_fakegen.js`), whose page, in `RealityBending/FakeGen`, talks
only to the lab's sites and localhost (`HOSTS` in its `experiment.js`). Nothing
scores the list yet, so its level opens no results and has no stop on the gauge.

**One screen, one item, one answer**, and nothing yet puts two on a screen: the
shelved sexuality scenarios are two questionnaires for that reason. **The grid
is how two scales are answered on one screen without breaking it**, its cell
being one answer to one item. A *pair of items* on one screen was considered and
left unbuilt: the case against it, the one shape it should take if built
(grouped items, each keeping its own key, answer and times) and what it would
touch are above `SEX_SCENARIOS` in `content/block_sex.js`.

**Briefings.** An entry of `type: "briefing"` is a pause inside a level: a
heading, a few paragraphs of `text` (HTML) and a button. **It belongs to its
block, beside the questionnaires rather than inside one**, since it introduces
the whole stretch after it, which may be several questionnaires, and there
nothing that shuffles items can reach it; `typeOf()` throws on one among a
questionnaire's `items`, and the engine forces `shuffle: false`. **None says
where in the run it falls** (no "finally", "next" or "level 1"), so a block can
be moved or left out of a battery without its briefing going wrong; an
interlude's are the exception. It takes the survey screen over
(`renderBriefing`) rather than being a screen of its own, so everything guarding
on `screen === "survey"` (the keyboard, the back button, the timing) holds while
it is up. It is saved in `items[]` like any item, but `askedIn` leaves it out of
scoring and quality control, so it can never hold a level shut; `isBriefing()`
is the one test, and test mode never thins one. Leaving it goes through
`advance()`. Which blocks open on one, and what each says, is in the table above
and the block files.

**Skipping a level.** A briefing written `skippable` (`Briefing_Reasoning`, the
reasoning test reading as an exam, and `Briefing_Sexuality`) offers **Skip this
level** beside its Continue (`skipLevel`), so that going on with the optional
levels does not mean answering one somebody does not want. **Only outside the
core** (`skippableHere`, `inCore`): a level a project asks of everybody, and
pays for, is never skippable. A skip marks the level's items after the briefing
`skipped` (which `shown()` reads as it reads `auto`), takes away and stages
anything already answered on it and saves the briefing's answer as "Skip this
level", **the one place the file says so**, the items being null as for a level
never reached. The level is **passed and not earned**: `levelProgress` says
`skipped`, so the descent goes on past it, but its stop reads "Skipped" and its
panel shows the locked preview with a note; it mints no badge and is filed under
no `timeLevel<N>` and no stars. Its level screen still comes ("Level N
Skipped"), so a fork's choice due there is offered and `Level_<N>` saved.
**Continue on the briefing, gone back to, takes the level after all**
(`unskipLevel`). The kept run carries both (`skippedLevels`, `skipped`); a
reload after a skip is untested in a browser, since reloading a test run opens a
live session before DataPipe can be stubbed.

**The curve.** A `"curve"` item (`renderCurve`) asks where somebody puts
themselves in a room of a hundred, on a normal curve filled from the left with
the share written over the mark: the same fact twice, the fill read off
`percentile()` against the standard normal the curve is drawn from. The number
shown is what is saved. **A click anywhere on the figure is the answer**, with
nothing to confirm it, so anything added around it sits outside `.curve`.

**Typed answers.** An `"input"` item is a field and a Continue (`renderEntry`):
a `"number"` taken inside `min`/`max`, `"text"` once it is not blank (`max` its
length). The global key handler ignores an `INPUT` or a `TEXTAREA`, or digits
would answer the item while being typed. **A written answer is somebody's own
words, so nothing may put it in a selector**: its spray comes out of Continue,
never out of `[data-value="…"]`. `multiline: true` makes a `<textarea>` (Ctrl or
Cmd+Enter takes it), and `optional: true` makes a blank an answer, the button
reading "Skip" and **the blank saved as `""`, not the null of an item never
reached**. `Interim_Comments` and `Closing_Comments` are both: free feedback,
read back by nothing, which the item warns may be made public.

**Several answers at once.** A `"multi"` item (`renderMulti`) latches the
labelled buttons of a choice, and Continue ends it. **What is recorded is a list
in the order the options are written**, not pressed, so the same choices save
the same answer. An option written `exclusive: true` ("none of these") and every
other put each other down, and nothing chosen is not an answer, so Continue
waits for something latched. A list travels as one answer everywhere (`said()`,
`markSelection()`), and `shown()` opens a branch on **any** wanted answer being
among those given (the psychiatric treatment item waits on any diagnosis).

**Scoring.** Items sharing a `dimension` are averaged by `score()`, which
returns `undefined` until every one of them is answered: that is what gates a
chart point or a results row. `reverse: true` counts an item backwards
(`counted()`, `lowest + highest - answer`), the answer saved as given; that is
how the MINT's deficit items add up to Clarity. **An option may carry a
`score:`**, its worth, where its value cannot say it, values having to tell
options apart (the kinks' cells, 1 in the "It turns me on" column and 0
elsewhere): the scores are then the scale's bounds and what `counted()` reads,
and every option but the ways out wants one, or the flattening throws. **An item
may feed more than one dimension**: `dimension` a list, and each `score:` an
object of worths (`{ "Light Side": 1, "Dark Side": 0 }`). The first dimension is
the item's own; each other is carried as `also` and counted through a view of
the item made with `Object.create`, which inherits everything but that
dimension's worths and bounds, so the level a fork re-stamps on the item is the
level the view reads. Nothing uses it now (each deed feeds one side); it is
there for a grid's rows being scored too, and `data/synthetic/codebook.js`,
which copies `dimension` as written and reads no `score:`, wants teaching before
a battery it walks asks such an item. An option written `custom: true` ("Other")
is outside the scale: kept out of the bounds, it holds the dimension unfinished
rather than averaging in an arbitrary code. **An option written
`declined: true`** ("I'd rather not say") is no answer: `counted()` gives it
null, and `score()` is the mean of the items really answered once every item has
an answer and at least `enough` of them (a share written on the questionnaire;
all where unwritten) are real. Below that the dimension is answered and
unscored, which `declined(dimension)` (on the engine and in `shared`) says, so
that a figure can be drawn blurred with a line saying the questions were not
answered rather than vanish. `total()` takes no declined answer, a sum over
fewer items than the scale meaning nothing. The codebook marks a declined option
`custom` too, so whatever reads it keeps it off the scale.

`norms` (mean, sd) turn a score into a percentile, whose tercile picks the
`interpretations`. A norm may carry its **`distribution`**
(`{ from, step, shares }`, the norming sample's share in each bin), and
`percentile()` then reads the standing off the people rather than a normal curve
(the MINT's three, printed by `data/norms/norms_mint.R`: Bodily Awareness piles
up with a long tail a normal curve misplaces). **Anything showing a standing
goes through `percentile()`**, so a figure and the words beside it cannot
disagree. **Norms are also what put a dimension on a results screen at all**:
`dimensionsOf` leaves out any dimension without them (no row, no point and no
section for a questionnaire left with none), and `results: false` (the sleep
single, the five neutral primals) leaves a questionnaire out whole, its norms
kept for analysis. Either way it is still asked, scored and saved: a bare number
tells the person less than silence does, which is why the `singles` are read
back to nobody (see **The profile**). The PHQ-4's two dimensions carry norms and
never earn a row, `total()` reading them as a sum for the climb's weather. **The
figures read without norms are the deliberate exceptions**, read along their own
scales or against each other and never against other people, through
`dimensionsIn`: the wheel, the Hyborian hero, the chameleon and The Unknown's
pages. Otherwise a dimension with nothing to be placed against says nothing.

**Right answers.** An item written `correct:` is a problem: `counted()` gives it
1 for the right option and 0 for any other, its bounds being 0 and 1, so a reach
is a share right. It is a field beside `check:`, or sixteen wrong answers would
be sixteen failed attention checks. **It holds a hash of the answer, never the
answer** (`answerKey(key, value)` in `content/timeline.js`, whose head says how
to make one): obfuscation, not secrecy, since the page has to score, but the
right answers stay out of a search engine and off a casual reading, which is the
ICAR's own concern. Option values are positions in the published list, so the
saved words and values read back onto the published key. A picture item is a
`"choice"` whose `text` carries the problem as an `<img>` and whose options
carry an `image:` each (a tile, `.option--picture`); the option's letter is
still the button's words, so it is what `said()` saves, what a screen reader
hears and what the keyboard answers by (a one-letter option by its letter as
well as its position).

**A level's own spider is drawn to be read closely** (`own` in `drawSpider`; the
Character level's is the one there is). A dimension may carry a `color` beside
its norms (`hueOf`, falling back to the questionnaire's), which its point, label
and row take, so the chart is the key to the rows; none is gold, which is "you".
The outline runs from hue to hue and the shape is lit again where it stands
**outside the average person's**; **it grows out of the average's** as it
arrives (`GROWS`), drawn finished first and set back only on its own
`animationstart`, so that a badge (`"still"`), an image copy and reduced motion
show it finished. **That animation carries a delay, and the chart's arrivals are
held under a seal by name** (`.result--sealed .chart__area` and the rest), the
general hold not reaching them. The chart and its rows light each other
(`linkWeb`). The whole-run web, the card and a split web keep the
questionnaire's colour, which says which level an axis came from: `colourOf`
reads that, `hueOf` a dimension's own.

**Figures.** A questionnaire named in `CHARTS` (`app.js`) gets a spider chart.
An entry may be a list, whose questionnaires share one section and one web with
no rows (`chartOf`), **split** between them (`split` in `drawSpider`: turned
half a step, cut down the vertical middle where the colour changes, each side
outlined along its own rim, the legend naming each colour by its questionnaires,
`sidesNamed`), so each side wants as many axes as the other or the split leans;
the `emoreg` block's three are the one there is. The other figures are a file
each in `js/figures/`, whose header says how each is drawn.

The MINT gets the inside of a body, untitled (`renderSoma`,
`js/figures/soma.js`): a real slice of brain (`assets/mint/brain.png`) whose
brainstem sends nerves into the lungs, the heart, the stomach and the gut, the
organs drawn as themselves with no outline of a body round them. Each dimension
does one thing to it, a **reach along its own scale**:

| | |
|---|---|
| **Bodily Clarity** | the glow over each insula |
| **Bodily Sensitivity** | the nerves: how many, how far in and how finely they branch |
| **Bodily Awareness** | how vivid the organs are, grey to full colour |

The readings are **HTML, in a column beside the drawing**, each the name, the
standing, **the crowd it is read against** (a column a half point of the scale
as tall as the norm's `distribution` there, shaded as far as the person reaches,
so **the shaded part is the share the words give**; the person a gold line, no
average), the interpretation and the vote, with what its part of the drawing
stands for on the crowd's hover. A dashed lead joins each to its part,
**measured from layout offsets**, since a panel growing out of its badge is
scaled. Seeded, its ids off a counter (`drawn`), the sea's two rules. Locked,
the showcase and the badge (`BADGE`) take the drawing alone.

**The climb.** The PHQ-4 and the HiTOP-BR read as one section, "The Last Year",
and as a picture (`renderClimb`, `js/figures/climb.js`; `CLIMB_OF` names the
two, drawn where the first falls in `RUN` and skipped where the other would, the
pattern the heads, the stance and The Unknown's pages follow): a figure in
profile at the foot of a hill, with four things about the year drawn into the
scene, each doing one thing, so that the hill is bent by four numbers and never
jumps:

| | |
|---|---|
| **Emotional Intensity** | how steep the hill is, a long rise to a cliff; the summit always in frame |
| **Solitude** | how many walkers are with you, three to none. **Only the count moves**: distance reads poorly on a flat picture |
| **Bodily Complaints** | the pack on your back |
| **Mood** | the weather: the PHQ-4's *last two weeks*, not the year, the one channel on another clock |

**Three of the four are standings, not reaches**: the HiTOP-BR spectra pile up
at their floor, so a reach would draw nearly everybody the same gentle hill, and
they are percentiles against the development-sample norms, which are real;
nothing on screen says which channels are standings. The weather is the PHQ-4
total as a share of `MOOD_FULL` (9, the foot of "severe"), so the PHQ-4's norms
are read by nothing (they stay because norms put a questionnaire on its level).
The standings go through `percentile()`'s normal curve, coarse for floor-skewed
scales; `percentile()` prefers a norm's `distribution`, and **printing the
HiTOP-BR's is not done** (its development sample binned as `distribution_of` in
`data/norms/common.R` bins the MINT's; the foot of `data/norms/norms_hitop.R`
says the same).

Under the hill, a line saying it is the year and not the person (an unusual year
is not who somebody is), the four channels as bars with their meaning on hover,
the two ends ("Other people climb other hills") and one vote (`Year`). **Neither
a bar's tooltip nor its `aria-label` carries the number**: three are
percentiles, and the ethics application's 5.9.1 says the symptom feedback shows
no score, percentile or ranking. The framing does the ethical work: a steep hill
is a hard year, which happens to people; the figure is always upright and
walking; the two ends make it a range rather than a judgement. Unusual
Experiences, Impulsivity and Dominance are deliberately not in it, nor are sleep
and self-rated health. Locked, the scene alone, from `teaseReach`. Seeded with
its ids off a counter, as the sea is, and its loop (`climb__cloud`) held under a
seal.

**The mandala.** `js/figures/mandala.js` is **a prototype on disk with no tag,
not a figure**: a reward for finishing the whole run, one picture made from the
person's own scores (a mandala, Jung being the landing page's creed) with a
Julia set at its centre. Its header holds the idea, what was set aside, **the
constraints it must keep** (a pure function of the scores; only the shareable
set drives it, never politics, the kinks, the spectra or the fortnight; neither
end of any axis the ugly one; standings rather than reaches), the mapping tried,
what to change, what wiring it in would take (the first figure drawn from
several levels at once, so not in `renderResults`) and how to look at it from
the console. `README.md` notes it under **General Profile Improvement**.

`faces.js` (Mood and Health as a row of faces) is on disk with no tag either,
its styles kept in a comment at its foot to go back into `css/results.css` with
it, and its header says what wiring would bring it back.

**The archetype.** The BAIT closes its level on a robot, "This is how AI looks
to you" (`renderArchetype`, `js/figures/archetype.js`), on two axes, each a
standing: **Human-likeness**, AI Realism against its norm, and **Menace**, the
mean of the AI Apprehension z score and the AI Enthusiasm z score turned over,
against its own SD (`ATTITUDE_SD`). The BAIT's norms and `ATTITUDE_SD` are real,
out of `data/norms/norms_bait.R` (the pooled validation samples), and every mean
and SD is load-bearing, being what the standings are taken by. **The two
attitudes are one axis on screen and two dimensions everywhere else**: they
correlate about −0.5, a robot warm and menacing at once read as a contradiction,
and the file, the norms and the analysis keep them apart. The reading is **the
quadrant** the person is in (`aiArchetype`), its four corners (`ARCHETYPES`)
each named for the robot drawn there ("The AI you picture is…") with the pooled
samples' share, so a person's robot is a milder version of their corner's: a
region and not a type, the validation having found one continuous cloud. Under
it the four corners as a grid, one vote (`AIArchetype`) and the crowd cards: the
two statements on which the person's answer was least common and the one on
which it was most, against the pooled spread (`CROWD`). The BAIT's dimensions
earn no rows and no axes on the whole-run web or card. Locked, a stand-in robot,
blurred; the badge is the person's own robot's head.

**The sea.** The PI-18 is a place, not three lengths on a web (`renderSea`,
`js/figures/sea.js`): primals are beliefs about the world rather than the
person, so it draws a world, the bottom of the descent: black water and what
falls in the disc of a torch in the viewer's hand. Each dimension is one
channel, read independently:

| | |
|---|---|
| **Safe** | what is down there: round and smiling at the safe end, the same creature bent step by step into jaws, teeth and too many eyes. Nothing else |
| **Enticing** | how much colour is in any of it, rock and coral too, so it still speaks with nothing alive |
| **Alive** | how much is living in the beam |

**Nothing switches at a threshold**: one creature is bent by one number. **The
scene is drawn three times**, the floor and the ceiling of all three scales
(`FLOOR`, `CEILING`) either side of the person's own, the comparison the
instrument is about and one a percentile bar cannot make; `FLOOR` holds Alive
above its floor, or what Safe does would be shown only to people whose world is
already frightening. **The picture is the whole section**: the scene, a key a
channel with a bar filled to the same reach (`LINES`), the two ends and **one
vote** (`World`), the picture being the prediction; no rows and no
interpretations, which would be a second answer to one question. Each channel is
a **reach along its own scale**; the norms, read by nothing here, put the
section on the level and draw the three on the whole-run web, where **they
stay** although the section is one figure (the one place `onProfile` wants
reading twice), since the sea names all three. **Everything scattered comes off
one generator seeded from the scores**, so the same answers draw the same sea on
every render (a `Math.random()` would reshuffle the fish), **and every id off a
counter** (`count`), several scenes sharing a page: the two rules the other
figures follow. Locked, the middle panel alone.

**The wheel.** The twelve archetypes close their level on a wheel
(`renderWheel`, `js/figures/wheel.js`): a petal each, filled as far along its
own scale as the answers put it, the longest in gold and named underneath. **It
reads no norms**, there being no population mean for "Warrior" that would mean
anything: the twelve are placed against one another, which is why they are a
wheel and not rows (a row wants a percentile), and the section is found through
`dimensionsIn`. Three-item scales tie often, so `leading()` returns every
archetype tied for the top, and past `WHEEL_MOST` the wheel is called even
rather than crowning anybody. Hovering a slice says what that archetype is, in
the third person (`short` on each of `WHEEL`), claiming nothing about the person
and giving no score. One vote (`Archetype`). The twelve take no axes on the
whole-run web or card, which they would only crowd.

**The compass.** (Out of 1.0 with its level and parked, see **What is asked, and
where**.) The ICAR-16 closes its level on a compass (`renderReasoning`,
`js/figures/reasoning.js`): Verbal north, Logical east, Visual south, Spatial
west, **each arm a share of the person's own best**, so the longest reaches the
rim and the figure shows a shape and not a size. The longest is named in gold
(every style tied for the top with it, `leading`), the one furthest behind in a
quieter line when there is exactly one (`trailing`) and four level styles as
four. One vote, filed under `Reasoning`, the level being **How You Think** on
screen (not "Logic": one arm is Logical, and three of the subtests are not logic
in anybody's sense). **It is more reticent than the wheel**: no count on hover,
no scale and no total or percentile on its own level, a total being what a
reasoning test is usually wanted for. **The four carry invented norms** only so
that the whole-run web can draw the average person round its whole rim, and
**the web reads them back as a standing worded as a style**: `summarise`
(`results.js`, through `shortOf`) says "Verbal: thinking in words — you use it
less than 97% of people do". They are framed throughout as **styles, never
abilities**, never intelligence or a total, so a less verbal thinker than most
has a description and not a worse result: **if they are ever renamed towards
ability, that sentence has to be looked at again.**

**Mind and heart.** The Mind & Heart level (`regulation`) closes on one figure
for its three questionnaires (`renderHeads`, `js/figures/heads.js`; `HEADS_OF`,
drawn where the first falls): **two halves, each a system and what gets in its
way**, a glyph and two bars apiece. Each channel is the **mean of the reaches**
of its dimensions (`CHANNELS`), not the reach of a mean, so scales of different
lengths weigh the same; the system is the solid bar, the interference the same
hue held back:

| | |
|---|---|
| **Restraint** | the mind's system: Self-Control |
| **Distractibility** | in its way: Mind Wandering, Absent-Mindedness and Inattention |
| **Sensitivity** | the heart's system: the ERS's three |
| **Brooding** | in its way: Rumination, Catastrophising, Self-Blame and Other-Blame, the CERQ's maladaptive four (never said on screen) |

**An interference channel is named for the interference, never for its absence**
(Distractibility and Brooding, not Concentration and Coping): the bar is filled
to how much of the thing there is, and "Coping" is the CERQ's name for all nine
of its strategies. **Sensitivity is a knowing overlap** with an ERS facet and
the MINT's Bodily Sensitivity, costing nothing, a channel being neither a
dimension nor a feedback key; Reactivity is the swap if it reads wrongly. The
five adaptive CERQ strategies are read by nothing here, on purpose. **A dashed
line over the middle of each half's bars is the midpoint the reading is read
off**: each half is one of four sentences by which side of it its two bars fall
(`SAID`), written so a person may land in any of them and **unnamed**, a name
for the quadrant reading as a verdict. Each half's sentence and vote (`Mind`,
`Heart`) sit on a card of their own, and one line ends the section: "A busy head
is not a broken one, and none of this is a diagnosis." **A channel says what it
means and never where it came from**: nothing names the scales averaged into it,
which would read as a receipt rather than a reading, and the tooltip leaves out
the percentage on the row an inch away, **though the `aria-label` carries
both**, a reader handed an explicit label never reaching the text inside the
row. **The chart is HTML and only the glyphs are drawn**, a name and a number in
an SVG scaled to the card being twice the size on a desktop that they are on a
phone; so it builds its own holder rather than taking `figureHolder`, and is
blurred by a rule of its own (see **Gotchas**). It is bars and not a drawing
because a picture bent by four numbers is one nobody can take a number back out
of (the file keeps the name heads).

**Where you stand.** The Opinions level closes on one figure for its two scored
questionnaires (`renderStance`, `js/figures/stance.js`; `STANCE_OF`), "What do
you stand for?", in two parts with a vote each. **The plane** is the political
compass on axes named for what they are about: Sharing to Markets across (the
BSA left-right scale, sharing on the left where the convention puts it) and
Freedom to Order up, its quadrants in colours of the app's palette and no
party's. **No quadrant carries the name of an ideology**, and nothing says left,
right, liberal or authoritarian: a name over a region is a verdict on whoever
lands in it. The corner tags are **mottos, not names** ("protect & provide",
"reward & rules", "fair & free", "choose & compete"), under about eighteen
characters, which is what fits; "tradition" is kept out of the Order pole and
the readings as the more loaded word. One sentence reads the point back
(`readingOf`), voted on under `Stance`. **The spectra**, under "Other views",
are the other eight dimensions as a line each between two words (`SPECTRA`),
voted on under `Beliefs`, their tooltips saying what the line is about and
nothing about the items. **Every position is a reach along its own scale, never
a standing**, the norms being placeholders, though the average is drawn from
them. The poles and the spectra are HTML (the heads' reason), so the spectra are
blurred by a rule of their own (see **Gotchas**). The self-placement is read by
nothing, and nothing says so. The badge is a crop of the plane round the point,
kept inside it (`youAt`). Locked, everything from `teaseValue`, blurred, no
votes. The landing page's showcase carries the plane and its poles
(`.stance__map`), each pole one word, `intro.css` hiding the gloss and re-laying
the grid.

**Two old theories.** The FIPI's section on level 1 is two readings older than
any questionnaire, side by side, and nothing else (`renderOldTheories`,
`OLD_THEORIES_OF`, `js/figures/theories.js`; `.result--bare`, no rows), under
two sentences saying that finishing the test is how to see whether either holds.
Each card names what is read ("Your star sign is", "Your temperament is"), its
figure, the name it comes out as, then "It predicts that you are…" over a few
keywords, so what was read and what is claimed off it are told apart. **The star
sign is read from the birth month and day** (`starSign`, through
`engine.answer`, against `CUSPS` in the figure file, since a figure reaches
nothing in `content/`), from nothing the person said about themselves; without
the day ("I'd rather not say", 99) the card names the two signs it could be and
predicts nothing. `expects` on each of `SIGNS` is its stereotype on the FIPI's
dimensions, for a later level to check the stars against; **nothing reads it
yet**. **The temperament** is Galen's four humours on Eysenck's two axes,
extraversion across and stability up, exactly the FIPI's two normed dimensions
(`TEMPERAMENT_ON`): the side of the average each standing falls on names the
quadrant (`temperamentOf`). **The two votes side by side** (`StarSign`,
`Temperament`) **are the Barnum probe**: one reading came from the answers and
one from a birthday, and agreeing with the second as readily as the first is the
effect caught in the act.

**The plane is Thurneysser's woodcut of the four humours** (*Quinta Essentia*,
1574), whose own cross already puts the four where Eysenck's axes do, with the
zodiac round its edge.

**Both of level 1's pictures are drawn twice over, the print and the night.**
The print shows: dark ink on a paper browning to its edge, which says the
theories are old before a word is read. The night, the picture inverted in
colour on the dark, **shows only through the part hovered, focused or tapped**
(one quarter, one sign's stretch of the sky), a lantern held over the page,
never the whole figure turning over. The person is marked over both in **rubric
red** (`--rubric`), which reads on paper and dark alike, where gold would go
into the choleric's amber. Each picture is a **mask** found by id off a counter
(`drawn`), the showcase, the results and a badge each able to hold one.
**`CROSS` is not the middle of the woodcut** (the upper quarters are shallower),
so `placeOn` maps each half of an axis onto its own stretch; it and `SKY_RING`
are printed by `assets/theories/source/cut.py` and copied back whenever a
picture is cut again.

**The two cards share their rows** (`subgrid`), so the figures, names,
predictions and votes each sit on one line across; stacked on a phone, each card
is its own grid.

**The star sign is drawn on Dürer's map of the northern sky** (1515), **turned
so the person's sign stands at the top** (the middle of two where the day was
not given), its stretch of the zodiac drawn round in red (`areaOf`) and its
glyph in a red seal at the pole. **Where each figure stands (`sky` on each of
`SIGNS`) was read off by eye**: Dürer drew the constellations where they stood,
off his own thirty-degree lines, so nothing but the figure says where it is.

**Hovering, focusing or tapping a sign's stretch of the sky shows its sign** out
of a sixteenth-century German woodcut, with a line on the Babylonian astronomers
who split the Sun's path into twelve and what they called it (`babylon`). **It
says nothing about whether astrology works, and should not**: the vote under the
card is the Barnum probe, and a line saying the stars were tested and failed
would answer the question it asks.

**Hovering or focusing a quarter shows a face**: the head Lavater engraved for
that temperament, his Latin name for it and a line saying that physiognomists of
the 1700s thought temperament showed in the face, an idea since debunked; the
temperament's vote is not about physiognomy, so that can be said. A face and a
sign are one kind of card in the shared tooltip, `.lore` (`.face` being the
parked faces'). **Locked, the figures stay in focus with nothing earned on
them**, only the names blurred: the plane has no point and no lit quarter, the
light going round the four in turn (`quadrant--turning`), and the sky turns with
nothing marked (`sky--turning`), so the preview asks which it will be rather
than answering with a stand-in; the landing page's showcase is the same locked
plane. The badge is the sign's woodcut (off `data-sign`, written only where one
sign is certain), its two glyphs (`data-glyph`), or, with no birthday, a crop of
the plane round the point (`badgeCrop`).

**As the taste of the next level** (which level 1 only ever is when `?start=`
began the run elsewhere) the section is the plane alone, under one line of its
own asking which of the four temperaments the physicians of ancient Greece would
have said was yours (`renderOldTheories(locked, teaser)`, `.theories--teaser`):
that the stars have a reading is no news to anybody, and four temperaments are.
It is the one teaser that is not the locked panel with its rows taken out. The
keywords are the figure file's, how a figure is read back and not anything
asked; none of it is a norm, and none of it goes near the whole-run web.

**Locked levels.** Every level button opens, finished or not. An unfinished one
renders through the same `renderResults(into, level, locked)`: every dimension
of the level listed, not only the scored ones, the chart drawn from
`teaseValue()` (hashed from the dimension's name, meaning nothing) and
everything earned blurred by `.blank`. Teased points carry no tooltip and locked
sections take no pointer events, so **no fabricated number is ever readable**.
Keep it that way, and keep the preview showing exactly what finishing the level
will show.

**The MINT's three formats.** `formatMint` is drawn as the page loads
(`content/block_mint.js`) — `sequential7`, `symmetric7` or `slider`, a third
each — and the MINT's `type` and `format` read it; the slider is written
`reading: false`, with no number anywhere on it. **The values are 0 to 6 under
all three**, so the scoring, the norms, the charts and a shared link do not
change with it; only the slider's answers are not whole numbers. `said()` saves
what was on screen ("-3", or 3.47) and `container()` saves `formatMint` beside
it. **Outside a browser it draws nothing and is `sequential7`** (`shuffle()`'s
rule), so the codebook and the deck describe one scale, and anything reading the
MINT back out of a file wants the run's `format_mint`, not the codebook's
options.

**The way in.** The intro screen is four things stacked, **a window each**
(`min-height: 100svh`): the `.hero`, the title with the archetypes' wheel dealt
into the iris behind it (`.hero__web`) to say the test *charts* something; the
`.creed`, the Jung line; the `.why`, with **a taste of the far end** beside it
(`.why__show`, the figures the levels close on, drawn unblurred from a locked
level's stand-ins by `renderShowcase`, so nobody's); and the `.gate` with the
consent form. **`showcase()` draws them only on a load that can show the landing
page** (not a run carried on, nor a project opening on its task), and stops once
the run begins. The intro alone is full width (`body[data-screen]`, written by
`showScreen()`, also hides the bars), and scrolling sinks the hero (`sinkHero`).

Pressing Start carries on *down*: `body.sinking` opens more water below the form
and the page scrolls into it while `gaze()`, the Nietzsche line, closes over the
top. **Nothing ever scrolls back up in view**: every jump to the top happens
under something opaque, through `jump()`, which is instant. The first item goes
up behind the quote and comes in on `.screen--arriving`, its `timeOnset` stamped
again once the fade is off it. **The class is left on the element** until
`showScreen()` next swaps screens: taken off, the animation would swap back to
the `rise` of `.screen--active`, which is a new animation, and the item would
fade in twice. Anything that takes a class carrying an animation off a live
element wants the same check.

**Results sections.** Each questionnaire's reading is a `.result` card: its name
(`openSection()`, which writes the figure's colour onto the card as `--chart`
for anything without one of its own, gold where the figure has none), its figure
and a `.row` a dimension (`rows`, locked or open from one function) holding the
standing, a percentile bar and the prediction with its Agree / Disagree pill. A
locked level's `.taste` note carries a meter of how far through it is.

**What the level was worth.** Under everything a level opened, one question
about the test rather than the person, on five stars (`starRating`): drawn at
the end of `renderResults`, so on the level screen and in its panel alike, but
**never on a locked level**, so never in a teaser or on a fork card. It is **not
a `.result`**, which would count towards `markLone`, and it is sealed and opened
with the way on (`unfoot`), being about what has just been read. Pressing the
star given takes the rating back, the way a vote unvotes. **It is the one spray
on the page that was not earned.** Nothing asks for it, nothing is held shut by
it, and no score or norm goes near it. It is filed in `ratings` under the
level's `key` (`ratingKey`, `ratings["Character"]`; see **Saved data**), while
the screen's own item keeps `Level_<N>`, `levels` in the file joining the two.

**Finishing a level.** `completeLevel()` renders the results, seals them
(`sealSections`) and calls `curtain()`, water breaking across a band of the
window while the level screen is put up behind it (`CURTAIN_COVER`).
`openSections()` then breaks the sections open one at a time, each scrolled into
view, unblurred and sprayed with gold, and the way on (`.level__foot`) arrives
last. **Everything animated inside a sealed card is held at its first frame**
(`.result--sealed *`; see its Gotcha), so it is seen arriving; nothing in a
panel is sealed. A click opens the rest at once, its listener registered a beat
late so that the click that waved the curtain past is not caught; reduced motion
skips the staging.

**The level screen is an item**, since it is put in front of somebody, read and
left by a press: there is one a scored level (`levelItems`), keyed `Level_<N>`
and placed in `items[]` after the last item of its level (`container()`). **Its
`timeOnset` (results uncovered) and `timeResponse` (way on pressed) are how long
that level's results were read**, the one place the file measures it; reopening
them through the panel is not counted. Its `response` is the way on taken: at a
fork, the level chosen and then those passed over in the order written, in the
cards' words (`takeFork`), and otherwise the button's words, arrow and all;
where an interlude offers the choice, the screen before it has the one button
(see **The interim**). All three are null until the level is reached, so the
file's shape never changes, and an unscored level has no screen and no item. It
carries no `dimension` and is none of `questions`, so neither the scoring nor
`qualityControl` sees it.

**The taste of the next level.** Above its button the way on carries a blurred
preview of the level it leads to (`renderTeaser`, into `#level-next`): "Next"
over the level's name, and its locked figures without the rows, the `.taste`
note, the "Locked" badge or any words a figure sets round itself (`NOT_TEASED`),
one badge over each figure saying how long the level takes. A blurred figure is
the hook, and blurred rows only look like a page that failed to load; a section
left empty is dropped. It lives in `.level__foot`, not `#level-results`, so
nothing seals it, sprays it open or counts it as won, and what keeps a locked
panel honest keeps it honest: no tooltip on a teased point, no pointer events, a
count where a number would be.

**How long a level takes, on the way to it.** That badge, on a teaser and a fork
card alike, reads "8 minutes to unlock" (`aboutMinutes`): less daunting than
forty answers at the moment of choosing whether to carry on, and without
"about", nobody reading a badge as a promise; a level with no `minutes` shows
the answers left. **`minutes` is written by hand on each level in
`content/timeline.js`**: the third of the way up the finished runs' times in
`data/collected/cleaning.qmd`, rounded, a little under the median on purpose,
and rewritten as the data grow. It belongs to what is asked, so `swapLevels`
carries it with the name.

**The same number is on a level's link preview** (its card in `assets/preview/`,
which an entry page under `start/` unfurls with), true there since `?start=`
walks that level first. The card reads it out of the timeline as it is
photographed (`assets/preview/minutes.js`, `data-minutes="<level key>"`), but
**the entry page's `og:description` says it by hand**, a crawler running no
script, **so a changed `minutes` on a level with an entry page is three steps**:
`make.py` for its card, the `?v=` raised on its `og:image` and the number in its
description. The root card names no duration, the whole run being close to an
hour.

**The countdown.** Under the item, the last answers of a scored level are
counted down (`renderCountdown`), from `COUNTDOWN` (6) left or a third of the
level if fewer: only near the end, since counted from the start a long level
would say how far there is still to go. It names nothing in the results, and
counts what `levelProgress` counts, so a branch opening can put it up by one.

**The drawn order.** A run of levels wrapped in `shuffle()` in the timeline is
asked in an order drawn once, when `content/timeline.js` is read, and nothing
about it is offered or chosen. **Both of `mint`'s forks are drawn.** The core is
a fixed set and wants counterbalancing, or one instrument would always be met
fresh and another tired; and a fork's recommended card is the one written first,
so undrawn the same level would be recommended to everybody, and most people
take what is recommended. The seven after the core are drawn so that a level's
pull on its card can be told from the recommendation's (**Choices** in
`data/collected/cleaning.qmd`). Taking a `shuffle()` away leaves a fork that
always recommends the same level. What was drawn is not saved; the cards offered
and the one recommended are (see **The fork**).

**It is the same `shuffle()` that puts two blocks of a level in a random
order**, which is why a timeline ends `.flat()`, and **`app.js` has no part in
it**: which levels are counterbalanced is a property of the study, and the
engine reads a timeline already in an order. **`shuffle()` draws nothing outside
a browser**, handing the written order back, so `data/synthetic/codebook.js` and
the docs' Content table describe what is asked rather than one draw of it, and
the published table the ethics application points at does not change with every
build.

**The fork.** Levels written `fork: n` are the one place the run's order is the
participant's, **`n` being how many are offered at each choice**. On `mint` two
forks cover everything after General, the core (levels 2 to 4, `fork: 2`) and
the rest (5 to 11, `fork: 3`), each over a drawn order; `all` has one, of three.
**A fork is a run of levels written one after another with the same `n`**: a
change of `n` starts another fork, each put in order among itself and never
across the other, which is how the core is finished before any of the rest is
offered. The runs are read off the timeline as written, not off `PLAN`, so a
battery dropping the level between two runs of one width does not merge them.
`app.js` throws unless `n` is a whole number of 2 or more, every fork two levels
or more, every slot a scored level and every slot chosen for preceded by a
scored level to offer it from. The last slot is filled by what is left, as is
the first where a battery leaves a fork standing at level 1; a battery that
leaves one level of a fork dissolves it.

**The places a fork's levels take are its slots** (`FORKS`, `forkAfter`,
`offeredBy`, commented in `app.js`), and **each choice is drawn afresh**:
`width` of the slots still to fill, or all of them when fewer are left, off
`chance()`, those passed over going back among the rest. The draw is kept on the
fork and in the kept run, so a reload offers the same cards rather than a second
draw; `takeFork` lets it go. On `mint` that is a choice of two after levels 1
and 2, of three after levels 4 (on the interim's last screen) to 8 and of two
after level 9. A fork is never offered twice for one place.

The choice is **cards side by side** (`renderFork`), each the teaser of a level
offered with its name for the large word and "Go this way →" under it. **The one
of those offered standing first in the drawn order is marked "Recommended
next"** (`.level__path--recommended`), a thin gold line and nothing louder, and
the cards stand in a random order so that it is not always on the left. How many
fit across is the row's own width, not the window's (`.level__room`; the sizes
are in `results.css`). **A card holds its name on one line at `12cqi`, which
fits Where You Stand, the longest**: a level renamed to anything longer wants
measuring, and its old name adding to `FORMER_NAMES` in `cleaning.qmd`, older
files carrying their choices in the cards' words. The fork exists so that the
descent is not one straight line, and teaches the engine nothing about the
person. **The floor's choice is a fork like any other**, the crossing still
following it (`leaveLevel()` reads `levelShowing === floorLevel`, not what was
pressed).

**A choice is a swap of two places** (`swapLevels`). **What is asked moves and
where it is asked does not**: `key`, `name`, `blocks`, `written` and `minutes`
cross over between the two `PLAN` entries, while the level's number — its depth,
its colour on the gauge, whether it is under the seabed — stays with the place,
as does whatever the place opens on (`opening`, see **The demographics open
places**). The move is made everywhere the order is held at once (`PLAN`,
`questions`, `RUN`, the `level` stamped on every item moved) and the stops are
named again (`labelStop`); nothing in either level has been answered yet, so no
answer moves. Being a swap, it needs no contiguous slots and is enough however
many are offered.

**The written order is the default**, what the recommendation follows
(`written`). **A choice is saved as the level screen's own answer** (see **The
level screen is an item**), and **what it was chosen from as the `choice` on
that level's entry in `levels`** (see **Saved data**): the keys offered **in the
order their cards stood** (saved nowhere else), the one recommended and the one
taken, read as the cards are laid out, since a swap changes what every place
holds. **Choices** in `cleaning.qmd` measures from it the pull of the
recommendation and of a card's place.

**A lone section goes unnamed.** `markLone()`, at the end of `renderResults` and
of `renderTeaser`, hides the name of a level's only `.result` (`.result--lone`),
the level screen, the panel or the teaser having named it already; two or more
keep their names, which tell them apart. Every level `mint` asks is one section;
the sexuality level's volcano and kinks are two.

**The back button.** The browser's own is a thumb going for the previous item,
and leaving is at best a reload. Once the survey is up, `trapHistory()` pushes
one spare history entry and the `popstate` handler puts it back each time the
button eats it: back closes an open panel, and is otherwise `goBack()`, which
holds while a level screen is up or the run has ended and stops at the first
item. The entry is pushed on a gesture, Chrome skipping one pushed without, so a
run carried on or opened straight on its task pushes it on the first press or
key (`carryOn`, `startDirect`). Before the survey nothing is pushed and back is
still the way out. **That `pushState` (with no URL, so `?pid=` and `?test=true`
stay) and the `replaceState` on leaving a shared card are the only places the
page touches history**, so that a press can only ever mean one thing; keep it
that way.

**Screens vs panels.** `showScreen()` swaps the base screens (intro, survey,
level, done, card) inside `<main id="app">`; the bars' buttons call
`openPanel()`, which slides a panel over whatever is showing and changes nothing
under it. Panels live in `#overlay`, outside `<main>`, inset clear of all three
bars so that each stays reachable with one open. The profile is `.panel--right`,
and **About** (`#panel-about`, the name on the banner) a card in the middle
(`.panel--about`) reading nothing of the run. **A level's panel (`.panel--left`,
`.panel--summoned`) grows out of the stop or the badge that opened it**
(`openFrom`) and is drawn back into it (`markOrigin`), so that the button reads
as where the level is kept. The level screen leaves the same way (`suckLevel`),
into the badge it has just minted, or else its stop. The scrim, the ×, Escape
and the button that opened a panel all close it.

**Banner, gauge and shelf.** The `.banner` carries the name of the test, a
button (`#about`) that opens About. Under it the page sits between the gauge
(`.sidebar`, down the right), where the descent is going, and the shelf
(`.shelf`, down the left), what it has turned up; the account is a pill at the
top right. The gauge is a **dive gauge** (`renderSidebar`): the metres read out
in the banner's strip over it, and the descent line along the edge the page sits
against, carrying the fill and the stops and nothing else, the landmarks
standing in the middle of the bar. **The line is divided equally between the
scored levels** (`descentShare()`, which `.sidebar__fill` is drawn from), a long
level buying a slower stretch of water rather than a longer piece of line, and a
level with nothing scored takes no share, so the closing item is asked at the
bottom.

A **stop** (`.sidebar__level`) is a disc lit in its level's colour
(`levelColour`, one gradient by position among the scored levels). **A run with
a core marks it by colour and by the stops' cards alone**: the core (`inCore`:
the levels written before the first interlude the run asks, so `all` has none
and a level brought forward by `?start=` is core only if written there) runs
lime to emerald (`CORE_COLOURS`) and the rest from the gradient's blue, the
badges alike, and a stop's card says "Required" or "Optional". The ring round a
stop is `--share`, how much of its level is answered, gold with a tick once
earned. **A stop opens its level's panel finished or not, and is the only way
into one not finished.** Below 760px the gauge lies along the foot of the
screen: the script writes only custom properties and the stylesheet decides the
axis (see the Gotcha on the gauge's two axes). `--banner`, `--sidebar` and
`--shelf` are the bars' sizes, and the bars are hidden on the intro and card
screens.

**A crowded line shows dots.** `fitGauge` measures the room each stop has
(`--pitch`, on the layout box, again on every resize) against the room a
numbered stop wants (`--stop-room`); under it the nav takes
`.sidebar__levels--tight`, and every stop but the one being answered, the open
one and the one pointed at is a dot (`--dotted`), which answers anywhere on its
stretch of the line. A stop is sized by `--bead`, `--dot` and `--stop-room`, set
for each layout, and by nothing else. A phone has room for about eight numbered
stops, a laptop window 768px tall for fourteen.

**The shelf.** Every level finished **mints a badge** onto it (`renderShelf`,
`mintBadge`), a square of the level's colour with a crop of the figure it closed
on, in level order, so that the run accumulates something to look at. **The
profile at its head is a badge too**, its ring filled from
`results.profileShare()`, the count the note under the web reads. A badge is a
**second way into the panel its stop opens**, and the two cannot disagree: a
redraw counts every level's progress once (`everyProgress`) for the gauge and
the shelf alike, `renderShelf` being called from `renderSidebar`. It
**reconciles rather than rebuilds**, a badge costing a whole results section to
draw and the redraw running on every answer; a badge is there only while its
level is finished. **Minting is the only thing on the bar that moves.** Below
760px the shelf runs along the top, under the banner.

**What a badge shows is a crop, not a thumbnail** (`crop`, `renderBadge`): a
square of the figure's own coordinates redrawn at full sharpness, a detail of
the person's own drawing rather than the whole figure shrunk to a smudge.
`renderBadge` follows the dispatch of `renderResults`, the first of the level's
questionnaires to name a figure standing for the level; each figure's section
says what its badge shows, and a crop is written against its figure's geometry
(see the Gotcha on crops). A figure whose badge is not a crop of its section
builds it in its own file (`badge()`): the person's robot redrawn and cropped to
its head (`archetype.js`), and, in a `.shelf__badge-emblem`, the hero's painted
card, the role's head out of its drawing, the sign's woodcut (or its glyphs, or
else a crop of the temperament plane; see **Two old theories**) and the
`regulation` block's bulb and heart (`heads.js`), whose chart is HTML: the one
badge that names its level rather than the answers.

**The profile.** `renderProfile(into)` is handed the corner of the page to fill
— the panel during the run, `#profile-done` at the end — and finds its parts in
it *by class* (`.profile__web`, `.share__copy`, …) rather than by id, the same
block being on the page twice. The end of the run shows that screen itself, not
one with a way to it.

The web draws `PROFILE` (in `results.js`), **the dimensions a level's results
name under their own name**: the six HEXACO domains, the three MINT dimensions
and the PI-18's Safe, Enticing and Alive, twelve axes (sixteen with the
ICAR-16's four, where a run asks it). The rule is derived (`onProfile`): a
dimension with norms, unless its questionnaire is read back as one figure (the
archetype, the wheel, the climb) or written `profile: false` — the FIPI, the
HiTOP-BR (symptom spectra are not more of the kind of thing the other axes
measure), the neutral primals (none runs from less of something a person would
want to more) and others whose rows in **What is asked, and where** say why.
`profile: true` (the ICAR-16) puts one on whatever its norms. So a scale that
earns its norms takes an axis in the same breath, and the showcase web and the
card read the same list.

**An axis is a standing, not a reach** (`onWeb`): a point sits as far out as the
centile its own hover sentence gives (`standFrom`), and an axis without norms
falls back to its reach. As reaches, every axis a different scale, the average
person came out lopsided and read as part of the person's shape; as standings
**the average person is a regular polygon** (`AVERAGE_ON_WEB`). Every share is
laid out from a little off the centre (`outward`, `WEB_FLOOR`), the rings too,
so that the two inside the rim stay on the terciles; a stand-in (`teaseValue`)
is placed by its reach. This holds for every spider (`drawSpider`) and the card.
**The average person is drawn where there is a norm and not where there is
none**: closed when every axis has one, otherwise dashed between neighbouring
axes that have one, leaving a gap rather than an average nobody measured.

**The card.** `drawCard()` paints the whole web (the `PROFILE` dimensions on the
panel's geometry, those unanswered left as gaps) on a 1200×630 canvas, only when
the card is downloaded, the web above the buttons being the same drawing. It
carries what the web does and no more (no archetype, no wheel), sharing it being
a deliberate act. Its link is `?card=1&s=Name~value,…`, and `readCardLink()`
keeps only names in `PROFILE` and numbers inside their own scale, so a link is
never a way to put arbitrary text on the page; it shows `screen-card`, somebody
else's result, recording nothing, with the way into the test under it, and it
ends `&source=<the sharer's source>_shared<N>` (see **Where it was handed
out**).

**Sharing a level.** Under the stars of a level whose results are open, sealed
and opened with them, **Share these results** offers "Copy link" and "Copy as
image" (`levelShare`). **The link** is `?card=1&level=<key>&s=Name~value,…`, the
level named by its `key`, with every scored dimension of the level (a figure may
read one it does not name), `source=<source>_shared<N>` and, for level 1, `m=`
the birth month and `d=` a day on the same side of its cusp (`birthdayStandIn`),
so that **the real birth day never goes into a link**. `readLevelLink` finds the
level in the visitor's run, keeping only its dimensions and numbers inside their
scales, and the link brings the level in as `?start=` would (see **Batteries**),
or one the visitor's battery leaves out would open on the landing page. The
visitor sees `screen-card` with the level's own `renderResults`, drawn through
`visit` (see **The seam**) and worded to "you", without its stars, share, votes
or `*__ask` lines (`.visit__results`), and "Take the test yourself" starts their
own run on that level. **The image** is the results as they stand, through
`snapshot()` less `NOT_SHOWN` (`levelPicture`), copied as a PNG or saved where
the clipboard refuses. Neither records anything. **A new figure wants its
picture looked at**, computed styles not saying everything (see `js/snapshot.js`
in **Where things live**).

**Comparing with a friend is not built, and waits on the hub.** Wanted on every
results screen, as recruiting by word of mouth, it goes wrong with links alone:
a link that starts the friend on a level is a run of its own, so three links are
three participants in the deposit, a wrong n nothing in the files can tell
apart; and a link cannot carry a name safely, cannot be taken back and puts one
person's scores wherever it is forwarded. It wants an account each, the friend
agreeing before anything of theirs is shown and one run a person, which is the
hub's work. Until then level and card links travel one way.

**The account is the lab's, not this test's.** A participant's account lives on
the **Rebel Participant Hub** (`RealityBending/me`, served at
`realitybendinglab.com/me/`), of which this test is the first app, and
**everything about accounts that is not this test's own is in the hub's
`AGENTS.md`, not here**: the backend (Firebase, `reality-bending-lab`, Firestore
in London), its rules, claims, the dashboard's summary, who is offered an email,
test and retest and the ethics (a platform id there being a label and never a
key). A pilot, asked for by `?account` alone. What this test does with it:

- **`js/account.js` is a copy of the hub's client, edited there and never
  here**: version `0.5.0`, sha256 `f4a6d144…7c77a23`. Updating it is copying the
  hub's file over this one and writing the new version and hash here.
- **The account's code is in every file** (`account`, beside `participant` in
  `container()`, so in every staged frame): `participant` is the run, `account`
  the person across runs (a level picked from the dashboard, a retake, another
  device), never the account's own id. The frame is staged again once Start has
  signed in, so that a run left in its first level says whose it was;
  `preprocess.R` folds it into the participant's ledger number.
- **On Start** the browser signs in anonymously, once (`signIn`), and a link
  that brought a platform's id (`?pid=`) claims it under the platform's name
  (`claim`, `PLATFORM`: `prolific` or `sona` for a `source` starting so, in any
  case, otherwise the source in lower case). A claim come back `"taken"` is
  warned in the console and the run goes on; what to show then is not built.
- **`stow()`** sends `keep()`'s object as the app's state, with the dashboard's
  `summary()`, at the end of a level, as a level screen is left and as the tab
  is hidden (`leaving`, sent `keepalive` and so capped at 64 KiB, which a long
  run's state outgrows, the summary then going alone). The end of the run writes
  the summary `finished` and lets go of the state in one request.
- **The summary's link (`url`) is not the run's own**, which may carry a
  `?pid=`: it is this page with `?account&source=hub`, which finds the run kept
  here or on the account and offers it. The summary names no id.
- **Levels one by one from the dashboard.** The summary lists every level there
  is (`SUBTESTS`: `all`'s, less the closing and the `ASIDE` levels, which are
  for the people a link was shared with) and `pick`,
  `?account&source=hub&start={key}&skip={done}`. **`?start=`, `?skip=` and
  `?only=` take a level's `key`** as well as a block's name (`blocksIn`; keys
  are capitalised and block names are not, so the two never meet). Such a run
  walks `all`, opens on the level chosen, asks none of those done, asks the
  demographics again and says `source=hub`, the forks not having counterbalanced
  it. `stow()` and the end of the run also hand the account `done`
  (`finishedLevels()`), each level finished with when and the link to its
  results, merged into what earlier runs left.
- **Retakes**: `retakeAfter: RETAKE_AFTER` (30 days, a decision of the research)
  has the dashboard offer "Again" through the same `pick`, `?start=` bringing a
  level back although `?skip=` names it.
- **Your results**: a level's `results` is its share link with `own=1` for a
  source (`levelLink(level, true)`), drawn by `showLevelVisit` as the
  participant's own. Anybody can write `own=1`; all it changes is the words.
- **`fetchKept()`**: a landing page with no run kept here but one on the account
  writes it into the browser and loads again, `js/resume.js` reading a kept run
  only at load. **An account keeps a run a month** (`KEPT_ON_ACCOUNT`, against
  the browser's week): one fetched is dated now, or the page would load again
  for ever, and one older or of another shape is dropped there too
  (`dropState`). The browser's week running out drops only its own copy
  (`forgetRun(true)`); "Start again", and a run no longer matching the test,
  drop both.
- **The account pill** (`#account`, `drawAccount`), top right, **is drawn as the
  hub's dashboard draws its own**, restated from the hub's `css/hub.css` by
  hand: "Sign in", "Anonymous" (a gold dot while kept in this browser only,
  unless no email is offered, as to Prolific) or the address. It links to the
  dashboard (`toHub`, `../me/?account&back=…`, back to the run's own link while
  one is kept) **in the same tab**, the run being kept as it goes and a new tab
  leaving two copies of it keeping. On port 8123 alone it goes nowhere, the hub
  being found beside the test, as on the lab's domain and the hub's
  `localhost:8000`.
- **Keep your results** (`.keep`, over the way on and at the end of the run;
  `drawKeep`, `keepable`): the offer to add an email to the anonymous account,
  through the dashboard (`toHub(true)`), by the hub's rule (`offersEmail`) and
  the link's: never on Prolific's links or accounts, on SONA's once every core
  level is done and otherwise from the first level. "Not now" puts it away for
  the tab's visit (`abyss:keep-later`).

Two things this test has to get right. **The account is written a dozen or so
times a run, not on every `keep()`**, which runs on every item shown and every
answer, several hundred times, and would spend the free plan's 20,000 writes a
day on a few dozen runs. And **a run kept on an account outlives deploys**, so
the `dealt` check (see **Carrying on**) would throw away weeks of somebody's
answers: while a study runs, `content/` is frozen, or each run is pinned to the
version it began on. `dealt` is a length and a hash, every item key written out
being several kilobytes of every save.

**Carrying on.** A run left partway — the tab closed, the browser quit, the page
reloaded — is kept in the browser's `localStorage` (`abyss:run`) and can be
picked up on the same device. **A run carried on has to be the same run**, and
four things about one are drawn on every load: the drawn levels and blocks
(`shuffle()`, for every timeline in `BATTERIES`), `formatMint`, each
questionnaire's item order and, in a test run, the items thinned. All four come
off `chance()` (`js/resume.js`), one generator seeded once a load, and a run
carried on is dealt again from its first seed, so **`Math.random()` must never
shape a run**; it is left only in the particles. A fork's cards are laid out off
`chance()` after all that, so may stand another way when carried on; how they
stood is saved with the choice.

`keep()` writes what `restore()` needs, 30 KB or so: the seed and the link, the
participant and `timeStart` (so `FILENAME` comes out the same), the answers and
their times, the forks' `swaps`, `at` and any choice drawn and not yet made
(`offers`), the votes, the stars, the level screens' items and where the run is.
It is written wherever the run is staged, on every item put on screen and when
the tab is hidden. Nothing is kept before Start, and **the kept copy is let go
of when the run ends** or after a week untouched (`KEPT_FOR`), being somebody's
answers on a device other people may use. A browser that refuses storage takes
the test unkept; every read and write is in a `try`.

**Two ways back in.** A reload in the same tab carries straight on:
`sessionStorage` marks the tab live (`abyss:live`), and `js/resume.js` resumes
when the mark is set and the address is the run's own. A new tab or visit is
**offered** the run on the landing page (`offerResume`): taking it up loads the
run's own link (a shared card's included, the link having decided what was
asked), and "Start again", or Start, lets it go. A page carrying a run on
(`carryOn`) skips the landing page, the consent form and any shared card, puts
the run back on its item or its level screen, shelves badges already earned
without minting them (`shelved`) and appends the moment to `timeResumed`. **A
reload asks whose run it is** (`welcomeBack`), the screen being perhaps in front
of somebody else by then: the page is held behind one card, nothing behind it
answerable (`welcoming`). Continuing stamps the item's onset afresh; "Not you?"
lets the kept run go and loads the link without any shared card, what was
answered staying in the deposit as the partial of a run left. It is not asked
after the landing page's offer was taken (`RESUME_CHOSEN`).

**It is checked before it is trusted.** The same seed deals the same run only
out of the same content, so the kept run carries `dealt` — `formatMint` and
every item key in the order dealt, before any fork moved a level, as a length
and a hash — and a load that deals anything else (an item added, a block moved,
a timeline drawing one `shuffle()` more) drops the kept run, says so in the
console and loads afresh.

**In the deposit** a run carried on is one run: `participant` and `timeStart`
come back, so the finished file has the name it always would have had. The first
session leaves its partial fifteen minutes after the tab closed; the page
carrying on opens a second under the same name and **stages everything already
answered into it again** (not the items a test run answered for itself), so a
second partial is the whole run so far. A finished run supersedes every partial
of its name; where none finished, `preprocess.R` keeps the fullest, and
`download.py` counts a name once. **What the committee has been told does not
yet say that answers wait in the browser**: the consent form says answers are
recorded as they are given, which stays true, but not that a copy is kept on the
device until the run ends or a week passes.

**Depth.** The run is dressed as a descent: `depth()` gives how far through the
scored levels it is (`descentShare()`, which draws the line and darkens the
water) and the metres reached (`metresReached()`, in the gauge's readout). A
level finished lands on a round share of the water or the rock (`levelDepth`),
which `sounding()` writes on the curtain, in the results panel's subtitle
(`#results-sub`) and on a stop's card. It is a reading of progress and nothing
else: no answer, score or norm goes near it.

**Landmarks.** What the descent passes is pinned on the gauge (`LANDMARKS` in
`app.js`, from the deepest scuba dive to the Moho, where `BEDROCK` ends the
rock). **The pins are always there; the words are not**: a pin's card comes out
on hover or focus, and **once on its own when it is passed** (`MARK_SHOWN`),
with the next item rather than under a level screen (`passing`) and after a
crossing's dark (`popMark`); of several passed at once the deepest pops, and
none twice (`sounded`). They are things to arrive at between levels, on no
schedule anybody can count, say nothing about the person and are not saved. **A
pin is placed by `lineAt(metres)`**, the inverse of `metresReached`, so it sits
where the bead will be at that depth, **in one column in the middle of the bar
on a dashed lead from the line**, which carries only the fill and the stops;
only the pin takes the pointer (`.sidebar__mark-pin`), the stops' layer
(`.sidebar__levels`) letting it through. The depths and the lines are facts
about the world, and want checking when one is added.

**Beneath the floor.** **Where the seabed falls is a share of the levels and not
a flag on any of them**: `WATER_SHARE` in `content/timeline.js` (2/3) puts the
first two thirds of the scored levels in the water and the rest in the rock,
seven and four on `mint` and six and three on `all`, a break that holds its
place however many levels a battery asks and wherever the forks move what is
asked either side of it. **Which level is the floor is the descent's business,
and what is asked there has nothing to do with it.** The water levels share the
trench and the levels beneath share `BEDROCK` metres of rock (7,000, about the
oceanic crust), split by `waterLevels`, `rockLevels`, `beneath(level)` and
`floorLevel`. **`sounding()` writes every depth as metres from the surface**,
the rock's included ("13,434 m", never "seabed + 2,400 m"), so a level further
down never carries a smaller number; the line still gives every scored level one
length.

Four things follow from the one share. The water behind the page ends in silt
and rock at `--floor`, which `app.js` writes onto the root from where the seabed
falls in this run, every stop of the gradient in `body::before` placed against
it with `calc`, so that the picture cannot drift from the arithmetic. The
curtain says "· the floor" and "· in the rock". The floor's way on reads "Go
beneath the floor". And pressing it goes through **the crossing**, `gaze()`
again (`CROSSING`, `gaze--rock`), out of which the first item beneath comes up
as the run's first item does. **It carries a sentence under its two lines**
(`said`, into `.gaze__said`), without which it is an animation nobody can read a
meaning off: the lines say where, the sentence what the rest of the descent is
for. Only words carrying a `said` show the line (the way in is a quotation and
explains itself, and the run's end, `CORE`, has nothing left to promise), and a
layer with one is held `GAZE_READ` rather than `GAZE_HOLD`; a click or a key
cuts either short.

**The water.** `body::before` is a column of water several windows tall, sunlit
at the top, near black at the floor and rock under that, and `--descent` (0 at
the surface, 1 at the end of the run) slides it, so that each level sits in
darker water; only `renderDepth` writes it, from the `descentShare()` the line
is drawn from. The landing and card screens are above the water
(`body[data-screen="intro"]` keeps its dark), the surface opening under the
quote on the way in, and the level screen dims the water behind it, so that
results are read rather than swum through. The top of the column is bright, so
**anything meant to be read sits on a *dark* translucent surface** (`--surface`,
`.consent`) rather than a white film.

**Saved data** is `container()`: `version` (logged in `CHANGELOG.md`), `participant`,
`account` (see **The account is the lab's, not this test's**), `testMode`, `battery`
(`"all"` where the link named none; pilot files before September 2026 say `"default"`,
which was `mint`), `source` (`"Unknown"` where none, see **Where it was handed out**);
what the run was answered on (`device`: `phone`, `tablet` or `computer`; `touchscreen`;
`screenLayout` and `screenLayouts`, `wide` or `narrow` at the 760px breakpoint, at load
and every one seen since; `viewport` and `screen`, `[width, height]` in CSS pixels; all
null in a synthetic file, and **the user agent itself never saved**, being most of a
fingerprint); `levels`, in the order walked, each its `key`, `name`, `blocks` (what its
place opened on first, so they differ from run to run) and `choice` (the fork choice
made from it, else null, see **The fork**; absent before September 2026), which is what
any level number in the file is read against; `questionnaires`, in the order asked
(`RUN`); `timeStart`; `timeResumed` (see **Carrying on**; `[]` for a run taken in one
go, absent before September 2026); `timeCredit` (see **The interim**; `[]` if never
pressed, absent before December 2026, `preprocess.R`'s `time_credit` being empty and NA
for those two); a `timeLevel<N>` per level, when it was last left with nothing
outstanding (stamped in `answer()`, the last level showing no screen); `formatMint`;
`qualityControl`; `items[]`; `feedback`; `ratings`.

`items[]` holds every item **and every level screen** (`Level_<N>`, see **The level
screen is an item**): `key`, `questionnaire`, `order`, `response`, `timeOnset`,
`timeResponse`. **`questionnaire` is the instrument that asked it**, a prefix being no
mapping (the `singles` questionnaire holds ten, `Demographics_` spans three), and is
`null` for a level screen or a briefing rather than absent, so every item has one shape.
**`response` is the words read on screen** (`said()`: "Male", not 1), so a file reads
without a codebook; scoring works off the values in `responses`, and **no score is
saved**. `timeOnset` is re-stamped whenever the item is shown again (a panel closed over
it included), so the gap to `timeResponse` stays a reaction time.

**`feedback` and `ratings` write every key**, `null` until voted or starred and `null`
again when taken back, so a run stopped early has the shape of a finished one;
`feedback`'s keys are `feedbackKeys()`, `ratings` has one per scored level. **`ratings`
and `qualityControl` are keyed by the level's `key`, never its number or its name**
(`ratings["Character"]`): a number is a place in one person's drawn and partly chosen
run, and a name is prose, free to be reworded. `levelKey` decides it (handed to
`results.js` as `ratingKey`), the key crosses over with its level in a swap, and a level
with no key or a shared one throws (see the comment over `levelKey`). The level
screen's item keeps its `Level_<N>` key; `levels` joins the two.

**Where it goes.** To DataPipe (`pipe.jspsych.org`), which files it in the Zenodo
deposit its experiment is bound to (`DATAPIPE`, `DATAPIPE_EXPERIMENT`; experiment
`C2mDNSFM3jAJ`, deposit `zenodo.org/uploads/22882899`); the saving section of `app.js`
carries the detail. **The run goes twice, and the second counts.** **As it is
answered**, record by record into DataPipe's staging database, which files what it holds
as a `.partial.json` about fifteen minutes after the answering stops, so a tab closed
halfway leaves the half answered. **At the end**, the whole of `container()` with the
session, which tells DataPipe to drop what it held rather than file a partial beside the
file. **The download is offered only when that send fails** (`saved("failed")` alone
uncovers `#download`). A vote or a star given on a level reopened after the end is the
one thing the sent file can miss, accepted since a filename is taken once.

**Two kinds of record go into the staging database**, each naming itself in a `record`
field:

| | |
|---|---|
| `frame` | **the file without `items`** (`frame()`, so it cannot drift from the file), staged when the run begins, at the end of each level (`completeLevel`), as a level screen is left (`leaveLevel`) and **a moment after a vote or a star** (`noted`, `NOTED_DELAY`, or at once if the tab is hidden), since a run can stop on a results screen. One the same as the last is not staged: a session holds a thousand records |
| `item` | **one entry of `items[]`**, made by `itemEntry`, which makes the file's own, for the staged items alone, so it cannot drift either. Staged on every answer (`answer`), briefing passed (`passBriefing`) and level screen left (`leaveLevel`). Never deduplicated: a key answered again is a new answer |

**Read back, the last frame and the last record under each key, sorted by `order`, are a
container with as much of the run as was answered**, which is why nothing is staged in a
shape the file does not use. An item answered again, or erased by a closing branch
(`pruneBranches` hands back what it cleared), is staged again, so the last record counts;
and a staged item is the entry as it stood when answered, so a partial can carry a
reaction time the finished file no longer has.

**The staging is best-effort and can never hold the run up.** A session that will not
start disables itself, and every call swallows its own errors. **The file waits for the
session to have started and for nothing else** (`session.ready()`, the session handed to
`saveData` whole), never for the staged writes, which a background tab throttles to a
crawl; `close()` flushes on its way out, unwaited. A session opens when the run begins
(Start, or a direct project's consent, see **Batteries**), not at load: a reader who
left is not a participant, and an experiment may hold five hundred sessions at once.

**`FILENAME` is `<when>_<source>_<participant>.json`**, made once at load for the
session, the file and a failed send's download: the start time first, so a deposit lists
in order and no name repeats (DataPipe refuses one it has, and a `?pid=` can come round
twice), then the source cut to `[A-Za-z0-9-]` and 40 characters, so a study's files are
picked out by eye. **A test run is prefixed `test_`**, which
`data/collected/download.py` picks tests out by (`test-` too).

**The client is `js/vendor/datapipe-client.js`, and it is the one file on the page that
is not ours**: a streamed session is a live Firebase connection with an `onDisconnect`
armed on it, not something to hand-roll, and the library brings the Firebase SDK
(185 KB, most of the page's weight). **It is vendored, not fetched from unpkg** as
DataPipe suggests, an unpinned CDN tag being third-party code changing under a running
study that asks about psychiatric diagnoses. Pinned at `datapipe-client@0.2.0`
(`https://unpkg.com/datapipe-client@0.2.0/dist/datapipe-client.browser.global.js`,
sha256 `b2af030b…9774310c`); updating it is fetching a version by hand and writing its
version and hash here. A classic script defining `DataPipe`, its tag first in
`index.html`. **Without it the run still saves**: `send()` falls back to a plain
`POST /api/data/`, losing the staging, gzip and the retry but not the data.

**Two things to know about the sending itself.** `POST /api/data/`
(`pipe.jspsych.org/docs/api`) answers 201 (stored) or 202 (queued, a success, so the code
reads the client's `ok`, not the status), and refuses with 400 and an `error` code
(`FILE_EXISTS`, `EXPERIMENT_FINALIZED`, …), logged to the console. **The field is
`experimentID` and stays so**: the client takes `experiment_id` too, but the hand-built
fallback follows the REST API, which documents the camelCase alone. DataPipe's limits:
16 KiB a record, 1,000 records a session, 500 sessions at once, 24 hours a session, 100
files a Zenodo record (past 80 it zips the older into `datapipe-batch-NNNN.zip`).

**"Saved" on screen means DataPipe took the file, not that Zenodo has it**, so **a run is
counted from the deposit** (`download.py`), and not too soon. A delivery that fails for
good shows only in DataPipe's queue (`/api/queuestatus`, *Failed uploads* at
`/docs/data/failures`), so the gap is worth watching during a study.

**The deposit's three ages: collect, finalise, publish.** While a study runs it is an
**unpublished draft**, private to its owner and without a DOI, which is the protection
wanted. **Do not publish it while collection runs**: "restricted" is an access level of
a published record, whose files are fixed, and DataPipe writes into the draft (an
inference: neither service documents a mid-study publish). When collection ends,
**finalise** in DataPipe (one archive, submissions stopped for good, not undoable), then
publish on Zenodo, open or restricted, which mints the DOI. The token is wanted until
then.

**Getting the answers back** is `download.py`, `preprocess.R`, then `cleaning.qmd` (see
the `data/collected/` row). **Words and not values in the file is settled**: turning the
words back into numbers is a scoring decision for the analysis (through
`data/synthetic/codebook.js`), and `preprocess.R` does not score.

**Levels are the experience, not the data.** A level's number is drawn and partly chosen,
so an analysis groups by `questionnaire` and reads `order`; what is filed per level
(`QC_<level key>_*`, `Rating_<level key>`) is under the level's key.

**Ethics, which is not a code question.** A partial file is data from somebody who did
not finish, and closing the tab is one way to withdraw: what is kept of them is the
author's and the committee's call. **The consent form says answers are recorded as they
are given** (in a paragraph and in the third consent statement), that stopping leaves
what was answered and that an anonymous answer cannot be taken back: **the point of no
return is the first answer**. The application (`ethics/mint_followup/application_draft.md`)
says the same in 9.5.3 and 7.5.2, the latter saying which consent statement changed and
why. Nothing is staged that the file at the end would not hold.

**Who is taking it.** A `participant` code of twelve characters without I, L, O, 0 or 1,
since it is read off a screen and typed back, unless the link brings one (`?pid=`), cut
to `[A-Za-z0-9_-]` and 32 characters, an empty or impossible one replaced by ours.

**Shorthands.** `?s=`, `?st=`, `?p=` and `?pid=` are `?source=`, `?start=`, `?project=`
and `?participant=` (`SHORTHANDS`, `inLink()`), the long name winning; the pages under
`start/` read `?st=` too. **The link says `project`, the code and the file `battery`.**
**On a card link `s` is the scores** (`?card=1&s=…`), never the source, so share links
write `source=` in full, and taking a card's scores off a link goes through `dropCard()`.

**Where it was handed out.** `?source=` (each channel's in
`data/collected/recruitment.md`; `README.md`'s say `README`) is written into the file
and its name and never shown, so it may be words: letters of any alphabet, digits,
spaces and `_.,:;/@()+#&'-`, 200 of them. **A real deployment always names one**, so
none is saved as `"Unknown"`, a run worth a second look. **What a source changes on
screen**: a run from `SONA` (exactly, in any case) is offered the credit link (see **The
interim**), `FAKEGEN_CREDITS` match on it, and under `?account` it decides what is
claimed and whether an email is offered. **A shared link** (the card, a level) carries
`?source=<the sharer's source>_shared<N>` (`SHARED_SOURCE`), a share of a share counting
up (`SONA_shared2`), so the original is what is left with the suffix off and a SONA
participant's friend is not offered the credit; the file's name writes `SONA-shared1`,
and files before October 2026 say `shared` alone. Off a shared card, "Take the test
yourself" puts the address back to bare, the source having been read at load; off a
shared *level* it reloads with `?start=` naming the level's first block and the rest of
the link but the scores, the run's order being settled at load (`PLAN`).

**Batteries.** The timeline a run walks is chosen once, at the top of `app.js`, from the
link alone. `?project=<name>` picks one of `BATTERIES` (`content/timeline.js`), **each
written out in full**, so a study's questions and their order are read off its own list.
**`all`** (`TIMELINE_ALL`), for a link naming none or an unknown one: everything but
`ASIDE`, no core, General then one drawn fork of three. **`mint`** (`TIMELINE_MINT`), the
approved study (2026-2817-3620): General, the core as a drawn fork of two, the interim,
then seven optional levels as a drawn fork of three; **every recruitment link for it
must say `?project=mint`**. **`emoreg`** (`TIMELINE_EMOREG`): `mint` with Storm & Calm
and Truth & Lies in the core (see **The students**). **`fakegen`**: below. A project and
a block may share a name.

**A level on several timelines is written alike on each** (its `name`, `minutes` and
`key`): a lookup across them (`everywhere`) takes the first in `BATTERIES`' order. **A
project's name is a word**: a number would be put ahead of every other key, and read
back as a number by R and Excel out of `clean/`. **`ASIDE` is taken off `all` alone**,
which holds those levels for their place, key and name and asks one only when a link
names it; a study's timeline that writes one asks it (`asked`), as `mint` and `emoreg`
ask `lies` and `emoreg`. **A new draw costs every kept run**: every timeline is drawn
on every load off one seeded stream (`chance()`), so one more `shuffle()` anywhere moves
every draw after it on every project and lets go of every run kept partway through (see
**Carrying on**); a timeline that can copy another's draw (`fakegen`) does. `data/synthetic/codebook.js` walks `mint` unless named another, so the
deck's Content table and a synthetic run describe that study.

**`fakegen`** (`TIMELINE_FAKEGEN`, a prototype) is FakeGen's task in a frame (see **A
task in a frame**), the three demographics and its interlude (`fakegen_interim`), then
General and `all`'s fork less `ASIDE`, copied in the order `all` drew it
(`FAKEGEN_FORK`), so it draws nothing; General stands outside the fork, the level before
a fork's first chosen slot having to be scored. Its credit (`FAKEGEN_CREDITS`) is empty
for now. **It opens straight on the task** (`DIRECT_PROJECTS`, in the head of
`index.html` so as to be known before the first paint; `startDirect`), with no landing
page, consent form or quote, **and the task's page takes consent**: the run is begun
only on that page's `consent` message, nothing being kept or sent before (the comment
over `DIRECT_RUN` in `app.js` says the rest).

**`?only=a,b` asks only those blocks and `?skip=a,b` all but those**, for testing:
battery, then `only`, then `skip`, then whatever `start` names back on; a level's `key`
stands for its blocks. **`?start=a,b` brings the levels holding those blocks to the
front**, in the order named, the named blocks first, **moving whole levels and never
splitting one**, since a level carries the key its ratings are filed under
(`?start=singles` opens on General, singles first). **A block it names is asked whatever
`only`, `skip` or the battery said, from whichever timeline holds it** (`?start=sex`
under `mint` takes the level off `all`, `written: -1`, as a shared level's link does),
the file's `battery` unchanged and `levels` saying what was asked; `closing`, a
demographics block and an interlude's cannot be brought. **A level brought forward is a
hook**: it opens on its own questions, the demographics opening the levels after it (see
**The demographics open places**), and leaves its fork (`fork: false`), the rest forking
as before, General first. Names are cut to `[A-Za-z0-9_,-]`; one on no timeline, or in
`?only=` and on another timeline only, is dropped with a `console.warn`.

**Two things are not the link's to decide**: `closing` is always asked, the run ending
through it (`advance()` opens the last scored level's results from the item after them),
and the blocks of `HELD_TOGETHER` come and go as one (`mood` and `hitop`, the climb being
drawn from both; Light & Dark's `dark`, `deeds` and `wronged`, its briefing introducing
the rest).

**The result is `PLAN`**, the timeline with its blocks filtered and emptied levels
dropped, which everything in `app.js` reads instead of the timeline, so a level's number
is its place in this run, the gauge stays contiguous and the trench and the rock are
shared among the levels asked (`metresReached` guards a run of water or rock alone). A
fork left with one level is no fork, that level asked where it falls. **What is derived
follows the run** (`scoredLevels`,
`PROFILE`, `feedbackKeys()`, the showcase, the card), so a smaller run has a smaller web
and fewer feedback keys, which an analysis must expect; without `demographics1` there is
no star card (`STARS_FROM`), and without `fipi` no briefing opening the run. A shared
card link carries no battery and reads against the whole run's profile.

**Quality control.** `qualityControl` is an entry per level, **under the level's `key`**,
on how it was answered and nothing else: `responseTimeMean` and `responseTimeSD` (ms,
sample SD, null with one time) and `attentionChecksFailed`, over the checks answered and
**null where none was** (not reached, left before its check, or without one), since a 0
would read as a check passed that nobody was set. `took()` is the one place a reaction
time is worked out (an item re-stamped past its response is left out). A check is an
item carrying `check:`; unanswered is not failed, and a test run's thinned checks do not
count. None of it is shown, and no score or norm goes near it.

**Every scored level carries one check but General, Where You Stand and Truth & Lies**
(and, asked by no battery, Sexuality and the Hyborian Age): General since the `singles`
would be its only host and nothing is dealt into the FIPI's five, Where You Stand for the
reason in its block file. A check is dealt in among one questionnaire's items (the
primals' among the tertiary five, leaving the PI-18's validated order whole) and **keyed
by its prefix and `_AttentionCheck`** (`HITOP_AttentionCheck` matches no two-digit item
pattern, which `score_hitopbr()` relies on). **It asks for an answer away from where a
straightliner lands, and no two checks ask the same thing**, so that one met on a level
cannot be answered on another from memory (Light & Dark's `SD4_AttentionCheck`, parked,
still asks for the Archetypes' two); each block file says why its check asks what it
does, and the Archetypes' is left as it is, that level having data under it. **A changed
check needs nothing in the scripts**: the count saved (`QC_<level key>_ChecksFailed`) is
worked out against what that run was asked, and is what `cleaning.qmd` reads; only an
analysis reading a check's own column needs to know which version asked what.

**Test mode.** `?test=true` or a bare `?test` (`testMode` in the file) walks the run in
miniature: each questionnaire keeps `TEST_KEPT` (1) item at random and `thinRun()`
answers the rest, marked `auto`, which `shown()` treats as absent while the scoring has
its answers. Such an item is saved with its `response` and **null times**, and passed
over by the quality control; an item waiting on another (`showIf`) is not thinned, so a
branch still opens, and `pruneBranches()` leaves `auto` answers alone. A test run says
so in the file and across the banner (`.banner__test`). **It opens the consent gate
unread** (`checkConsent`), **and that stays**: nobody is there to consent, and a test
run is reached only by its address and is never data. **Nothing on the page leads into
it**; the README writes the address out.

## The students (2026–27)

Three dissertation students work with the Abyss this year, each on a topic read against
the `mint` core (the MINT for two, the BAIT for the third). **They applied as a group,
approved on 14 December 2026, reference 2026-3537-4402** (Emily applying, Rowan and Rashi
co-researchers, connected to 2026-2817-3620); `ethics/emoreg/` holds the form as
submitted (`Ethics.pdf`), the certificate (`Approved.pdf`) and the consent form,
information sheet and debrief it approved.

**Their timeline is `emoreg`** (`?project=emoreg`): `mint` with Storm & Calm and Truth &
Lies in the core, five levels after General as a drawn fork of two; the interim and the
optional levels are `mint`'s less those two. It is named for Storm & Calm's block though
it asks the lying too. **What its runs are shown is the approval's**:

- **Its own consent sheet** (`data-project="emoreg"`, see the consent form under
  **Gotchas**): `mint`'s but for five parts, its aim (lying, emotion regulation and
  interoception), `all`'s paragraph on levels in place of `mint`'s on the core and its
  credit (its runs are recruited for none), the prize draw, its contacts (Rowan Wood and
  Emily Squire beside Dominique Makowski) and reference, and its own "About this study".
  The sentence on the approval, which the approved sheet lacked, is `mint`'s with
  emoreg's number.
- **Its own debrief** on the interim (`debriefOf` in `content/block_interim.js`), as
  approved but for one comma splice made a semicolon.
- **A prize draw for a £50 voucher** (`PRIZE_DRAW`, `prizeDraw`; the application's
  7.6.1 and 9.5.3) on the interim's last screen and again under the profile at the end
  (`drawPrize`, `#draw-done`): the participant code and Emily's and Rowan's addresses,
  each to be copied (a tap selects it whole), **and no `mailto:` button**, which in the
  pilot opened an empty tab and nothing else. **It goes to the students, never to the PI**, who
  checks only that a code finished the core (`Briefing_Onward` answered, in `raw/`) and
  so never sees an address beside one; the students work from the de-identified file,
  where a code is a ledger number, so no email can be matched to answers. The emails are
  kept on University storage and deleted once the prize is awarded.

**Recruitment** (links in `data/collected/recruitment.md`): the students' own, with no
credit, under a `source` of their initials (`es`, `rw`, `rm`), each a channel of its own
in `cleaning.qmd`, tried before the shared links' so that `es_shared1` counts towards
Emily. Each has two links to the same run: one through the `p/` page of their own level
(`p/lies/`, `p/emoreg/`, `p/bait/`), which changes only the preview, and the test's own.
**SONA and
Prolific are not planned for `emoreg` for now**, though the application allows both; a
SONA study would link `?pid=%SURVEY_CODE%&source=SONA&project=emoreg`, for 2 credits.

**Two things on `emoreg` are still `mint`'s.** The SONA credit link (`SONA_CREDIT`) is
the closed `mint` study's (experiment 2102): a SONA study asking `emoreg` wants its own
encoded there and 2102 as a disqualifier (one SONA study is live at a time, so the
interim never tells two apart); Prolific's completion link is not built. And the
analysis reads `mint`: `codebook.js` walks it by default, so the deck's table and a
synthetic run have the two levels as optional, and `cleaning.qmd`'s timings are of `mint` runs
(`CORE_BATTERY`).

The three projects:

- **Emily: deception and interoception**, on Truth & Lies. Light & Dark is parked, and
  so is its planned battery (`TIMELINE_DARK`, under WHERE IT GOES at the head of
  `content/block_dark.js`); antagonism comes from the core, the HiTOP-BR's Antagonism and
  Disinhibition (Dominance and Impulsivity on screen).
- **Rowan: emotion regulation and interoception**, on Storm & Calm: whether
  interoception moderates the link between the emotion-regulation strategies somebody
  uses and the HiTOP-BR's spectra. Her draft (`ethics/emoreg/application_answers.md`) leaves the
  level's place open; `emoreg` puts it in the core.
- **Rashi: attitudes to AI and loneliness**: the BAIT, and the ONS's national measure of
  loneliness in Storm & Calm, whole and verbatim so that her results read against UK
  figures, in place of the four Revised UCLA items she first proposed, no validated
  short form (see Storm & Calm's row).

## Conventions

- No semicolons, 4-space indent, ~130 col, double quotes. Match it.
- Comments say *why*, in prose, above the thing. British spelling. Don't add comments
  that restate the code.
- **An item carries no full stop**: the card's words and the one-line `instructions`
  over them end on their last word, question mark or ellipsis. Prose inside an item (a
  `<small>` gloss, a briefing, an interpretation) is punctuated normally, as is the
  second sentence of the few items with one.
- **No Oxford comma in the app's own words** (briefings, instructions, interpretations,
  readings, custom items, the pages of `index.html`): "the questions, the code and the
  look". **Items verbatim from a published instrument keep its punctuation** (the
  HEX-ACO-18's "a novel, a song, or a painting", four of the PI-99's tertiary items), and
  stay the exceptions. Comments and these notes are not swept.
- **An item may be adapted, and should be when its wording is not good enough**
  (unclear, idealistic, loaded, a double negative, stilted): validating the adapted
  instrument is part of the project. With it go a comment beside the item quoting the
  source and why it changed, a key keeping the source's prefix, a line at the head of
  the questionnaire saying it is adapted, and never pooling it with the source's data as
  the same item. The opinions level is written so throughout.
- **Two registers, kept apart on purpose.** What the participant reads (titles,
  dimension names on a figure or the web, readings, briefings) is written to engage and
  may frame a construct more freely than the science would (four ICAR subtests as
  "cognitive styles", a star sign beside a temperament, a hill, a sea); the code, the
  comments, these notes, the deck's Content table and the saved file say the
  instrument's truth (which scale, what it measures, its keys and norms). A
  participant-facing name is mapped to its construct where it is defined (above the
  items in the block file, bracketed in the deck's table).
- **Prefer adding to `content/` over branching the scripts.** The only places that name
  a questionnaire are `CHARTS` in `app.js` and the constant at the head of each figure
  file (`SOMA`, `SEA`, `OLD_THEORIES_OF`, `STARS_FROM`, `CLIMB_OF`, `ARCHETYPE_OF`,
  `WHEEL_OF`, `REASONING_OF`, `HEADS_OF`, `STANCE_OF`, `KINKS_OF`, `VOLCANO_OF`,
  `HYBORIAN_OF`, `LOVECRAFTIAN_OF`, `BALANCE_OF`, `CHAMELEON_OF`); new ones should be
  rare.
- What reads a score goes in `results.js` or its figure's file, what walks the run in
  `app.js`; a change wanting both probably wants a new member on the `engine` object
  rather than a second copy of the state, and one reading neither goes in `js/draw.js`.
  **A new figure** is a file in `js/figures/`, a `<script>` tag before `results.js`, a
  `makeX(shared)` call in `makeResults`, and a branch in `renderResults` and
  `feedbackKeys`.
- **Dependency-free and buildless, but for the DataPipe client** (see **Where it
  goes**): vendored, pinned, loaded by a plain `<script>` tag, and the run saves without
  it. A second dependency wants the same three things true of it, and a very good
  reason.
- **One folder each for the questions (`content/`), the code (`js/`) and the look
  (`css/`).** At the root besides, only `index.html`, `assets/`, `start/` and `p/` (pages
  that unfurl a link with a level's picture and forward to `index.html`), the notes,
  `ethics/`, `literature/` (a git-ignored shelf of reference PDFs), `data/` (the
  workbenches: `norms/`, numbers to paste into `content/`; `synthetic/`, model-answered
  runs out of it; `collected/`, the real answers back off Zenodo) and `docs/`. **The
  page loads nothing from the last four**, and the deck imports nothing from the page.
- **Changing anything in `content/` means running `python docs/build_slides.py` in the
  same breath**, a new or renamed questionnaire getting its row in `ROWS` first, or the
  script stops. Its table is the one summary of the test people read without opening the
  files, so a stale one is worse than none. **It is one table and nothing else**: the
  level, the questionnaire with its abbreviation and reference (or "not validated", or
  "custom items"), the dimensions and the item count; no prose and no notes on how a
  scale is fed back, which is this file's job.

## Gotchas

- **"Section" is only ever a *results* section** (`sealSections`, `openSections`,
  `.result`); the pause inside a level is a **briefing** (`type: "briefing"`,
  `renderBriefing`, `passBriefing`). Either word for one outside `results.js` and the
  level screen is a leftover (`role="presentation"` in `index.html` is ARIA, unrelated).
- **"Block" means two things**: a file of questions in `content/`, named in the
  timeline, and a results section in `results.js`.
- **"Archetype" means two things**: the *AI* archetype (`ARCHETYPE_OF`,
  `renderArchetype`, `ARCHETYPES`), the quadrant of four BAIT profiles the answers fall in, and the twelve
  *archetypes* (`WHEEL_OF`, `renderWheel`, `WHEEL`), the Pearson wheel. Different
  questionnaire, figure and feedback key (`AIArchetype`, `Archetype`), both
  load-bearing.
- **Seventeen feedback keys belong to no dimension**, each a figure's `*_KEY`:
  `StarSign` and `Temperament` (the old theories), `AIArchetype` (the robot), `Year`
  (the climb), `World` (the sea), `Archetype` (the wheel), `Reasoning` (the compass),
  `Heart` and `Mind` (Mind & Heart), `Stance` and `Beliefs` (Where You Stand), `Kinky`
  and `Desire` (Sexuality), `Hero` (the Hyborian Age; `God` files nothing while the god
  is not shown), `Sides` (Light & Dark), `Lying` (Truth & Lies) and `Role` (The
  Unknown). **Never rename one**: the votes under it must keep stacking.
- **A vote is filed under a written key, never the name on screen**: a fed-back
  dimension's `key` beside its norms (`BodilyAwareness`), a figure's `*_KEY`.
  `feedbackKey()` falls back to `filed()` (the name as one word) for a dimension with
  interpretations and no key yet, and passes a name that is not a dimension of this run
  straight through (a figure's key, handed to `voteButtons`). **`feedbackKeys()` throws
  when two readings share a key**, as `levelKey` does.
- **Every demographic item is keyed `Demographics_…`**, so a file sorts them together;
  the questionnaires are `demographics1`…`3`.
- **`Demographics_BirthDay` must never be released**: with the month and the age it is
  most of a date of birth, so **it stays in the raw files**, dropped or grouped (the star
  sign, or the half of the month either side of the cusp) before anything is made
  public, as the consent sheet and the application (5.9.1, 9.5.3) promise.
  `preprocess.R` makes it the star sign before any table is made, and `cleaning.qmd`
  checks again before writing anything public. "I'd rather not say" is 99.
- **`Catastrophising` and `CERQ_Catastrophizing_N` differ on purpose**: the dimension is
  in the app's British spelling, the keys in Garnefski's, which a published scoring
  script matches (and `Perspective`, `RefocusPlanning` are his shorthand); see the head
  of the CERQ in `content/block_regulation.js`. Reconciling them breaks one side.
- **A key's middle segment is not always the scored dimension, and nothing marks
  which**: `CERQ_SelfBlame_1` and `PI_Safe_1` name the dimension, `MINT_ExAc_1` and
  `HEXACO_Sincerity` a facet, `ERS_Sensitivity_1` a word short of it, `ASRS_1`, `CFQ_10`
  and `HITOP_01` none. **Deliberate**: a key names the finest scale its instrument
  defines, which a published key must match. So `grep("^CERQ_SelfBlame", names(d))`
  works and is not general: **key → dimension lives in `content/`**, read out by
  `data/synthetic/codebook.js`. **On the opinions level even the first segment is not
  the instrument**: every key is `Opinion_<scale>_<word>`, the source said in a comment
  beside it, so `grep("^Opinion_")` is the level and `grep("BSA|CMQ")` finds nothing.
- **A number in a key is padded only where a stem can reach ten** (`HITOP_01`,
  `ICAR_VR_04`), so that it sorts (a regex splits `_(\d+)$` either way). Pad a new
  instrument's only then, and never pad back.
- **A dimension is one name across the whole run**: `dimensions` in `app.js` is keyed by
  name, so two questionnaires writing `dimension: "Extraversion"` are averaged into one
  score, read against the first one's norms. Hence the HEX-ACO-18's own names
  (Sociability, Patience, Diligence, Curiosity) and the commented-out Mini-IPIP6's
  "(IPIP)"; a new instrument on covered ground wants names of its own.
- **The wheel's scales are three items each**, so ties for the top (`leading()`,
  `WHEEL_MOST`) are rarer than two-item scales would make them.
- **A new file needs its `<script>` or `<link>` tag in `index.html`, in the right
  place**: there are no modules, and each file adds to the globals the next reads. A
  block file before `content/timeline.js` throws on `defineBlock`, and `js/app.js` is
  last. A block without a tag does not exist; one with a tag and on no timeline is never
  asked.
- **`gjs` is out of the timeline, not out of `content/`**: commented out in
  `content/block_UNUSED.js`, which has no tag, and on no level, so waking it takes all
  three, and first an employment item to hang its `showIf` on (a `custom: true` escape
  would leave its dimension unfinished, earning no results row).
- **All `norms` in `content/` are invented placeholders, flagged, but four**: the
  HiTOP-BR's, the MINT's and the BAIT's, printed by `data/norms/` (`norms_hitop.R`,
  `norms_mint.R`, `norms_bait.R`) and to be re-read from there rather than retyped, and
  the SIS/SES-SF's (Carpenter et al., 2010, pooled by hand), each saying beside it what
  sample it is. Never present the rest as real, and keep the flags. **The `archetypes`
  block has none on purpose**, the wheel reading the twelve against each other: don't
  "fix" it. **The `icar` block is the opposite case**: invented norms that nothing on its
  level reads, there for the whole-run web's average ring; an `interpretations` on one
  would grow a row and a vote on a level that gives neither (the web's wording is under
  **The compass**).
- **The consent form in `index.html` is approved text** (2026-2817-3620,
  `ethics/mint_followup/approved.pdf`; the same text as a document is
  `consent_form.docx` beside it, so change both), **so a change to it wants an amendment
  first.** It keeps the Sussex sheet's headings in their order and must agree with the
  Project Description in `ethics/mint_followup/application_draft.md`. **Two of the seven
  statements are not the committee's standard wording**: the third says withdrawal is
  impossible "once it has been given, whether or not I finish the study", answers going
  out as they are given, and the fourth, added at the committee's request, warns of
  intimate and sensitive mental-health questions, placed fourth so the third keeps the
  number the application and these notes cite; leave the rest alone. Its 30 minutes is
  the time rewarded (two SONA credits), not the 20 to 25 the application's 4.0.1 gives
  the core; its second contact, Asel Tohlukov, is the student who submitted the
  application. **Parts depend on the run** (`data-project`, `data-block`, set beside
  `checkConsent`): `mint` reads the paragraph on its 30-minute core; `all` reads instead
  that every level ends in results of its own, and at the foot the interim's debrief in
  the present tense (change one, change the other), neither approved for `all`;
  `emoreg` reads its own approved sheet (see **The students**), its five parts written
  `data-project="emoreg"` and `mint`'s written for the others by name (`"mint all
  fakegen"`), so a new project reads neither until named, and **`all`'s levels
  paragraph is one of `emoreg`'s five, so changing it changes approved wording**.
  `data-block="sex"` shows only with the sexuality level in the plan, saying the study
  asks explicit questions about sex, any of which can be declined; not approved, the
  level being in no application. Nothing on screen flags any of this. Start stays
  disabled until the form is scrolled to its end (`checkConsent`).
- **A token file written by PowerShell carries a byte order mark**
  (`Set-Content -Encoding utf8` in 5.1), which `strip()` leaves on and which fails
  latin-1 encoding deep in `urllib` once in an `Authorization` header. `download.py`
  reads `~/.zenodo_token` as `utf-8-sig` and drops pasted quotes; so must anything
  reading a secret out of a file on this machine.
- **A participant code can be all digits** (SONA's, `32981`), which `read.csv` makes
  numbers that match nothing kept as text. Only the ledger still holds such ids:
  `preprocess.R` reads `ids.csv` with `colClasses = "character"`, and so must anything
  reading a raw id out of a file.
- **A test run opens a real session and leaves real files**: a `test_…partial.json` in
  the deposit when abandoned, a `test_…json` when finished, picked out by the prefix
  alone. **To send nothing**, set a stub on `window.DataPipe` before Start and **after the
  page has finished loading** (set during a load, the vendored `var DataPipe` overwrites
  it and the run goes live): `setBaseURL` doing nothing, `createSession` returning,
  synchronously, `{sessionId, ready, record, flush, close}`, and `saveData` returning
  `{ok: true}`. Without the first two Start throws and the landing page stays; without
  `ready()` the session cannot stand in, the client awaiting it; and a stub of
  `createSession` alone fails the send. `delete window.DataPipe` does not work (a `var`,
  so not configurable); `window.DataPipe = undefined` does. **A reload carries the run
  on** and opens a session before any stub can be set, so a stubbed test that reloads
  goes live; to test carrying on offline, clear `localStorage` and serve a stub in the
  vendored file's place, putting the real one back (its sha256 is under **Where it
  goes**).
- **The items a test run answers for itself are never staged** (`thinRun()` answers
  them before the session opens), so a test partial is much thinner than its finished
  file.
- **The PHQ-4 is the refined 5-option version**: `0.5` is a valid response, and its sums
  are not always whole.
- Items with no `dimension` (attention checks) are skipped by all scoring.
- **A level number means nothing without the run's `levels`**: `PLAN` is cut by
  `?project=`, `?only=` and `?skip=` and led by `?start=`, and the forks draw and let the
  person order levels 2 to 11, so one participant's level 5 is the next one's level 11
  in the same study, and on `mint` levels 8 to 11 are in the rock. Read `timeLevel<N>`
  against the file's `levels`, never the timeline. The deck's Content table writes each
  instrument's level as written on the timeline, the one thing about it that never
  moves.
- **`Demographics_Country` is four buttons and a branch**: everywhere else is
  `Demographics_CountryOther`, typed (the engine has no dropdown), so it arrives spelled
  however people spell it and wants tidying at analysis time.
- **Ten or more options want `columns: 2`** (`Ethnicity`, `Discipline`), or they run off
  the window. **A `small` option is a way out, not a point on the scale** (`small: true,
  custom: true`, with words of its own): it keeps a row of its own whatever the columns,
  and leaves numbered circles circles (`renderChoice` counts them without it) and a row
  of labelled buttons a row (`columns` is matched against the points without it). **A
  slider may carry one**, its only kind of option, written on its format, set under
  Continue and taken on the press (`Sex_MasculineFeminine`, "This doesn't apply to
  me"); it must be valued off the line, or the flatten throws, since `said()` and
  `counted()` tell it from a point by its value alone, and no digit key takes it.
- **`drawSpider` draws a polygon from three dimensions**, and with fewer, or some
  unanswered, joins neighbours with lines; past eight it goes `many` (a bigger viewBox,
  smaller labels). The whole-run web fits sixteen axes because two-word names wrap;
  much past that the labels near the top and bottom of the rim collide and want
  staggering.
- **The keyboard handler (digits answer, ← goes back) stays disabled while a panel is
  open**: the survey behind it is not being read.
- **A turn belongs to the answer that scheduled it** (`turns`, beside `locked`):
  `answer()` schedules the move `ADVANCE_DELAY` later, and with two timeouts in flight (a
  press through the lock, a level screen going up behind the fade) one that ran
  regardless would advance from a place it knew nothing about, **`advance()` ending the
  run with the current item on screen unanswered** and the file sent without it
  (`Closing_Comments`, the last level screen's response and fork choice). So each answer
  takes a numbered turn, and a stale one neither unlocks nor advances. Anything else that
  schedules a move wants the same guard, and **anything that unlocks on a timer wants
  asking whether it is still the unlock that was meant**.
- **The run is sent once, whatever reaches the end of it**: `save()` hands later calls
  the first send's promise (`sending`, `sendRun`), since a second file would be refused
  (`FILE_EXISTS`) and put "could not be sent" under answers that had arrived. It stops
  the report being wrong, not the file being early, which is the turn's guard.
- **A level screen is left once** (`levelLeft`, set in `leaveLevel`, cleared in
  `completeLevel`): the way on stays pressable while the screen is sucked away, and a
  further press would run the whole way out again (from the floor, a second crossing
  whose timer puts the survey back up, unlocked, over whatever is there by then). The
  fork cards guard on the screen's `response` instead, a card writing it before calling
  `leaveLevel`.
- **`answer()` is reachable when the survey is not on screen**: the item before a level
  screen keeps its buttons in the hidden survey until the water covers them
  (`CURTAIN_COVER`), so `answer()` guards on `screen !== "survey"` *and* holds `locked`
  from a level's end until the way on is pressed; without both, the next item, the
  closing one included, could be answered unseen. **`passBriefing()` holds under the
  same two**, and so does the Enter/Space path into it, or a briefing waiting behind a
  level screen would be passed unread under the curtain, with a response time of almost
  nothing; `isBriefing()` on the current item keeps its button from passing anything
  else.
- **An animation filled `both` holds its last frame for as long as the element lives**:
  `sheen` ends on `opacity: 0`, or it parks a band of light over the page for ever.
- **Anything reading `normOf(...)` must expect nothing back**: several scales have no
  norms, so every read in `results.js` is guarded, and the card draws its average ring
  (one path across every axis) only when every dimension has a norm.
- **The anchors either side of a scale hang off the circles, not the page**:
  `renderChoice` puts `.scale--circles` on `#scale`, sizing the middle track to the
  circles, or a short scale strands its anchors at the edges; labelled options and typed
  fields keep their full width. **Below 560px the anchors go under the row, at its
  ends**, which the circles' own rule (two classes deep) would override unless undone in
  the media query; more than seven circles take two rows of six there
  (`nth-child(7):nth-last-child(n)`), the low anchor over the first row and the high
  under the second (the SQS, the ESS self-placement).
- **A scale may stand on end** (`format: { vertical: true }`), the strongest or highest
  option on top: circles (the MacArthur ladder, `content/block_demographics3.js`, its
  rails and rungs pseudo-elements on the same buttons) and a labelled column (the `mood`
  block's default format, which only the commented-out CDS-2, PCL-2 and SSS-8 would take;
  the PHQ-4 and the HiTOP-BR are rows, `columns` equal to their option count, which
  `renderChoice` centres as `.options--row`). Options are still *written* weakest first,
  as the keyboard, `said()` and the file read them; only `.scale--vertical`'s CSS turns
  them over (`column-reverse`).
- **`draw()`, `mix()` and `SVG` live in `js/draw.js`**, the seam running one way so that
  neither `app.js` nor `results.js` can borrow the other's; it works because they read no
  state, and `draw.js` must not grow into a second `shared` (see **The second seam**).
- **`drawSpider` and `drawSoma` add their classes rather than set them**: the profile's
  `<svg>` is found again by `.profile__web`, so writing `class` outright makes a second
  render throw.
- **`--share` is a registered property** (`@property`, a number) filling the rings of the
  gauge's stops and the profile badge, so a colour under that name is coerced to `0`; the
  share buttons' red is `--sharing`. Check a new custom property against the `@property`
  rules in `style.css`.
- **A badge's crop is written in its figure's own coordinates**, and nothing checks it:
  move a figure's centre, radius or viewBox and its badge shows whatever is now in that
  square. After editing a figure, look at its badge: in a finished `?test=true` run,
  clone the `.shelf__badge` elements into a fixed overlay at 130px, rewrite a clone's
  `viewBox` until it frames what it should, and write the numbers into `renderBadge`.
- **`.shelf__badge-emblem` is built by five files**, for a level with no drawing to crop:
  `results.js` (the star sign's two glyphs), `theories.js` (the sign's woodcut),
  `heads.js` (the two organs), `hyborian.js` (the top of the hero's card, or its emblem)
  and `lovecraftian.js` (the role's head). The stylesheet sizes what is put in it (a
  character, or svgs at 46% of the square); the hero's painting and the woodcut fill it
  (`.hyborian__badge`, `.sky__badge`), and the role's drawing is placed by its script
  (`.lovecraftian__badge`). The BAIT's robot is a crop (`archetype.badge()`), not an
  emblem.
- **`LINKED` is a map, not a list**: each panel button is named with its block
  (`profile: "shelf__link"`, `about: "banner__title"`), and `markSidebar` lights each in
  its own block's `--open`. A third panel button wants its block here.
- **`.bar` in `results.css` is the percentile bar** under a results row; the gauge is
  `.sidebar__*`, its stops `.sidebar__level*` (`.level` being the level screen). A `.bar`
  in `style.css` would put a fixed full-height panel behind every score.
- **The gauge is laid out twice, once per axis**: whatever sits on the line has a rule
  running down and another under `@media (max-width: 760px)` running across, and the
  script writes only `--reach` and `--at` (and, on the nav, `--pitch` and whether it is
  crowded); a `top`, `height` or `left` set from `app.js` would pin it to one axis. **A
  stop's size is `--bead` and `--dot`**, not a `width`, or a crowded line's dots stay
  full size.
- **`.result--sealed *` pauses every animation in a sealed card**, on purpose: an arrival
  is seen happening when the seal comes off, and a card's loops (the sea's sway, drift
  and lean, the opinions plane's pulse, the MINT's signals and glow, the volcano's steam,
  spatter, melt and scenery, the Hyborian rubies' glint) stand still behind it, as
  wanted; the volcano's spatter is hidden under reduced motion, where a held drop would
  hang over the cleft. **It does not reach an animation declared later by a rule of one
  class**: the two weigh the same, the later wins, and an `animation` shorthand sets the
  play state back to running, so the piece runs behind the seal and is found finished.
  The chameleon (`.result--sealed .chameleon__stage` and the rest) and The Unknown's
  pages and tally strokes are held again by name; **whether the other figures' arrivals
  are held has not been checked**.
- **A locked figure is blurred by a rule that names it**:
  `.result--locked .result__chart svg` catches every figure but the two drawn in HTML,
  which have their own (`.result--locked .headsview__chart`,
  `.result--locked .stance__spectra`). A figure whose body is not an `<svg>` adds its own
  line, or sits readable in a locked panel, which is the one thing the locked rendering
  exists to prevent; it builds its own `.result__chart` stage and `.result__lock` badge
  too, `figureHolder` making an `<svg>` (a teaser's badge goes on `.result__body` and
  needs neither). **A fork's cards blur less** (`.level__path .result--locked`), so a new
  HTML figure wants a card line beside its panel line, and a look at its card. **Level
  1's two figures are left out on purpose**: locked, they are drawn with nothing earned
  on them (see **Two old theories**), which is what a figure wanting the same must do,
  not merely go unblurred.
