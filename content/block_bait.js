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
    //   media are judged real (Confidence_Real, r = 0.23, better than any of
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
    //     (see FOR THE NEXT VERSION, 2). The full GAAIS (2020, CHB Reports;
    //     20 items, 12 positive and 8 negative) is the most adapted AI
    //     attitude scale.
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
    //     Relationship with AI in README.md: LLM-D12 (Yankouskaya et al.,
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
    //      Consider adding audio modalities (music and/voice?).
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
    //   4. Keep detectability at full length and name it for what it is:
    //      confidence in one's own detection, not the ability.
    //   5. Score the attitude facets separately (done).
    //   6. Decide what the instrument is for. As a beliefs instrument it is
    //      in reasonable shape; to find people vulnerable to AI deception,
    //      no current item does that job, and it would want a real-or-AI
    //      task beside it (picture items scored through `correct:`).
    //   7. In this level or a new one, add an "AI-penalty" short task: we show some stimuli (faces, paintings, text)
    //      and tell participants that it is generated by AI or not, and measure
    //      their appraisal (attractiveness, beauty, quality, etc.). And we measure
    //      the difference when they are told it is AI-generated versus not.
    //   8. In another level (or the same as above?), measure the beliefs in AI by showing various stimuli and
    //      asking participants to judge whether they are AI-generated or not, and
    //      recording their confidence and accuracy.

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
            // (d = 0.39), predicts Confidence_Real weakly (0.10 over 3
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
            // reliable (alpha 0.70-0.88 from two items, stability 1.00) and
            // predicts almost nothing; the positive pair carries the validity
            // (0.18 on Confidence_Real) on shakier alpha (0.53-0.85) and is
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
