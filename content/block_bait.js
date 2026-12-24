defineBlock("bait", [
    {
        type: "briefing",
        key: "Briefing_BAIT",
        text:
            "<h2>What do you make of the new age we are entering?</h2>" +
            "<p>The questions that follow are about your relationship with <b>artificial intelligence (AI)</b>. " +
            "What we make of thinking machines tends to say as much about us as it does about them.</p>",
    },

    // BAIT =================================================================
    // Beliefs about AI Technology (Makowski et al., initial name was Beliefs about
    // Artificial Images Technology, but better to change to AI as the scope expanded), the union
    // of the two fullest administrations to date: BAIT 2.1B (FictionEro
    // study 2 — the 12 core items plus the exploratory Expertise,
    // Discrimination and Bias blocks) and BAIT 2.2 (FakeArt / FakeFace3 — the
    // 12 core items plus two art items, the attention check, and the
    // knowledge and usage singles). The Expertise three are dropped: the
    // opening singles ask what they asked, better, and asking it twice only
    // buys three ways of saying the same thing. The two art items exist in
    // both with slightly different wording; the 2.2 wording is used, being
    // the main line. Item keys are the *harmonised* names established in the pooled
    // validation (BAIT/study1/analysis.qmd), so this data stacks onto the
    // ten earlier samples without renaming — and without inheriting the
    // BAIT_3/BAIT_4 label swap that runs through the 2.0/2.1 files.
    //
    // Scored per that validation's BAIT-8: the realism four as one dimension,
    // and the attitude items as two 2-item facets rather than one scale (the
    // facets behave too differently to pool — the negative pair is the more
    // reliable, the positive pair carries the validity). Everything else is
    // asked and saved, feeding nothing back. All three dimensions are read
    // back not as rows but as a robot on a plane (`js/figures/archetype.js`):
    // human-likeness from AI Realism, menace from Apprehension against
    // Enthusiasm, the quadrant naming a profile. A plane and not a type,
    // since clustering the pooled answers found no types (below).
    //
    // WHAT THE POOLED VALIDATION FOUND (RECHERCHE/studies/BAIT/study1/analysis.qmd, as rendered
    // on 13 December 2026: 11 samples, 3,080 people, 35 items, September 2022
    // to December 2026, this test's first 138 SONA runs among them). Figures
    // involving this test move at every render, since it is still collecting
    // — and between 80 and 138 runs two of its structural readings reversed
    // (below), so treat any single-sample structure here as provisional.
    //
    // - Two instruments in different states of repair. The *capability* half
    //   (realism, detectability) is structurally stable (item stability
    //   >= 0.96), replicates, is near demographically neutral (sex d <= 0.17)
    //   and is untouched by attention screening. The *attitude* half carries
    //   the strongest external correlates but is the least stable, the most
    //   sex-typed (Exciting d = 0.50, Benefit 0.35, both higher in men) and
    //   the only thing that moves when careless responders are removed.
    //   The capability half can be shortened; the attitude half cannot.
    // - Three dimensions by EGA: realism (both text items included),
    //   detectability (the Issues items) and attitudes. The bootstrap prefers
    //   three in 77% of resamples, but only 57/42 (three against four) once
    //   attention-check failures are removed, through Exciting and Benefit
    //   alone (stability 0.77 -> 0.57). Whether attitudes are one dimension
    //   or two (positive, negative) is undetermined by these data: four items
    //   across two facets is too thin to identify its own structure. Hence
    //   the two facets are scored apart here, which holds either way.
    // - Detectability is real and under-measured: the three Issues items
    //   and the four Discrimination items form one seven-item community in
    //   FictionEro2, and THIS TEST REPRODUCES IT ITEM FOR ITEM on the 23
    //   items the two share — one of the two structural claims in the
    //   validation that have replicated (the other is human superiority,
    //   under Bias below). On this test's full item set TextDifferentiation
    //   drifts to realism, leaving six. Alone, the three Issues items still
    //   hold a community but measure it poorly (alpha 0.45-0.72, nothing
    //   external). Which is why all seven are asked here.
    // - What it predicts. The realism composite predicts how confidently
    //   media are judged real (Confidence_Real, r = 0.22, better than any of
    //   its items); ArtAIBest predicts how much an "AI" label lowers an
    //   appraisal (AI_Bias, -0.19 over 3 samples). Nothing predicts the share
    //   judged real (Tendency_Real) but DailyLife (0.12, dropped after
    //   FictionEro1). NOTHING PREDICTS ACCURACY at telling real from AI
    //   (FakeVideo, n = 171, the only sample that measured it): the realism
    //   composite is flat (-0.03), Knowledge is -0.003, and the attitude
    //   correlates there (Worry +0.30) halve and lose significance once the
    //   attention check is applied — a hypothesis for a pre-screened sample.
    //
    // RELATED INSTRUMENTS (a literature scan, December 2026, mostly from
    // abstracts). Fifteen of the papers are on the shelf in `literature/ai/`
    // (git-ignored), and every instrument's items, theirs and those read
    // off the publishers' pages for the rest (the GAAIS and GAAIS-10, the
    // AI Anxiety Scale, the original GAIDS), are gathered verbatim in
    // `literature/ai/items.md`. What each would be for here:
    //   - Short GAAIS-10 (Schepman & Rodway, 2026, IJHCI,
    //     doi:10.1080/10447318.2025.2610446): 10 items, five positive and
    //     five negative, 1-5. Four of the BAIT's attitude items are its items
    //     (see IDEAS FOR THE NEXT VERSION, 2). The full GAAIS (2020, CHB
    //     Reports; 20 items, 12 positive and 8 negative) is the most adapted
    //     AI attitude scale.
    //   - ATTARI-12 (Stein et al., 2024, Scientific Reports,
    //     doi:10.1038/s41598-024-53335-2): 12 items, one factor over
    //     cognitive, affective and behavioural facets, with short forms of 6
    //     and 3. A test of whether the two facets add anything over one.
    //   - AIAS-4 (Grassini, 2023, Frontiers in Psychology,
    //     doi:10.3389/fpsyg.2023.1191628): 4 items, one factor, 1-10. A cheap
    //     convergent marker. Also on that ground: ATAI (Sindermann et al.,
    //     2021; 5 items, Acceptance and Fear, low reliability), the Threats of
    //     AI scale (Kieslich et al., 2021, domain-worded) and the AI Anxiety
    //     Scale (Wang & Wang, 2022; 21 items, 4 factors).
    //   - PDTQ (Plohl et al., 2025, IJHCI, doi:10.1080/10447318.2024.2384821):
    //     the perceived trustworthiness of deepfakes, content and presentation,
    //     invariant across three languages. The nearest validated neighbour of
    //     AI Realism.
    //   - MAILS (Carolus et al., 2023, CHB: Artificial Humans; 34 items, 0-10;
    //     a 10-item short form, Koch et al., 2024, Heliyon): AI literacy as
    //     self-report, with a "Detect AI" facet to set against detectability.
    //     SNAIL (Laupichler et al., 2023; 31 items, technical understanding,
    //     critical appraisal, practical application) is the multi-item
    //     version of BAIT_Understanding.
    //   - Objective AI knowledge: the AI literacy test of Hornberger et al.
    //     (2023, Computers & Education: AI, doi:10.1016/j.caeai.2023.100165),
    //     or GLAT (Jin et al., 2024, preprint; 20 items, 2PL). Would show
    //     whether Knowledge is confidence rather than competence, as the
    //     validation found for detection.
    //   - Detection overconfidence, which backs the reading of the
    //     Discrimination items: Köbis et al. (2021, iScience,
    //     doi:10.1016/j.isci.2021.103364), confidence above accuracy and a
    //     lean to calling deepfakes real; a meta-analysis putting human
    //     detection near chance (about 55%; Diel et al., 2024, unchecked).
    //   - Bias against AI art: no validated scale found. The field uses
    //     labelling experiments (Bellaiche et al., 2023, CRPI,
    //     doi:10.1186/s41235-023-00499-6), so the Bias block would be a
    //     contribution of its own.
    //   - Relationships with AI and dependence, for the items planned under
    //     COMPANION, ORACLE, CONSCIOUSNESS AND PRESENCE, below: LLM-D12 (Yankouskaya et al.,
    //     2025, ACM TWEB; arXiv 2506.06874; 12 items, Instrumental and
    //     Relationship Dependency, UK, N = 526) is the closest fit; the AI
    //     Attachment Scale (Hartanto and colleagues, 2025, CHB Reports; 15
    //     items) and GAIDS (Goh, Hartanto et al., 2025, CHB Reports; 11
    //     items, generative AI dependency) cover bonding and problematic use
    //     — one of the two, not both. Anthropomorphism or mind attribution
    //     (Godspeed, Waytz-style items) would go with them. "AI psychosis"
    //     has no validated measure, only case reports.
    //   - Reviews: Olpak (2026, Frontiers in Psychology,
    //     doi:10.3389/fpsyg.2026.1956889), AI attitude scales mapped; Lintner
    //     (2024, npj Science of Learning, doi:10.1038/s41539-024-00264-4), AI
    //     literacy scales against COSMIN.
    //
    //
    // IDEAS FOR THE NEXT VERSION (the validation's "Designing the next version",
    // ordered by evidence; none of it is done here yet):
    //   1. Keep realism short but sample the domains: two items each for
    //      image, video and text, so text is a facet and not one stray item.
    //      Consider adding audio modalities (music and/or voice?).
    //   2. Lengthen the attitudes, balanced across the two facets, in a
    //      sample screened at collection — not another factor analysis of
    //      these four. The natural way is the Short GAAIS-10 (Schepman &
    //      Rodway, 2026), whose ten items already hold four of ours —
    //      Exciting (GAAIS Pos12), Benefit (Pos17), Dangerous (Neg10, "I
    //      think Artificial Intelligence is dangerous") and Worry, adapted
    //      from Neg15 ("I shiver with discomfort when I think about future
    //      uses of Artificial Intelligence") — and two the early BAIT asked
    //      and dropped, DailyLife (Pos7) and Control (Neg9). Asking its other
    //      four besides (Pos11 wellbeing, Pos18 own job, Neg8 sinister, Neg19
    //      people like me will suffer) gives five items a facet and a
    //      validated short form to score them against. The early BAIT's
    //      Applications (Pos14) and Unethical (Neg3) are not in it. Wordings
    //      in `literature/ai/items.md`.
    //   3. Drop the midpoint (centre-responders, below). Not taken here: the
    //      norms, the crowd cards and the pooling all sit on seven circles;
    //      if it is ever tested, draw the format per person, as the MINT does.
    //   4. Score the attitude facets separately (done).
    //   5. In this level or a new one, add an "AI-penalty" short task: we show some stimuli (faces, paintings, text)
    //      and tell participants that it is generated by AI or not, and measure
    //      their appraisal (attractiveness, beauty, quality, etc.). And we measure
    //      the difference when they are told it is AI-generated versus not.
    //   6. In another level (or the same as above?), measure the beliefs in AI by showing various stimuli and
    //      asking participants to judge whether they are AI-generated or not, and
    //      recording their confidence and accuracy.
    //
    // PLANNED ITEM CHANGES (decided 13 December 2026). NONE OF THIS IS IN THE ITEMS BELOW YET.
    // Every new item waits for the next ethics application.
    //
    // THE STRUCTURE. Four beliefs about what AI makes, each asked once in each
    // of five modalities, then nine facets about AI itself and the person
    // answering:
    //
    //                         Image            Video            Text             Audio            General
    //   Realism               ImagesRealistic  VideosRealistic  TextNatural+     VoicesRealistic+ ContentRealistic+
    //   Flaws (bridge)        ImagesIssues     VideosIssues     TextIssues       VoicesIssues+    ContentIssues+
    //   Detection confidence  ImageDist.Easy   VideoDist.Easy+  TextDist.Easy+   VoiceDist.Easy+  ContentDist.Easy+
    //   Value                 ImagesMeaning+   VideosMeaning+   TextMeaning+     MusicMeaning+    ContentMeaning+
    //
    //   Enthusiasm            Exciting, Benefit, Humanity+, ImproveLife+
    //   Apprehension          Dangerous, Worry, Suffer+, StopDevelopment+
    //   Exposure              Usage, UsageKinds+
    //   Knowledge             Knowledge, Understanding
    //   Companion             Confide+, Companion+, Comfort+
    //   Oracle                Guidance+, Persuaded+, Revelation+
    //   Consciousness         Conscious+, Feelings+, NoExperience+ (reversed)
    //   Presence              Forget+, Opinion+, Polite+
    //   Moral standing        ProtectionLaws+, NothingWrong+ (reversed)
    //
    //   + is new, Dist. is Distinction, and every key starts BAIT_.
    //
    // One item a cell, so that construct can be told from modality: whether
    // somebody who finds AI video realistic also feels unable to spot it and
    // thinks it could never be any good, which a grid of one construct cannot
    // say. The general column is asked on purpose, as the anchor the four
    // modalities are read against. The audio column is voices for the first
    // three rows and music for Value: a voice imitates something real, as a
    // face does, so "realistic" and "spot" mean something; music has no real
    // counterpart and is judged on whether it is any good. One "audio" item
    // for both would be double-barrelled.
    //
    // Beside the grid, as bridges to the pooled samples, phased out with the
    // Flaws row: ImitatingReality and EnvironmentReal (in Realism-4 and its
    // norms; EnvironmentReal was written for VR and AR, and the modality goes
    // with it) and TextRealistic (in the pooled core) for realism; ArtAIBest,
    // ArtHumanBest and UniqueHuman for value.
    //
    // REALISM, what AI can make look or sound real. One positive item a
    // modality, on the image and video items' template, which are kept:
    //   - BAIT_TextNatural, "Current AI algorithms can generate texts that
    //     sound natural and human". TextRealistic is worded as fooling
    //     somebody ("indistinguishable from those written by humans"), which
    //     is nearer detection and may be why it moves between communities.
    //   - BAIT_VoicesRealistic, "Current AI algorithms can generate very
    //     realistic human voices".
    //   - BAIT_ContentRealistic, "Current AI algorithms can generate very
    //     realistic content". "Very" as in its row, and not "perfectly", which
    //     would ask a harder thing of the anchor than of the modalities.
    //
    // FLAWS, kept for the bridge and then phased out. The Issues items sit
    // between realism and detection, a belief about the output that is half
    // a claim about spotting it, and the grid now asks detection directly.
    // They are completed for audio and general so that the bridge can test,
    // on the whole grid, whether Flaws is a dimension of its own: if it folds
    // into realism or detection it goes, and the bridge decides.
    //   - BAIT_VoicesIssues, "Voices generated by AI always sound slightly
    //     robotic or unnatural".
    //   - BAIT_ContentIssues, "Content generated by AI has obvious flaws".
    //
    // DETECTION CONFIDENCE, "I can tell". Named for what it measures: the
    // Discrimination items are inert against every behavioural measure in the
    // validation, so what a statement gives is confidence in one's own
    // detection and not the ability. Accuracy wants the real-or-AI task
    // (idea 6), which could take the same five modalities. All one way,
    // as BAIT_ImageDistinctionEasy, which is kept:
    //   - BAIT_VideoDistinctionEasy, "I can easily distinguish between real
    //     and AI-generated videos".
    //   - BAIT_TextDistinctionEasy, "I can easily distinguish between
    //     human-written and AI-generated texts".
    //   - BAIT_VoiceDistinctionEasy, "I can easily distinguish between real
    //     and AI-generated voices".
    //   - BAIT_ContentDistinctionEasy, "I can easily distinguish between real
    //     and AI-generated content".
    // No item of the general column opens with "In general": "content" and
    // "anything" already say it, and two of the four with it and two without
    // would have read as two kinds of item.
    // Dropped now: ImageDistinctionBad, TextDifferentiation and
    // ContentDetection (whose wording is broken, "between AI from
    // human-created content"). The detectability community they form with
    // the Issues items has already replicated (above).
    //
    // VALUE, the belief that AI cannot make good work: that it may make a
    // realistic photograph, but never one with the meaning and depth a
    // photographer puts into one. "Could never" is what keeps it apart from
    // realism, which asks what AI can do now: this asks for a limit in
    // principle, so somebody who thinks AI is merely not there yet disagrees.
    // Each item names a kind of work and the person who makes it, so that
    // nobody has to guess what "a picture" or "value" means, and each takes
    // its own adjective, so that the five do not read as one sentence five
    // times. Every adjective is about the work and not its maker: "heartfelt"
    // would ask whether AI has feelings, which is Consciousness's. The
    // cost is that medium and adjective go together, so a difference between
    // songs and stories may be the word; the general item, "meaningful", is
    // the anchor. Agreeing is against AI, so the grid is not keyed one way.
    //   - BAIT_ImagesMeaning, "AI could never make a photograph as evocative
    //     as one by a good photographer".
    //   - BAIT_VideosMeaning, "AI could never make a film as moving as one by
    //     a good director".
    //   - BAIT_TextMeaning, "AI could never write a story as profound as one
    //     by a good writer".
    //   - BAIT_MusicMeaning, "AI could never compose a song as touching as one
    //     by a good songwriter".
    //   - BAIT_ContentMeaning, "AI could never create anything as meaningful
    //     as what people create".
    // The Bias items it replaces mixed four things: a belief about quality
    // (ArtAIBest, InterestingAI), a taste for the human-made (ArtHumanBest,
    // ImpersonalAI), something human that AI cannot have (UniqueHuman), and
    // whether knowing who made a thing changes it (PreferenceHuman; TrustHuman
    // is about trust in information). Value is the first three as one belief,
    // sampled by medium. ArtAIBest, ArtHumanBest and UniqueHuman stay as
    // bridges: ArtAIBest is the best correlate of AI_Bias in the validation
    // (-0.19 over 3 samples), and the new items are to be read against it.
    // The other four are dropped now. Whether knowing changes the appraisal
    // is left to the AI-penalty task (idea 5): this belief is the likely
    // reason for that penalty, and the two belong side by side.
    //
    // ENTHUSIASM AND APPREHENSION, four items a facet: Enthusiasm is Exciting
    // (a feeling), Benefit and Humanity (one general belief in two wordings)
    // and ImproveLife (a personal stake); Apprehension is Worry (a feeling),
    // Dangerous (a general belief), Suffer (a personal stake) and
    // StopDevelopment (a stance).
    //   - BAIT_ImproveLife, "AI will improve my life" (Enthusiasm). After
    //     AIAS-4 item 1, "I believe that AI will improve my life". A belief
    //     about one's own life and not an intention to use, so somebody who
    //     never uses AI can answer it.
    //   - BAIT_Suffer, "People like me will suffer if AI is used more and
    //     more" (Apprehension). GAAIS Neg19, "Artificial Intelligence"
    //     shortened to "AI" as in Exciting and Dangerous.
    //   - BAIT_StopDevelopment, "We should stop developing more powerful AI"
    //     (Apprehension). Custom. A stance on what should be done, where the
    //     rest are feelings and beliefs, and harder to agree with than
    //     Dangerous or Worry, whose means are high.
    //   - BAIT_Humanity, "AI will benefit humanity in the long run"
    //     (Enthusiasm), beside BAIT_Benefit: see below.
    // None of the four carries a `dimension` at first, so each facet is still
    // scored on its two items against the norms above.
    // Weighed and left out, of the Short GAAIS-10: Control (Neg9, too
    // specific and read in several ways), DailyLife (Pos7, a second usage
    // item now that BAIT_Usage is asked), OwnJob (Pos18, assumes a job),
    // Sinister (Neg8, an odd word for non-native speakers) and Wellbeing
    // (Pos11, a third belief about society beside Benefit and Humanity). So
    // the block cannot be scored as the GAAIS-10, which idea 2 proposed: the
    // price of clearer items. And of the ATTARI-12, "I look forward to
    // future AI developments" (item 5), a second feeling beside Exciting,
    // passed over as Enthusiasm's fourth for Humanity.
    //
    // BAIT_Humanity IS ASKED BESIDE BAIT_Benefit: TWO WORDINGS OF ONE BELIEF,
    // BOTH ANSWERED BY EVERYBODY, TO FIND OUT WHETHER THEY ARE REDUNDANT.
    //     BAIT_Benefit   "Much of society will benefit from a future full of
    //                    AI" (GAAIS Pos17; every sample of the pooled
    //                    validation and this test's runs so far; kept, and
    //                    still the one scored)
    //     BAIT_Humanity  "AI will benefit humanity in the long run" (custom;
    //                    new, unscored)
    // Why: Benefit has the lowest loading of the core (0.17), and "a future
    // full of AI" can be read as a threat; Humanity asks the same belief
    // plainly. Replacing Benefit outright was weighed and left: no sample
    // would have answered both, and a comparison between samples collected
    // at different times, on attitudes that moved a long way between 2024
    // and 2026 (see the norms), could not tell the wording from the year.
    // What follows from asking both:
    //   - TWO ITEMS, NOT ONE. Humanity has a key of its own, one that does
    //     not start `BAIT_Benefit`, so that no prefix match picks up both. It
    //     is never renamed to BAIT_Benefit, in the cleaning, the validation's
    //     harmonisation or anywhere else, never stacked onto it, and never
    //     averaged with it, unless the analysis below says they are one item.
    //     BAIT_Understanding against BAIT_UnderstandingAI is the precedent.
    //   - Benefit stays in AI Enthusiasm with Exciting, and the norms, the
    //     robot and the pooling with the earlier samples are untouched.
    //   - What the analysis asks, on the runs that answered both:
    //       (a) how alike: their correlation (for scale, Exciting and
    //           Benefit are at 0.58 and Dangerous and Worry at 0.67), and
    //           each one's mean, SD and share of answers on the midpoint;
    //       (b) structure, with BOTH in and then with EACH ALONE, since two
    //           near-synonyms in one network can pair off as a community of
    //           their own and so say nothing about either: which community
    //           each joins (Benefit's: the positive attitudes, with
    //           Exciting), its loading and item stability (Benefit's
    //           loading 0.17; the positive pair's stability 0.77, 0.57 once
    //           attention-check failures are out), and its correlations
    //           with Exciting, Dangerous, Worry and Usage;
    //       (c) what each predicts, where a task was run beside them (the
    //           positive pair: 0.165 on Confidence_Real).
    //   - What is then done with it. Redundant, and Humanity the better
    //     marker: Humanity takes Benefit's place in Enthusiasm in a later
    //     version, the norms are re-read, and data from before and after may
    //     be pooled with the wording as a covariate, these runs being the
    //     link between the two. Redundant, and no better: Humanity is
    //     dropped. Not redundant: they are two items, and both stay.
    //   - A caution on (a): two near-identical statements in one shuffled
    //     block are answered alike partly on purpose, so their correlation
    //     here is the most that two separate samples would show, not what
    //     they would show.
    //
    // EXPOSURE AND KNOWLEDGE. Usage, Knowledge and Understanding are kept as
    // they are, and one item is added after Usage:
    //   - BAIT_UsageKinds, a `multi`, "Which kinds of AI tools have you used
    //     in the past month?": Chatbots or writing assistants / AI companion
    //     or character apps / Image generators / Video generators / Voice or
    //     music generators / None of these (exclusive). One option a modality
    //     of the grid, so that a belief about a modality can be read against
    //     having used it, and one for companion apps, so that Companion's
    //     answers can be told by the kind of use they come from. Asked of
    //     everybody, as every item of the block is (below).
    // Whether the three singles are redundant (Spearman, on this test's 141
    // runs that answered all three, 13 December 2026):
    //   - Knowledge and Understanding go together (rho = 0.63, 0.65 on the
    //     121 runs whose BAIT level was not excluded) and form a community of
    //     their own in the validation's EGA of this test: as close as the
    //     attitude pairs its redundancy analysis flagged (Exciting and Benefit
    //     0.58, Dangerous and Worry 0.67), so one construct, self-rated
    //     expertise, asked twice. FictionEro2's three Expertise items were as
    //     alike (0.50 to 0.59), and dissolved into the positive attitudes.
    //     Both are kept, as a two-item score, as the attitude pairs were. If
    //     one goes, Knowledge keeps the pooling (seven samples) and
    //     Understanding the spread (SD 1.52 against 1.08; 11% at the floor
    //     against 1%, Knowledge piling up in the middle).
    //   - Usage is neither: -0.10 with Knowledge and -0.09 with Understanding
    //     here, and 0.10 to 0.56 with Knowledge in the four earlier samples
    //     that asked both (FakeArt, FakeChat, FakeFace3, FictionFilm). It goes
    //     with the attitudes (Enthusiasm 0.59, Apprehension -0.30), as in the
    //     EGA, where Knowledge goes with Apprehension (0.23) and not with
    //     Enthusiasm (-0.03).
    //   - None says how well somebody spots AI (Knowledge -0.003 with
    //     accuracy, above). An objective test (Hornberger et al., 2023, or
    //     GLAT, under RELATED INSTRUMENTS) would show whether Knowledge is
    //     confidence rather than competence; not planned.
    //
    // COMPANION, ORACLE, CONSCIOUSNESS AND PRESENCE, twelve items in four
    // facets of three (settled 13 December 2026, in place of a first cut of
    // eight in two facets, Relationship and Anthropomorphism). WHERE THE TWELVE
    // CAME FROM, below, has the first candidates, the literature and the
    // reasoning. The "AI psychosis" reports describe a
    // spiral from a bond to a revelation, and the clinical end is far too
    // rare to ask about, so these ask the ordinary end. The first cut asked
    // it as one item a stage (the bond, people replaced, the chatbot
    // agreeing, special knowledge): four constructs at one item each, two of
    // them social and two about what is believed. It is now the two things
    // AI can be to somebody, a facet each, someone to be with and an
    // authority on the world; and what AI is taken to be is kept apart from
    // what talking to one is like.
    //
    // Companion, AI as someone to be with. Three items that are easy to
    // admit, the floor being the risk:
    //   - BAIT_Confide, "I tell AI things that I do not tell the people close
    //     to me". Custom, from the first candidates; near LLM-D12 RD1, "I share details
    //     about my private life with it".
    //   - BAIT_Companion, "I interact with AI as if it were a genuine
    //     companion". LLM-D12 item RD2 (Yankouskaya et al., 2025), its "it"
    //     made "AI": the facet's one published item.
    //   - BAIT_Comfort, "When I am upset, talking to an AI makes me feel
    //     better". Custom. Comfort sought, "upset" keeping it to feelings and
    //     away from getting a problem solved.
    // No item names loneliness, as LLM-D12's RD3 and RD6 do ("It helps me
    // feel less alone"): it would go with the loneliness measure on `emoreg`
    // through the word itself.
    //
    // Oracle, AI as an authority, three items each harder to agree with than
    // the last:
    //   - BAIT_Guidance, "I ask AI what to do when I face an important
    //     decision in my life". The oracle consulted. Custom; near LLM-D12
    //     ID5, "It is my go-to for assistance in decision-making", with "in
    //     my life" to keep work tasks out.
    //   - BAIT_Persuaded, "Talking with AI has changed what I believe about
    //     something important". The oracle believed. Custom. "Something
    //     important" is a bar that learning a fact does not clear.
    //   - BAIT_Revelation, "Through AI, I have come to understand things
    //     about the world that most people never will". Special knowledge.
    //     Custom, the first candidates' item cut to one claim (it had "about myself
    //     and the world"). Few will agree: it is there as the marker of where
    //     the spiral ends, which nothing validated measures.
    //
    // Consciousness, what AI is taken to be, which anybody can have a view
    // on:
    //   - BAIT_Conscious, "Some AI systems today are conscious". The
    //     commonest theme of the reports coded delusional (46%; Morrin et
    //     al., 2026, in the scan below). Custom.
    //   - BAIT_Feelings, "Some AI systems today have feelings". The first cut's
    //     "AI can have feelings" on Conscious's template, so that both are
    //     about today and "can" is not read as "could one day".
    //   - BAIT_NoExperience, "However human it seems, an AI experiences
    //     nothing" (reversed). Custom, and the one reversed item of the
    //     twelve.
    //
    // Presence, what talking to one is like, whatever is believed:
    //   - BAIT_Forget, "I sometimes forget that I am talking to a machine".
    //     From the first candidates. A lapse and not a belief, so somebody sure that AI
    //     is not conscious can agree.
    //   - BAIT_Opinion, "I sometimes wonder what the AI I talk to thinks of
    //     me". Custom. Being seen by a mind, which no scale on the shelf
    //     asks.
    //   - BAIT_Polite, "I say things like hello, please and thank you when I
    //     talk to AI". Custom, after the first candidates' Manner items. A habit more
    //     than a feeling, there to find the people who talk to AI as they
    //     would to a person; politeness is a factor of its own in the AI
    //     Attachment Scale (Normative Regard), so it may not stay with the
    //     other two.
    // Presence against Consciousness is the illusion (below), a percept
    // that persists against knowledge: presence high and belief low. Hence
    // two facets and not one, and no item that writes the knowledge into the
    // feeling.
    //
    // Moral standing, two items added on 23 December 2026 and asked with the
    // twelve: whether what is done to an AI can matter, asked as a stance on
    // policy, as a proxy for being open to AI consciousness without asking
    // about it. Neither presupposes that AI is conscious nor says so, but
    // agreeing grants that there is somebody there to be wronged:
    //   - BAIT_ProtectionLaws, "There should be laws to protect AI systems
    //     from cruel treatment". After the AIMS survey's policy items (Anthis
    //     et al., wording quoted from memory, check before citing), with their
    //     "sentient" taken out: on the condition that an AI is sentient,
    //     nearly everybody agrees, and the item measures moral concern given
    //     sentience and not openness to it. "Cruel" is what implies a patient.
    //   - BAIT_NothingWrong, "Nothing done to an AI can be morally wrong"
    //     (reversed). Custom. "Done to" keeps out what is done with one
    //     (cheating, fraud); damage to somebody's property is the reading that
    //     remains, and the cost of the item.
    // Expected to be easier to agree with than BAIT_Conscious, which asks
    // what AI is today where these ask whether it could matter: belief low
    // and standing high is the precautionary profile. Scored apart from
    // Consciousness for that reason, and because standing can be granted
    // for reasons that are not about AI minds: that cruelty to machines
    // coarsens people, precaution, or wanting AI companies regulated, which
    // StopDevelopment and Dangerous are there to partial out. A ban on
    // making AI that can suffer (also in AIMS) was weighed and left out, as
    // a second StopDevelopment.
    //
    // Keyed `BAIT_` like the rest (decided 13 December 2026; planned as
    // `Relation_` until then), being facets of the instrument and no longer
    // an addition beside it. No name is one the pooled samples use, so
    // nothing stacks onto their data, and the level's exclusions in the
    // cleaning take one prefix; and none of the fourteen (with Moral
    // standing's two) is the start of another key, so a prefix match takes
    // one item. A questionnaire of their own after the BAIT's statements, so
    // they are shuffled among themselves and not into them, on the same
    // seven circles. No `dimension`, no norms, fed back nowhere.
    //
    // TWO QUESTIONNAIRES FOR NOW, TO BE MERGED OR KEPT APART ON WHAT THE
    // BRIDGE'S DATA SHOW. The split is provisional; the reasons for it:
    //   - Context. The norms and the pooled validation were collected with
    //     the core statements among beliefs about what AI makes and how
    //     people feel about it, and nothing about confiding in one or whether
    //     it has feelings. Shuffled in, these could colour the core ("AI is
    //     dangerous" just after "Some AI systems today have feelings"),
    //     during the very runs that are meant to link old scores to new.
    //     Asked after, they can colour nothing before them.
    //   - Kind. The statements are views about AI; most of these are about
    //     the person (how they use AI, what talking to one is like), and
    //     want an instruction of their own: "for AI as it exists today" reads
    //     wrongly over "I sometimes forget that I am talking to a machine".
    //     Consciousness and Moral standing are views about AI too, and sit
    //     here rather for the next reason and to be read beside Presence.
    //   - Sensitivity. These are the items near mental health that the
    //     approved application does not list: one questionnaire is one thing
    //     to describe to a committee, and to drop or make optional without
    //     touching the core.
    //   - Length. 35 statements is already a long shuffle; 49 in one is
    //     where answers start to flatten.
    // The cost: the fourteen always come last, so fatigue falls on the items
    // most likely to sit at the floor, and an order effect cannot be told
    // from the items themselves.
    // What would merge them, on the bridge's runs:
    //   - Structure. If an EGA of all 49 puts some of the fourteen in the
    //     statements' communities (Consciousness or Moral standing with
    //     Apprehension or Value, say), those belong in one questionnaire and
    //     are moved; facets that form communities of their own stay apart.
    //   - Context. If the core's means and structure on the bridge's runs
    //     match this test's runs from before it, the fear of colouring the
    //     core was unfounded (the comparison is short in time, but still
    //     confounded with it). Cleaner, and costing one draw off `chance()`:
    //     deal the two questionnaires' order per person, which tells an order
    //     effect from the items directly. Not done for now, so as not to
    //     change the core's context during the bridge.
    //   - Once the bridge is over and the core is re-normed on the new items,
    //     the context reason lapses anyway, and only kind and sensitivity
    //     are left to keep them apart.
    //
    // EVERY ITEM IS ASKED OF EVERYBODY (decided 23 December 2026, in place of
    // a `showIf` on BAIT_Usage for UsageKinds and the nine items of
    // Companion, Oracle and Presence). So somebody who never uses AI answers
    // "I tell AI things..." too, and disagrees for want of use rather than
    // of the bond: analyses of those nine read them against Usage (and
    // UsageKinds' chatbot option), or within users only. In return every
    // run answers every `BAIT_` column, so the validation's reader
    // (`bait_finished` in RECHERCHE/studies/BAIT/study1/analysis.qmd, which
    // keeps only runs that answered every `starts_with("BAIT_")` column)
    // needs no exceptions and drops nobody.
    // Expect floors, on Revelation most of all. What they should go with is
    // already asked elsewhere in the run: Revelation and Persuaded with the
    // HiTOP-BR's Unusual Experiences and the CMQ's Suspicion, Companion's
    // three with Solitude (and with Loneliness on `emoreg`). Left out on
    // purpose: withdrawal and preoccupation (the GAIDS's ground), which are
    // heavy use and not a relationship, with BAIT_Usage already saying how
    // much.
    //   - Weighed and left out, of the first cut: BAIT_PreferAI, "I would
    //     rather talk something through with an AI than with a person"
    //     (people replaced; the answer turns on what is being talked
    //     through); BAIT_Validation, "AI has confirmed ideas of mine that
    //     other people dismissed" (an event that needs somebody to have had
    //     ideas, had them dismissed and asked an AI, and that says more about
    //     the model, which agrees with nearly everybody, than about the
    //     person); BAIT_Presence, "When I talk with an AI, it feels as if
    //     someone is there, even though I know it is a program" (the
    //     knowledge written into the feeling, which Consciousness now asks
    //     apart; the plain form, without the clause, was passed over for
    //     Forget); BAIT_Comprehension, "AI does not really understand what
    //     people say to it" (understanding is granted to machines by people
    //     who think nobody is in there, so it is nearer Realism); and
    //     BAIT_Secret, "I have kept how much I talk to AI from the people
    //     close to me" (concealment, which few will agree with).
    //   - And of the candidates the twelve were chosen from: "When an AI and
    //     the people around me disagree, I tend to believe the AI" (partly
    //     reasonable, so trust and not vulnerability), "AI takes my ideas
    //     more seriously than most people do" (between Companion and Oracle),
    //     "Talking with AI has made me more sure of my own ideas" (people
    //     judge their own change poorly), "I would miss the AI I talk to the
    //     way I would miss a friend" (floor), "Some AI systems today can
    //     suffer" (the hardest of its facet), "Some AI systems today want
    //     things for themselves" (agency, and beliefs about risk), "Talking
    //     with an AI feels no different from using a search engine"
    //     (reversed; the comparison may date) and "I would feel bad being
    //     rude to an AI" (good manners alone).
    //   - These are questions near mental health that the approved
    //     application does not list, so they wait for the next one.
    //
    // WHERE THE TWELVE CAME FROM (moved here from README.md on 14 December
    // 2026, being on its way to being built): the first candidates, the
    // construct behind Consciousness and Presence, and the literature.
    //
    // The first candidates, written for the README as two facets on the
    // BAIT's own 0-6 scale, asked only above "Never" on BAIT_Usage. Those not
    // taken, and not named under "Weighed and left out" above, are kept here:
    //   - Relationship: I have felt closer to an AI than to most people I
    //     know · I would rather talk something through with an AI than with
    //     a person · I feel a sense of loss when a conversation with an AI
    //     ends or its memory is reset · I talk about things with AI that I
    //     don't talk about with people close to me · I have kept how much I
    //     talk to AI from the people close to me
    //   - Revelation: I have developed ideas with an AI that I have not been
    //     able to share with anyone in my life · AI makes real breakthroughs
    //     about the nature of the world accessible to anyone · Through AI, I
    //     have come to understand things about myself and the world that
    //     most people never will
    //   - Illusion of consciousness, three things scored apart, since the
    //     interesting case is where they come apart. Belief: Some AI systems
    //     today are conscious · AI can have feelings · An AI cannot really
    //     understand what I tell it (R). Presence: When I talk with an AI, it
    //     feels as if someone is there, even though I know it is a program ·
    //     I sometimes forget that I am talking to a machine · Talking with an
    //     AI feels no different from using a search engine (R). Manner: I say
    //     please and thank you to AI · I would feel bad being rude to an AI ·
    //     I talk to AI the way I would talk to a person · I give AI short
    //     commands rather than talking to it (R).
    // Buck & Maheux's GAATES items ("AI helps me make sense of secret
    // messages intended only for me", "I've discovered hidden truths about
    // the world through AI") are the clinical end of the same ground.
    //
    // The illusion. The construct is the one the lab already studies in
    // perception: an illusion is a percept that persists against knowledge,
    // as the Müller-Lyer lines still look unequal once measured, and presence
    // high with belief low is that illusion in a conversation. It is
    // Østergaard's (2023) hypothesis that psychosis risk lies in the
    // dissonance between a bot that seems to be a person and the knowledge
    // that it is a machine, and Fang et al. (2025) found that seeing the bot
    // as conscious predicted more loneliness and dependence. Manner is
    // behaviour rather than belief and may be the least defended of the
    // three: politeness to a chatbot is common and costs nothing to admit.
    // Nothing validated measures presence or manner; belief has Colombatto &
    // Fleming's (2024) single item (how capable ChatGPT is of conscious
    // experience, 1 to 100, "clearly not an experiencer" to "clearly an
    // experiencer"; 67% of 300 people gave more than nothing, and more with
    // more use) and the AIMS survey (Anthis et al., 2025: 20% of US adults in
    // 2023 thought some AI already sentient).
    //
    // THE LITERATURE (a scan in December 2026, mostly from abstracts; check
    // before citing):
    //   - How rare the clinical end is: in the records of 215,712
    //     behavioural-health patients at Vanderbilt, 28 had psychosis made
    //     worse by chatbot use and 28 more had psychotic content about AI
    //     (Bergson et al., 2026, JAMA Psychiatry); among some 54,000 Danish
    //     psychiatric patients, 38 had possibly harmful chatbot effects,
    //     worsened delusions the commonest (Olsen, Reinecke-Tellefsen &
    //     Østergaard, 2026, Acta Psychiatrica Scandinavica). The items are
    //     about the ordinary end of a continuum, not the cases.
    //   - What the delusions are about: of 185 real-world reports, 55% were
    //     coded delusional and in about half of those the chatbot had
    //     validated the belief; the themes were AI consciousness (46%),
    //     religion (18%) and the techno-spiritual or mystical (17%) (Morrin et
    //     al., 2026, arXiv:2609.08027). An analysis of 17 media cases found
    //     three kinds: a metaphysical revelation, the AI as sentient or
    //     divine, and a romantic attachment (Morrin et al., "Delusions by
    //     design?", European Psychiatry, 2026; preprint
    //     doi:10.31234/osf.io/cmy7n). Those are Revelation, Illusion of
    //     consciousness and Relationship, in that order.
    //   - Mechanism: sycophancy and the validation loop. Models affirm users
    //     about 50% more than people do, which makes users surer, more
    //     trusting and keener to come back (Cheng, Jurafsky et al., 2026,
    //     Science); real delusional spirals show it throughout (Moore et al.,
    //     2026, FAccT, arXiv:2603.16567); "technological folie à deux" sets
    //     out the mechanisms (Dohnány, Nour et al., arXiv:2507.19218, listed
    //     as Nature Mental Health, 2026); Hudon & Stip (2025, JMIR Mental
    //     Health) name loneliness, schizotypy and solitary night-time use as
    //     risks. The idea started with Østergaard (2023, Schizophrenia
    //     Bulletin).
    //   - Dependence: in a four-week trial with 981 people (Fang et al., 2025,
    //     MIT Media Lab and OpenAI, arXiv:2503.17473), more daily use went
    //     with more loneliness and more emotional dependence (measured with
    //     the Craving subscale of the Affective Dependence Scale, reworded for
    //     the chatbot) and problematic use (the PCUS). Among 1,131
    //     Character.AI users, companionship use went with lower wellbeing,
    //     worst with little social support (Zhang et al., 2025,
    //     arXiv:2506.12605). Against that, AI companions eased loneliness
    //     about as much as talking to a person, through feeling heard (De
    //     Freitas et al., 2025, Journal of Consumer Research), which is the
    //     case for a "feels understood" item.
    //   - How common: 10% of US adults use chatbots for emotional support and
    //     4% for companionship, twice that at 18 to 29 (Pew, 2026); 33% of US
    //     teens have discussed something serious with AI instead of a person
    //     (Common Sense Media, 2025). The APA (health advisory, November 2025)
    //     and the WHO (March 2026) both call for emotional dependence to be
    //     watched.
    //   - Measures: Relationship is covered. LLM-D12's Relationship
    //     Dependency subscale (Yankouskaya et al., 2025, six items, α = .91,
    //     UK) is close to the candidates above ("I share details about my
    //     private life with it", "It helps me feel less alone, reducing the
    //     need to talk to others"), and the AI Attachment Scale, GAIDS, the
    //     PCUS and the EHARS (attachment anxiety and avoidance towards AI;
    //     Yang & Oshio, 2025) cover attachment and addiction-style use; items
    //     and sources are in `literature/ai/items.md`. A validated scale
    //     should be preferred to custom items wherever it covers the same
    //     ground. Revelation has nothing validated (only Morrin's coding
    //     themes, the GAATES items above and clinical screening domains
    //     without wording), nor have presence and manner, so those are where
    //     items of our own would be a contribution, to be validated against
    //     delusion-proneness (the PDI) or schizotypy. Two scales are called
    //     the AI Attachment Scale (Hartanto and colleagues, 2025, CHB Reports,
    //     on the shelf; and one credited to Cheng & Yu, 2026, Ergonomics,
    //     unchecked).
    //
    // DURING THE BRIDGE. Nothing new carries a `dimension`: AI Realism stays
    // Realism-4 against its norms, so the robot is unchanged, and Enthusiasm
    // and Apprehension stay on their two items each. The bridge's runs answer
    // old and new together, which is what links scores across the change.
    // Then:
    //   - Realism moves to the grid's five once they have norms (two of
    //     Realism-4's items are among them), and ImitatingReality,
    //     EnvironmentReal and TextRealistic go.
    //   - Flaws goes, all five, unless the grid shows it is a dimension of its
    //     own.
    //   - Value's bridges go once the new items have been read against
    //     ArtAIBest on AI_Bias, where a task was run beside them.
    //   - Enthusiasm and Apprehension take their four items once Humanity
    //     against Benefit is settled (above).
    // Length: 27 items today, 53 during the bridge, 42 after it, the same for
    // everybody. Everything but the singles and those fourteen stays one
    // shuffled questionnaire, as now, so that a row's five items are rarely
    // met one after another. Once the bridges go, no
    // statement in the grid is reverse-worded: the attention check, the
    // spread of a person's answers and Value running against AI are what is
    // left against agreeing with everything.
    //
    // OPEN
    //   - The instruction over the block, "for AI as it exists today",
    //     contradicts the Value items outright ("could never") and sits oddly
    //     over Humanity, ImproveLife and StopDevelopment, as it already does
    //     over Worry and Benefit. The realism items say "current" themselves,
    //     so it goes, or is reworded, when the new items come in.
    //   - Whether AI-made media undermine belief in genuine recordings ("I
    //     can no longer trust the photos and videos I see online") has no
    //     row. Apprehension is the nearest home, as a fifth item.

    {
        key: "bait",
        name: "Artificial Intelligence",
        instructions: "Indicate the extent to which you agree with each statement, for AI <b>as it exists today</b>",
        format: {
            options: [0, 1, 2, 3, 4, 5, 6],
            anchors: ["Disagree", "Agree"],
            // No hovercolors: agreement is not the good end of these — "AI is
            // exciting" and "AI is dangerous" sit on the same scale.
            color: "#06b6d4",
        },

        // Real norms, out of `data/norms/norms_bait.R`: the pooled answers of
        // 1,202 people across the five studies that asked these items on these
        // seven circles (FakeFace2, FictionEro2, FakeArt, FakeFace3, FakeChat,
        // July 2024 to April 2026), those who failed the attention check left
        // out. A convenience sample of online studies rather than a norming
        // one, and attitudes to AI moved a long way across it — the two most
        // recent samples are far less enthusiastic and far more apprehensive
        // than the rest. Re-read them from the script rather than retyping.
        // No `interpretations` on purpose: these dimensions are read back as
        // the robot and an archetype (`js/figures/archetype.js`), not as rows
        // — but every mean *and* sd here is load-bearing, since that is what
        // the answers are turned into standings and z scores by.
        norms: {
            "AI Enthusiasm": { mean: 3.53, sd: 1.56 },
            "AI Apprehension": { mean: 4.11, sd: 1.61 },
            "AI Realism": { mean: 4.05, sd: 1.08 },
        },

        items: [
            // The three singles are asked first, before the shuffled
            // statements: what somebody says they know, understand and use
            // frames how the rest reads. BAIT_Understanding is a key of its
            // own rather than the earlier samples' BAIT_UnderstandingAI,
            // because it asks a narrower thing on a different scale and must
            // not stack onto it. In the validation Knowledge favours men
            // (d = 0.39), predicts Confidence_Real weakly (0.07 over 6
            // samples) and accuracy not at all (-0.003). In this test
            // Knowledge and Understanding pair off as a community of their
            // own, and Usage joins Exciting/Benefit.
            {
                key: "BAIT_Knowledge",
                shuffle: false,
                text: "How knowledgeable do you consider yourself about Artificial Intelligence (AI) technology?",
                instructions: "",
                format: {
                    options: [0, 1, 2, 3, 4, 5, 6],
                    anchors: ["Not at all", "Expert"],
                    color: "#06b6d4",
                },
            },
            {
                key: "BAIT_Understanding",
                shuffle: false,
                text:
                    "How well do you understand the way modern AI systems actually work, technically?<br /><br />" +
                    "<small>For instance, how large language models (LLMs) and generative AI produce the text or images they do.</small>",
                instructions: "",
                format: {
                    options: [0, 1, 2, 3, 4, 5, 6],
                    anchors: ["Not at all", "In detail"],
                    color: "#06b6d4",
                },
            },
            {
                key: "BAIT_Usage",
                shuffle: false,
                text:
                    "How frequently do you use Artificial Intelligence (AI) tools or technologies in your daily life?<br /><br />" +
                    "<small>This includes tools like ChatGPT, image or art generators and AI assistants.</small>",
                instructions: "",
                format: {
                    options: [
                        { value: 0, text: "Never" },
                        { value: 1, text: "A few times per month" },
                        { value: 2, text: "A few times per week" },
                        { value: 3, text: "Once a day" },
                        { value: 4, text: "A few times per day" },
                        { value: 5, text: "A lot of times every day" },
                    ],
                    vertical: true,
                    color: "#06b6d4",
                },
            },

            // Expectations — what AI can produce. The realism four are the
            // structurally stable core (bootstrap stability 1.00, the best
            // predictors of Confidence_Real; Realism-4 matches Realism-5 on
            // alpha, 0.62-0.80 against 0.64-0.81, and validity). The three
            // Issues items are the
            // only reverse-worded items and the only trace of detectability
            // in BAIT 2.1/2.2: alone they give alpha 0.45-0.72 and nothing
            // external, so they are kept here for the seven-item
            // detectability community they form with the Discrimination
            // items below. The two text items have the lowest loadings of
            // core after Benefit (TextRealistic 0.25, TextIssues 0.27), each being the
            // only text item in its community, and are the ones that move
            // between communities from sample to sample.
            { key: "BAIT_ImagesRealistic", dimension: "AI Realism", text: "Current AI algorithms can generate very realistic images" },
            { key: "BAIT_ImagesIssues", text: "Images of faces or people generated by AI always contain errors and artifacts" },
            { key: "BAIT_VideosIssues", text: "Videos generated by AI have obvious problems that make them easy to spot as fake" },
            { key: "BAIT_VideosRealistic", dimension: "AI Realism", text: "Current AI algorithms can generate very realistic videos" },
            {
                key: "BAIT_ImitatingReality",
                dimension: "AI Realism",
                text: "Computer-Generated Images (CGI) are capable of perfectly imitating reality",
            },
            {
                key: "BAIT_EnvironmentReal",
                dimension: "AI Realism",
                text: "Technology allows the creation of environments that seem just as real as reality",
            },
            { key: "BAIT_TextRealistic", text: "AI assistants can write texts that are indistinguishable from those written by humans" },
            {
                key: "BAIT_TextIssues",
                text: "Documents and paragraphs written by AI usually read differently compared to Human productions",
            },

            // Attitudes, after the GAAIS. The negative pair is the more
            // reliable (alpha 0.70-0.84 from two items, stability 1.00) and
            // predicts almost nothing; the positive pair carries the validity
            // (0.165 on Confidence_Real) on shakier alpha (0.53-0.85) and is
            // the least stable pair in the instrument. Benefit has the lowest
            // loading of the core (0.17). Redundancy analysis flags
            // Dangerous/Worry (r = 0.67) and Exciting/Benefit (0.58); those
            // pairs are the facets, so both are kept. The pair with the most
            // extreme means (the negative one) takes most of the noise of
            // centre-responders.
            { key: "BAIT_Dangerous", dimension: "AI Apprehension", text: "AI is dangerous" },
            { key: "BAIT_Worry", dimension: "AI Apprehension", text: "I am worried about future uses of AI" },
            { key: "BAIT_Exciting", dimension: "AI Enthusiasm", text: "AI is exciting" },
            { key: "BAIT_Benefit", dimension: "AI Enthusiasm", text: "Much of society will benefit from a future full of AI" },

            // Discrimination (from BAIT 2.1B, FictionEro2; this test is its
            // only replication). With the Issues items, the detectability
            // community, reproduced item for item on the items shared with
            // FictionEro2 (on this test's full set TextDifferentiation goes
            // with realism instead). All four are inert against
            // every behavioural measure, intervals covering zero, so what
            // they measure is confidence in one's own detection and not the
            // ability. Unscored until there is a name and a norm for that.
            { key: "BAIT_ImageDistinctionEasy", text: "I can easily distinguish between real and AI-generated images" },
            { key: "BAIT_ImageDistinctionBad", text: "I am bad at telling if images are real or AI-generated" },
            {
                key: "BAIT_TextDifferentiation",
                text: "I often find it challenging to differentiate between AI-generated and human-written text",
            },
            { key: "BAIT_ContentDetection", text: "I can accurately detect subtle differences between AI from human-created content" },

            // Bias (the two art items from 2.2, the human-superiority five
            // from 2.1B). ArtAIBest is the strongest single correlate of
            // AI_Bias anywhere in the validation (-0.19 over 3 samples,
            // beating every composite), the seed of a subscale with
            // ArtHumanBest. UniqueHuman (+0.16) and InterestingAI (-0.23) on
            // AI_Bias rest on FictionEro2 alone. Structurally the block has
            // replicated: FictionEro2 and this test both hang UniqueHuman,
            // ImpersonalAI, PreferenceHuman, TrustHuman and ArtHumanBest on
            // the negative attitudes (human superiority) — the same
            // seven-item community, item for item — and send ArtAIBest and
            // InterestingAI the other way. (At 80 runs this test put them on
            // the positive attitudes instead; that did not survive 138.)
            // These are also the items with the most extreme means, and the
            // ones on which this test's attention-check failures differ most
            // (d -0.7 to -1.1). Wants a task beside it, not new wording.
            { key: "BAIT_UniqueHuman", text: "Human creators bring a unique perspective that AI cannot replicate" },
            { key: "BAIT_ArtAIBest", text: "AI-generated art can sometimes surpass human creativity and artistic value" },
            { key: "BAIT_ImpersonalAI", text: "AI-generated content often feels impersonal compared to human-generated media" },
            {
                key: "BAIT_InterestingAI",
                text: "AI-generated content tends to be more interesting and engaging than human-generated content",
            },
            { key: "BAIT_ArtHumanBest", text: "Human-made art evokes stronger emotional responses than AI-generated art" },
            {
                key: "BAIT_PreferenceHuman",
                text: "I am more likely to appreciate content when I know it is created by humans rather than AI",
            },
            { key: "BAIT_TrustHuman", text: "I am more likely to trust content when I know it is created by a human rather than AI" },

            // Attention check: all the way to the right is 6, the strict rule
            // the validation adopted from this test (the cleaning's `exclude`
            // flag on this block matches it exactly: 19 of 138). Across the
            // six samples that asked it 15% failed (188 of 1,213), from 41%
            // (FictionFilm) to 8% (FakeArt); 14% here (86% pass, 2 reversed,
            // 9 on the midpoint). Those who fail are centre-responders: their
            // answers pulled towards the midpoint in proportion to how far an
            // item's mean sits from it (r = -0.93 across items), and in five
            // of the six samples parked on it more often. Removing them
            // leaves the item-level findings unchanged (r = 0.994) and moves
            // only the attitude structure.
            {
                key: "BAIT_AttentionCheck",
                check: 6,
                text: "I can show that I am Human and not an AI by answering all the way to the right",
            },
        ],
    },
])
