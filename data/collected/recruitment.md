# Recruitment

What each channel the study is shared on is told, word for word, and the `source` its link carries. A run's `source`
is written into its file and its file name, so this is how a run in the deposit is traced back to where it was found.

The ethics application had some invitation text (`ethics/mint_followup/advert.docx`), but it was mostly indicative, and posts are adapted and adjusted for each platform and context.

## Prolific

Not used yet. The first study expected on it is InteroceptionProfiles (`Dropbox/RECHERCHE/Studies/InteroceptionProfiles`),
which reads the `mint` project's data.

**The Study URL**, with Prolific's placeholder for its id, since the app reads `pid` and not the `PROLIFIC_PID`
Prolific adds by default:

```
https://realitybendinglab.com/TestYourself/?pid={{%PROLIFIC_PID%}}&source=Prolific&project=mint
```

`source` must start `Prolific`, capital P (`Prolific-InteroceptionProfiles` for one study's runs): it is what
`cleaning.qmd` files the run under (`CHANNELS`), what `preprocess.R` checks a platform's participants by
(`PLATFORMS`) and what keeps the account from offering an email (`PLATFORM` in `js/app.js`).

### Prolific's personality profile (December 2026)

**Ask for it on every study posted there.** Since August 2026 Prolific asks its participants the Mini-IPIP once, in
its About You section: Donnellan et al. (2006), the original five-factor version, not the Mini-IPIP6 commented out
in `content/block_hexaco.js`. Researchers get the five trait scores and never the items: Extraversion,
Agreeableness, Conscientiousness, Neuroticism and Openness (intellect/imagination in the original), each the mean of
four items on a 1 to 5 scale. **A trait's score is in a study's demographic export only if the study filters on
it**, so add all five as screeners at their full range, 1 to 5. That leaves nobody out for their scores, but it
does leave out everybody without a profile:

- **The pool shrinks.** Taking the profile is voluntary: 41,672 profiles in Prolific's snapshot, against 189,023
  participants active in the 90 days before it, so under a quarter of them.
- **And it is self-selected.** Against the active pool, the profiled are much the same in age and ethnicity, 4.7 points more male,
  12 points fewer US residents (the UK share is the same) and 11 points fewer native English speakers. Check the
  eligible count Prolific shows once the study's other screeners are set.

**What it is for**: setting Prolific's Mini-IPIP against the test's own Big Five. That means the FIPI's five
single items on level 1 (Emotional Stability being Neuroticism reversed), which everybody who finishes level 1 has
answered. And the HEX-ACO-18 on Character, where Sociability, Diligence and Curiosity stand for E, C and O,
Emotionality and Patience are only partly N and A (the HEXACO divides that ground differently) and Humility
has no counterpart. On `mint`, Character is in the optional fork, so only the runs that go past the interim have
it (`ethics/mint2/` plans to move it into the core). The profile is a validated 20-item measure answered on another
occasion, outside the test and with nothing shown back, so the comparison does not share the session the way two
scales asked in one run do, at the price of an unknown gap: the profile was answered some time after August 2026,
and whether the export dates it is not yet known. Prolific's white paper is on the shelf
(`literature/Prolific_PersonalityScores.pdf`), and its Table 3, the pool's means and SDs, says whether a study's
Prolific sample is typical of the profiled pool.

**Getting it into the data** (not built):

- **Where the export goes.** It is keyed by the Prolific id, which is an identifier, so it goes in
  `data/collected/raw/prolific/`: private like the rest of `raw/`, and deleted with it. `preprocess.R` reads only
  the `.json` at the top of `raw/`, so it passes over a subfolder.
- **The join.** `preprocess.R` joins the export to the runs by that id **before** the id becomes a ledger number,
  the one point where the two meet. It writes the five scores as `Prolific_Extraversion` … `Prolific_Openness`,
  the prefix being where they came from, since the items are not ours. The export's own column names go here once
  the first export is in.
- **The project's file.** `cleaning.qmd` writes into a project's file only the columns its timeline asks, so the
  five want adding there as well. Whether they may go into a **published** file (`clean/mint.csv`) depends on
  Prolific's terms and the application, and until that is settled they stay in the private files.

**Before it goes live**:

- [ ] **A way back to Prolific**: the app has no Prolific completion URL yet (`ethics/mint_followup/application_draft.md`,
      under Before launch). The SONA credit's pattern would fit: a link on the interim's last screen for a run whose
      `source` starts `Prolific`, its completion code encoded the way `SONA_CREDIT` is.
- [ ] The five personality screeners set at 1 to 5, and the demographic export downloaded into `raw/prolific/`
      once the study closes.
- [x] **The application.** Neither the approved one (2026-2817-3620) nor `mint2`'s names Prolific's profile data
      (the author's decision, 15 December 2026, for `mint2`), so the five scores stay out of any published file.
- [ ] The join in `preprocess.R` and the five columns in `cleaning.qmd`.
- [ ] One run through by hand with a made-up id:
      `https://realitybendinglab.com/TestYourself/?pid=TEST123&source=Prolific&project=mint&test=true`.

## SONA

The University of Sussex psychology pool, `sussexpsychology.sona-systems.com`, for course credit. A SONA run walks
`mint` (the core, then the optional levels) and is offered its credit at the interim. How SONA studies are set up in
general, and what makes a name stand out in its list, is in the lab's `Lab/recruitment/sona.md`.

**The study** is experiment 2102, set up on 26 October 2026, approved by the administrator and made active the same
day.
Online External, one part, credit; 2 credits, for a duration of 25 minutes; ages 18 to 99 (SONA's age restriction); ethics code
2026-2817-3620; participants identified by a random code only; the link still shown after taking part, so that
somebody can come back to the optional levels; sign-up and cancellation deadlines of an hour; no emails on sign-up.
Dominique Makowski is its researcher and PI: Asel Tohlukov and Ada Erdem have no researcher account on SONA, which
the pool's administrator (sona-admin@sussex.ac.uk) can make.

**Before it goes live**:

- [x] The client-side completion URL from the study's page on SONA is in `SONA_CREDIT`
      (`content/block_interim.js`), cut after `survey_code=` and encoded, so that its credit token is not in the
      public repository as plain text (how to encode a new one is in the comment over it).
- [x] That change deployed (pushed; the live page serves it, checked 26 October 2026).
- [ ] One SONA run through to the credit link before the study opens, which a draft study cannot be taken for, so
      by hand: `https://realitybendinglab.com/TestYourself/?pid=TEST123&source=SONA&project=mint&test=true`, and the
      button on the interim's last screen should reach SONA's credit page (which refuses a made-up code).
- [x] A timeslot, the one an online study needs for anybody to sign up: open until **Friday 11 December 2026,
      18:00**, the end of the autumn term, with **1000 places** (added 26 October 2026 to end on 26 March 2027 and
      cut back to the end of term the same day; its Modify link, under View/Administer Time Slots, changes either).
- [x] Send Request on the study's page, for the administrator to approve it (approved 26 October 2026).
- [x] Active Study set to Yes (Change Study Information), 26 October 2026: the study is on the list of available
      studies. The name's `&nbsp;` had gone by then (the approval was an edit too) and was typed back in the same
      save.

**After the autumn term**: a new timeslot for the spring term (Add A Timeslot, under View/Administer Time Slots),
ending at the end of that term, since the first one closes on 11 December 2026.

**Mention in the descriptions**: "Credits granted immediately!" or "(Immediate credits!)"

**When it is posted again in a new semester, the people who took it before are welcome back** (decided 5 December
2026). Say so in the Detailed Description, something like:

```
Already completed this study in a previous semester? Not a problem, you can do it again!
```

Three things go with it:

- **SONA has to let them sign up.** It refuses somebody who already took part in the same study, so the new
  semester's posting is a new study (a copy of 2102) with **no** disqualifier on the old one, which is the opposite
  of what the `emoreg` switch below planned to stop people answering the core twice.
- **In the data it is a retest.** A second run a semester on is far past `REPEAT_DAYS` in `cleaning.qmd`, so it is
  kept in the project's file with `retest` TRUE, and checked and excluded by the same rules as a first run. That only
  works if the two runs are known to be one person: whether SONA's `%SURVEY_CODE%` stays the same for one student
  across two studies has not been checked, and if it does not, the second run gets a ledger number of its own and
  counts as somebody new.
- **Credit twice for one study** is the pool's call rather than ours: worth a word with the administrator
  (sona-admin@sussex.ac.uk) before the description promises it.

**`source`**: `SONA`, which is also what puts the credit link on the interim's last screen. The Study URL, as entered:

```
https://realitybendinglab.com/TestYourself/?pid=%SURVEY_CODE%&source=SONA&project=mint
```

**Study Name** (89 of the 100 characters allowed, the tags included), since 28 October 2026:

```
&nbsp;<b>[NEW] <font color="purple">The Abyss Test</font></b>  (25min online / 2 credits)
```

Until then it was `&nbsp;<b><font color="purple">Do you know yourself?</font></b> The Abyss Test | 25min online 2 cred`
(99 characters). The `&nbsp;` in front puts it at the top of **My Studies**, which is sorted by name, and **is lost
whenever the study is edited**: the form shows it as the character itself, which SONA strips on saving, so it has to
be typed again each time (see `sona.md`). The rename lost it, and it was typed back the same day. **It does nothing
in All Studies**, the list of the whole pool: that list strips the leading space before it shows or sorts a name, so
there the study sorts as a name opening with `<b>`, below everything opening with `!`, `(`, `*`, `[` or `£` (42nd of
105 on 28 October 2026, and in much the same place under the old name).

**25 minutes on SONA, 30 elsewhere.** Everything on SONA (the name, the Duration field, the description and the
preparation) says 25 minutes, which is what the pilots took for the core. The consent form and the approved advert
say 30, the time the 2 credits reward, and are left as they are.

**Brief Abstract** (the line under the name in the list, after "(2 Credits) (Online Study)"):

```
A <b><font color="crimson">fun</font></b> and science-based personality test that <b><font color="green">shows your results!</font></b>
```

**Detailed Description** (the approved advert, with 25 minutes for its 30 and how to claim the credit added):

```
In this online study you will answer questionnaires about yourself, the sensations you notice in your body, your views of artificial intelligence, and your mood and health over the past weeks and months. After each part you will see a graphical summary of your answers. The study takes about 25 minutes and you receive 2 credits for completing it. Afterwards you can carry on with further optional questionnaires for your own interest; they earn no further credit. Please take part on a computer or a phone, in a quiet place, when you have time to finish in one go.

Your credit is claimed at the end of the main part: on the screen saying you have completed it, press "Claim your SONA credit" (it opens in a new tab). You can then stop, or carry on with the optional levels.

Researchers: Dr Dominique Makowski (D.Makowski@sussex.ac.uk), Asel Tohlukov (at775@sussex.ac.uk), Ada Erdem (ae455@sussex.ac.uk), School of Psychology, University of Sussex. If anything goes wrong with your credit, email us.
```

**Eligibility Requirements**:

```
Aged 18 or over.
```

**Preparation**:

```
Please take part on a computer or a phone, in a quiet place, when you have time to finish in one go (about 25 minutes).
```

### Switching to `emoreg` (the dissertations of 2026–27)

**Not planned for now** (14 December 2026): the application covering the two new levels was approved that day
(2026-3537-4402) and allows SONA, but `emoreg` is recruited by the students alone. The plan, if it comes (26
November 2026), is that the SONA study
stops asking `mint` and asks `emoreg` instead: `mint`'s core with Storm & Calm and Truth & Lies added to it (AGENTS.md,
**The students**). Everything else about the study stays: 2 credits, and 25 minutes, which now fits better, since
`mint`'s core takes about 15 minutes on SONA and `emoreg`'s is about nine minutes longer.

**The Study URL**, the only thing the app needs changed:

```
https://realitybendinglab.com/TestYourself/?pid=%SURVEY_CODE%&source=SONA&project=emoreg
```

**Before it goes live**:

- [x] The students' application approved (14 December 2026); its reference, 2026-3537-4402, goes in place of
      2026-2817-3620 on the study.
- [ ] **A new study**, 2102 having closed on 11 December 2026: its own completion URL encoded into `SONA_CREDIT`
      (`content/block_interim.js`), and 2102 as a disqualifier, so that nobody answers the core twice, unless it is
      a new semester's posting, which welcomes them back (above). Only one SONA study is live at a time, so the
      interim never has to tell two apart.
- [ ] Whether a SONA participant, who gets the credit, is offered the prize draw too: as built, every `emoreg` run
      is (AGENTS.md, **The students**).
- [ ] The Detailed Description and the Study Name saying what `emoreg` adds (emotions and how they are handled, lying), in
      the wording the application approves.
- [ ] One run through to the credit link, by hand:
      `https://realitybendinglab.com/TestYourself/?pid=TEST123&source=SONA&project=emoreg&test=true`.
- [ ] A line in `MILESTONES` in `cleaning.qmd` on the day it switches.

## Students (`emoreg`)

**These links go out from 14 December 2026**, the day the application covering the two new levels was approved
(2026-3537-4402), once `emoreg`'s own consent sheet, debrief and prize draw are pushed. The three dissertation students of 2026–27 (AGENTS.md, **The students**) recruit on their
own, outside SONA: friends, family, their own networks, posters on campus. No credit, so these runs are never offered
one (only `source=SONA` is); every one is offered the prize draw instead, at the end of the core and again at the end
of the run: the participant code, emailed to Emily and Rowan to enter. Each student has a `source` of their own, their initials, so that what
each brings in can be counted: `cleaning.qmd` gives each a channel and a band of their own on the Recruitment
figure. A run begun from a participant's shared results carries the student's source with `_shared1` after it
(`es_shared1`), and is counted as that student's too.

Each student has two links, which ask exactly the same run and differ only in the preview a chat unfurls them into:
their own level's card, or the test's.

| Student | `source` | Their level's card                                                          | The test's card                                               |
| ------- | -------- | --------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Emily   | `es`     | `https://realitybendinglab.com/TestYourself/p/lies/?p=emoreg&s=es` (Truth & Lies, the chameleon) | `https://realitybendinglab.com/TestYourself/?p=emoreg&s=es` |
| Rowan   | `rw`     | `https://realitybendinglab.com/TestYourself/p/emoreg/?p=emoreg&s=rw` (Storm & Calm, the chart) | `https://realitybendinglab.com/TestYourself/?p=emoreg&s=rw` |
| Rashi   | `rm`     | `https://realitybendinglab.com/TestYourself/p/bait/?p=emoreg&s=rm` (AI Attitudes, the robots) | `https://realitybendinglab.com/TestYourself/?p=emoreg&s=rm` |

A page under `p/` changes nothing but that preview (`assets/preview/lies.jpg`, `emoreg.jpg`, `bait.jpg`) and passes
the rest of the link on as it is: the level is not brought forward, and both links carry the student's own `source`,
so the cleaning page counts them together and cannot say which of the two a run came through. `p` is `project` and
`s` is `source` (README.md, **Options**). They went through `p/mint/` (the Brain-Body Axis's body) until 18
December 2026.

## Reddit

Engaging rather than formal. A Reddit link walks `all`, so it should advertise a few minutes a level.

A link's `source` (`?s=`, its short form) is `Reddit-<subreddit>`, one for each place it is posted, so that each
post can be counted on its own; letters, digits and hyphens are what survive into the file name. A short code does
as well, keeping the link short, as long as the Log below says where it went: `r1` is the r/BigFive post, so the next
one is `r2`.

**Attach a picture of the results to the post**, rather than posting the link alone (learnt from the first post, 28
December 2026): Reddit's feed shows an attached image larger than the card a link unfurls into. The link then goes in
the text.

### Archetypes: Jungian subreddits

The way in is the archetypes level (`start/archetypes/`): the wheel first, in about five minutes, and the rest of the
test after it for anybody who wants to go on.

**Where.** None of these rules could be read from here: read each sidebar first, and ask the moderators by modmail
wherever surveys or self-promotion are not plainly allowed, since a research link posted unasked is often taken down.

| Subreddit           | `source`                  | Link                                                                                     |
| ------------------- | ------------------------- | ---------------------------------------------------------------------------------------- |
| r/Jung              | `Reddit-Jung`             | `https://realitybendinglab.com/TestYourself/start/archetypes/?s=Reddit-Jung`             |
| r/CarlJung          | `Reddit-CarlJung`         | `https://realitybendinglab.com/TestYourself/start/archetypes/?s=Reddit-CarlJung`         |
| r/JungianTypology   | `Reddit-JungianTypology`  | `https://realitybendinglab.com/TestYourself/start/archetypes/?s=Reddit-JungianTypology`  |
| r/personality_tests | `Reddit-personalitytests` | `https://realitybendinglab.com/TestYourself/start/archetypes/?s=Reddit-personalitytests` |
| r/SampleSize        | `Reddit-SampleSize`       | `https://realitybendinglab.com/TestYourself/start/archetypes/?s=Reddit-SampleSize`       |

r/JungianTypology is mostly about cognitive functions (MBTI-style types) rather than archetypes, so it is the one most
likely to find the post off topic.

**How.**

- **Post it as a video**, `assets/recruitment/archetypes.mp4` (18 seconds, 1080×1920, no sound): the landing page,
  the briefing, two statements answered to show how they are asked, and the wheel opening on the dominant
  archetype. The link goes in the text. Where Reddit
  offers a choice of thumbnail, take the wheel (`assets/recruitment/archetypes.jpg` is that frame as a still, for a
  post that allows one picture only). `archetypes.gif` is the same clip for wherever a video will not play.
- **Where only a link post is allowed**, post the link itself: it unfurls into the archetypes card
  (`assets/preview/archetypes.jpg`, "Which story are you living?").
- **Never call it the PMAI or a validated test.** It is the OSAI-PM, written from public descriptions of Pearson's
  framework and still to be validated, which the draft says in plain words; this audience knows the PMAI.
- **Never say what the Agree or Disagree under the wheel is for.** It is data, and readers told what it measures
  would sway it. Asking for people's dominant archetype in the comments is fine.

**Title**


- What are your archetype scores? Scientists made a cool new free 5-minute test of the 12 archetypes
- Scientists made a cool new free test of archetypes
- Cool new "scientific" test of personality archetypes

For r/SampleSize, whose titles start with a tag and end with who may take part:

- [Academic] What's your dominant archetype? A free 5-minute test of the 12 archetypes, results as a wheel (Everyone 18+)


```
Researchers have developed a new test of the 12 archetypes of Carol Pearson's neo-Jungian framework.

Takes 5 minutes, and it is completely free and anonymous (and non-commercial), and pretty fun IMO!

https://realitybendinglab.com/TestYourself/start/archetypes/?s=r2

My dominant archetype was the Caregiver, followed by the Warrior. An interesting mix!
```


```
Researchers have developed a new short test (5min) of the 12 archetypes of Carol Pearson's neo-Jungian framework.

My dominant archetype was the Caregiver, followed by the Warrior. An interesting mix!

https://realitybendinglab.com/TestYourself/start/archetypes/?s=r2
```

### Character: r/BigFive

The way in is the Character level (`start/hexaco/`), which unfurls into its own card (`assets/preview/character.jpg`,
"Discover your personality profile").

```
https://realitybendinglab.com/TestYourself/start/hexaco/?s=r1
```

**Posted on 28 December 2026**, as `r1` (the Log has the link), under a title of its own rather than the draft below.

**To settle** (listed that day, before it was posted):

- [ ] **Permission from Lee and Ashton.** The HEX-ACO-18's items are the HEXACO-100's, which <https://hexaco.org/hexaco-inventory>
      gives freely for non-profit academic research but not for "an online survey site or an app accessible by the
      general public", unless password-protected or not searchable. This holds for the level as it is, not only the post.
- [ ] **Real norms.** The level says "Higher than X% of people" against invented ones (`content/block_hexaco.js`), to
      readers who compare percentiles. The same email could ask for the 18 items' means and SDs.
- [ ] The subreddit's rules, which could not be read from here.

**Title** (300 characters at most):

```
We put online a free version of the super short 18-item HEXACO test, made with an ant colony optimization algorithm to find the items that work best together to map your personality
```

**Body**, where one is allowed:

```
Based on Olaru & Jankowsky (2022). It's anonymous, for adults (18+), and part of a research study.
```

**How.** Never say it is 18 questions long: the level shows 25, and what the other seven are for is not to be told.
Nor that it is more accurate: the items were chosen for model fit and for working alike across ages.

## Collaborators

`docs/collab/` is the page sent to researchers who might run a study of their own in the Abyss. Its "Try it
yourself" and "Try the test" buttons carry `source=collab` and name no project, so they walk `all`: a run under that
source is a colleague having a look, not a participant, and `cleaning.qmd` drops it (`demo`).

```
https://realitybendinglab.com/TestYourself/docs/collab/
```

## Log

Where and when each link went out.

| Date | Channel | `source` | By | Notes |
| ---- | ------- | -------- | -- | ----- |
| 28 December 2026 | [r/BigFive](https://www.reddit.com/r/BigFive/comments/1yvw21l/ultra_short_3min_hexaco_test_created_by_olaru/) | `r1` | Dominique | The Character level (`start/hexaco/`), the first Reddit post |
