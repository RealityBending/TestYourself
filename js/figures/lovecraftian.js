/* =========================================================================
   The Unknown, as two loose pages out of a witness's sketchbook: who the
   person would be in a tale of cosmic horror. One page is the charcoal
   drawing of the role, as if by somebody who saw it; the other is the same
   witness's notes on it — the role's name, a line on what it does, the
   person's own three stats as tally marks and what the role is said to be —
   on a bare page of the drawings' own paper (paper.jpg, which cut.py makes
   out of the eight cards), so that the two pages are one stock.
   The Hyborian Age's hand of two cards (js/figures/hyborian.js), in another
   dress: a page where that has a card, a tally where that has rubies.

   The role is a corner of three dimensions, and every corner is a role, so
   nothing is placed by nearest profile: each dimension is cut once (CUTS),
   and which side of each cut the person's score falls on names one of
   eight. The three are read off three instruments on three scales, and the
   checking items asked beside them are read by nothing here (see the head
   of content/block_lovecraftian.js).

   WHERE THE CUTS FALL is written in each scale's own units, and is meant to
   be that instrument's published sample mean, so that a role says which
   side of most people somebody is on and the eight come up about as often
   as each other. See CUTS for which of them are that yet. A stat on the
   page is the person's place along the scale, out of ten, and nothing else:
   the cut is drawn nowhere (a red tick under each tally marked it at first,
   and was taken out the day it was drawn, December 2026, as a norm on a
   page that reads against nobody), so a role is the only place it shows.

   Never said, here or in the block: "madness" or "sanity". The test asks
   about psychiatric diagnoses on another level, and a card saying somebody
   would go mad is a verdict.

   The pictures are generated drawings, cut for the page by
   assets/lovecraftian/source/cut.py (`picture` on each of ROLES); the
   prompts they came from are beside it. No role is named after a character.
   Lovecraft died in 1937, so his texts are public domain in the UK and the
   epigraphs are his own words, each checked against the story's text on
   Wikisource (December 2026).
   ========================================================================= */

function makeLovecraftian(shared) {
    "use strict"

    const score = shared.score
    const known = shared.known
    const reachOf = shared.reachOf
    const teaseValue = shared.teaseValue
    const pickButtons = shared.pickButtons
    const VOTES = shared.VOTES
    const showTip = shared.showTip
    const hideTip = shared.hideTip

    // The questionnaires the section stands in for: it is drawn where the
    // first of them falls in the run and skipped where the others would be,
    // the climb's pattern.
    const LOVECRAFTIAN_OF = ["hunger", "dread"]
    const ROLE_KEY = "Role"
    const ROLE_ON = ["Hunger to Know", "Need for Certainty", "Taste for the Dark"]

    // The colour the section votes and draws in: the green of a sea at
    // night, which is none of the drawings' own, they being black and white.
    const ROLE_COLOUR = "#6fa89a"

    const PICTURES = "assets/lovecraftian/"

    // Where each dimension is cut, in its own scale's units: at the cut or
    // over it is the strong side. The first and the last are published
    // sample means, whose sources are given in the block file. Need for
    // Certainty's is the middle of its scale, standing in until a mean is
    // found: the one sample its paper reports is of people seeking
    // psychological help, whose mean would put most other people on the low
    // side.
    const CUTS = {
        "Hunger to Know": 4.73,
        "Need for Certainty": 3.5,
        "Taste for the Dark": 3.18,
    }

    // What stands over the pages while they are locked, since a stand-in
    // role's own line would give it away: the second sentence of The Call of
    // Cthulhu, which is also the test's own picture of itself.
    const PLACID = {
        words: "We live on a placid island of ignorance in the midst of black seas of infinity, and it was not meant that we should voyage far.",
        from: "The Call of Cthulhu, 1928",
    }

    // The eight roles, each a corner of the three (`at`, in the order of
    // ROLE_ON: Hunger to Know, Need for Certainty, Taste for the Dark; 1 is
    // the strong side). `line` is the witness's note on what the role does;
    // `keys` what the page says it predicts; `picture` the drawing, and
    // `face` where the figure's head is on it, as shares across and down,
    // read by eye, for the badge. `epigraph` is Lovecraft's own words over
    // the pages, with the year each was first printed; a cut is marked with
    // an ellipsis.
    const ROLES = [
        {
            name: "The Cultist",
            picture: "cultist.jpg",
            face: [0.49, 0.24],
            at: [1, 0, 1],
            line: "Drawn to the dark itself, and joins it gladly",
            keys: ["devoted", "unafraid", "drawn to the strange"],
            epigraph: {
                words:
                    "We shall swim out to that brooding reef in the sea and dive down through black abysses to Cyclopean and " +
                    "many-columned Y’ha-nthlei, and in that lair of the Deep Ones we shall dwell amidst wonder and glory for ever.",
                from: "The Shadow over Innsmouth, 1936",
            },
        },
        {
            name: "The Dreamer",
            picture: "dreamer.jpg",
            face: [0.37, 0.58],
            at: [1, 0, 0],
            line: "Goes far, and is at home there",
            keys: ["imaginative", "far-ranging", "at ease with mystery"],
            epigraph: {
                words:
                    "… all life is only a set of pictures in the brain, among which there is no difference betwixt those born of " +
                    "real things and those born of inward dreamings…",
                from: "The Silver Key, 1929",
            },
        },
        {
            name: "The Scholar",
            picture: "scholar.jpg",
            face: [0.5, 0.42],
            at: [1, 1, 1],
            line: "Reads the forbidden book to its last page, and pays for every one",
            keys: ["relentless", "thorough", "unable to look away"],
            epigraph: {
                words: "The most merciful thing in the world, I think, is the inability of the human mind to correlate all its contents.",
                from: "The Call of Cthulhu, 1928",
            },
        },
        {
            name: "The Detective",
            picture: "detective.jpg",
            face: [0.47, 0.55],
            at: [1, 1, 0],
            line: "Chases the answer to get the question closed",
            keys: ["methodical", "dogged", "clear-headed"],
            epigraph: {
                words: "To traverse that space again would require his utmost fortitude, but he knew it must be done.",
                from: "The Case of Charles Dexter Ward, 1941",
            },
        },
        {
            name: "The Artist",
            picture: "artist.jpg",
            face: [0.62, 0.31],
            at: [0, 0, 1],
            line: "Lives beside the dark and makes something of it",
            keys: ["observant", "unshockable", "at home with the strange"],
            epigraph: {
                words: "… only a real artist knows the actual anatomy of the terrible or the physiology of fear…",
                from: "Pickman’s Model, 1927",
            },
        },
        {
            name: "The Sailor",
            picture: "sailor.jpg",
            face: [0.35, 0.42],
            at: [0, 0, 0],
            line: "Met it by accident, stayed steady, never went looking",
            keys: ["steady", "practical", "hard to rattle"],
            epigraph: {
                words: "But Johansen had not given out yet.",
                from: "The Call of Cthulhu, 1928",
            },
        },
        {
            name: "The Teller of Tales",
            picture: "teller-of-tales.jpg",
            face: [0.47, 0.32],
            at: [0, 1, 1],
            line: "Loves the horrible story, from a safe distance",
            keys: ["vivid", "careful", "a lover of dark stories"],
            epigraph: {
                words: "The oldest and strongest emotion of mankind is fear, and the oldest and strongest kind of fear is fear of the unknown.",
                from: "Supernatural Horror in Literature, 1927",
            },
        },
        {
            name: "The Warden",
            picture: "warden.jpg",
            face: [0.42, 0.31],
            at: [0, 1, 0],
            line: "Locks the door, which the stories call wise",
            keys: ["prudent", "watchful", "protective of your own"],
            epigraph: {
                words: "I am forced into speech because men of science have refused to follow my advice without knowing why.",
                from: "At the Mountains of Madness, 1936",
            },
        },
    ]

    /* ------------------------------ reading -------------------------------- */

    function ready() {
        return ROLE_ON.every((dimension) => known(dimension) && score(dimension) !== undefined)
    }

    // Each dimension's value on its own scale, a hashed stand-in when the
    // level is locked.
    function values(locked) {
        return ROLE_ON.map((dimension) => (locked ? teaseValue(dimension) : score(dimension)))
    }

    // The role is the corner the three cuts put somebody on. A score exactly
    // on a cut is on its strong side, so there is always one role.
    function role(locked) {
        const corner = values(locked).map((value, index) => (value >= CUTS[ROLE_ON[index]] ? 1 : 0))
        return ROLES.find((one) => one.at.every((side, index) => side === corner[index]))
    }

    /* ------------------------------ the section ---------------------------- */

    function text(tag, className, words) {
        const node = document.createElement(tag)
        node.className = className
        node.textContent = words
        return node
    }

    // The drawing, on its own page.
    function drawing(role, locked) {
        const page = document.createElement("div")
        page.className = "lovecraftian__drawing" + (locked ? " blank" : "")
        page.setAttribute("role", "img")
        page.setAttribute("aria-label", locked ? "Your role, still locked" : role.name + ", a charcoal drawing")
        const picture = document.createElement("img")
        picture.src = PICTURES + role.picture
        picture.alt = ""
        picture.decoding = "async"
        page.appendChild(picture)
        return page
    }

    // What each stat is, on hover or focus, without its name, which is on
    // the row. The first two sound alike, so each is said as what it is not
    // the other: one chases an answer, the other wants to know where it
    // stands.
    const ABOUT = {
        "Hunger to Know": "Chasing an answer: a question you cannot put down until it is solved",
        "Need for Certainty": "Wanting to know where you stand: being sure of what is coming before you take a step",
        "Taste for the Dark": "A fascination with the strange and the horrible, the things most people would rather not look at",
    }

    const MARKS = 10

    // Ten tally marks, two bundles of five: four strokes and a fifth struck
    // across them. Each stroke leans a little its own way, the same way
    // every time, as a hand's would.
    const LEANS = [1.2, -0.6, 0.9, -1.1, 0, -0.8, 1.4, -0.3, 0.7, 0]
    const TALLY_WIDE = 132
    const TALLY_HIGH = 26

    function stroke(at) {
        const bundle = Math.floor(at / 5)
        const within = at % 5
        const left = 8 + bundle * 64
        if (within === 4) return "M" + (left - 5) + " 19.5 L" + (left + 49) + " 6.5"
        const x = left + 4 + within * 12
        return "M" + (x + LEANS[at]) + " 4 L" + (x - LEANS[at]) + " 22"
    }

    // A stat as the witness would have kept it: its place along its own
    // scale out of ten, as tally marks, the ones not reached left as faint
    // pencil.
    function stat(dimension, value, locked) {
        const reach = reachOf(dimension, value)
        const worth = Math.round(reach * MARKS)
        const told = ABOUT[dimension]
        // Written as a note would be, with one capital: "Hunger to know".
        const name = dimension.charAt(0) + dimension.slice(1).toLowerCase()

        const row = document.createElement("li")
        row.className = "lovecraftian__stat"
        row.tabIndex = 0
        row.setAttribute("aria-label", locked ? dimension : dimension + ". " + told + ". " + worth + " out of " + MARKS)
        row.appendChild(text("span", "lovecraftian__stat-name", name))

        const tally = document.createElementNS(SVG, "svg")
        tally.setAttribute("viewBox", "0 0 " + TALLY_WIDE + " " + TALLY_HIGH)
        tally.setAttribute("aria-hidden", "true")
        tally.setAttribute("class", "lovecraftian__tally" + (locked ? " blank" : ""))
        for (let at = 0; at < MARKS; at++) {
            const mark = draw("path", { d: stroke(at), pathLength: 1 })
            mark.setAttribute("class", "lovecraftian__mark" + (at < worth ? " lovecraftian__mark--on" : ""))
            if (at < worth) mark.style.setProperty("--beat", at)
            tally.appendChild(mark)
        }
        row.appendChild(tally)

        row.appendChild(text("b", "lovecraftian__stat-worth" + (locked ? " blank" : ""), locked ? "0" : String(worth)))
        if (!locked) {
            row.addEventListener("mouseenter", () => showTip(row, told))
            row.addEventListener("mouseleave", hideTip)
            row.addEventListener("focus", () => showTip(row, told))
            row.addEventListener("blur", hideTip)
        }
        return row
    }

    // The witness's notes: who the role is, what it does, the person's
    // stats and what the role is said to be.
    function notes(role, locked) {
        const page = document.createElement("div")
        page.className = "lovecraftian__notes"

        // The paper it is written on: the drawings' own, bare (paper.jpg,
        // made by cut.py from the eight cards). A picture and not a
        // background, since a copy of the page as an image carries a
        // picture with it and a stylesheet's file it does not.
        const paper = document.createElement("img")
        paper.className = "lovecraftian__paper"
        paper.src = PICTURES + "paper.jpg"
        paper.alt = ""
        paper.decoding = "async"
        page.appendChild(paper)

        page.appendChild(text("p", "lovecraftian__kind", "In a tale of cosmic horror, you would be"))
        page.appendChild(text("h3", "lovecraftian__name" + (locked ? " blank" : ""), role.name))
        page.appendChild(text("p", "lovecraftian__line" + (locked ? " blank" : ""), role.line))

        page.appendChild(text("p", "lovecraftian__label", "Your stats"))
        const stats = document.createElement("ul")
        stats.className = "lovecraftian__stats"
        const held = values(locked)
        ROLE_ON.forEach((dimension, index) => stats.appendChild(stat(dimension, held[index], locked)))
        page.appendChild(stats)

        page.appendChild(text("p", "lovecraftian__label", "It predicts that you are…"))
        // The dot keeps to the word before it, so no line opens on one.
        page.appendChild(text("p", "lovecraftian__traits" + (locked ? " blank" : ""), role.keys.join(" · ")))
        return page
    }

    // The line over the pages, Lovecraft's own words and where they are from.
    function epigraph(quote) {
        const figure = document.createElement("figure")
        figure.className = "lovecraftian__epigraph"
        figure.appendChild(text("blockquote", "lovecraftian__epigraph-words", quote.words))
        const from = document.createElement("figcaption")
        from.className = "lovecraftian__epigraph-from"
        from.appendChild(document.createTextNode("— H. P. Lovecraft, "))
        from.appendChild(text("cite", "", quote.from))
        figure.appendChild(from)
        return figure
    }

    // The role's epigraph, the two pages and the vote. Locked, the line out
    // of The Call of Cthulhu in place of the role's own, the pages drawn
    // from stand-in values with everything earned on them blurred, and no
    // vote.
    function renderLovecraftian(locked) {
        const holder = document.createElement("div")
        holder.className = "lovecraftian"
        holder.style.setProperty("--chart", ROLE_COLOUR)

        const drawn = role(locked)
        holder.appendChild(epigraph(locked ? PLACID : drawn.epigraph))
        const pages = document.createElement("div")
        pages.className = "lovecraftian__pages"
        pages.appendChild(drawing(drawn, locked))
        pages.appendChild(notes(drawn, locked))
        holder.appendChild(pages)

        if (locked) return holder

        const vote = document.createElement("div")
        vote.className = "lovecraftian__vote"
        vote.appendChild(text("p", "climbview__ask", "Does this match you?"))
        vote.appendChild(pickButtons(ROLE_KEY, VOTES))
        holder.appendChild(vote)
        return holder
    }

    // The badge is the figure's head out of its drawing: a square of the
    // page round `face`, kept inside the page. The drawing is laid ZOOM
    // times the badge's width, and a page is 7/5 as tall as it is wide.
    const ZOOM = 2.3
    function badge() {
        const drawn = role(false)
        const token = document.createElement("span")
        token.className = "shelf__badge-emblem"
        const picture = document.createElement("img")
        picture.className = "lovecraftian__badge"
        picture.src = PICTURES + drawn.picture
        picture.alt = ""
        const tall = ZOOM * 1.4
        const left = Math.min(0, Math.max(1 - ZOOM, 0.5 - drawn.face[0] * ZOOM))
        const top = Math.min(0, Math.max(1 - tall, 0.5 - drawn.face[1] * tall))
        picture.style.width = ZOOM * 100 + "%"
        picture.style.left = left * 100 + "%"
        picture.style.top = top * 100 + "%"
        token.appendChild(picture)
        return token
    }

    return {
        LOVECRAFTIAN_OF: LOVECRAFTIAN_OF,
        ROLE_KEY: ROLE_KEY,
        ROLE_ON: ROLE_ON,
        ready: ready,
        renderLovecraftian: renderLovecraftian,
        badge: badge,
    }
}
