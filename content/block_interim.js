// The prize draw `emoreg` offers (reference 2026-3537-4402, its 7.6.1 and
// 9.5.3): a £50 voucher, entered by emailing the participant code to the two
// students the approved debrief names, never to the PI, who checks only that
// a code belongs to a finished core and so never sees an address beside one.
// The students work from the de-identified file, in which the code is a
// ledger number, so an email cannot be matched to anybody's answers.
// Offered first thing on the screen that ends the core, since most people stop
// there, and again at the end of the run (`draw` on that briefing, read by
// `drawPrize` in js/app.js), for whoever went on and needs their code again.
const PRIZE_DRAW = {
    projects: ["emoreg"],
    to: [
        { name: "Emily Squire", email: "ecs45@sussex.ac.uk" },
        { name: "Rowan Wood", email: "lw554@sussex.ac.uk" },
    ],
}

// The box itself, or nothing for a run of a project with no draw. The email
// is written for the person, their code in the subject and the body, so that
// nothing has to be copied by hand; the addresses are written out under it as
// well, for a device with no mail app to open. It opens in a new tab, so that
// a mail client in the browser does not take the run's own tab.
function prizeDraw(run) {
    if (PRIZE_DRAW.projects.indexOf(run.project) === -1) return null
    const subject = "Abyss prize draw: " + run.participant
    const body = "Hello,\n\nI would like to enter the prize draw. My participant code is " + run.participant + ".\n"
    const mail =
        "mailto:" +
        PRIZE_DRAW.to.map((person) => person.email).join(",") +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body)
    return (
        '<div class="draw">' +
        '<span class="draw__icon" aria-hidden="true">🎁</span>' +
        '<h2 class="draw__title">Win a £50 voucher</h2>' +
        '<p class="draw__text">To enter the prize draw, email your participant code to ' +
        PRIZE_DRAW.to.map((person) => person.name).join(" and ") +
        ". Your answers stay anonymous: your email is kept apart from them and deleted once the prize has been awarded.</p>" +
        '<p class="draw__code">Your participant code <b>' +
        run.participant +
        "</b></p>" +
        '<a class="btn draw__btn" href="' +
        mail +
        '" target="_blank" rel="noopener">Email your code ↗</a>' +
        '<p class="draw__to">or write to ' +
        PRIZE_DRAW.to.map((person) => "<i>" + person.email + "</i>").join(" and ") +
        "</p>" +
        "</div>"
    )
}

// The debrief, the study's own: `emoreg`'s as approved under 2026-3537-4402
// (ethics/emoreg/Debrief (1).docx, its comma splice made a semicolon), and
// `mint`'s, which every other timeline with an interim reads. Its links open
// in a new tab, so following one leaves the run where it is.
function debriefOf(run) {
    const support =
        "If anything here brought up something difficult, the " +
        '<a href="https://www.samaritans.org/" target="_blank" rel="noopener">Samaritans</a> ' +
        "(116 123, free, day or night) and " +
        '<a href="https://www.mind.org.uk/" target="_blank" rel="noopener">Mind</a> (0300 123 3393) are there ' +
        "to listen, and so are the University of Sussex's " +
        '<a href="https://student.sussex.ac.uk/wellbeing/" target="_blank" rel="noopener">health and ' +
        "wellbeing services</a> for its students."
    if (run.project === "emoreg")
        return (
            "<h2>About this study</h2>" +
            "<p>This study is investigating the relationship between lying behaviours, emotion regulation and " +
            "<b>interoception</b>. Interoception is how you sense and make sense of the signals from inside your body, " +
            "such as your heartbeat, your breathing or your stomach, which have been linked to emotion, self-awareness " +
            "and well-being. Lying behaviours were measured in categories of frequency, context, ability and " +
            "negativity, and will be analysed to see if these behaviours correlate to interoceptive awareness. Both " +
            "emotional regulation ability and strategy usage were measured; these will be analysed alongside the " +
            "questions surrounding mood to see if interoceptive ability affects the relationship between them.</p>" +
            "<p>The other questionnaires show how it relates to mood, health and views of AI. The results you were " +
            "shown describe your answers: none of them is a diagnosis.</p>" +
            "<p>Your answers are kept confidential and stored de-identified. For any question or concern, contact " +
            "Dr Dominique Makowski (<i>D.Makowski@sussex.ac.uk</i>), Emily Squire (<i>ecs45@sussex.ac.uk</i>) or " +
            "Rowan Wood (<i>lw554@sussex.ac.uk</i>). " +
            support +
            "</p>"
        )
    return (
        "<h2>About this study</h2>" +
        "<p>This study is validating a new questionnaire of <b>interoception</b>: how you sense and make " +
        "sense of the signals from inside your body, such as your heartbeat, your breathing or your stomach, " +
        "which have been linked to emotion, self-awareness and well-being. The other questionnaires show how it " +
        "relates to mood, health and views of AI, and the questions about your body were answered on circles " +
        "or on a slider, drawn at random, to find out whether the way a question is answered changes the " +
        "answer. The results you were shown describe your answers: none of them is a diagnosis.</p>" +
        "<p>Your answers are kept confidential and stored de-identified. For any question or concern, contact " +
        "Dr Dominique Makowski (<i>D.Makowski@sussex.ac.uk</i>) or Asel Tohlukov (<i>at775@sussex.ac.uk</i>). " +
        support +
        "</p>"
    )
}

// The client-side completion URL of the study on SONA (experiment 2102 on
// sussexpsychology.sona-systems.com, see data/collected/recruitment.md), cut
// after `survey_code=`. The participant's code goes on the end, and it is
// SONA's own survey code only when the study's link on SONA brings it, so
// that link has to say `?pid=%SURVEY_CODE%` beside `&source=SONA&project=mint`
// — without it the code is one the app made, and SONA grants nothing for it.
// Offered only to a run whose link says `?source=SONA` (any case), first thing
// on the screen that ends the core (`Briefing_Onward`), over the debrief and
// the choice to go on, and after it on the banner for as long as it is not
// pressed (`credit` on that briefing).
//
// **It is written encoded**, reversed and then base64, because its
// `credit_token` is what lets SONA grant the credit and this file is public.
// That is obfuscation, not secrecy (`answerKey`'s reasoning): the page has to
// be able to offer the link, so anybody reading the code can decode it, but
// the token stays out of a search of the repository and off a casual reading
// of the source, and nothing but a SONA survey code signed up to the study
// gets credit from it. To write a new one, call
// `btoa([...url].reverse().join(""))` in the console on the URL SONA gives.
const SONA_CREDIT =
    "PWVkb2NfeWV2cnVzJjRmNTY2NzQ1ZWU2MWU3YTk1YmI0OTJhODg5YjBmOTYzPW5la290X3RpZGVyYyYyMDEyPWRpX3RuZW1pcmVweGU/eHBzYS50aWRlcmNfeWR1dHNiZXcvbW9jLnNtZXRzeXMtYW5vcy55Z29sb2hjeXNweGVzc3VzLy86c3B0dGg="

// The credit link for one participant, decoded only when it is offered.
function sonaCredit(code) {
    return [...atob(SONA_CREDIT)].reverse().join("") + encodeURIComponent(code)
}

// How carefully somebody answered against other online surveys, asked after
// each "did you take the test seriously?" of those who said yes — here and in
// the closing (content/block_closing.js, loaded after this file, which reads
// it). It is there for a claim about the format: what share of those who took
// the test seriously say they took it more carefully than they take a survey.
// That is a perception, and a flattering one, being asked inside the test that
// has just handed back results, so it is reported as one and never as an
// effect of the format. Custom, and scored by nothing. Both directions are
// offered at equal strength, and none of the words says "genuine", "better" or
// "seriously", so that the question leads nowhere. The way out is for anybody
// with nothing to compare against, who would otherwise swell the middle.
const SURVEY_COMPARISON = {
    options: [
        { value: 1, text: "Much less carefully" },
        { value: 2, text: "Less carefully" },
        { value: 3, text: "About as carefully" },
        { value: 4, text: "More carefully" },
        { value: 5, text: "Much more carefully" },
        { value: 0, text: "I rarely take online surveys", small: true, custom: true },
    ],
    columns: 5,
    color: "#d9a441",
}

defineBlock("interim", [
    // THE INTERIM ==========================================================
    // The end of the main part of the study — the core, which the ethics
    // application asks of everybody — and the way into the rest, which it does
    // not. It is written on the timeline between the two forks as an
    // interlude (see content/timeline.js): it opens the place after the core,
    // whichever level the person then puts there, and it is none of that
    // level's, so nothing in it counts towards the level's ring, its
    // countdown or its quality control.
    //
    // Somebody who stops once the core is done has, by then, said how
    // seriously they took it and anything they wanted to say. These are the
    // two questions the closing asks at the very end, asked again here under
    // keys of their own, so that each stretch of the run has its own answer:
    // somebody tired by the last level may say so, and that should cast no
    // doubt on their core. Whoever says they answered as accurately as they
    // could is also asked how carefully, against other surveys (the closing's
    // too, under a key of its own, see content/block_closing.js).
    //
    // Then one screen for the rest: the debrief, the SONA credit for a run
    // that came from SONA, and the choice to go on or stop.
    //
    // Every other briefing is written to hold wherever the timeline puts it.
    // These say where in the run they fall, since that is what they are for.
    //
    // The thank-you is the one briefing that is a reward rather than a pause
    // (`celebrate`): the end of the part of the study that is asked of
    // everybody, and for most people the end of the study.
    {
        type: "briefing",
        key: "Briefing_Interim",
        celebrate: true,
        text:
            '<p class="briefing__cheer" aria-hidden="true">🥳</p>' +
            "<h2>Well done, you've completed the main part of the study!</h2>" +
            "<p>Before you go on, a few quick questions about how it went.</p>",
    },
    {
        key: "interim",
        name: "The main part",
        instructions: "",
        shuffle: false,
        format: {
            options: [
                { value: 1, text: "Yes - I answered as accurately as I could" },
                { value: 0, text: "No - I answered quite randomly" },
            ],
            columns: 1,
            color: "#d9a441",
        },

        items: [
            {
                key: "Interim_SurveyAccuracy",
                text: "Did you take the test seriously so far?<br /><small>(This won't impact your results, but will help us improve the test.)</small>",
            },
            {
                key: "Interim_SurveyComparison",
                text: "Compared with other online surveys you have taken, how carefully have you answered this test so far?",
                showIf: { key: "Interim_SurveyAccuracy", is: 1 },
                format: SURVEY_COMPARISON,
            },
            // As the closing's box: optional, scored by nothing, read back to
            // nobody, and warned over, since what is written may be published.
            {
                key: "Interim_Comments",
                text:
                    "Is there anything you would like to share so far? Any feedback or thoughts about the test, or about what it has told you, are very welcome." +
                    "<br /><small>Please note that whatever you write here may be made publicly available (for instance as part of the published data), " +
                    "so do not include anything that could identify you or anybody else unless you are happy for it to be public.</small>",
                format: {
                    input: "text",
                    multiline: true,
                    optional: true,
                    max: 3000,
                    placeholder: "What you liked, what confused you, what you would change, what you made of your results...",
                    color: "#d9a441",
                },
            },
        ],
    },
    // The debrief, which the ethics application promises everybody who
    // finishes the study — its aim, what interoception is, the one thing done
    // differently to different people (the MINT's response format), that the
    // results were descriptions and not diagnoses, confidentiality, the
    // contacts on the consent sheet and where to find support — on the screen
    // where most people stop, so that it is read before the choice to stop or
    // go on. Each study's own (`debriefOf`, above): `emoreg`'s says what its
    // two levels are for and names its students.
    //
    // A run of a project with a prize draw (`emoreg`) is offered it first, or
    // after its credit where it has one (`prizeDraw`, above), with its
    // participant code; `draw` is the same box, for the end of the run.
    //
    // A run whose link says `?source=SONA` is offered its credit before
    // anything else on it, since this is where most people stop: a link to
    // SONA in a new tab, their code on the end of it (`sonaCredit`, above), as
    // step 1, the choice of what comes next being step 2, with the line the
    // consent sheet and the ethics application promise, that going on earns no
    // more of it. It stood between the debrief and the cards until December
    // 2026, which put it below the fold on a laptop and more than a screen down
    // on a phone, and SONA participants who stopped here left without it. The
    // text is worded from the run (`run.source`, `run.participant`) for that,
    // as an item is worded from an answer. The link is written `data-credit`,
    // which is what has its presses saved (`timeCredit` in js/app.js): SONA
    // knows whether the credit was granted, and the file is the only place to
    // say whether its link was pressed. Once it has been (`run.credited`), the
    // box says so instead and keeps the link as a way to press it again; both
    // are written, and the engine turns one into the other on the press.
    //
    // `credit` is the same link, or nothing for a run that is owed none: what
    // the engine reads to go on offering it on the banner, on every screen
    // after this one is left, until it is pressed.
    //
    // The way on is not a button but the choice of what comes next
    // (`onward`): while a fork is still to fill the place this opens, its
    // cards stand under this briefing in place of Continue, the same cards a
    // level screen offers, and taking one is this briefing's answer. Where
    // there is nothing left to choose between, it is a briefing like any
    // other.
    {
        type: "briefing",
        key: "Briefing_Onward",
        onward: true,
        credit: (run) => (/^sona$/i.test(run.source) ? sonaCredit(run.participant) : null),
        draw: prizeDraw,
        text: (answer, run) => {
            const sona = /^sona$/i.test(run.source)
            const link = sona ? sonaCredit(run.participant) : ""
            return (
                (sona
                    ? '<div class="briefing__credit' +
                      (run.credited ? " briefing__credit--claimed" : "") +
                      '">' +
                      '<div class="briefing__credit-ask">' +
                      '<span class="briefing__credit-icon" aria-hidden="true">🎓</span>' +
                      '<p class="briefing__step">Step 1 · before you go on</p>' +
                      "<h2>Claim your SONA credit</h2>" +
                      "<p>You have finished the main part, so the credit is yours whatever you do next. Claim it before " +
                      "you close this page: it opens SONA in a new tab and leaves this one where it is.</p>" +
                      '<a class="btn" data-credit href="' +
                      link +
                      '" target="_blank" rel="noopener">Claim your SONA credit ↗</a>' +
                      "</div>" +
                      '<div class="briefing__credit-done">' +
                      '<span class="briefing__credit-tick" aria-hidden="true">✓</span>' +
                      "<h2>Credit claimed</h2>" +
                      '<p>Thank you. If SONA did not open, <a data-credit href="' +
                      link +
                      '" target="_blank" rel="noopener">press here again</a>.</p>' +
                      "</div>" +
                      "</div>"
                    : "") +
                (prizeDraw(run) || "") +
                debriefOf(run) +
                '<div class="briefing__next">' +
                (sona ? '<p class="briefing__step">Step 2 · optional</p>' : "") +
                "<h3>What next?</h3>" +
                "<p>The test goes on, and every level will reveal something new about you. They are optional" +
                (sona ? " and earn no further credit" : "") +
                ", so you can stop at any point you feel like. Choose which part of yourself to explore next.</p>" +
                "</div>"
            )
        },
    },
])
