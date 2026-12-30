# The Abyss Test

The big dispositional characteristics survey.

- [**Documentation**](https://realitybendinglab.com/TestYourself/docs/index.html)

Studies using it:

- **MINT follow-up**: [take part](https://realitybendinglab.com/TestYourself/p/mint/?project=mint&source=README)

## Levels

Every level closes on results of its own. Each link below starts the test on that level, and the rest of the run follows.

<!-- How You Think is out of 1.0 (CHANGELOG.md); its cell, to put back with it:
    <td align="center" width="50%">
      <b>How You Think</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=icar&amp;source=README"><img src="assets/readme/reasoning.jpg" alt="The results of How You Think" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=icar&amp;source=README"><b>Take the Thinking Style Test!</b></a>
    </td>
-->
<table>
  <tr>
    <td align="center" width="50%">
      <b>General</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?source=README"><img src="assets/readme/general.jpg" alt="The results of General" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?source=README"><b>Take the Star Sign Test!</b></a>
    </td>
    <td align="center" width="50%">
      <b>Brain-Body Axis</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=mint&amp;source=README"><img src="assets/readme/brainbody.jpg" alt="The results of Brain-Body Axis" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=mint&amp;source=README"><b>Take the Body Awareness Test!</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <b>AI Attitudes</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=bait&amp;source=README"><img src="assets/readme/aiexpertise.jpg" alt="The results of AI Attitudes" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=bait&amp;source=README"><b>Take the AI Test!</b></a>
    </td>
    <td align="center" width="50%">
      <b>Mood &amp; Health</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=mood&amp;source=README"><img src="assets/readme/moodhealth.jpg" alt="The results of Mood &amp; Health" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=mood&amp;source=README"><b>Take the Wellbeing Test!</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <b>Character</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=hexaco&amp;source=README"><img src="assets/readme/character.jpg" alt="The results of Character" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=hexaco&amp;source=README"><b>Take the Personality Test!</b></a>
    </td>
    <td align="center" width="50%">
      <b>Archetypes</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=archetypes&amp;source=README"><img src="assets/readme/archetypes.jpg" alt="The results of Archetypes" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=archetypes&amp;source=README"><b>Take the Archetype Test!</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <b>The World</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=primals&amp;source=README"><img src="assets/readme/world.jpg" alt="The results of The World" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=primals&amp;source=README"><b>Take the Worldview Test!</b></a>
    </td>
    <td align="center" width="50%">
      <b>Mind &amp; Heart</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=regulation&amp;source=README"><img src="assets/readme/regulation.jpg" alt="The results of Mind &amp; Heart" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=regulation&amp;source=README"><b>Take the Mind &amp; Heart Test!</b></a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <b>Where You Stand</b><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=opinions&amp;source=README"><img src="assets/readme/opinions.jpg" alt="The results of Where You Stand" width="100%"></a><br>
      <a href="https://realitybendinglab.com/TestYourself/?start=opinions&amp;source=README"><b>Take the Political Test!</b></a>
    </td>
  </tr>
</table>

The pictures are drawn from stand-in scores, not anybody's answers, by `assets/readme/make.py`; rerun it when a figure changes.

**Sexuality.** Asked only by the `all` battery, since it is not yet covered by the ethics application. [Start on it](https://realitybendinglab.com/TestYourself/index.html?start=sex&project=all&source=README).

**Your Hyborian Hero.** A short level on the philosophy of Robert E. Howard's world, closing on which of its heroes you would have been and which of its gods would have claimed you. Asked by no battery: a link naming it walks it first, ahead of the rest of the test. [Start on it](https://realitybendinglab.com/TestYourself/index.html?start=hyborian&source=README).

## Includes

What the test currently asks — every questionnaire, its reference and its
dimensions — is the **Content** chapter of [the documentation](docs/index.html),
which is where that table now lives. Open `docs/index.html`; it needs nothing
installed. **Adding, removing or renaming anything in `content/` means updating
it in the same breath.**

## Options

Everything a link can say about a run goes after the address, e.g.
`https://realitybendinglab.com/TestYourself/?source=MyStudy&project=test`. The participant is shown none of it.
Four options have a shorthand, given in their rows, for links typed by hand or kept short: `?s=` for `?source=`,
`?st=` for `?start=`, `?p=` for `?project=` and `?pid=` for `?participant=`, so the link above can be
`…/TestYourself/?s=MyStudy&p=test`. Where a link gives both, the long name wins.

| Option              | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                          | Example                       |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| `?source=`          | Where the link was handed out (a project, an experimenter, a page). Written into the saved file and its name, never shown. A link without one is saved as `Unknown`. Shorthand `?s=`, except on a `?card=1` link, where `s` is the scores.                                                                                                                                                                                                                            | `?source=Prolific-Pilot`      |
| `?pid=`             | The participant's code (`?participant=` in full), for a prewritten list or a platform's own id. Only `A-Z a-z 0-9 _ -` survive, 32 characters at most; otherwise a code is made up.                                                                                                                                                                                                                                                                                                                                                                    | `?pid=P0042`                  |
| `?project=`         | Walk a named timeline out of `BATTERIES` in `content/timeline.js`. With none, or an unknown name, the run walks `all`: General first, then every other level in one fork of three, except those in `ASIDE` (Sexuality, the Hyborian Hero, Light & Dark, Truth & Lies, Storm & Calm, The Unknown), which only `?start=` or `?only=` brings in. `mint` is the test as the ethics application covers it, General, then the core (MINT, BAIT, HiTOP-BR), then the rest, and is asked only when named. Shorthand `?p=`.                                                            | `?project=all`                |
| `?only=`            | Ask exactly these blocks (comma-separated), for testing. Applied over `project`.                                                                                                                                                                                                                                                                                                                                                                                      | `?only=mint,icar`             |
| `?skip=`            | Ask everything but these blocks. Applied after `only`.                                                                                                                                                                                                                                                                                                                                                                                                                | `?skip=opinions`              |
| `?start=`           | Bring the levels holding these blocks to the front, in the order named; the rest follow as usual. Moves whole levels, and brings a level the battery does not hold off the timeline that does. Shorthand `?st=`.                                                                                                                                                                                                                                                      | `?start=icar`                 |
| `?test=true`        | Test mode (or a bare `?test`): each questionnaire shrinks to one item, the rest are answered at random, and the consent gate opens unread. Still sends a real file, prefixed `test_`.                                                                                                                                                                                                                                                                                 | `?test=true&start=opinions`   |
| `?card=1&s=`        | Show somebody's whole-run profile web rather than the test. Made by the profile's "Copy share link", not by hand.                                                                                                                                                                                                                                                                                                                                                     | `?card=1&s=Curiosity~3.8,…`   |
| `?card=1&level=&s=` | Show one level's results out of a shared link, with `m=` and `d=` (a birth month and a stand-in day) for level 1's star sign. Made by a level's "Copy link".                                                                                                                                                                                                                                                                                                          | `?card=1&level=Character&s=…` |

Options combine with `&`. The blocks, in timeline order, are `fipi`, `singles` (General);
`mint` (Brain-Body Axis); `bait` (AI Attitudes); `mood`, `health`, `hitop`
(Mood & Health); `hexaco` (Character); `archetypes`; `primals` (The World); `regulation`
(Mind & Heart); `opinions` (Where You Stand); `sex` (Sexuality, asked by no battery and reached only by `start=sex`); `hyborian` (Your Hyborian Hero, asked by no battery and reached only by `start=hyborian`); and `closing`, which is
always asked. `mood` and `hitop` are asked or
skipped together. `demographics1`, `demographics2` and `demographics3` belong to no level: they open the first three
levels, whatever those turn out to be, or the three after the levels `?start=` brings forward, which open on their own
questions; `?only=` and `?skip=` take them, `?start=` does not.

`?start=`, `?only=` and `?skip=` also take a whole level, by its key or its two-letter code: `Ge` (General),
`Br` (BrainBody), `AI` (AIExpertise), `Mo` (MoodHealth), `Ch` (Character), `Ar` (Archetypes), `Wo` (World),
`Re` (Regulation), `Op` (Opinions), `Se` (Sexuality), `Hy` (Hyborian), `Da` (Dark), `Li` (Lies), `Em` (EmoReg) and
`Lo` (Lovecraftian). Capitals matter. `?only=everything` asks every level of the timeline, those in `ASIDE` and the
demographics included, so `?start=Ge,Ch,Se&only=everything` tests the lot with those three first.

## Similar tests online

Worth going back to for what to add next and how to present it.

- **[TakeTest](https://taketest.xyz/)**: some forty free tests, most of them published instruments — the BFI-2, the IPIP-NEO-300, the Short Dark Triad, the ICAR-16 and ICAR-60, the MMPI-2 in full and short, the Autism-Spectrum Quotient, the Moral Foundations Questionnaire-2, right- and left-wing authoritarianism, conspiracy and paranormal belief scales, vocabulary and civics tests. Each is scored against a large normed sample (the UK Biobank, the General Social Survey), results collect in one place across tests, and signing in keeps them across devices. Ideas for tests, and for where real norms come from.
- **[Dimensional](https://www.dimensional.me/)** (an app): fifteen dimensions and "over 200 traits", from personality and values to love styles, attachment, attitudes to sexuality and political ideology, with profiles compared between friends and "compatibility" readings. No science claimed. Ideas for features: comparing with somebody else, and a reason to come back.
- **[Aella's surveys](https://aella.lol/)**: large self-run online surveys, some on far more extreme ground than anything here — the Big Kink Survey asks about zoophilia and incest, among much else — whose anonymised data from thousands of respondents have been made public, with respondents agreeing to it and no major harm reported. A precedent worth citing if the ethics reviewers push back on the sensitivity of our own items (diagnoses, political opinions) or on releasing the data openly: by comparison, what we ask is mild.

## Questionnaire Ideas

Not asked yet, and not started: once an idea is on its way to being built, its description moves into
the file it will be built in (the BAIT's relationship items into `content/block_bait.js`, Light & Dark into
`content/block_dark.js`) and leaves this list. "Partly there" names what the test already asks on the same ground.

| Domain                 | Idea                                                           | Notes                                                                                                                                                         | Partly there                                                                                                     |
| ---------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Humour                 | Being funny, dark humour                                       |                                                                                                                                                               |                                                                                                                  |
| Cognition              | Wordsum                                                        | A short vocabulary test, heavily g-loaded ([thread](https://x.com/cremieuxrecueil/status/2098586478443901419?s=20))                                           | ICAR-16 (How You Think)                                                                                          |
| Cognition              | Imagery across the senses                                      | Short form of the PSIQ                                                                                                                                        |                                                                                                                  |
| Cognition              | Mind wandering and imagination                                 | How often the mind drifts, where it goes and how real what it makes feels. A level of its own: see below                                                      | MW-S pair (Mind & Heart), HiTOP-BR's Unusual Experiences (Mood & Health), arousal by imagination (Sexuality)     |
| Cognition              | Sensory sensitivity                                            | Visual especially: it predicts everything                                                                                                                     |                                                                                                                  |
| Cognition              | Obsessive-compulsive beliefs                                   | Perfectionism, intolerance of uncertainty, control of thoughts                                                                                                |                                                                                                                  |
| Cognition              | Cross-modal correspondences                                    |                                                                                                                                                               |                                                                                                                  |
| Cognition              | Abstract vs. concrete construal                                |                                                                                                                                                               |                                                                                                                  |
| Cognition              | Rumination and worry                                           |                                                                                                                                                               | CERQ's Rumination (Mind & Heart)                                                                                 |
| Cognition              | Intolerance to Uncertainty                                     | IUS-4 (Valencia et al., 2025). With curiosity, a level of its own: see **The unknown**, below                                                                 |                                                                                                                  |
| Cognition              | Epistemic curiosity                                            | 5DCR (Kashdan et al., 2020) and the NCS-6, or Litman's I/D scale. See **The unknown**, below; a behavioural twin is under Fake news                           | HEXACO Curiosity (Character), which is Openness without its Inquisitiveness facet; Sage archetype (Archetypes)   |
| Unusual experiences    | Paranormal beliefs                                             |                                                                                                                                                               |                                                                                                                  |
| Unusual experiences    | Unusual sensory experiences                                    |                                                                                                                                                               | HiTOP-BR's Unusual Experiences (Mood & Health)                                                                   |
| Unusual experiences    | Fantasy proneness                                              |                                                                                                                                                               |                                                                                                                  |
| Unusual experiences    | Psychotic experiences                                          |                                                                                                                                                               | HiTOP-BR's Unusual Experiences (Mood & Health)                                                                   |
| Unusual experiences    | Altered states of consciousness, psychedelic use               |                                                                                                                                                               |                                                                                                                  |
| Reality                | Fake news and reality                                          | A level of its own: see below                                                                                                                                 | CMQ's Suspicion (Where You Stand), BAIT (AI Attitudes)                                                           |
| Reality                | Sense of reality                                               | How real things feel, and bending reality to regulate emotions. A level of its own, on the lab's facets of reality: see below                                 | HiTOP-BR's Unusual Experiences (Mood & Health), BAIT's AI Realism (AI Attitudes), CERQ (Mind & Heart)            |
| Reality                | Absorption and presence                                        | How readily somebody goes into another world, by headset, film, novel or imagination. A level of its own: see below                                           | BAIT's Presence (AI Attitudes), HiTOP-BR's Unusual Experiences (Mood & Health)                                   |
| Appearance             | Face shape and features                                        | A level of its own, with BMI and perhaps a photo: see **What does your face say about you?**, below                                                           |                                                                                                                  |
| Hormones               | Menstrual cycle phase, contraceptive use, last sexual activity | For females. Needs a line saying why it is asked (conscious experience is shaped by hormonal state, which influences cognition and emotion) and a way to skip |                                                                                                                  |
| Body                   | Intuitive eating                                               | IES-2 (Tylka & Kroon Van Diest, 2013), the second version: 23 items, four subscales. Its Reliance on Hunger and Satiety Cues is the interoceptive part        | MINT's satiety items (Brain-Body Axis)                                                                           |
| Sleep                  | Parasomnias and boundary failures                              | IOWA / MPS. **Ask Giulia about the validation of her scale**                                                                                                  |                                                                                                                  |
| Sleep                  | Sleep health                                                   | SATED                                                                                                                                                         | SQS single (Mood & Health)                                                                                       |
| Sleep                  | Dreams                                                         | DIQ                                                                                                                                                           |                                                                                                                  |
| Sleep                  | Daytime sleepiness                                             | ESS (Epworth)                                                                                                                                                 |                                                                                                                  |
| Family and work        | Relationship status and satisfaction                           |                                                                                                                                                               |                                                                                                                  |
| Family and work        | Dependents                                                     |                                                                                                                                                               |                                                                                                                  |
| Family and work        | Occupation and job satisfaction                                | Would let `gjs` (in `content/block_UNUSED.js`) be asked, which waits on an employment item                                                                    |                                                                                                                  |
| Sexuality              | Sexual difficulties                                            | Sexology: desire, arousal, orgasm, pain. In the `sex` block?                                                                                                  | SIS/SES-SF's Inhibition: Performance and the two orgasm items (Sexuality)                                        |
| Self and others        | Attachment style                                               |                                                                                                                                                               |                                                                                                                  |
| Self and others        | Empathy                                                        |                                                                                                                                                               |                                                                                                                  |
| Self and others        | Peripersonal space                                             | We made an avatar task for this a while back                                                                                                                  |                                                                                                                  |
| Self and others        | Public and private self-consciousness                          |                                                                                                                                                               |                                                                                                                  |
| Self and others        | Shame and disgust                                              |                                                                                                                                                               |                                                                                                                  |
| Self and others        | Social connection                                              |                                                                                                                                                               |                                                                                                                  |
| Self and others        | Suggestibility                                                 | SSS (Kotov et al., 2004), as in IllusionGameSuggestibility; see **Fake news and reality**, below                                                              |                                                                                                                  |
| Self and others        | Dark traits, deception, antisocial behaviour                   | A level of its own, in active work: see **Light and dark** under Pop-Culture Hooks and `content/block_dark.js`                                                | HEXACO Honesty-Humility (Character), HiTOP-BR's Dominance and Impulsivity (Mood & Health), SINS single (General) |
| Control                | Physiological control                                          | Stopping a sneeze or hiccups, holding back a yawn, tears or a blush. A level of its own beside Mind & Heart: see **Control**, below                           |                                                                                                                  |
| Control                | Phenomenological control                                       | Lush's PCS, a revision of it, or a proxy (the SSS, absorption). See **Control**, below                                                                        |                                                                                                                  |
| Wellbeing and emotions | Coping                                                         |                                                                                                                                                               | CERQ-short (Mind & Heart)                                                                                        |
| Wellbeing and emotions | Self-rated health                                              |                                                                                                                                                               | Health single (General)                                                                                          |
| Wellbeing and emotions | Dimorphous emotions                                            |                                                                                                                                                               |                                                                                                                  |
| Wellbeing and emotions | Mattering                                                      |                                                                                                                                                               |                                                                                                                  |
| Wellbeing and emotions | Wisdom                                                         |                                                                                                                                                               |                                                                                                                  |
| Wellbeing and emotions | Aesthetic experiences                                          |                                                                                                                                                               | `Aesthetics_Beauty` single (General)                                                                             |
| Politics               | Nietzscheanism                                                 | Would go in Which Philosopher (see Pop-Culture Hooks)                                                                                                         |                                                                                                                  |
| Relationship with AI   | Roles given to a chatbot                                       | Companion, friend, therapist, romantic partner, sexual partner, as one tick-any-number item, after Buck & Maheux (2026, *JMIR*)                               |                                                                                                                  |

**Fake news and reality**, a possible level of its own: how somebody tells true from false, how easily they are moved and how
firmly they hold on to what is real. It would be the test's first measure of truth as a *performance*, and "can you spot fake
news?" is a question people want answered about themselves. The lab has run most of the pieces already: the MIST and the MOCRI
(FakeNewsIntervention), the SSS (IllusionGameSuggestibility), 512 news excerpts crossing fake and real with written by a person
and by AI, on four topics (FakeNewsValidation), real and AI-generated faces (FakeFace, and FictionChoco's CHOCO model for a
real-to-fake slider), the Illusion Game and the COVID fake news study (2021covidfakenews).

- *Telling true from false*: tasks with right answers, scored through `correct:` as the ICAR is.
  - **MIST-16** (Maertens et al., 2023): headlines judged real or fake, read in its Verification done framework — V
    (discernment), r (real news detected), f (fake news detected), d (distrust) and n (naïveté). Only r and f need be
    dimensions: counted in items, n is max(0, r − f) and d is max(0, f − r), so the engine needs nothing new. Published UK and
    US norms. The items are American and from 2018–19, which dates a real headline more than a fake one.
  - FakeNewsIntervention's own extension (COVID and general headlines) is not validated, and some of its "fake" items are
    debunkings — "Fact Check: No, Bill Gates Did Not Create COVID-19…" and "Social Media Scare: False Claims That COVID-19 Was
    Engineered…" are true headlines about false claims — so it wants relabelling before any of it is reused.
  - **FakeNewsValidation's excerpts**, asked two ways: true or false, and written by a person or by AI. The grid answers both
    at one press, but scoring both wants an item to feed two dimensions, which it cannot yet. It would put the BAIT's beliefs
    about how realistic AI is beside whether somebody can actually tell.
  - **Real or AI faces** (FakeFace), as picture items on the ICAR's pattern: a direct check on the BAIT's four Discrimination
    items, which ask how well people can do exactly this and are asked but not scored.
  - **MOCRI-12**: manipulative against non-manipulative posts, the techniques (ad hominem, false dichotomies, scapegoating,
    doom) rather than the facts.
  - **Bullshit receptivity** (Pennycook et al., 2015): sentences strung together out of buzzwords against real ones, read as
    sensitivity, one rated against the other. The scientific version is Evans et al. (2020).
  - **Overclaiming** (OCQ; Paulhus et al., 2003): claiming to know names and ideas that do not exist, scored by signal
    detection as accuracy and bias. It would sit well beside the KSE-G.
  - **Visual illusions** (the Illusion Game; Makowski et al., 2023): a few Müller-Lyer, Ebbinghaus and vertical-horizontal
    trials as picture items — whether your eyes can be trusted. Untimed here, so a judgement rather than the game's sensitivity.
  - **Confidence**: before the task, where you put yourself among a hundred people at spotting fake news (a `curve` item), set
    against where you come out. Overconfidence goes with falling for false news (Lyons et al., 2021), and the gap is the most
    shareable number the level could give.
- *Wanting to know more*: a behavioural measure beside the judgements. Each headline, once judged, offers a **Learn more**
  button opening a few lines on the story — where it came from and something about its subject worth knowing for its own
  sake — and nothing asks anybody to press it. **Opening one costs a few seconds' wait**, as the answer does in the trivia
  paradigm (Kang et al., 2009), where curiosity is measured by what somebody will wait or pay for: free, a press is a click;
  costed, it is a choice. How often somebody makes it (the share of headlines opened, and how long each stays open) is how
  willing they are to go and find out, read off what they do rather than what they say. It is the test's version of lateral
  reading, leaving a story to check it before believing it (Wineburg & McGrew, 2019), and of free browsing as a measure of
  curiosity (Lydon-Staley et al., 2021, whose Wikipedia browsing went with the 5DC's Deprivation Sensitivity). The hope is
  that people who open more share less misinformation, which wants a sharing measure beside it to be tested: "Would you
  share this?" after each headline, as in the sharing-intention studies (Pennycook et al., 2020), or a few items on having
  shared a story that turned out false. The direction is not obvious: the gap a "Learn more" opens is the one clickbait is
  built on (Loewenstein, 1994), so pressing it may go with taking the bait as well as with checking it.
  - **What it says decides what it measures.** If it gives the verdict, a press is wanting to know whether you were right,
    which nearly everybody does; kept to the background of the story, with the verdict left for the results, it is wanting
    to know more about the world, which is the point. Either way it comes after the judgement, never before, or it is a
    hint and spoils the score.
  - **The wait is the same every time**, three seconds or so with a bar filling and the text arriving at its end: long
    enough to be a cost, short enough not to be a punishment. Closing it before the text arrives is recorded too, being
    the curiosity that would not pay.
  - Pressing falls as a run gets longer, so it is read against where in the run the level fell (`order`) and how fast the
    rest of it was answered, or it measures fatigue.
  - Self-reported curiosity in the same run (**The unknown**, below) says whether the presses measure what they are meant to.
  - The engine saves one answer an item, and a press is not an answer: it wants a field of its own in the saved file (when
    it was pressed, when the text arrived and when it was closed) and, in `preprocess.R`, a column suffix no item key can
    take, as `_RT` is.
- *How you decide what is true*:
  - **Epistemic beliefs** (Garrett & Weeks, 2017): Faith in Intuition for Facts, Need for Evidence and Truth is Political,
    three short scales that predict misperceptions.
  - **Actively open-minded thinking** (Haran et al., 2013; 7 items) and **intellectual humility** (Leary et al., 2017; 6 items).
  - **Cognitive reflection**, the "lazy, not biased" account of falling for fake news (Pennycook & Rand, 2019): the CRT-2
    (Thomson & Oppenheimer, 2016) or the verbal CRT (Sirota et al., 2021), since everybody knows the bat and the ball. A second
    right-answer test beside the ICAR.
  - **Where the news comes from, and whether it is avoided**: the Reuters Institute Digital News Report's items, with yearly
    norms by country. **Trust** in science, the media and parliament: the ESS items, with European norms.
- *How easily you are moved*:
  - **Suggestibility**: the SSS (Kotov et al., 2004; 21 items, as in IllusionGameSuggestibility). Its physiological items
    (thirst at an imagined drink, a chill at somebody else's shiver) are on the MINT's ground.
  - **Absorption** (**Absorption and presence**, below) and **fantasy proneness** (above). The PCS (Lush et al., 2021) is a
    recorded procedure of suggestions rather than a questionnaire, and long.
  - Fakeness from the other side, fooling rather than being fooled: **bullshitting frequency** (Littrell et al., 2021;
    persuasive and evasive) and the lab's own **Lying Profile Questionnaire** (Makowski et al., 2023; ability, frequency,
    negativity, contextuality).
- *Reality itself*: derealisation, depersonalisation and the sense of reality are a level of their own (**Sense of
  reality**, below), which leaves here paranormal beliefs (above) and conspiracy beliefs — the GCBS-15 (Brotherton et
  al., 2013), specific beliefs beside the CMQ's mentality — though the CMQ is on Where You Stand and the MIST's fake items are
  conspiracy headlines already, so one of the three is probably enough.
- *Across the run*: an illusory truth effect, statements shown on one screen and rated for truth among new ones later, which
  only a run this long can do. Its reliability as an individual difference is poor, and the exposure has to be dressed as
  something else, which is close to deception.
- *The figure*: a plane of discernment (how well) against bias (which way you lean, believing or doubting), a character in each
  corner — the detective, the believer, the cynic, the one lost in the fog. Or **Snell's window**, on the descent's own ground:
  from under water the sky is seen through one bright circle and the rest of the surface is a mirror of the deep, the window
  as wide as your discernment and tinted by the way you lean. **Plato's cave** (public domain) is the hook version: the shadows
  on the wall and how far out you would climb, an ascent where the test is a descent.
- *Before it goes in*: **a debrief** — a level of fake headlines has to end by saying which were fake, every one, so its key
  is shown on the results, unlike the ICAR's (the MIST's is published anyway); several MIST items are political
  ("Left-Wingers Are More Likely to Lie…"), which brings the level near Article 9 as the opinions level is; and a budget: the
  MIST-16 and the SSS alone are 37 items.

**Sense of reality**, a possible level of its own: how solid reality feels to somebody, how they judge what is real and how
readily they bend it when they need to. It is the lab's own ground, and would be the test's measure of the facets of reality
(the lab's post of that name, and the BNA talk of December 2026): *phenomenal* reality at the core, the feeling that oneself
is real (autopresence) and that the world is (allopresence), and *doxastic* reality round it, the beliefs about whether an
experience is perceived or imagined (perceptual), accurate or illusory (veridical), true or false (epistemic) and genuine or
simulated (ontological). **Fake news and reality**, above, is the epistemic and veridical facets as a performance; this is
the rest as traits, with the emotion regulation that runs on them, and the two want deciding together. The literature below
is from memory: check before citing.

- *Bending reality on purpose*: regulating an emotion by changing how real its cause is, rather than what it means. The
  lab's fictional reappraisal (Makowski et al., 2019) is the implicit form, the belief that something is not real dampening
  what it makes us feel; this asks who reaches for it deliberately, and for its relatives. Asked as the CERQ and the RESS
  are, how often when something upsetting happens, three items or so a strategy:
  - **Fictional reappraisal**: telling yourself that it is only a film, that it is staged, exaggerated or made up, that it
    is not really happening. McRae et al.'s (2012) "reality challenge", one of the tactics they found when they asked
    people what they did to reappraise. No scale that I know of, so custom items.
  - **Detachment**: taking the observer's seat, cool and clinical, the "detached" reappraisal set against the positive
    kind (Shiota & Levenson, 2012).
  - **Distancing**: seeing it from outside, as if it were happening to somebody else (self-distancing; Kross & Ayduk,
    2011), somewhere far off or a long time from now (temporal distancing; Bruehlman-Senecal & Ayduk, 2015).
  - **Denial**: the Brief COPE's pair (Carver, 1997), one of which is the construct in so many words ("I've been saying
    to myself 'this isn't real'"), and the DSQ-40's denial and dissociation pairs (Andrews et al., 1993).
  - **Escape into the unreal**: daydreams and stories as a way out (the DSQ-40's autistic fantasy, the Ways of Coping's
    wishful thinking), the same move turned round, the unreal made more real rather than the real less.
  - Beside how often, **how well it works**, as the LPQ asks ability beside frequency: a strategy somebody uses and one
    that works for them are different facts, and the second is the nearer to the effect measured in the lab.
- *Reality bending by itself*: phenomenal reality, when it slips unasked.
  - **Depersonalisation and derealisation**: the Cambridge Depersonalisation Scale (Sierra & Berrios, 2000; 29 items),
    whose factors (Sierra et al., 2005: anomalous body experience, emotional numbing, anomalous subjective recall,
    alienation from surroundings) fall either side of the model's line, the first three being the loss of autopresence
    and the last of allopresence, so a few items of each would say whether the two do break together. Or the ČEFSA
    (Černis et al., 2021), written for the general population: a felt sense of anomaly in the self, the body, emotion,
    familiarity, connection, agency and reality.
  - **The other end**, so that the scale is not a count of symptoms: things feeling more real than usual — presence in the
    world around you (in any other it is **Absorption and presence**'s, below), awe, a voice on the phone more there than a
    person across the table.
  - **Dreams**, where the perceptual monitor fails every night: lucid dreaming, false awakenings, a dream taken for a
    memory (with the boundary failures under Sleep, above).
- *Judging what is real*: doxastic reality, the two facets the fake news level leaves.
  - **Perceived or imagined**: how vivid imagery is (the PSIQ, above), how easily it is taken for perception
    (hallucination-proneness: the LSHS-R, or the CAPS; Bell et al., 2006), fantasy proneness (the CEQ; Merckelbach et
    al., 2001) and everyday confusions of source, done or only thought of doing. If the imagined and the perceived are
    summed against a reality threshold (Dijkstra & Fleming, 2023), vivid imagers should confuse the two more often,
    which the level could look at by self-report.
  - **Genuine or simulated**: the *simulation penalty* as a trait. How much does learning that a thing is not the genuine
    article spoil it? A custom scale, an item or two for each member of the family (the fictional, the staged, the
    forged, the artificial, the AI-generated): a photograph that turns out staged, a true story that turns out invented,
    a song that turns out written by AI. How far fiction gets in regardless is **Absorption and presence**'s, below, and
    the two crossed are the paradox of fiction as a profile: moved by stories and untroubled by fakes at one corner, moved
    by nothing unreal at another.
  - **Its task** is in the test already: FakeGen's images (`content/block_fakegen.js`: paintings, faces, scenes and
    couples), each shown as an original, a copy or an edited or staged image, or AI-generated. Asked in the same run,
    they say whether the penalty somebody reports is the one they show.
  - **What reality is**: a few custom items on naive realism (the world is as I see it), the simulation hypothesis and
    whether a character, a historical figure or a number is real, which is **Which Philosopher**'s ground too
    (Pop-Culture Hooks).
  - **Another cut**: De Pisapia's preprint (in `RealityModel`) divides the sense of reality into felt presence,
    ontological weight, perceptual coherence, bodily situatedness, action-guidance and public validity. The last,
    reality as what other people confirm, is on none of the scales above: an item or two on whether something is more
    real once somebody else has seen it.
- *What it would find out*:
  - Whether the facets are facets: whether feeling real and judging real come apart, and autopresence from allopresence.
  - Whether the people who bend reality on purpose are the people for whom it bends by itself — dissociation as a
    strategy that became a habit — or the opposite, control against the lack of it. Phenomenological control
    (**Control**, below) is the capacity the first would rest on, and absorption the aperture in the model.
  - Whether autopresence goes with interoception, as Seth et al. (2012) propose: the MINT is in the core of every run.
  - Whether the simulation penalty goes with attitudes to AI (the BAIT), as its AI part did in the fake art study, and
    with using fictional reappraisal: unreality is a better tool for somebody it dampens more.
- *Already there*: four of the HiTOP-BR's Unusual Experiences items are on this ground, over the last year ("I felt like
  I was outside of my body", "I felt that things around me were not real", "My fantasies felt very real to me" and "I had
  trouble telling whether something really happened or I just imagined it"), which is why the CDS-2 sits commented out
  in the `mood` block; the CERQ's Putting into Perspective (Mind & Heart) is distance in importance rather than in
  reality; and the BAIT's AI Realism is a belief about how real what AI makes looks.
- *The figure*: the model's own diamond, a cut stone seen from above, the aperture at its core as wide as presence
  reaches and each facet lit as far as its scale, which no other test could close on. Or a plane, how much reality bends
  by itself against how much somebody bends it, with a character in each corner. "How solid is your reality?" either
  way, with neither end the worse: a solid reality is hard to shake and hard to get out of, a fluid one easy to leave
  and easy to lose.
- *Before it goes in*: in no ethics application. The depersonalisation items are symptoms, mental-health data as the
  HiTOP-BR's are, and want the climb's care: read back as experiences most people have had at some time, never as a
  standing on a disorder. Denial is nobody's flattering answer, so its items want wording as what it does for somebody
  rather than what it fails to face. And a budget: five strategies of three items, eight on presence and its loss and
  five on the simulation penalty are 28 before anything on imagery, dreams or beliefs.

**Mind wandering and imagination**, probably a level of its own (December 2026): what the mind does when nothing is asked of
it, and how real what it makes feels. The run has two items on the first and next to nothing on the second. Partly from
memory: check before citing.

- *How often it drifts*: the MW-S and the MW-D (Carriere et al., 2013; four items each), the mind wandering off by itself
  against being let go on purpose. Mind & Heart asks two of the MW-S's four: they would move here rather than be asked twice.
- *Where it goes*: pleasant and inventive, or guilt and failure, as the SIPI has it (Huba et al., 1982; 45 items, so a few of
  each), and how much of it is about other people (Poerio et al., 2015: daydreams about somebody loved went with more
  happiness, love and connection).
- *How real it feels*: how vivid (the PSIQ, above), how easily taken afterwards for something that happened, and how far it
  moves the body and the feelings as the real thing would. Fantasy proneness (above) is near it; the rest is probably custom.
- *When it takes over*: maladaptive daydreaming (the MDS-16, or its five-item form; Soffer-Dudek & Oh, 2024). A symptom
  measure, so never read back as a standing on a disorder.
- *What it would find out*: whether drifting, vividness and realness are one thing or three; whether an imagination that
  feels real goes with feeling the body (the MINT); and whether being aroused by one's own imagination (Sexuality) is a
  matter of desire or of imagination.
- *Where it stops*: **Sense of reality**, above, already plans "Perceived or imagined" and "Escape into the unreal", so the two
  want deciding together, and with **Absorption and presence**, below: this one what the mind makes, that one how it judges
  what is real, the third how far into it somebody goes. Dreams stay with Sleep.
- *Before it goes in*: in no ethics application.

**Absorption and presence**, a possible level of its own (December 2026): how readily somebody goes into a world that is not
the one around them, and how little it takes to get them there. It is the third of a set with the two above: the mind makes a
world, goes into it, and judges whether it is real. The scales were looked up, mostly in abstracts: read them before citing.

- *Three things, kept apart*:
  - **Absorption**: attention taken up whole, by a film or by the rain on a window, until the time and the room are gone. It
    needs no other world.
  - **Presence**: being there, and what is there being there with you. It is an illusion as the lab means it, held against
    the sure knowledge that it is not so (Slater, 2009, who parts being in the place from what happens in it really
    happening).
  - **Ease of immersion**: how little it takes. The VR literature keeps *immersion* for what the system delivers and
    *presence* for what that does to somebody, so the trait is how much of the second they get out of a little of the first.
- *The ladder*: the same two or three questions asked of each medium, from the one that does most of the work to the one that
  does none of it: a VR headset, a video game, a film at the cinema, an episode on a phone, an audiobook, a novel, your own
  imagination with your eyes shut. Two numbers come out: how far in somebody goes, and how much that depends on the machine.
  That a novel can do it at all is the "book problem" (Schubert & Crusius, 2002), and somebody with no slope is somebody for
  whom a page does what a headset does. I found no scale that asks one question across media, so custom items, asked as
  how likely it is *when* you do it, since how often would measure who owns a headset, with "I've never tried" as a declined
  answer.
- *Scales to draw on*:
  - **Absorption**: the TAS (Tellegen & Atkinson, 1974; 34 items) is the University of Minnesota Press's copyright and wants
    its permission. The IPIP's stand-in (its Imagination scale; 10 items, α = .78) does not, but leans on daydreaming, which
    is the level above's ground.
  - **Immersion**: the Immersive Tendencies Questionnaire (Witmer & Singer, 1998; 18 items), made to predict presence. Of its
    ten-item form (Rózsa et al., 2022), the six on Involvement are the ones to take: films, television, books, daydreams and
    losing track of time. Two of the four on Focus ask how alert and how fit you feel now, which is no trait.
  - **Stories**: the Transportability Scale (Dal Cin et al., 2004; 20 items), the trait behind transportation (Green & Brock,
    2000); the Narrative Engageability Scale (Bilandzic et al., 2019; 12 items in four subscales that can be used alone); or
    the IRI's Fantasy scale (Davis, 1983).
  - **Music**: the Absorption in Music Scale (Sandstrom & Russo, 2013; 34 items). Music has no place to be in, so as a rung it
    would show absorption without presence.
- *A task*: a page of a story to read, then the six items of the Transportation Scale's short form (Appel et al., 2015) on how
  far in it took you, and how long it seemed to last against how long it did: the state beside the trait.
- *What it would find out*:
  - Whether it is one trait or one a medium: whether somebody who vanishes into a novel vanishes into a headset.
  - Whether absorption is the way into presence. The evidence is mixed: in one virtual world presence went with dissociation
    (r = .40) and not with absorption (r = −.04; Murray et al., 2007), in another study absorption did add to it (Wirth et
    al., 2012).
  - Whether people easily present elsewhere are less so here, which that dissociation hints at and **Sense of reality** would
    say, asked in the same run.
  - Whether feeling the body (the MINT) holds somebody here or makes elsewhere more vivid. Either could be argued.
  - Whether being somewhere goes with being with someone: the BAIT's Presence is the same illusion, about a chatbot.
- *The figure*: "How deep do you go?" is the descent's own question. A line let down from the surface for each medium, headset
  to imagination, as deep as somebody goes in it, so that the shape is the reading: a level floor for somebody who needs no
  machine, a slope for somebody who does.
- *Where it stops*: presence in the world around you, and its loss, are **Sense of reality**'s, and so is whether it matters
  that a thing is not genuine. What the mind makes unasked, and how vividly, is **Mind wandering and imagination**'s:
  imagination here is only the last rung, gone into on purpose.
- *Before it goes in*: in no ethics application, though the lightest of the three, asking about no symptoms. And a budget:
  seven rungs of three are 21, and six on absorption outside any medium make 27.

**The unknown**, a possible level of its own: what somebody does with not knowing. A gap in what you know is uncomfortable
(Loewenstein, 1994), and people differ in what they do about it — go after it, enjoy thinking it through, or want it closed
and back away from it.

- *What it asks*: three short instruments, 26 items, and 38 with its other side (below).
  - **5DCR** (Kashdan et al., 2020): four of its six scales, four items each, 16 items — Joyous Exploration, Deprivation
    Sensitivity, Stress Tolerance and Thrill Seeking. The revision of the 5DC (Kashdan et al., 2018), a fifth shorter, with
    Litman's two kinds of epistemic curiosity, interest and deprivation, as its first two scales. Its two social scales,
    Overt and Covert, are left out: they are curiosity about other people rather than about the unknown, the furthest from
    the level's theme, and each scale being scored on its own, the four asked stay as validated.
  - **NCS-6** (Lins de Holanda Coelho et al., 2020): need for cognition, the enjoyment of effortful thinking, cut down from
    Cacioppo & Petty's eighteen items. It comes out of persuasion research rather than curiosity research — people high in
    it weigh the arguments, people low in it go by who is making them — which makes it the bridge to **Fake news and
    reality**. Where the 5DCR says whether somebody goes after a gap, the NCS-6 says whether they like the thinking it takes
    to close it.
  - **IUS-4** (Valencia et al., 2025): intolerance of uncertainty in four items, a short form of the IUS-12 (Carleton et
    al., 2007), on a 6-point agreement scale (1 Strongly disagree to 6 Strongly agree, where the IUS-12 asks how
    characteristic of you each statement is), under "Please rate the extent to which you agree with each of the following
    statements": A small, unforeseen event can spoil everything, even with the best of planning · I always want to know
    what the future has in store for me · Uncertainty keeps me from living a full life · I must get away from all
    uncertain situations. Two items Prospective (wanting to know what is coming) and two Inhibitory (not knowing stopping
    you from acting), the IUS-12's two factors. A vulnerability anxiety, worry and OCD share, and the weight on the other
    side of the scales from curiosity. It replaces the IUS-12 (December 2026), eight items shorter.
- *Its other side*: in the three instruments curiosity is the flattering answer and intolerance of uncertainty the
  unflattering one, so somebody answering to look good comes out high on one and low on the other, which would make the very
  negative correlation the level means to test. Agreeing is already the unflattering answer on 10 of the 26 items (the
  IUS-4, Stress Tolerance and the NCS-6's two reversed items), so it is desirability rather than acquiescence that wants
  balancing: a few items from each of three measures on which wanting to know is not the flattering answer, twelve in all.
  - **Morbid curiosity** (Scrivner, 2021): one item from each of its four facets, the minds of dangerous people,
    interpersonal violence, body violation and paranormal danger, chosen by their loadings in the paper. Curiosity about the
    horrible, which nobody admits to in order to look good, and the pull Beyond Madness is about. It will go with Thrill
    Seeking, which is a check.
  - **Deliberate ignorance** (Hertwig & Engel, 2016): four of Gigerenzer & Garcia-Retamero's (2017) "Would you want to
    know…?" questions about the future, two about bad news, such as when and of what your partner will die, and two about
    good, such as the result of a match recorded to watch later, answered yes or no, with the wordings checked against the
    paper. Most of their respondents would rather not know the bad and many not the good, so "No" is a reasonable answer
    rather than a lack, and their samples give real shares to read against. Questions that assume a partner, a child or a
    religion are worded so that they do not, which makes them adapted. The opposite of deprivation curiosity, and as choices
    rather than agreements they break up the run of agree and disagree too.
  - **Anxious checking**: one item from each of the four factors of the CSS-12 (McElroy et al., 2019), Excessiveness,
    Distress, Reassurance and Compulsion: searching online for what a symptom might mean, out of worry rather than interest.
    It is about health alone, so it is the health-anxiety end of checking rather than all of it, and worded for any worry it
    would be adapted. It should go with intolerance of uncertainty, and whether it also goes with Deprivation Sensitivity
    says which of the two that curiosity is nearer.
  - Twelve more make 38 items, as long as Where You Stand. None of the three short sets is validated as such: they
    are flagged and scored apart from their instruments. The KSE-G on the Character level measures the desirability these
    balance against, so a run that asks both can control for it.
- *What it would find out*: whether deprivation curiosity — not being able to rest without the answer — is the same
  discomfort as intolerance of uncertainty, turned towards the gap rather than away from it. Both are a dislike of not
  knowing (Litman, 2008), so they may go together as well as against each other, and the two crossed — chasing the answer,
  fleeing the question, both or neither — is something the level could find out rather than assume.
- *Overlap to check first*: the 5DC's Stress Tolerance items read close to the IUS-12's Inhibitory ones reversed (its "The
  smallest doubt can stop me from seeking out new experiences" against the IUS-12's "The smallest doubt can stop me from
  acting", to be checked against both papers). The IUS-4 leaves that item out, so the overlap is smaller, but its two
  Inhibitory items still sit near Stress Tolerance reversed. Put the wordings side by side, and see which of them the 5DCR
  kept, before choosing between asking both, a convergent check worth having once, and the 5DCR without Stress Tolerance
  (12 items). The NCS-6 and Deprivation Sensitivity will correlate too, which is a check rather
  than a waste.
- *Already there*: the Character level's Curiosity is HEXACO Openness without its Inquisitiveness facet, so beside a level
  of real curiosity its name would mislead; rename it on screen when this goes in (its key, `Curiosity`, stays, so its votes
  go on stacking). Intolerance of uncertainty sits near the HiTOP-BR's Emotional Intensity and the CERQ's Catastrophising,
  and the NCS-6 near the Sage archetype.
- *A behavioural twin*: the costed **Learn more** button of **Fake news and reality**, which borrows the trivia paradigm's
  wait (Kang et al., 2009). It goes on that level and not this one; asked in the same run, it is what says whether these
  self-reports predict what people do when finding out costs them something.
- *The figure*: the 5DC's kinds of curious person (Kashdan et al., 2018: the Fascinated, Problem Solvers, Empathizers and
  Avoiders), read back by nearest centroid as the BAIT's archetypes are, would give a named result to share. With the social
  scales left out the Empathizers, who are told apart by their social curiosity, cannot be found, so it would be the other
  three placed on the four scales asked, with their means taken from the paper if it gives them. Or **Beyond Madness**
  (Pop-Culture Hooks), which asks the same things in Lovecraft's dress — how deep you would go before you went mad — and
  could be this level's figure and entry page rather than a level of its own. The two want deciding together.
- *Before it goes in*: it is in no ethics application, so it would be asked by `all` alone or reached by `?start=`; none of
  it is Article 9 but the checking items, which ask about health, as the psychiatric list on Mood & Health does. The 5DCR,
  NCS-6 and IUS-4 papers report means for their own samples, so their norms need not be invented, though none is a
  norming sample. A high intolerance of uncertainty is worded as wanting to know where you stand, never as anxiety, with the
  climb's care.

**Control**, one or two possible levels beside Mind & Heart. That level asks how well somebody steers their attention and
their feelings — cognitive control (the ASRS, CFQ, MW-S and BSCS pairs) and emotional control (the ERS and the CERQ). Two
more kinds of control would complete the set, and asked in the same run they would answer what none of them answers alone:
whether control is one thing across mind, heart, body and experience, or four. A level each, or one level of two halves;
folding them into Mind & Heart would make a level already three questionnaires long too long.

- *Physiological control*: how far the body does as it is told — preventing or cancelling a sneeze, stopping hiccups,
  holding back a cough, a yawn, tears or a blush, stopping a shiver, falling asleep or waking at an hour chosen, and at the
  rare end giving yourself goosebumps (Heathers et al., 2018), slowing your heart or making your ears rumble. It is the
  other direction from the MINT, which asks how well the body is felt rather than how far it obeys, so the first thing to
  look at is whether the two go together. A validated scale wants searching for; failing one, custom items on a ladder of
  prevalence as the kinks are, from what most people can do down to what few can, so that a count tells people apart at
  both ends, each asked as how reliably it works for you, with "I've never tried" as a declined answer rather than a no.
- *Phenomenological control*: the capacity to have the experience a suggestion describes — an arm growing heavy, a taste
  that is not there — and to have it as happening by itself. The measure is Lush et al.'s PCS (2021), made at Sussex out of
  the SWASH by taking the hypnosis out of a hypnotisability scale, and it predicts the rubber hand illusion and mirror-touch
  synaesthesia (Lush et al., 2020), which makes it worth having beside any study of illusions as well as a trait. It is a
  recorded procedure rather than a questionnaire, and long (see **Fake news and reality**), so asking it here wants a
  revision: fewer suggestions, perhaps read on screen rather than heard, each rated for how strongly it was felt and how
  involuntary it seemed, and validated against the full PCS. Heard, it would want an audio item, a new `type`, and sound,
  which somebody on a phone on a bus does not have. The proxies, if neither: the SSS (Kotov et al., 2004, under
  Suggestibility above), absorption (the TAS; Tellegen & Atkinson, 1974) and the Creative Imagination Scale (Wilson &
  Barber, 1978), whose suggestions are scored by the person who heard them.

**What does your face say about you?**, a possible level of its own: physiognomy, the oldest personality test there is, put
to the test. The temperament card on General already shows Lavater's faces and says the idea has been debunked; this would
be its sequel, asking what somebody's face is like, telling them what face-reading old and new would make of it, and setting
that against what the rest of the run measured. Some of its claims are not quite dead, which is what makes it worth asking.
The literature below is from memory: check before citing.

- *What it asks*: the face as the person sees it, a feature at a time, each rated on a slider over a drawn face that changes
  as it moves — a mask going from oval to square, from faint brows to heavy ones, from lopsided to symmetrical — so that what
  a rating means is seen rather than read, and a "square" face means the same to everybody. Shape (oval to square, long to
  wide, the second being the facial width-to-height ratio by eye), brows (faint to prominent), jaw, eyes (close-set to
  wide-set), lips, nose and symmetry. The face is drawn, one neutral face for everybody, so that it shows the feature and
  not a person. Then height and weight, for BMI: a wide face is partly a heavy one (Coetzee et al., 2010, on the facial cues
  to weight), so anything read off width wants weight held constant before it means anything. Self-reported weight runs
  low, which is fine for a covariate. Age and gender are in the demographics already.
- *A new way of answering*: the slider with a face on it is a new `type`, with a line in `SCALES` and `SPRAYS` and a
  renderer of its own, or a slider whose format carries the drawing.
- *What it would read back*, three kinds of claim, kept apart:
  - **The old physiognomy**: what the face-readers of the 1700s, and their Greek and Chinese forebears, said a square jaw
    or heavy brows meant. Unfounded, and said so, as on the temperament card.
  - **The new physiognomy**, the borderline research: the facial width-to-height ratio with aggression and unethical
    behaviour in men (Carré & McCormick, 2008; Haselhuhn & Wong, 2012), small in Geniole et al.'s (2015) meta-analysis and
    nothing with self-reported traits in Kosinski's (2017) 137,000 people; symmetry with extraversion (Pound et al., 2007);
    and distinctive, thick brows with grandiose narcissism (Giacomin & Rule, 2019). Each with its effect size beside it.
  - **What strangers would guess**, perhaps the better frame. People agree about a face at a glance — trustworthy,
    dominant, competent (Willis & Todorov, 2006; Oosterhof & Todorov, 2008) — and are mostly wrong (Todorov, 2017, *Face
    Value*). "This is what people assume about you before you speak" is a claim about impressions, which holds, rather
    than about character, which does not, so it needs no disclaimer, and it is the more useful thing to know.
  - Each claim then set against what the person's other levels measured (Sociability, Patience and Humility on
    Character, Pride if Light & Dark is asked): "your face says…, your answers say…". That comparison is the payoff, and
    what would be shared.
- *The disclaimer and the vote*: a vote under each prediction is the star sign's Barnum probe again, and a line saying the
  research is mostly debunked would move the votes, which is why the star card says nothing about astrology. So either the
  verdict comes after the vote, the comparison with what was measured doing the debunking, or the level is not a probe and
  the disclaimer goes first. Decide before writing it.
- *A photo, to check*: the person uploads a picture of their face, the same features are measured off it, and they are told
  how right they were about their own face — self-perception as a performance, like the confidence item under **Fake news
  and reality**. People pick a flattered version of their own face as the real one (Epley & Whitchurch, 2008), so the
  likely finding is that they see themselves as more symmetrical than they are.
  - **Measured on the device rather than stored.** The page has no server, and a face is the most identifying thing the
    study could hold: stored, it makes every run with a photo identifiable, which the anonymity the study is argued on
    cannot survive, and DataPipe files everything into a Zenodo deposit that is meant to be published. A face-landmark
    model run in the browser (MediaPipe's Face Landmarker, 478 points, Apache 2.0, a few megabytes) gives the ratios and
    the symmetry in a second, and only the numbers leave the page. It would be the page's second dependency, so vendored
    and pinned like DataPipe's client, with the level going on without it. Keeping the photos themselves, to measure them
    again or have raters judge them, wants a server and an application of its own.
  - **What a phone photo can be trusted for**: a selfie at arm's length distorts the face (a nose about 30% wider at 30 cm
    than at 1.5 m; Ward et al., 2018), and a turned head or a smile changes every ratio, so it wants a frontal, neutral,
    evenly lit picture from a set distance, checked before it is measured: the landmarker gives the head's pose, and its
    blendshapes say whether the face is smiling.
- *Kept out*: anything read off a face about sexual orientation, politics or criminality, which is where the
  machine-learning end of the field has gone (Wu & Zhang, 2016; Wang & Kosinski, 2018) and where the claims are the most
  contested and the most harmful to repeat.
- *Before it goes in*: in no ethics application. Height and weight are health data under Article 9, like the psychiatric
  list on Mood & Health.

## Pop-Culture Hooks

Short levels on the Hyborian Age's pattern: written to be shared in a fandom, kept out of every battery and reached by
`?start=`, so that the result is the way into the rest of the test. Each wants a construct the test does not measure yet,
with real norms where there are any (a comparison with a named crowd is what gets shared); a result somebody would post,
whichever it is; a figure that works as the picture of the post; and an entry page under `start/` with a card of its own.
Nothing on screen carries a live trademark, the Hyborian Age's rule about "Conan".

- **Light and dark.** A level on the dark side of personality — antagonism, callousness, manipulation, deceit and
  the ordinary wrongdoing that goes with them — framed as a light side and a dark side after the Force in Star Wars,
  which the data support: doing good and doing harm vary separately (Krueger, Hicks & McGue, 2001), so a person has
  two strengths, a light side and a dark side, asked as good deeds and wrongs done. **In active work**: the plan — what is asked in forty items, what was cut and why,
  the composed painted cards it closes on, where it goes and the Article 10 question — is written out in
  `content/block_dark.js`, a comment and not yet a block, and is kept there rather than here.
- **Moral alignment.** A different level from the one above, and not to be folded into it: the nine-cell
  alignment chart of the D&D tradition, Good–Evil against Lawful–Chaotic, which is a meme already. The light-and-dark
  level measures the person's antagonism; this would measure their *ethics* — the Good–Evil axis from a moral
  foundations or care-harm measure rather than from dark traits, and Lawful–Chaotic from rule-orientation,
  need-for-structure or the opinions level's Order. A painted card a cell. Alignment is in the D&D System Reference
  Document (SRD 5.1, CC-BY-4.0), so it wants an attribution line and nothing more. Not started, and waits on the
  light-and-dark level, so that the two are seen side by side before either borrows from the other.
  Could add aspects related to can a bad with evil beliefs still do good things (how character taints actions and achievements)
- **Which Philosopher.** Questions out of the 2020 PhilPapers Survey (the trolley, the experience machine, the
  teletransporter, free will, God, moral realism), read against the public answers of about 1,800 professional
  philosophers, with the Nietzscheanism scale (under Politics, above) and perhaps the Oxford Utilitarianism Scale (Kahane
  et al., 2018). Read back as the historical philosopher nearest your answers, their positions coded by hand, lit on
  Raphael's *School of Athens*. Philosophical beliefs are Article 9, like the opinions level. Could also covertly include
  bullshit receptivity and pseudo-profound bullshit (Pennycook et al., 2015).
- **Beyond Madness.** Lovecraft's cosmic horror, as how deep you would go before you went mad: curiosity (the 5DCR)
  pulling you down against intolerance of uncertainty (the IUS-4) and awe. Read back as a depth and a part in the story —
  the scholar, the sailor, the cultist, the narrator who lives to write it down. The most at home of them, the test being a
  descent already: its entry page can name The World after it (`?start=<block>,primals`) so that the sea comes next.
  Lovecraft is public domain in the UK. Its instruments are those of **The unknown** (under Questionnaire Ideas), so it
  could be that level's figure and entry page rather than a level of its own.
- **Superpowers.** Which superpower you would be given, read off motives (power, achievement, affiliation, autonomy),
  which nothing in the test measures. Generic powers, no Marvel or DC.
- **Zombie Apocalypse.** How many days you would last: pathogen disgust (the TDDS's Pathogen items), generalised trust
  (the ESS item, which has real norms), risk-taking (DOSPERT) and preparedness. Read back as the day you would fall on,
  against the crowd of everybody else's.
- **MBTI.** For the pop factor: the biggest audience of any, with a subreddit a type. Four letters out of open items (the
  OEJTS), then set against what the Character level measures, which makes it a Barnum probe beside the star sign.
  "MBTI" and "Myers-Briggs" are trademarks, so on screen it is "your four letters".

## General Profile Improvement

Ideas for the whole-run web (the Profile panel and the last screen) and the card it is shared as, out of a pilot's feedback
(October 2026) and a look at the web and its data (December 2026). Not started: waiting for more data.

**Why it matters.** Three of `mint`'s eleven scored levels put axes on the web (Brain-Body Axis 3, Character 6, The World
3), so it stands at 3 of 12 at the end of the core, on a screen that never shows it. Of the 129 SONA runs that finished
the core, 105 stopped there, and 20 of the 24 that went on finished every level.

**What to wait for.** Whether the answers hold profiles (kinds of people) or a few higher dimensions over the twelve axes.
Either would give the web fewer and clearer things to say, and a name for the whole. Only 20 runs have the whole web, and
they chose to go on, so they are not everybody; a correlation settles at around 250 people (Schönbrodt & Perugini, 2013),
and finding kinds of people may take more. `mint2` should bring them faster, with Character and The World planned for
its core. The structure can be read off the raw scores, but placing somebody in it needs real norms, and nine of the twelve
axes have invented ones. `data/collected/cleaning.qmd` (**Dimension correlations**) is where to watch it.

**Axes.** The two to add are AI Enthusiasm and AI Apprehension: in the core, not sensitive and with real norms. Mind &
Heart's overlap with Diligence and Emotionality, and their invented norms put most people at one end. On a phone the
web's labels come out at about 6px, which wants mending before any axis is added.

Ideas:

- **The web where people choose**: on the screen that ends the core and at each fork, with each card saying what its level
  would add ("+6 dimensions") and lighting those axes.
- **A mark for every level**: a ring round the web, a piece a level, so that the levels kept off it (mood, politics) still
  count, without a score.
- **A sketch before the measure**: level 1's Extraversion and Emotional Stability drawn as rough points on Sociability and
  Emotionality, which Character then replaces.
- **Guess first**: placing yourself on an axis before its level, then seeing the gap. New questions, so it needs ethics.
- **A one-line summary beside the web.** The web is twelve axes and says nothing in words; a sentence drawn from its
  shape ("Curious and steady, with a sharp eye for your own body") would be what a shared card is read for. It should be
  written from the two or three axes furthest from the average person, in the register of the level readings, and say
  nothing on ground the web keeps off (mood, politics, sex). Worth doing first, since it costs no picture. It could grow
  a clause a level, with a blank for what is still to come.
- **Which character are you?** A pilot pasted their web into a chatbot and asked which pop-culture character it was,
  which is the identity-quiz hook the test is built round. Done here it would be a fixed set of character archetypes, each
  a profile on the web's axes, the nearest one named (the Hyborian heroes' nearest-corner rule), with a painted card of
  its own — never a live character's name or likeness, the Hyborian Age's rule about trademarks. Generated by a model at
  the end of the run it would want a server, a model call per run and a way of keeping what it says off the ground the web
  keeps off, so a fixed set is the version that fits the page as it is. It could be played as a narrowing, silhouettes
  dropping out level by level and the name coming only at the end. If the data show kinds of people, the set should be
  built on those.
- **A mandala for finishing the run.** One picture made from the person's own scores, unique to them and meant to
  be kept and shared, drawn ring by ring as the levels are finished — Jung's own frame, since his line is the creed on
  the landing page. Prototyped (October 2026) and parked in `js/figures/mandala.js`, which is on disk with no tag; its
  header holds the brainstorm (what else was weighed, why not a region of the Mandelbrot set), the mapping tried and
  what to change next. It may draw only from what the card already shares, and no end of any axis may be the ugly one.

## Inspiration and Resources

- https://taketest.xyz/
- https://openpsychometrics.org/
- https://openpsychometrics.org/_rawdata/
- https://aella.lol/
- https://chaosfactor.xyz/

- Synthetic data
  - https://openrouter.ai/
  - https://github.com/browser-use/browser-use
  - https://pypi.org/project/surveyshield-py/0.2.0/
  - https://survey-shield.com/