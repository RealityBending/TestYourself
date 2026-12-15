/* ==========================================================================
   content/block_lovecraftian.js — a level on the unknown, in Lovecraft's
   dress (December 2026), a first version being tried out. ASKED BY NO
   BATTERY: it is on `all`'s timeline as a level of its own (`Lovecraftian`,
   "The Unknown"), so that it has a place, a key and a name, and in ASIDE in
   content/timeline.js, so a run meets it only through a link naming it,
   `?start=lovecraftian`, the Hyborian Age's way. It is in no ethics
   application. The idea is **The unknown** and **Beyond Madness** in
   README.md, which still holds the longer plan.
   ==========================================================================


   THE LEVEL

   What somebody does with not knowing: a briefing and sixteen items, closing
   on a witness's drawing of the role somebody would play ("In a tale of
   cosmic horror, you would be…", js/figures/lovecraftian.js). Three
   dimensions decide the role and are the stats on the notes beside the
   drawing; a fourth is asked and shown nowhere.

     Hunger to Know      not resting without the answer. Deprivation
                         Sensitivity, 5DCR (Kashdan et al., 2020), 4 items.
     Need for Certainty  knowing where you stand before a step. Intolerance
                         of uncertainty, IUS-4 (Valencia et al., 2025), 4
                         items. Never worded as anxiety.
     Taste for the Dark  fascination with the horrible. Morbid curiosity,
                         Paranormal Danger subscale (Scrivner, 2021), 6 items.
     (Anxious Checking)  2 items of the CSS-12 (McElroy et al., 2019), about
                         health: whether the Scholar's corner means what its
                         card says.

   The first two sound alike, so what each says on hover has to part them:
   chasing an answer against wanting to know where you stand. "Madness" and
   "sanity" are never said on screen: a card saying you would go mad is a
   verdict.

   THREE QUESTIONNAIRES, since the four instruments are on three scales and a
   questionnaire is one scale: `hunger` (the 5DCR's four), `checking` (the
   CSS-12's two) and `dread` (the IUS-4 and the Paranormal Danger six, which
   share a six-point agreement scale and are dealt in among one another, so
   that six statements about the occult do not arrive in a row saying what
   they measure). In that order: the checking follows the questions that will
   not let somebody rest, and the level does not end on health.

   WORDINGS, read on 15 December 2026 at the sources named beside each
   questionnaire below (the authors' preprint, the open-access article, the
   author's own scale sheet, the accepted manuscript); none of the four
   papers is on the shelf, and the 5DCR's journal version was not the one
   read. Verbatim but for the full stops, which an item does not carry.

   NO NORMS, on purpose, like the Hyborian Age's: nothing here is a standing
   and no section grows a row. What the role is read against is one cut a
   dimension (CUTS in the figure file), meant to be the instrument's
   published sample mean, and drawn nowhere on the page:
     Hunger to Know      4.73 of 1-7: the 5DCR preprint's two samples
                         pooled, US adults on MTurk (M = 4.54, SD = 1.31,
                         n = 483; M = 4.93, SD = 1.21, n = 460).
     Taste for the Dark  3.18 of 1-6: Scrivner's Study 1 (SD = 1.34,
                         n = 376, US MTurk adults and students).
     Need for Certainty  THE MIDDLE OF THE SCALE, 3.5, AND NOT A MEAN. The
                         only figures the IUS-4's paper gives are item means
                         in a sample of adults in Mexico seeking
                         psychological help, answering in Spanish (4.05,
                         4.30, 4.46, 4.03; 4.21 across the four), which
                         would put most people anywhere else on the low
                         side. It wants a general sample's mean, or the
                         app's own once there are runs.

   `profile: false` throughout, since the whole-run web is where somebody
   stands against others and none of this is that. No attention check: three
   minutes is too short a level to seed one in.

   OPEN: the level's name and key (`Lovecraftian` and "The Unknown" are a
   first choice; `Unknown` as a key would sit beside `source = "Unknown"` in
   the data); the checking items ask about health, as the psychiatric list
   on Mood & Health does, which an application for this level has to say;
   whether six items on ghosts and the occult are the dark a card about
   cosmic horror means.


   THE ROLES

   Eight, one a corner of the three dimensions. Archetypes, never a
   character's name, and not the role-playing game's "Keeper" or
   "Investigator". Each is drawn as its source has it, not balanced by
   gender for its own sake.

     Know    Certain Dark    Role
     strong  low     high    The Cultist          drawn to the dark itself,
                                                  and joins it gladly
     strong  low     low     The Dreamer          goes far, and is at home
                                                  there
     strong  high    high    The Scholar          reads the forbidden book
                                                  to its last page, and pays
                                                  for every one
     strong  high    low     The Detective        chases the answer to get
                                                  the question closed
     weak    low     high    The Artist           lives beside the dark and
                                                  makes something of it
     weak    low     low     The Sailor           met it by accident, stayed
                                                  steady, never went looking
     weak    high    high    The Teller of Tales  loves the horrible story,
                                                  from a safe distance
     weak    high    low     The Warden           locks the door, which the
                                                  stories call wise


   PICTURES — the prompts for the cards are in
   assets/lovecraftian/source/prompts.md, and cut.py beside it writes the
   cards, assets/lovecraftian/<role>.jpg: all eight, each a hurried charcoal
   drawing on a loose page, as if by somebody who saw it.
   ========================================================================== */

// The level's colour: the green of a sea at night, the figure's own.
const UNKNOWN_COLOUR = "#6fa89a"

defineBlock("lovecraftian", [
    {
        type: "briefing",
        key: "Briefing_Lovecraftian",
        text:
            "<h2>What lies beyond the lamplight.</h2>" +
            "<p>The next questions are about what you do with not knowing: the problems that will not let you rest, how sure " +
            "you like to be of what is coming and the pull of things that are strange and dark. There is no right answer. At the " +
            "end you will find out who you would be in a tale of cosmic horror.</p>",
    },

    // 5DCR, DEPRIVATION SENSITIVITY ========================================
    // Kashdan, Disabato, Goodman & McKnight (2020), the Five-Dimensional
    // Curiosity Scale Revised: its Deprivation Sensitivity subscale, items 5
    // to 8, whole and verbatim, under its own instruction (shortened to one
    // line) and on its own seven labels. Read in the authors' OSF preprint
    // (osf.io/pu8f3), its appendix. Scored as the mean of the four, as the
    // paper scores a subscale.
    {
        key: "hunger",
        name: "The Unknown",
        profile: false,
        instructions: "Please indicate the degree to which each statement accurately describes you",
        format: {
            options: [
                { value: 1, text: "Does not describe me at all" },
                { value: 2, text: "Barely describes me" },
                { value: 3, text: "Somewhat describes me" },
                { value: 4, text: "Neutral" },
                { value: 5, text: "Generally describes me" },
                { value: 6, text: "Mostly describes me" },
                { value: 7, text: "Completely describes me" },
            ],
            color: UNKNOWN_COLOUR,
        },
        items: [
            // 5DCR 5
            {
                key: "FiveDCR_Deprivation_1",
                dimension: "Hunger to Know",
                text: "Thinking about solutions to difficult conceptual problems can keep me awake at night",
            },
            // 5DCR 6
            {
                key: "FiveDCR_Deprivation_2",
                dimension: "Hunger to Know",
                text: "I can spend hours on a single problem because I just can't rest without knowing the answer",
            },
            // 5DCR 7
            {
                key: "FiveDCR_Deprivation_3",
                dimension: "Hunger to Know",
                text: "I feel frustrated if I can't figure out the solution to a problem, so I work even harder to solve it",
            },
            // 5DCR 8
            {
                key: "FiveDCR_Deprivation_4",
                dimension: "Hunger to Know",
                text: "I work relentlessly at problems that I feel must be solved",
            },
        ],
    },

    // CSS-12, TWO ITEMS ====================================================
    // McElroy, Kearney, Touhey, Evans, Cooke & Shevlin (2019), the short
    // Cyberchondria Severity Scale: one item of its Excessiveness factor
    // (CSS-12 item 1) and one of its Distress factor (item 9), verbatim, on
    // its five labels. Read in the accepted manuscript and its formatted
    // scale (discovery.ucl.ac.uk/id/eprint/10072919). A TWO-ITEM PROXY, on
    // the Mind & Heart pairs' pattern, and no validated form: the authors
    // advise against reading even their three-item subscales alone. Scored
    // as Anxious Checking, saved, and shown nowhere: it is there to say
    // whether the Scholar's corner (strong on all three) goes with reading
    // on, worse and worse. The scale's note on what a "perceived" condition
    // is stands under the one item that uses the word.
    {
        key: "checking",
        name: "The Unknown",
        profile: false,
        instructions: "Please indicate how each statement typically applies to you",
        format: {
            options: [
                { value: 1, text: "Never" },
                { value: 2, text: "Rarely" },
                { value: 3, text: "Sometimes" },
                { value: 4, text: "Often" },
                { value: 5, text: "Always" },
            ],
            columns: 5,
            color: UNKNOWN_COLOUR,
        },
        items: [
            // CSS-12 1 (Excessiveness)
            {
                key: "CSS_Excessiveness_1",
                dimension: "Anxious Checking",
                text: "If I notice an unexplained bodily sensation I will search for it on the internet",
            },
            // CSS-12 9 (Distress)
            {
                key: "CSS_Distress_1",
                dimension: "Anxious Checking",
                text:
                    "I feel more anxious or distressed after researching symptoms or perceived medical conditions online" +
                    "<small>That is: conditions you think you might have, rather than ones that have been diagnosed.</small>",
            },
        ],
    },

    // IUS-4 AND THE MCS'S PARANORMAL DANGER ================================
    // Two instruments on one scale, dealt in among one another.
    //
    // The IUS-4 (Valencia, De la Rosa-Gómez, Suzán-Montoya, Alvarez-López,
    // Pérez-Martínez & Hernández-Posadas, 2025, J. Rational-Emotive &
    // Cognitive-Behavior Therapy, 43, 61): items 4, 5, 8 and 12 of the
    // IUS-12, two of its Prospective factor and two of its Inhibitory, in
    // the English the paper prints (its Table 1). The scale was validated in
    // Spanish, on six points from Strongly disagree to Strongly agree, which
    // is the Mexican adaptation's format and not Carleton's five points of
    // "characteristic of me"; the paper names the two ends only and gives no
    // instruction, so the lead-in here is ours. Scored as Need for
    // Certainty, the mean of the four.
    //
    // The Morbid Curiosity Scale's Paranormal Danger subscale (Scrivner,
    // 2021, Personality and Individual Differences, 183, 111139): its six
    // items, MCS 4, 8, 12, 16, 20 and 24, verbatim from the paper's Table 1
    // and the author's own scale sheet (coltanscrivner.com). ADAPTED IN ITS
    // FORMAT: the sheet labels all six points (Strongly disagree, Disagree,
    // Somewhat disagree, Somewhat agree, Agree, Strongly agree) and here
    // only the ends are, as the IUS-4 has them, so that the two share one
    // row of circles. Scored as Taste for the Dark, the mean of the six.
    {
        key: "dread",
        name: "The Unknown",
        profile: false,
        instructions: "Please indicate how much you agree or disagree with each statement",
        format: {
            options: [1, 2, 3, 4, 5, 6],
            anchors: ["Strongly disagree", "Strongly agree"],
            color: UNKNOWN_COLOUR,
        },
        items: [
            // IUS-12 4 (Prospective)
            {
                key: "IUS_Prospective_1",
                dimension: "Need for Certainty",
                text: "A small, unforeseen event can spoil everything, even with the best of planning",
            },
            // IUS-12 5 (Prospective)
            {
                key: "IUS_Prospective_2",
                dimension: "Need for Certainty",
                text: "I always want to know what the future has in store for me",
            },
            // IUS-12 8 (Inhibitory)
            {
                key: "IUS_Inhibitory_1",
                dimension: "Need for Certainty",
                text: "Uncertainty keeps me from living a full life",
            },
            // IUS-12 12 (Inhibitory)
            {
                key: "IUS_Inhibitory_2",
                dimension: "Need for Certainty",
                text: "I must get away from all uncertain situations",
            },

            // MCS 4
            {
                key: "MCS_Paranormal_1",
                dimension: "Taste for the Dark",
                text: "I think the supernatural is an interesting topic",
            },
            // MCS 8
            {
                key: "MCS_Paranormal_2",
                dimension: "Taste for the Dark",
                text: "I would be interested in attending or watching a video of an exorcism",
            },
            // MCS 12
            {
                key: "MCS_Paranormal_3",
                dimension: "Taste for the Dark",
                text: "I find the Occult interesting",
            },
            // MCS 16
            {
                key: "MCS_Paranormal_4",
                dimension: "Taste for the Dark",
                text: "A documentary on Voodoo would interest me",
            },
            // MCS 20
            {
                key: "MCS_Paranormal_5",
                dimension: "Taste for the Dark",
                text: "I am curious how a Ouija board works",
            },
            // MCS 24
            {
                key: "MCS_Paranormal_6",
                dimension: "Taste for the Dark",
                text: "I think witchcraft would be an interesting topic to learn about",
            },
        ],
    },
])
