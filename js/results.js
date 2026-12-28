/* =========================================================================
   Everything that reads a score back. app.js hands `makeResults` the engine —
   the run, the scores, and the two pieces of chrome a result arrives with —
   and gets back the few functions it calls. Nothing here walks the run or
   records anything but the agree/disagree on a prediction and the stars a
   level's results are given.

   The figures a level closes on each live in js/figures/, one factory apiece,
   handed `shared` below and nothing else; this file holds what they have in
   common — reading a score against its norm, the spider chart, the votes, the
   sections, the staged opening, the profile and the card — and the showcase
   of stand-in figures the landing page cycles.
   ========================================================================= */

function makeResults(engine) {
    "use strict"

    const $ = engine.$
    const RUN = engine.RUN
    const CHARTS = engine.CHARTS
    const dimensions = engine.dimensions
    const dimensionOrder = engine.dimensionOrder
    const feedback = engine.feedback
    const ratings = engine.ratings
    const ratingKey = engine.ratingKey
    const score = engine.score
    const total = engine.total
    const declined = engine.declined
    const percentile = engine.percentile
    const tercile = engine.tercile
    const levelProgress = engine.levelProgress
    const answer = engine.answer
    const visit = engine.visit
    const noted = engine.noted
    const source = engine.source
    const showScreen = engine.showScreen
    const burst = engine.burst
    const still = engine.still

    /* --------------------------- reading a score -------------------------- */

    // Every dimension a questionnaire holds, whether or not there is anything
    // to place it against. Only the wheel wants them all.
    function dimensionsIn(name) {
        return dimensionOrder.filter((dimension) => dimensions[dimension][0].questionnaire === name)
    }

    // The dimensions that have something to say: a dimension without norms
    // earns no percentile, no standing and no prediction, and a questionnaire
    // written `results: false` keeps its norms for analysis and reads nothing
    // back on its level.
    function dimensionsOf(name) {
        if (QUESTIONNAIRES[name].results === false) return []
        return dimensionsIn(name).filter(normOf)
    }

    function normOf(dimension) {
        const norms = QUESTIONNAIRES[dimensions[dimension][0].questionnaire].norms
        return norms && norms[dimension]
    }

    // Whether a dimension exists in this run at all, as against merely being
    // unanswered — a block left out of the timeline rather than one in progress.
    function known(dimension) {
        return !!dimensions[dimension]
    }

    function colourOf(dimension) {
        return known(dimension) ? dimensions[dimension][0].color : undefined
    }

    // A dimension's own colour, where its norms carry one, and otherwise its
    // questionnaire's. Read only where one questionnaire's dimensions are
    // told apart from each other — its level's own chart and the rows under
    // it — and not where a colour says which questionnaire an axis came from.
    function hueOf(dimension) {
        const norm = known(dimension) && normOf(dimension)
        return (norm && norm.color) || colourOf(dimension)
    }

    // How far along its own scale a value sits, as a share.
    function reachOf(dimension, value) {
        const question = dimensions[dimension][0]
        return (value - question.lowest) / (question.highest - question.lowest)
    }

    // Where a value stands against a norm. Kept off 0 and 100, which read as
    // absolutes; `centile` is what a bar is filled to, so bar and words agree.
    function standFrom(value, norm) {
        const proportion = percentile(value, norm)
        const centile = Math.min(99, Math.max(1, Math.round(proportion * 100)))
        return {
            proportion: proportion,
            centile: centile,
            direction: centile < 50 ? "lower" : "higher",
            share: centile < 50 ? 100 - centile : centile,
        }
    }

    function comparison(dimension) {
        const norm = normOf(dimension)
        return norm ? standFrom(score(dimension), norm) : null
    }

    // What a point on the whole-run web says on hover: where somebody stands,
    // on every axis including the reasoning's four.
    //
    // Those four are worded differently, and only worded differently. A
    // standing on them is a standing on a *style* rather than on an ability —
    // the level names them Verbal, Logical, Visual and Spatial and never says
    // intelligence or a total — so the sentence says what the style is and
    // then how much somebody leans on it, rather than putting a percentile
    // against a bare name that a reader could take for a score. Being a less
    // verbal thinker than most is not a worse result, and the words are what
    // carry that.
    function summarise(dimension) {
        const standing = comparison(dimension)
        if (!standing) return dimension + ": " + score(dimension).toFixed(1)
        const style = dimensions[dimension][0].questionnaire === reasoning.REASONING_OF && reasoning.shortOf(dimension)
        if (style) return dimension + ": " + style + " — you use it " + (standing.direction === "higher" ? "more" : "less") + " than " + standing.share + "% of people do"
        return dimension + ": " + standing.direction + " than " + standing.share + "% of people"
    }

    // A stand-in figure for a locked level, hashed from a name rather than any
    // answer: there to be blurred and show the shape of what is coming.
    function teaseReach(name, lowest, highest) {
        let hash = 0
        for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) % 9973
        return lowest + (0.35 + (hash % 55) / 100) * (highest - lowest)
    }

    function teaseValue(dimension) {
        const question = dimensions[dimension][0]
        return teaseReach(dimension, question.lowest, question.highest)
    }

    // An interpretation is written as the continuation of "you …".
    function sentence(reading) {
        return reading.charAt(0).toUpperCase() + reading.slice(1)
    }

    /* ------------------------------- tooltip ------------------------------ */

    const tooltip = document.createElement("div")
    tooltip.className = "tip"
    document.body.appendChild(tooltip)

    // Words, or a piece built to go in it (a temperament's face, which is a
    // picture and a note). It stands over what it is about, and under it when
    // there is no room above — which a piece as tall as a face often wants —
    // and is kept inside the window either side.
    function showTip(dot, text) {
        const spot = dot.getBoundingClientRect()
        const rich = typeof text !== "string"
        if (rich) tooltip.replaceChildren(text)
        else tooltip.textContent = text
        tooltip.classList.toggle("tip--rich", rich)
        const size = tooltip.getBoundingClientRect()
        const below = spot.top - 10 - size.height < 8
        tooltip.classList.toggle("tip--below", below)
        const half = size.width / 2 + 8
        tooltip.style.left = Math.min(Math.max(spot.left + spot.width / 2, half), window.innerWidth - half) + "px"
        tooltip.style.top = (below ? spot.bottom + 10 : spot.top - 10) + "px"
        tooltip.classList.add("tip--shown")
    }

    function hideTip() {
        tooltip.classList.remove("tip--shown")
    }

    /* -------------------------------- votes ------------------------------- */

    // A vote is filed under the reading's name with spaces and punctuation
    // taken out, so every key in the saved file is one word.
    function filed(name) {
        return name.replace(/[^A-Za-z0-9]+(.)?/g, (all, next) => (next ? next.toUpperCase() : ""))
    }

    // What a vote on a dimension is filed under: the `key` written beside its
    // norms in `content/`, which is wanted wherever there are interpretations,
    // and otherwise the name with the spaces and punctuation taken out of it.
    // The written key is there for the reason a level's is — the name is prose
    // shown on the results row, free to be reworded for the person reading it,
    // and a column of a study's data is not. The fallback stays so that a
    // dimension which grows interpretations before it grows a key still files
    // somewhere sensible; `feedbackKeys` is what refuses two of one key.
    // `voteButtons` is handed a dimension by a results row and its own key by a
    // figure that has no dimension to be read against (the wheel, the compass,
    // the archetype), so a name that is not a dimension of this run is already
    // the key and is passed through rather than looked up — `normOf` reads
    // `dimensions[name][0]` and would throw on one.
    function feedbackKey(dimension) {
        const norm = known(dimension) && normOf(dimension)
        return (norm && norm.key) || filed(dimension)
    }

    // One pick out of a few. Pressing the chosen one again puts it back to
    // `null` rather than deleting it, since every key of `feedback` is written.
    // **The key is handed in rather than worked out here**: a figure's vote
    // carries its own (`SEA_KEY` and the rest) and a dimension's comes from
    // `feedbackKey`, so nothing on screen is ever the thing a vote is filed by.
    function pickButtons(key, choices) {
        const votes = document.createElement("div")
        votes.className = "votes"

        const show = () => {
            for (const button of votes.children) {
                const picked = feedback[key] === button.dataset.pick
                button.classList.toggle("vote--picked", picked)
                button.setAttribute("aria-pressed", picked ? "true" : "false")
            }
        }

        for (const choice of choices) {
            const button = document.createElement("button")
            button.type = "button"
            button.className = "vote"
            button.dataset.pick = choice.value
            button.textContent = choice.label
            button.addEventListener("click", () => {
                feedback[key] = feedback[key] === choice.value ? null : choice.value
                show()
                noted()
            })
            votes.appendChild(button)
        }

        show()
        return votes
    }

    const VOTES = [
        { value: "agree", label: "Agree" },
        { value: "disagree", label: "Disagree" },
    ]

    function voteButtons(dimension) {
        return pickButtons(feedbackKey(dimension), VOTES)
    }

    const STARS = 5
    const STAR = "M12 2.6l2.7 5.9 6.4.7-4.8 4.4 1.3 6.4L12 16.8 6.4 20l1.3-6.4L2.9 9.2l6.4-.7z"

    // Under everything a level opened: what the person made of it, out of five.
    // It is a reading of the level's screen rather than of any one questionnaire
    // on it, and pressing the star already given takes the rating back the way
    // a vote unvotes. Nothing asks for it and nothing is held shut by it.
    function starRating(level) {
        // Filed under whatever the engine files a level's stars under — the
        // level's `key`, as it happens, but that is app.js's business and not
        // this file's.
        const key = ratingKey(level)
        const box = document.createElement("div")
        box.className = "rating"

        const ask = document.createElement("p")
        ask.className = "rating__ask"
        ask.textContent = "How did you like this part of the test?"
        box.appendChild(ask)

        const row = document.createElement("div")
        row.className = "rating__stars"
        row.setAttribute("role", "group")
        row.setAttribute("aria-label", "Rate this section out of " + STARS)
        box.appendChild(row)

        // `over` is the star under the pointer, which lights its run of them
        // without standing for anything: what is given is what was pressed.
        const paint = (over) => {
            const given = ratings[key] || 0
            for (const button of row.children) {
                const at = Number(button.dataset.stars)
                button.classList.toggle("star--lit", at <= (over || given))
                button.setAttribute("aria-pressed", at === given ? "true" : "false")
            }
        }

        // A rating given: the run of stars swells one after the other, and the
        // one pressed throws the gold a results section opens with.
        const light = (given, pressed) => {
            for (const button of row.children) {
                const at = Number(button.dataset.stars)
                if (at > given) continue
                button.classList.remove("star--pop")
                void button.offsetWidth // a class put straight back never starts its animation again
                button.style.setProperty("--beat", (at - 1) * 55 + "ms")
                button.classList.add("star--pop")
            }
            burst(pressed, "#d9a441", { count: 12, reach: 46 })
        }

        for (let at = 1; at <= STARS; at++) {
            const button = document.createElement("button")
            button.type = "button"
            button.className = "star"
            button.dataset.stars = at
            button.setAttribute("aria-label", at + (at === 1 ? " star" : " stars"))

            const glyph = document.createElementNS(SVG, "svg")
            glyph.setAttribute("viewBox", "0 0 24 24")
            glyph.setAttribute("aria-hidden", "true")
            glyph.appendChild(draw("path", { d: STAR }))
            button.appendChild(glyph)

            button.addEventListener("click", () => {
                const given = ratings[key] === at ? null : at
                ratings[key] = given
                paint()
                noted()
                if (given) light(given, button)
            })
            button.addEventListener("mouseenter", () => paint(at))
            button.addEventListener("focus", () => paint(at))
            // The pop is taken off again, or its last frame would hold the
            // star still against the lift it gets on hover.
            button.addEventListener("animationend", () => button.classList.remove("star--pop"))
            row.appendChild(button)
        }

        row.addEventListener("mouseleave", () => paint())
        row.addEventListener("focusout", () => paint())

        paint()
        return box
    }

    // The holder every figure sits in: the svg with its label, and the Locked
    // badge over it when the level is.
    function figureHolder(told, className, locked) {
        const holder = document.createElement("div")
        holder.className = "result__chart" + (className ? " " + className : "")

        const figure = document.createElementNS(SVG, "svg")
        figure.setAttribute("role", "img")
        figure.setAttribute("aria-label", told)
        holder.appendChild(figure)

        if (locked) {
            const badge = document.createElement("span")
            badge.className = "result__lock"
            badge.textContent = "Locked"
            holder.appendChild(badge)
        }
        return { holder: holder, figure: figure }
    }

    /* ----------------------------- the figures ---------------------------- */

    // The whole of what a figure file may reach. Adding to it is adding to the
    // seam between this file and js/figures/, so keep it to what several want.
    const shared = {
        dimensions: dimensions,
        score: score,
        total: total,
        declined: declined,
        percentile: percentile,
        tercile: tercile,
        answer: answer,
        known: known,
        normOf: normOf,
        reachOf: reachOf,
        standFrom: standFrom,
        comparison: comparison,
        teaseReach: teaseReach,
        teaseValue: teaseValue,
        sentence: sentence,
        pickButtons: pickButtons,
        voteButtons: voteButtons,
        VOTES: VOTES,
        figureHolder: figureHolder,
        showTip: showTip,
        hideTip: hideTip,
    }

    const soma = makeSoma(shared)
    const theories = makeTheories(shared)
    const archetype = makeArchetype(shared)
    const wheel = makeWheel(shared)
    const sea = makeSea(shared)
    const climb = makeClimb(shared)
    const reasoning = makeReasoning(shared)
    const heads = makeHeads(shared)
    const stance = makeStance(shared)
    const kinks = makeKinks(shared)
    const volcano = makeVolcano(shared)
    const hyborian = makeHyborian(shared)
    const lovecraftian = makeLovecraftian(shared)
    const balance = makeBalance(shared)
    const chameleon = makeChameleon(shared)

    // The climb is one section for two questionnaires, rendered where the
    // first of them falls in the run and skipped where the other would; the
    // heads are the same for the `regulation` block's three.
    const CLIMB_FIRST = RUN.find((one) => climb.CLIMB_OF.indexOf(one) !== -1)
    const HEADS_FIRST = RUN.find((one) => heads.HEADS_OF.indexOf(one) !== -1)
    const STANCE_FIRST = RUN.find((one) => stance.STANCE_OF.indexOf(one) !== -1)
    const LOVECRAFTIAN_FIRST = RUN.find((one) => lovecraftian.LOVECRAFTIAN_OF.indexOf(one) !== -1)

    /* ---------------------------- spider chart ---------------------------- */

    // How far out a value sits on a web's axis: its standing against its norm,
    // where it has one — the centile the words beside it give, so the point and
    // the sentence on hover agree — and otherwise its reach along its own scale.
    // Standings rather than reaches because a web's axes are different scales
    // with different means, and drawn as reaches the average person came out a
    // lopsided shape that the eye read as part of the person's; as standings the
    // average is the same distance out on every axis, and what is irregular is
    // the person's own. A stand-in is placed by its reach, which is the share it
    // was hashed to: read against a norm it would land at one end or the other.
    function onWeb(dimension, value, tease) {
        const norm = normOf(dimension)
        return outward(!norm || tease ? reachOf(dimension, value) : standFrom(value, norm).centile / 100)
    }

    // A share laid out from a little way off the middle rather than from the
    // middle itself: a centile reaches the bottom of its axis far more often
    // than a reach did, and points there would sit on the centre and on each
    // other. Everything on a web goes through it — the rings too, so that the
    // two inside the rim stay on the terciles an interpretation is picked by.
    const WEB_FLOOR = 0.1
    const outward = (share) => WEB_FLOOR + (1 - WEB_FLOOR) * share

    // The average person stands at the middle of every axis that has a norm.
    const AVERAGE_ON_WEB = outward(0.5)

    // How long a level's own chart takes to grow out of the average, in
    // milliseconds, and a count of the webs drawn: a web's gradients are
    // found by id, and several webs share a page.
    const GROWS = 1100
    let webs = 0

    // The questionnaires drawn on one web with `name` (an entry of `CHARTS`,
    // which may be one name or a list), as many of them as this run asks, or
    // nothing where `name` gets no web.
    function chartOf(name) {
        const entry = CHARTS.find((one) => [].concat(one).indexOf(name) !== -1)
        return entry ? RUN.filter((one) => [].concat(entry).indexOf(one) !== -1) : null
    }

    // Grows to `many` when it carries the whole profile; drawn as a `tease`, it
    // stands in for results not yet unlocked. `split` fills the shape in the
    // colour of each run of axes that share one, rather than in one colour
    // for the lot: a web carrying two questionnaires, one on each side. `own`
    // is a level's chart of one questionnaire, which is read closely rather
    // than at a glance and is drawn to be: each dimension in a hue of its own
    // (`hueOf`), the outline running from one hue to the next, what stands
    // outside the average lit more than what stands inside it, and the shape
    // growing out of the average person's as it arrives.
    function drawSpider(chart, list, tease, split, own) {
        const id = "web" + ++webs
        const many = list.length > 8
        const centreX = many ? 280 : 200
        const centreY = many ? 200 : 150
        const radius = many ? 150 : 105
        const single = list.every((d) => dimensions[d][0].color === dimensions[list[0]][0].color)
        const found = []
        const average = []

        // Split, the web is turned half a step, so that no axis stands at the
        // top and two sides of equal length meet down the vertical middle.
        const angleOf = (position) => (Math.PI * 2 * (position + (split ? 0.5 : 0))) / list.length - Math.PI / 2
        const pointAt = (position, distance) => {
            const angle = angleOf(position)
            return [centreX + Math.cos(angle) * distance, centreY + Math.sin(angle) * distance]
        }

        chart.setAttribute("viewBox", many ? "0 0 560 400" : "0 0 440 290")
        // Added rather than set: the element is found again by a class of its
        // own, and drawing into it a second time must not take that off it.
        chart.classList.add("chart__web")
        chart.classList.toggle("chart__web--many", many)
        chart.classList.toggle("chart__web--own", !!own)
        chart.innerHTML = ""

        const hue = (dimension) => (own && hueOf(dimension)) || dimensions[dimension][0].color
        const marks = {}

        // The middle third of people, between the two inner rings, faintly
        // filled: the rings are the terciles a reading is picked by, and the
        // band is where "about as much as most people" lives.
        // A run a link narrowed may put nothing on the whole-run web, and a
        // band through no points is a path the browser refuses.
        const ringAt = (share) => "M" + list.map((_, position) => pointAt(position, radius * outward(share)).join(" ")).join("L") + "Z"
        if (list.length) chart.appendChild(draw("path", { class: "chart__band", d: ringAt(2 / 3) + ringAt(1 / 3), "fill-rule": "evenodd" }))

        for (let ring = 1; ring <= 3; ring++) {
            const corners = list.map((_, position) => pointAt(position, radius * outward(ring / 3)).join(","))
            chart.appendChild(draw("polygon", { class: "chart__ring", points: corners.join(" ") }))
        }

        list.forEach((dimension, position) => {
            const [x, y] = pointAt(position, radius)
            // Drawn from the centre outward, which is what lets the finished
            // run's web run its axes out of the middle; `pathLength` makes one
            // the length of every axis, whatever the radius, so the stylesheet
            // can draw them with a dash without knowing the geometry.
            chart.appendChild(
                draw("line", {
                    class: "chart__axis",
                    x1: centreX,
                    y1: centreY,
                    x2: x,
                    y2: y,
                    pathLength: 1,
                    style: "--at: " + (position * 0.045).toFixed(3) + "s",
                }),
            )

            const [labelX, labelY] = pointAt(position, radius + 22)
            const value = tease ? teaseValue(dimension) : score(dimension)
            const label = draw("text", {
                class: "chart__label" + (value === undefined ? " chart__label--awaiting" : ""),
                style: "--chart: " + hue(dimension),
                x: labelX,
                y: labelY,
                "text-anchor": Math.abs(labelX - centreX) < 8 ? "middle" : labelX > centreX ? "start" : "end",
                "dominant-baseline": "middle",
            })
            const words = dimension.split(" ")
            words.forEach((word, line) => {
                const part = draw("tspan", { x: labelX, dy: line === 0 ? (words.length > 1 ? "-0.55em" : "0") : "1.15em" })
                part.textContent = word
                label.appendChild(part)
            })
            chart.appendChild(label)

            if (normOf(dimension)) average.push({ position: position, spot: pointAt(position, AVERAGE_ON_WEB * radius) })

            if (value === undefined) return
            marks[dimension] = { label: label }
            found.push({
                dimension: dimension,
                position: position,
                spot: pointAt(position, onWeb(dimension, value, tease) * radius),
                // The questionnaire's colour, which is what a split web's
                // sides are told apart by, and the point's own beside it.
                colour: dimensions[dimension][0].color,
                hue: hue(dimension),
            })
        })

        // The average person, dashed, under everything else: closed when there
        // is a mean on every axis, and otherwise drawn between neighbouring
        // axes that have one, leaving a gap across those that have none rather
        // than a line through them that would put an average where nobody has
        // measured one.
        const compared = average.length > 2
        if (average.length === list.length && list.length > 2) {
            chart.appendChild(draw("polygon", { class: "chart__average", points: average.map((one) => one.spot.join(",")).join(" ") }))
        } else if (compared) {
            const means = {}
            for (const one of average) means[one.position] = one.spot
            for (let position = 0; position < list.length; position++) {
                const next = (position + 1) % list.length
                if (next === position || !means[position] || !means[next]) continue
                chart.appendChild(
                    draw("line", { class: "chart__average", x1: means[position][0], y1: means[position][1], x2: means[next][0], y2: means[next][1] }),
                )
            }
        }

        // Complete, the shape closes; partial, only neighbours are joined, so a
        // locked dimension leaves a gap rather than a line across the middle.
        const shape = "--chart: " + (single ? found[0] && found[0].colour : "var(--accent)")
        // What follows the points when they move (see the growing, below).
        const moved = []
        const sides = split && !single && found.length === list.length && list.length > 2 ? sidesOf(found) : null
        if (sides) {
            // Cut along the ray halfway between the two axes where the colour
            // changes, to where it crosses the edge joining them — the
            // vertical middle, where the web is turned for it. The shape is
            // seen whole from its centre, so the pieces tile it exactly.
            // Filled without a stroke, which would draw the cuts, and
            // outlined along their own stretch of the rim.
            const cut = (from, to) => {
                const angle = angleOf(from.position) + Math.PI / list.length
                const ray = [Math.cos(angle), Math.sin(angle)]
                const cross = (a, b) => a[0] * b[1] - a[1] * b[0]
                const start = [from.spot[0] - centreX, from.spot[1] - centreY]
                const along = [to.spot[0] - from.spot[0], to.spot[1] - from.spot[1]]
                const t = -cross(ray, start) / cross(ray, along)
                return [from.spot[0] + t * along[0], from.spot[1] + t * along[1]]
            }
            for (const side of sides) {
                const first = side[0]
                const last = side[side.length - 1]
                const before = found[(first.position - 1 + found.length) % found.length]
                const after = found[(last.position + 1) % found.length]
                const rim = [cut(before, first)].concat(side.map((one) => one.spot), [cut(last, after)])
                const style = "--chart: " + side[0].colour
                chart.appendChild(
                    draw("polygon", { class: "chart__area chart__area--side", points: [[centreX, centreY]].concat(rim).join(" "), style: style }),
                )
                chart.appendChild(draw("polyline", { class: "chart__rim", points: rim.join(" "), style: style }))
            }
        } else if (found.length === list.length && list.length > 2) {
            // Filled from faint at the centre to full at the rim, so the
            // shape has a depth to it; the gradient carries the colour, a
            // stop reading nothing off the shape it fills.
            const defs = chart.appendChild(draw("defs", {}))
            const depth = defs.appendChild(
                draw("radialGradient", { id: id + "-depth", gradientUnits: "userSpaceOnUse", cx: centreX, cy: centreY, r: radius, style: shape }),
            )
            depth.appendChild(draw("stop", { class: "chart__depth chart__depth--in", offset: 0.08 }))
            depth.appendChild(draw("stop", { class: "chart__depth chart__depth--out", offset: 1 }))

            const cornersOf = (spots) => spots.map((spot) => spot.join(",")).join(" ")
            const filled = shape + "; fill: url(#" + id + "-depth)"
            const lit = own && average.length === list.length
            const area = chart.appendChild(
                draw("polygon", { class: "chart__area chart__area--deep" + (own ? " chart__area--edged" : ""), points: cornersOf(found.map((one) => one.spot)), style: filled }),
            )
            moved.push((spots) => area.setAttribute("points", cornersOf(spots)))

            // The same shape again, over the first, wherever it stands
            // outside the average person's: that is the part that is the
            // person's own, and it is the part that is lit.
            if (lit) {
                const outside = defs.appendChild(draw("clipPath", { id: id + "-outside" }))
                outside.appendChild(
                    draw("path", {
                        d: "M-50 -50H700V500H-50Z M" + average.map((one) => one.spot.join(" ")).join("L") + "Z",
                        "clip-rule": "evenodd",
                    }),
                )
                const over = chart.appendChild(
                    draw("polygon", {
                        class: "chart__area chart__area--deep chart__area--over",
                        points: cornersOf(found.map((one) => one.spot)),
                        style: filled,
                        "clip-path": "url(#" + id + "-outside)",
                    }),
                )
                moved.push((spots) => over.setAttribute("points", cornersOf(spots)))
            }

            // The outline as an edge apiece, each running from the hue of
            // the point it leaves to the hue of the one it reaches.
            if (own) {
                found.forEach((one, at) => {
                    const next = found[(at + 1) % found.length]
                    const run = defs.appendChild(draw("linearGradient", { id: id + "-edge" + at, gradientUnits: "userSpaceOnUse" }))
                    run.appendChild(draw("stop", { offset: 0, "stop-color": one.hue }))
                    run.appendChild(draw("stop", { offset: 1, "stop-color": next.hue }))
                    const edge = chart.appendChild(draw("line", { class: "chart__edge", stroke: "url(#" + id + "-edge" + at + ")" }))
                    const lay = (spots) => {
                        const ends = { x1: spots[at][0], y1: spots[at][1], x2: spots[(at + 1) % spots.length][0], y2: spots[(at + 1) % spots.length][1] }
                        for (const end in ends) {
                            run.setAttribute(end, ends[end])
                            edge.setAttribute(end, ends[end])
                        }
                    }
                    lay(found.map((each) => each.spot))
                    moved.push(lay)
                })
            }
        } else {
            const spots = {}
            for (const one of found) spots[one.position] = one.spot
            for (let position = 0; position < list.length; position++) {
                const next = (position + 1) % list.length
                if (next === position || (next < position && list.length === 2)) continue
                if (!spots[position] || !spots[next]) continue
                const style = split ? "--chart: " + dimensions[list[position]][0].color : shape
                chart.appendChild(
                    draw("line", { class: "chart__link", x1: spots[position][0], y1: spots[position][1], x2: spots[next][0], y2: spots[next][1], style: style }),
                )
            }
        }

        found.forEach((one, at) => {
            const dot = draw("circle", {
                class: "chart__point",
                cx: one.spot[0],
                cy: one.spot[1],
                r: many ? 5 : 5.5,
                // `--at` rather than the delay itself, so a card that wants the
                // whole chart to arrive later can push all of them back
                // together without losing the stagger between them.
                style: "--chart: " + one.hue + "; --at: " + (one.position * 0.06).toFixed(3) + "s",
            })
            marks[one.dimension].dot = dot
            moved.push((spots) => {
                dot.setAttribute("cx", spots[at][0])
                dot.setAttribute("cy", spots[at][1])
            })
            // A teased point stands for nothing, so it says nothing on hover.
            if (!tease) {
                const text = summarise(one.dimension)
                dot.appendChild(draw("title", {})).textContent = text
                dot.addEventListener("mouseenter", () => showTip(dot, text))
                dot.addEventListener("mouseleave", hideTip)
            }
            chart.appendChild(dot)
        })

        // The shape grows out of the average person's into the person's own,
        // so the comparison the chart makes is seen being made. It is drawn
        // finished first — a badge, a picture of the results and reduced
        // motion all show it finished — and set back to the average only as
        // its arrival starts, which a sealed card holds (the shape's `fade`
        // carries a delay for that: an animation paused before its delay is
        // up has not started).
        if (own && own !== "still" && !tease && moved.length && average.length === list.length && found.length === list.length) {
            const from = average.map((one) => one.spot)
            const to = found.map((one) => one.spot)
            const area = chart.querySelector(".chart__area")
            const grow = (event) => {
                if (event.target !== area || event.animationName !== "fade") return
                area.removeEventListener("animationstart", grow)
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
                let began
                const step = (now) => {
                    if (!chart.isConnected) return
                    began = began || now
                    const through = Math.min(1, (now - began) / GROWS)
                    const eased = 1 - Math.pow(1 - through, 3)
                    const spots = to.map((spot, at) => [from[at][0] + (spot[0] - from[at][0]) * eased, from[at][1] + (spot[1] - from[at][1]) * eased])
                    for (const move of moved) move(spots)
                    if (through < 1) requestAnimationFrame(step)
                }
                for (const move of moved) move(from)
                requestAnimationFrame(step)
            }
            area.addEventListener("animationstart", grow)
        }

        // `at` is where the web was drawn, for anything that wants to frame
        // it rather than the room around it; `marks` is each scored
        // dimension's point and label, for anything that lights them.
        return {
            found: found.length,
            compared: compared,
            colour: single && found[0] ? found[0].colour : null,
            at: { x: centreX, y: centreY, r: radius },
            marks: marks,
        }
    }

    // A level's chart and the rows under it are one reading told twice, so
    // pointing at either lights the other: a point or its label lights its
    // row, a row its point and label, and pressing a point goes to its row.
    function linkWeb(marks, holder) {
        for (const row of holder.children) {
            const mark = marks[row.dataset.dimension]
            if (!mark || !mark.dot) continue
            const light = (on) => {
                row.classList.toggle("row--lit", on)
                mark.dot.classList.toggle("chart__point--lit", on)
                mark.label.classList.toggle("chart__label--lit", on)
            }
            for (const one of [row, mark.dot, mark.label]) {
                one.addEventListener("mouseenter", () => light(true))
                one.addEventListener("mouseleave", () => light(false))
            }
            row.addEventListener("focusin", () => light(true))
            row.addEventListener("focusout", () => light(false))
            for (const one of [mark.dot, mark.label]) {
                one.addEventListener("click", () => row.scrollIntoView({ behavior: "smooth", block: "center" }))
            }
        }
    }

    // The runs of neighbouring points that share a colour, every point in one,
    // the last joined to the first where they meet across the top.
    function sidesOf(found) {
        const sides = []
        for (const one of found) {
            const last = sides[sides.length - 1]
            if (last && last[0].colour === one.colour) last.push(one)
            else sides.push([one])
        }
        if (sides.length > 1 && sides[0][0].colour === sides[sides.length - 1][0].colour) sides[0] = sides.pop().concat(sides[0])
        return sides.length > 1 ? sides : null
    }

    // A shared web's sides for its legend: one a colour, named for the
    // questionnaires drawn in it.
    function sidesNamed(together) {
        const sides = []
        for (const one of together) {
            const colour = colourOf(dimensionsOf(one)[0])
            const side = sides.find((each) => each.colour === colour)
            if (side) side.label += " & " + titleOf(one)
            else sides.push({ colour: colour, label: titleOf(one) })
        }
        return sides
    }

    // "You" in the chart's colour, or, for a web split between
    // questionnaires, each side in its own colour under its own name.
    function legend(colour, parts) {
        const key = document.createElement("p")
        key.className = "legend"
        for (const part of parts || [{ colour: colour, label: "You" }]) {
            const item = document.createElement("span")
            item.className = "legend__item"
            item.innerHTML = '<i class="legend__you"></i><span></span>'
            item.firstChild.style.setProperty("--chart", part.colour || "var(--accent)")
            item.lastChild.textContent = part.label
            key.appendChild(item)
        }
        key.insertAdjacentHTML("beforeend", '<span class="legend__item"><i class="legend__average"></i>The average person</span>')
        return key
    }

    /* ---------------------------- results screen -------------------------- */

    // A section's name, with a dot in the colour its figure is drawn in. The
    // colour is written onto the section as `--chart`, so anything in it
    // without a colour of its own reads in it.
    function openSection(into, label, colour, locked) {
        const section = document.createElement("section")
        section.className = "result" + (locked ? " result--locked" : "")
        section.style.setProperty("--chart", colour || "var(--gold)")

        const heading = document.createElement("h2")
        heading.className = "result__name"
        heading.innerHTML = '<i class="result__dot" aria-hidden="true"></i><span></span>'
        heading.lastChild.textContent = label
        section.appendChild(heading)

        const body = document.createElement("div")
        body.className = "result__body"
        section.appendChild(body)
        into.appendChild(section)
        return { section: section, body: body }
    }

    function titleOf(name) {
        return QUESTIONNAIRES[name].name || name
    }

    function onLevel(list, level) {
        return list.some((dimension) => dimensions[dimension][0].level === level)
    }

    function rowHead(dimension, standing) {
        const head = document.createElement("div")
        head.className = "row__head"
        head.innerHTML = '<p class="row__name"></p><p class="row__stand"></p>'
        head.firstChild.textContent = dimension
        head.lastChild.innerHTML = standing
        return head
    }

    function percentileBar(share) {
        const bar = document.createElement("div")
        bar.className = "bar"
        bar.innerHTML =
            '<div class="bar__track"><div class="bar__fill" style="width:' + share + '%"></div><i class="bar__mean"></i><i class="bar__you" style="left:' + share +
            '%"></i></div><div class="bar__scale"><span>Lower</span><span>Average</span><span>Higher</span></div>'
        return bar
    }

    // One row per dimension: its standing, the bar, and the prediction with
    // the vote on it. `scored` came through `dimensionsOf`, so a norm is
    // guaranteed. Locked, the same rows with everything earned blurred.
    function rows(list, locked) {
        const holder = document.createElement("div")
        holder.className = "rows"

        for (const dimension of list) {
            const norm = normOf(dimension)
            const standing = locked ? null : comparison(dimension)
            const reading = norm.interpretations && (locked ? norm.interpretations.mid : norm.interpretations[tercile(standing.proportion)])
            const row = document.createElement("div")
            row.className = "row"
            row.dataset.dimension = dimension
            row.style.setProperty("--chart", hueOf(dimension) || "var(--accent)")

            const head = rowHead(dimension, locked ? "Higher than <b>00%</b> of people" : sentence(standing.direction) + " than <b>" + standing.share + "%</b> of people")
            if (locked) head.lastChild.classList.add("blank")
            row.appendChild(head)

            const bar = percentileBar(locked ? 50 : standing.centile)
            if (locked) bar.classList.add("blank")
            row.appendChild(bar)

            if (reading) {
                const prediction = document.createElement("p")
                prediction.className = "row__reading" + (locked ? " blank" : "")
                prediction.textContent = sentence(reading)
                row.appendChild(prediction)
                if (!locked) row.appendChild(voteButtons(dimension))
            }
            holder.appendChild(row)
        }
        return holder
    }

    // A section per questionnaire of this level with something to show — or,
    // locked, a blurred taste of all of them. The figures that stand in for a
    // whole questionnaire take no rows: they say everything it has to say.
    // `teaser` is the taste the way on carries of this level, which is locked
    // too and is the same drawing everywhere but on level 1 (see
    // `renderOldTheories`).
    function renderResults(into, level, locked, teaser) {
        into.innerHTML = ""

        if (locked) {
            const progress = levelProgress(level)
            const left = progress.size - progress.answered
            const note = document.createElement("div")
            note.className = "taste"
            // A level skipped (`skipLevel` in app.js) owes no answers: the way
            // to its results is going back and taking it, not answering on.
            note.innerHTML = progress.skipped
                ? "<span>You skipped this level. To take it after all, go back to its first screen and press <b>Continue</b>.</span>"
                : "<span><b>" + left + " more answer" + (left === 1 ? "" : "s") + '</b> unlocks this</span><span class="taste__meter" aria-hidden="true"><i style="width:' +
                  progress.share + '%"></i></span>'
            into.appendChild(note)
        }

        for (const name of RUN) {
            if (climb.CLIMB_OF.indexOf(name) !== -1) {
                if (name !== CLIMB_FIRST || !climb.CLIMB_OF.some((one) => onLevel(dimensionsOf(one), level))) continue
                if (!locked && !climb.climbed()) continue
                openSection(into, "The Last Year", colourOf("Emotional Intensity") || colourOf("Anxiety"), locked).body.appendChild(climb.renderClimb(locked))
                continue
            }

            // The heads are the same for the `regulation` block's three: drawn
            // once, where the first falls, and skipped where the other two would.
            if (heads.HEADS_OF.indexOf(name) !== -1) {
                if (name !== HEADS_FIRST || !heads.HEADS_OF.some((one) => onLevel(dimensionsOf(one), level))) continue
                if (!locked && !heads.headed()) continue
                openSection(into, "Mind & Heart", colourOf("Emotional Arousal") || colourOf("Self-Control"), locked).body.appendChild(heads.renderHeads(locked))
                continue
            }

            // And the `opinions` block's four are one figure too, the plane
            // and the spectra under it.
            if (stance.STANCE_OF.indexOf(name) !== -1) {
                if (name !== STANCE_FIRST || !stance.STANCE_OF.some((one) => onLevel(dimensionsOf(one), level))) continue
                if (!locked && !stance.ready()) continue
                openSection(into, "Where You Stand", colourOf("Sharing") || colourOf("Suspicion"), locked).body.appendChild(stance.renderStance(locked))
                continue
            }

            // The sexuality level's volcano, drawn from the Desire items.
            // Never in the taste of the level (`teaser`, the way on and the
            // fork cards), and nowhere while it is hidden (`results: false`):
            // see the head of js/figures/volcano.js.
            if (name === volcano.VOLCANO_OF) {
                if (teaser || !onLevel(dimensionsOf(name), level)) continue
                if (!locked && volcano.declined()) {
                    declinedSection(into, "Desire", colourOf(volcano.DIMENSION), volcano.renderVolcano(true))
                    continue
                }
                if (!locked && !volcano.ready()) continue
                openSection(into, "Desire", colourOf(volcano.DIMENSION), locked).body.appendChild(volcano.renderVolcano(locked))
                continue
            }

            // The sexuality level's crowd.
            if (name === kinks.KINKS_OF) {
                if (!onLevel(dimensionsOf(name), level)) continue
                if (!locked && kinks.declined()) {
                    declinedSection(into, "Vanilla or Kinky", colourOf(kinks.DIMENSION), kinks.renderKinks(true))
                    continue
                }
                if (!locked && !kinks.ready()) continue
                openSection(into, "Vanilla or Kinky", colourOf(kinks.DIMENSION), locked).body.appendChild(kinks.renderKinks(locked))
                continue
            }

            // The Light & Dark level's scales, the deeds weighed on two sides.
            if (name === balance.BALANCE_OF) {
                if (!onLevel(dimensionsOf(name), level)) continue
                if (!locked && balance.declined()) {
                    declinedSection(into, "Light & Dark", colourOf(balance.DIMENSION), balance.renderBalance(true))
                    continue
                }
                if (!locked && !balance.ready()) continue
                openSection(into, "Light & Dark", colourOf(balance.DIMENSION), locked).body.appendChild(balance.renderBalance(locked))
                continue
            }

            // Truth & Lies' chameleon. The LPQ carries no norms either, so
            // it goes through `dimensionsIn` like the wheel and the hero
            // card, and every channel is a reach along its own scale.
            if (name === chameleon.CHAMELEON_OF) {
                if (!onLevel(dimensionsIn(name), level) || (!locked && !chameleon.ready())) continue
                openSection(into, titleOf(name), colourOf(chameleon.DIMENSION), locked).body.appendChild(chameleon.renderChameleon(locked))
                continue
            }

            // The Hyborian Age's hero card carries no norms, so it goes
            // through `dimensionsIn` like the wheel; the section is bare,
            // the cards being boxes enough.
            if (name === hyborian.HYBORIAN_OF) {
                if (!onLevel(dimensionsIn(name), level) || (!locked && !hyborian.ready())) continue
                const opened = openSection(into, titleOf(name), colourOf(hyborian.HERO_ON[0]), locked)
                opened.section.classList.add("result--bare")
                opened.body.appendChild(hyborian.renderHyborian(locked))
                continue
            }

            // The Unknown's two pages, one section for the questionnaires
            // the role is read from, drawn where the first of them falls
            // and skipped where the other would; no norms, so through
            // `dimensionsIn`, and bare, the pages being boxes enough.
            if (lovecraftian.LOVECRAFTIAN_OF.indexOf(name) !== -1) {
                if (name !== LOVECRAFTIAN_FIRST || !onLevel(dimensionsIn(name), level) || (!locked && !lovecraftian.ready())) continue
                const opened = openSection(into, titleOf(name), colourOf(lovecraftian.ROLE_ON[0]), locked)
                opened.section.classList.add("result--bare")
                opened.body.appendChild(lovecraftian.renderLovecraftian(locked))
                continue
            }

            if (name === archetype.ARCHETYPE_OF) {
                if (!onLevel(dimensionsOf(name), level)) continue
                const type = archetype.aiArchetype()
                if (!locked && !type) continue
                openSection(into, titleOf(name), colourOf(archetype.ARCHETYPE_ON[0]), locked).body.appendChild(archetype.renderArchetype(type, locked))
                continue
            }

            // The wheel carries no norms, so its test for being on this level
            // goes through `dimensionsIn`.
            if (name === wheel.WHEEL_OF) {
                if (!onLevel(dimensionsIn(name), level) || (!locked && !wheel.leading().length)) continue
                openSection(into, titleOf(name), undefined, locked).body.appendChild(wheel.renderWheel(locked))
                continue
            }

            // So does the reasoning, which is read the same way: the four
            // kinds against each other, and nobody else.
            if (name === reasoning.REASONING_OF) {
                if (!onLevel(dimensionsIn(name), level) || (!locked && !reasoning.ready())) continue
                openSection(into, titleOf(name), undefined, locked).body.appendChild(reasoning.renderReasoning(locked))
                continue
            }

            // Questionnaires sharing a web share a section, drawn where the
            // first of them falls and skipped where the others would.
            const together = chartOf(name) || [name]
            if (together[0] !== name) continue
            const owned = [].concat(...together.map(dimensionsOf))
            const inLevel = owned.filter((dimension) => dimensions[dimension][0].level === level)
            const shown = locked ? inLevel : inLevel.filter((dimension) => score(dimension) !== undefined)
            if (!shown.length) continue

            const label = together.map(titleOf).join(" & ")
            const joint = together.length > 1
            const opened = openSection(into, label, colourOf(shown[0]), locked)
            const body = opened.body

            if (name === sea.SEA) {
                body.appendChild(sea.renderSea(locked))
            } else if (name === soma.SOMA) {
                body.appendChild(soma.renderSoma(locked))
            } else if (name === theories.OLD_THEORIES_OF) {
                // Two cards already; a card round the pair would be a box in a box.
                opened.section.classList.add("result--bare")
                body.appendChild(theories.renderOldTheories(locked, teaser))
            } else {
                let drawn
                if (chartOf(name)) {
                    const chart = figureHolder(
                        locked ? "Blurred preview of your " + label.toLowerCase() + ", still locked" : "Spider chart of your " + label.toLowerCase() + " dimensions",
                        joint ? "result__chart--joint" : "",
                        locked,
                    )
                    body.appendChild(chart.holder)
                    drawn = drawSpider(chart.figure, owned, locked, joint, !joint)
                    if (drawn.compared) body.appendChild(legend(drawn.colour, joint ? sidesNamed(together) : null))
                }
                // A shared web is the whole of its section: its points give
                // each standing on hover, and rows under a dozen axes are a
                // second, longer telling of the same thing.
                if (!joint) {
                    const under = body.appendChild(rows(shown, locked))
                    if (drawn && !locked) linkWeb(drawn.marks, under)
                }
            }
        }

        markLone(into)

        // What the level was worth, asked once under the whole of it — never
        // on a level still locked, where there is nothing yet to think of.
        // It is no `.result`, so it neither counts towards the lone rule nor
        // breaks open with the sections. The way to share what was opened
        // comes under it, on the same terms.
        if (!locked && into.querySelector(".result")) {
            into.appendChild(starRating(level))
            // Nothing to share where every section was declined.
            if (into.querySelector(".result:not(.result--declined)")) into.appendChild(levelShare(level))
        }
    }

    // A figure whose questions were mostly declined ("I'd rather not say",
    // `declined` in app.js), on a level that is otherwise finished. There is
    // nothing of the person's to draw it from, so it is drawn as its locked
    // self — blurred, from the stand-in values, which is the shape of what the
    // questions read and nothing of anybody's — with a line saying why in
    // place of the Locked badge, since nothing is left to unlock. No vote:
    // there is no reading to agree with.
    function declinedSection(into, label, colour, built) {
        const opened = openSection(into, label, colour, true)
        opened.section.classList.add("result--declined")
        opened.body.appendChild(built)
        for (const badge of opened.body.querySelectorAll(".result__lock")) badge.remove()
        const said = document.createElement("p")
        said.className = "result__declined"
        said.textContent = "You chose not to answer these questions"
        opened.body.appendChild(said)
    }

    // The foot of a finished level carries a taste of the next: the same
    // locked rendering with the rows and the note taken out — a blurred figure
    // is the hook, blurred rows only look like a page that failed to load — and
    // how long the level takes where the Locked badge was (`about`, the
    // timeline's `minutes` as app.js words it) — a few minutes reads as less
    // of a climb than forty answers — or, for a level with no minutes
    // written, the count of answers still to go. "Next" stands large over it
    // with the level's title small underneath — or, at a fork, where the
    // level's number is not yet decided, the `word` handed in (the level's
    // name) and no title.
    //
    // Whatever words a figure sets round itself go with the rows, for the same
    // reason: a lead line over a blurred name and a blurred reading (the
    // compass, the wheel), a legend for a point that is not anybody's, the
    // plane's pole labels crowding a card a third of the width they were
    // written for, and the opinions' blurred spectra.
    const NOT_TEASED = [
        ".rows",
        ".balance__readings",
        ".taste",
        ".result__lock",
        ".legend",
        ".stance__legend",
        ".stance__pole",
        ".stance__beyond",
        ".compass__all > p",
        ".wheel__all > p",
    ].join(", ")

    function renderTeaser(into, level, title, word, about) {
        renderResults(into, level, true, true)

        for (const extra of into.querySelectorAll(NOT_TEASED)) extra.remove()
        for (const section of into.querySelectorAll(".result")) {
            if (!section.querySelector(".result__body").children.length) section.remove()
        }

        const progress = levelProgress(level)
        const left = progress.size - progress.answered
        for (const body of into.querySelectorAll(".result__body")) {
            const badge = document.createElement("span")
            badge.className = "result__lock"
            badge.textContent = (about || left + " more answer" + (left === 1 ? "" : "s")) + " to unlock"
            body.appendChild(badge)
        }

        const head = document.createElement("div")
        head.className = "level__next-head"
        head.innerHTML = '<p class="level__next-word"></p><p class="level__next-title"></p>'
        head.firstChild.textContent = word || "Next"
        head.lastChild.textContent = title
        head.lastChild.hidden = !title
        into.insertBefore(head, into.firstChild)

        markLone(into)
        into.hidden = !into.querySelector(".result")
    }

    // A level with one section does not name it: the level's own name has.
    function markLone(into) {
        const sections = into.querySelectorAll(".result")
        for (const section of sections) section.classList.toggle("result--lone", sections.length === 1)
    }

    /* -------------------------- opening what was won ---------------------- */

    const OPEN_SETTLE = 300 // ms between scrolling to a section and opening it
    const OPEN_GAP = 900 // ms between one section opening and the next

    function sealSections(into, foot) {
        for (const section of into.querySelectorAll(".result")) section.classList.add("result--sealed")
        const rating = into.querySelector(".rating")
        if (rating) rating.classList.add("rating--sealed")
        const share = into.querySelector(".levelshare")
        if (share) share.classList.add("levelshare--sealed")
        if (foot) foot.classList.add("level__foot--sealed")
    }

    // Sections break open one at a time, each with a spray out of its middle,
    // and the way on arrives last. A click opens the rest at once.
    function openSections(into, foot) {
        const sections = Array.prototype.slice.call(into.querySelectorAll(".result"))
        let hurried = false

        // The rating arrives with the way on, once there is nothing left to
        // watch appear: it is asked about what has just been read.
        const unfoot = () => {
            const rating = into.querySelector(".rating")
            if (rating) rating.classList.remove("rating--sealed")
            const share = into.querySelector(".levelshare")
            if (share) share.classList.remove("levelshare--sealed")
            if (foot) foot.classList.remove("level__foot--sealed")
        }
        const hurry = () => {
            hurried = true
            for (const section of sections) section.classList.remove("result--sealed")
            unfoot()
        }

        if (still()) return hurry()

        let at = 0
        const step = () => {
            const section = hurried ? null : sections[at++]
            if (!section) {
                document.removeEventListener("click", hurry)
                unfoot()
                // Out of whichever way on is showing: the one button, or
                // either side of a fork.
                setTimeout(() => {
                    for (const button of foot ? foot.querySelectorAll(".btn") : []) {
                        if (button.getClientRects().length) burst(button, "#d9a441", { count: 20, reach: 70 })
                    }
                }, 320)
                return
            }
            if (section.getBoundingClientRect().bottom > window.innerHeight) section.scrollIntoView({ behavior: "smooth", block: "center" })
            setTimeout(() => {
                section.classList.remove("result--sealed")
                section.classList.add("result--opening")
                burst(section, "#d9a441", { count: 26, reach: 150 })
                setTimeout(step, OPEN_GAP)
            }, OPEN_SETTLE)
        }

        // Registered late on purpose: the click that waved the curtain past is
        // still on its way up the page and would otherwise be caught here.
        setTimeout(() => {
            document.addEventListener("click", hurry, { once: true })
            step()
        }, 420)
    }

    /* ------------------------- the profile and the card ------------------- */

    // The web carries what a level's results name under its own name: a
    // dimension with norms, unless its questionnaire is read back as one
    // figure (the archetype, the wheel, the climb) or is written
    // `profile: false` — or, written `profile: true`, a dimension whose level
    // names it whether or not it has norms (the reasoning's four; one without
    // norms is drawn as its reach, with no average person on its axis).
    function onProfile(dimension) {
        const name = dimensions[dimension][0].questionnaire
        if (name === archetype.ARCHETYPE_OF || name === wheel.WHEEL_OF || climb.CLIMB_OF.indexOf(name) !== -1) return false
        if (QUESTIONNAIRES[name].profile === false) return false
        if (QUESTIONNAIRES[name].profile === true) return true
        return !!normOf(dimension)
    }

    // The web's axes, clockwise from the top. Read off how the dimensions
    // correlate in the answers collected, so that neighbours tend to stand high
    // or low together and a shape has sides to it rather than spikes. Each
    // questionnaire's stay side by side: an unfinished web joins only
    // neighbouring axes, and a level's dimensions scattered round it would be
    // loose points until the last level was done. Fixed, where the order
    // written followed each run's own draw of levels, so that two people's webs
    // can be laid side by side. `data/collected/cleaning.qmd` (**Dimension
    // correlations**) reads this list, works out the best order on the runs so
    // far and says when it is no longer this one. A dimension not named here
    // comes after, in the order it is written in.
    const WEB_ORDER = [
        "Bodily Clarity",
        "Bodily Awareness",
        "Bodily Sensitivity",
        "Curiosity",
        "Patience",
        "Humility",
        "Diligence",
        "Sociability",
        "Emotionality",
        "Alive",
        "Safe",
        "Enticing",
    ]
    const placeOnWeb = (dimension) => (WEB_ORDER.indexOf(dimension) === -1 ? WEB_ORDER.length : WEB_ORDER.indexOf(dimension))

    const PROFILE = dimensionOrder.filter(onProfile).sort((one, two) => placeOnWeb(one) - placeOnWeb(two))

    // How much of the web is drawn: what the badge at the head of the shelf
    // fills its ring to. It is the same count the note under the web reads, so
    // the bar and the panel can never disagree about how far along it is.
    function profileShare() {
        const found = PROFILE.filter((dimension) => score(dimension) !== undefined).length
        return { found: found, of: PROFILE.length, share: PROFILE.length ? found / PROFILE.length : 0 }
    }

    const CARD_WIDTH = 1200
    const CARD_HEIGHT = 630
    const CARD_LEAST = 3 // dimensions needed before there is a web to show

    function cardValues() {
        const values = {}
        for (const dimension of PROFILE) {
            const value = score(dimension)
            if (value !== undefined) values[dimension] = value
        }
        return Object.keys(values).length >= CARD_LEAST ? values : null
    }

    // The whole web on one image, on the same geometry the panel draws, with a
    // gap where a dimension is still unanswered.
    function drawCard(values) {
        const canvas = document.createElement("canvas")
        canvas.width = CARD_WIDTH
        canvas.height = CARD_HEIGHT
        canvas.className = "card__canvas"

        const c = canvas.getContext("2d")
        const sans = 'ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif'
        const serif = 'ui-serif, "Iowan Old Style", Georgia, serif'
        const held = PROFILE.filter((dimension) => values[dimension] !== undefined)

        const deep = c.createLinearGradient(0, 0, 0, CARD_HEIGHT)
        deep.addColorStop(0, "#0a0f1c")
        deep.addColorStop(1, "#020308")
        c.fillStyle = deep
        c.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)

        const glow = c.createRadialGradient(600, 40, 0, 600, 40, 760)
        glow.addColorStop(0, "rgba(124, 92, 255, 0.26)")
        glow.addColorStop(1, "rgba(124, 92, 255, 0)")
        c.fillStyle = glow
        c.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT)

        c.strokeStyle = "rgba(255, 255, 255, 0.1)"
        c.lineWidth = 2
        c.strokeRect(1, 1, CARD_WIDTH - 2, CARD_HEIGHT - 2)

        c.textBaseline = "alphabetic"
        c.letterSpacing = "0.34em"
        c.font = "700 15px " + sans
        c.fillStyle = "#22d3ee"
        c.fillText("THE ABYSS TEST", 72, 78)

        c.letterSpacing = "0px"
        c.font = "italic 19px " + serif
        c.fillStyle = "#9aa4bd"
        c.fillText("The Science-based Assessment of Deep Personality", 72, 108)

        c.letterSpacing = "0.16em"
        c.font = "600 13px " + sans
        c.fillStyle = "#7d879e"
        c.textAlign = "right"
        c.fillText(held.length + " OF " + PROFILE.length + " DIMENSIONS", CARD_WIDTH - 72, 78)
        c.textAlign = "left"
        c.letterSpacing = "0px"

        const centreX = 600
        const centreY = 362
        const radius = 176
        const spot = (position, distance) => {
            const angle = (Math.PI * 2 * position) / PROFILE.length - Math.PI / 2
            return [centreX + Math.cos(angle) * distance, centreY + Math.sin(angle) * distance]
        }
        const trace = (points, close) => {
            c.beginPath()
            points.forEach(([x, y], at) => (at === 0 ? c.moveTo(x, y) : c.lineTo(x, y)))
            if (close) c.closePath()
        }

        c.strokeStyle = "rgba(255, 255, 255, 0.1)"
        c.lineWidth = 1
        for (let ring = 1; ring <= 3; ring++) {
            trace(PROFILE.map((_, position) => spot(position, radius * outward(ring / 3))), true)
            c.stroke()
        }
        PROFILE.forEach((_, position) => {
            trace([[centreX, centreY], spot(position, radius)], false)
            c.stroke()
        })

        // The average person: closed when there is a mean on every axis, and
        // otherwise between neighbouring axes that have one, with a gap across
        // those that have none — the same as the web above the buttons.
        const means = {}
        PROFILE.forEach((dimension, position) => {
            if (normOf(dimension)) means[position] = spot(position, AVERAGE_ON_WEB * radius)
        })
        c.setLineDash([6, 5])
        c.strokeStyle = "#767c92"
        c.lineWidth = 2
        if (Object.keys(means).length === PROFILE.length) {
            trace(Object.values(means), true)
            c.stroke()
        } else {
            for (let position = 0; position < PROFILE.length; position++) {
                const next = (position + 1) % PROFILE.length
                if (!means[position] || !means[next]) continue
                trace([means[position], means[next]], false)
                c.stroke()
            }
        }
        c.setLineDash([])

        const yours = {}
        PROFILE.forEach((dimension, position) => {
            if (values[dimension] !== undefined) yours[position] = spot(position, onWeb(dimension, values[dimension]) * radius)
        })

        c.strokeStyle = "#7c5cff"
        c.lineWidth = 2.5
        c.lineJoin = "round"
        if (held.length === PROFILE.length) {
            trace(Object.values(yours), true)
            c.fillStyle = "rgba(124, 92, 255, 0.22)"
            c.fill()
            c.stroke()
        } else {
            for (let position = 0; position < PROFILE.length; position++) {
                const next = (position + 1) % PROFILE.length
                if (!yours[position] || !yours[next]) continue
                trace([yours[position], yours[next]], false)
                c.stroke()
            }
        }

        PROFILE.forEach((dimension, position) => {
            if (!yours[position]) return
            c.beginPath()
            c.arc(yours[position][0], yours[position][1], 5.5, 0, Math.PI * 2)
            c.fillStyle = dimensions[dimension][0].color || "#7c5cff"
            c.fill()
            c.strokeStyle = "#05070d"
            c.lineWidth = 2
            c.stroke()
        })

        c.font = "600 12px " + sans
        PROFILE.forEach((dimension, position) => {
            const [x, y] = spot(position, radius + 28)
            c.fillStyle = values[dimension] === undefined ? "#565c70" : "#cfd4e4"
            c.textAlign = Math.abs(x - centreX) < 8 ? "center" : x > centreX ? "left" : "right"
            const words = dimension.split(" ")
            words.forEach((word, line) => c.fillText(word, x, y + (line - (words.length - 1) / 2) * 15 + 4))
        })
        c.textAlign = "left"

        c.font = "600 13px " + sans
        c.strokeStyle = "#7c5cff"
        c.lineWidth = 2.5
        trace([[72, 596], [96, 596]], false)
        c.stroke()
        c.fillStyle = "#868fa6"
        c.fillText("You", 106, 601)

        c.setLineDash([6, 5])
        c.strokeStyle = "#767c92"
        c.lineWidth = 2
        trace([[166, 596], [190, 596]], false)
        c.stroke()
        c.setLineDash([])
        c.fillText("The average person", 200, 601)

        c.letterSpacing = "0.2em"
        c.fillStyle = "#5d6478"
        c.textAlign = "right"
        c.fillText("TAKE IT AT " + location.host.toUpperCase(), CARD_WIDTH - 72, 601)
        c.textAlign = "left"
        c.letterSpacing = "0px"

        return canvas
    }

    function cardLink(values) {
        const pairs = Object.keys(values)
            .map((dimension) => dimension + "~" + values[dimension].toFixed(2))
            .join(",")
        return location.origin + location.pathname + "?card=1&s=" + encodeURIComponent(pairs) + "&source=" + SHARED_SOURCE
    }

    // What a run begun from somebody's shared link is filed as (`?source=`):
    // the sharer's own source with `_shared1` after it, so that people who came
    // by way of a friend's results can be told apart from the ones a study
    // sent, and still be counted towards the study that started the chain
    // (`SONA_shared1`, `Unknown_shared1`). A share of a share counts up rather
    // than adding another (`SONA_shared2`), so the number is how many hands the
    // link passed through and the name stays short however far it travels.
    // The SONA credit is offered to `SONA` exactly, so a friend of a SONA
    // participant is not offered it.
    const SHARED_SOURCE = (() => {
        const chain = source.match(/^(.*)_shared(\d+)$/)
        return encodeURIComponent(chain ? chain[1] + "_shared" + (Number(chain[2]) + 1) : source + "_shared1")
    })()

    // A link is somebody else's text: only a dimension this build's profile
    // carries, at a number inside its own scale, gets drawn.
    function readCardLink() {
        const query = new URLSearchParams(location.search)
        if (query.get("card") !== "1" || !query.get("s")) return null

        const values = {}
        for (const pair of query.get("s").split(",")) {
            const [name, raw] = pair.split("~")
            const dimension = PROFILE.find((one) => one === name)
            if (!dimension) continue
            const value = Number(raw)
            const question = dimensions[dimension][0]
            if (!Number.isFinite(value) || value < question.lowest || value > question.highest) continue
            values[dimension] = value
        }
        return Object.keys(values).length >= CARD_LEAST ? values : null
    }

    function downloadCard(values) {
        drawCard(values).toBlob((blob) => {
            const url = URL.createObjectURL(blob)
            const a = document.createElement("a")
            a.href = url
            a.download = "abyss-card.png"
            a.click()
            URL.revokeObjectURL(url)
        })
    }

    // The card is the same web as the one above the buttons, so it is only
    // made when one of them is pressed.
    function renderShare(into) {
        const values = cardValues()
        const note = into.querySelector(".share__note")

        into.querySelector(".share").classList.toggle("share--waiting", !values)
        note.classList.remove("share__note--done")
        // A card wants CARD_LEAST axes; a battery with fewer never earns one, and
        // is not told to keep answering for it.
        note.textContent = values || PROFILE.length < CARD_LEAST ? "" : "Finish a few more dimensions to unlock your card."
        if (!values) return

        into.querySelector(".share__download").onclick = () => downloadCard(values)
        into.querySelector(".share__copy").onclick = () => {
            const link = cardLink(values)
            const said = () => {
                note.textContent = "Link copied. Whoever opens it sees this card, and can take the test themselves."
                note.classList.add("share__note--done")
            }
            if (navigator.clipboard) navigator.clipboard.writeText(link).then(said, () => (note.textContent = link))
            else note.textContent = link
        }
    }

    // Somebody else's card, opened from a link: nothing is recorded.
    function showVisit(values) {
        $("visit-title").textContent = "A profile from the Abyss"
        $("visit-note").textContent =
            "Somebody has shared " + Object.keys(values).length + " of their dimensions with you, drawn against the average person. Take the test to see your own."
        $("visit-card").className = "card"
        $("visit-card").innerHTML = ""
        $("visit-card").appendChild(drawCard(values))
        showScreen("card")
    }

    /* --------------------------- sharing a level -------------------------- */

    // Any level whose results are open can be shared on its own, from its
    // screen or from its panel at any time afterwards: as a link that shows
    // somebody else the same results, or as a picture of them.
    //
    // **The link carries the level's scores and nothing else.** Every
    // dimension of the level that has a score goes in it, whether or not it
    // is drawn, since a figure may read a dimension it does not name. The
    // exception is Desire while its volcano is hidden: nobody should pass on
    // scores about their arousal that they were never shown. No answer goes in
    // it but the birth month, and a day standing in for the birthday on the
    // same side of the cusp (`birthdayStandIn`), which is all the star sign
    // needs. The visitor's page draws the level from them
    // through the ordinary `renderResults`, with the engine told to read the
    // link's scores (`visit`) and with nothing on it that could be pressed:
    // no votes, no stars, no share of its own. The level is named by its
    // `key`, which is the same level for everybody, where its number is only
    // a place in one person's run.

    // Left out of a picture, and hidden on a visitor's page: what asks for an
    // answer, and what the picture is being taken with.
    const NOT_SHOWN = ".votes, [class*='__ask'], [class*='__vote'], .rating, .levelshare, .result__lock"

    function nameOfLevel(key) {
        const entry = Object.values(BATTERIES).flat().find((one) => one.key === key)
        return entry ? entry.name : key
    }

    // `own` is the same link for the participant's own account to keep (the
    // hub's dashboard opens it from a level done): it says `own` where a
    // shared one says where it came from, and is drawn as their results, not
    // somebody else's (`showLevelVisit`).
    function levelLink(level, own) {
        const unseen = (name) => name === volcano.VOLCANO_OF && !dimensionsOf(name).length
        const pairs = dimensionOrder
            .filter((dimension) => dimensions[dimension][0].level === level && score(dimension) !== undefined)
            .filter((dimension) => !unseen(dimensions[dimension][0].questionnaire))
            .map((dimension) => dimension + "~" + +score(dimension).toFixed(3))
        let link = location.origin + location.pathname + "?card=1&level=" + encodeURIComponent(ratingKey(level)) + "&s=" + encodeURIComponent(pairs.join(","))

        const birthday = onLevel(dimensionsOf(theories.OLD_THEORIES_OF), level) && theories.birthdayStandIn()
        if (birthday) link += "&m=" + birthday.month + (birthday.day === undefined ? "" : "&d=" + birthday.day)
        return link + (own ? "&own=1" : "&source=" + SHARED_SOURCE)
    }

    // A link is somebody else's text: only a level this build has, only its
    // own dimensions, only numbers inside their scales, and only a month and
    // a day that could be ones.
    function readLevelLink() {
        const query = new URLSearchParams(location.search)
        const key = query.get("level")
        if (query.get("card") !== "1" || !key || !query.get("s")) return null

        const levels = Array.from(new Set(dimensionOrder.map((dimension) => dimensions[dimension][0].level)))
        const level = levels.find((one) => ratingKey(one) === key)
        if (level === undefined) return null

        const values = {}
        for (const pair of query.get("s").split(",")) {
            const [name, raw] = pair.split("~")
            if (!known(name) || dimensions[name][0].level !== level) continue
            const value = Number(raw)
            const question = dimensions[name][0]
            if (!Number.isFinite(value) || value < question.lowest || value > question.highest) continue
            values[name] = value
        }
        if (!Object.keys(values).length) return null

        const answers = {}
        const month = Number(query.get("m"))
        const day = Number(query.get("d"))
        if (Number.isInteger(month) && month >= 1 && month <= 12) {
            answers["Demographics_BirthMonth"] = month
            if (Number.isInteger(day) && ((day >= 1 && day <= 31) || day === 99)) answers["Demographics_BirthDay"] = day
        }
        return { level: level, key: key, values: values, answers: answers, own: query.get("own") === "1" }
    }

    // Somebody else's level, opened from a link: nothing is recorded, and
    // nothing on it can be pressed. Or the participant's own, opened from the
    // hub's dashboard (`own`), drawn the same way from the scores the link
    // carries, and with the way back there in place of taking the test.
    function showLevelVisit(shared) {
        visit({ values: shared.values, answers: shared.answers })
        const name = nameOfLevel(shared.key)
        $("visit-title").textContent = name
        $("visit-eyebrow").textContent = shared.own ? "Your results" : "Shared with you"
        $("visit-note").textContent = shared.own ? "" : "Somebody has shared their results on " + name + " with you. Take the test to see your own."
        $("visit-note").hidden = shared.own
        $("visit-start").textContent = shared.own ? "Back to your profile" : "Take the test yourself"
        const holder = $("visit-card")
        holder.className = "visit__results"
        renderResults(holder, shared.level, false)
        for (const extra of holder.querySelectorAll(".rating, .levelshare")) extra.remove()
        showScreen("card")
    }

    // The level's results as one picture: its sections as they stand on the
    // page, without anything that asks for an answer, on the dark of the card
    // with the name of the test over it and the way to take it under it.
    function levelPicture(into, level) {
        const RATIO = 2
        const PAD = 44
        const HEAD = 112
        const FOOT = 60

        return snapshot(into, { skip: NOT_SHOWN, ratio: RATIO }).then((shot) => {
            const width = shot.width / RATIO + PAD * 2
            const height = HEAD + shot.height / RATIO + FOOT
            const canvas = document.createElement("canvas")
            canvas.width = width * RATIO
            canvas.height = height * RATIO
            const c = canvas.getContext("2d")
            c.scale(RATIO, RATIO)

            const sans = 'ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif'
            const serif = 'ui-serif, "Iowan Old Style", Georgia, serif'

            const deep = c.createLinearGradient(0, 0, 0, height)
            deep.addColorStop(0, "#0a0f1c")
            deep.addColorStop(1, "#020308")
            c.fillStyle = deep
            c.fillRect(0, 0, width, height)
            const glow = c.createRadialGradient(width / 2, 30, 0, width / 2, 30, width * 0.7)
            glow.addColorStop(0, "rgba(124, 92, 255, 0.24)")
            glow.addColorStop(1, "rgba(124, 92, 255, 0)")
            c.fillStyle = glow
            c.fillRect(0, 0, width, height)

            c.letterSpacing = "0.34em"
            c.font = "700 13px " + sans
            c.fillStyle = "#22d3ee"
            c.fillText("THE ABYSS TEST", PAD, 50)
            c.letterSpacing = "0px"
            c.font = "32px " + serif
            c.fillStyle = "#ffffff"
            c.fillText(nameOfLevel(ratingKey(level)), PAD, 90)

            c.drawImage(shot, PAD, HEAD, shot.width / RATIO, shot.height / RATIO)

            c.letterSpacing = "0.2em"
            c.font = "600 12px " + sans
            c.fillStyle = "#5d6478"
            c.textAlign = "right"
            c.fillText("TAKE IT AT " + location.host.toUpperCase(), width - PAD, height - 26)
            return canvas
        })
    }

    function saveBlob(blob, name) {
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = name
        a.click()
        URL.revokeObjectURL(url)
    }

    // Under a level's stars: a link, or a picture. The picture goes on the
    // clipboard where the browser allows it, and is saved as a file where it
    // does not. It is made when the button is pressed and not before, since
    // it is a copy of the whole page's worth of results.
    function levelShare(level) {
        const box = document.createElement("div")
        box.className = "levelshare"

        const ask = document.createElement("p")
        ask.className = "levelshare__head"
        ask.textContent = "Share these results"
        box.appendChild(ask)

        const actions = document.createElement("div")
        actions.className = "share__actions"
        const button = (words) => {
            const one = document.createElement("button")
            one.type = "button"
            one.className = "btn btn--ghost levelshare__button"
            one.textContent = words
            actions.appendChild(one)
            return one
        }
        const linkButton = button("Copy link")
        const imageButton = button("Copy as image")
        box.appendChild(actions)

        const note = document.createElement("p")
        note.className = "share__note"
        box.appendChild(note)
        const say = (words, done) => {
            note.textContent = words
            note.classList.toggle("share__note--done", !!done)
        }

        linkButton.addEventListener("click", () => {
            const link = levelLink(level)
            if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => say("Link copied. Whoever opens it sees these results, and can take the test themselves.", true), () => say(link))
            else say(link)
            burst(linkButton, "#d9a441", { count: 12, reach: 40 })
        })

        imageButton.addEventListener("click", () => {
            const into = box.parentElement
            const file = "abyss-" + ratingKey(level).toLowerCase() + ".png"
            imageButton.disabled = true
            say("Drawing the picture…")
            const made = levelPicture(into, level).then((canvas) => new Promise((resolve) => canvas.toBlob(resolve, "image/png")))
            const saved = () =>
                made.then(
                    (blob) => {
                        saveBlob(blob, file)
                        say("Saved as " + file + ".", true)
                    },
                    () => say("The picture could not be drawn in this browser."),
                )
            const copying = navigator.clipboard && window.ClipboardItem ? navigator.clipboard.write([new ClipboardItem({ "image/png": made })]) : Promise.reject()
            copying
                .then(() => say("Image copied. Paste it wherever you want to share it.", true), saved)
                .then(() => {
                    imageButton.disabled = false
                    burst(imageButton, "#d9a441", { count: 12, reach: 40 })
                })
        })

        return box
    }

    // Drawn in two places — the panel during the run and the last screen — so
    // it is handed the one to fill and finds its parts by class.
    function renderProfile(into) {
        const drawn = drawSpider(into.querySelector(".profile__web"), PROFILE)
        const key = into.querySelector(".profile__legend")
        key.innerHTML = ""
        if (drawn.compared) key.appendChild(legend(drawn.colour))

        // A battery may hold no normed scale at all, and then there is no web
        // to fill in rather than one with nothing revealed.
        into.querySelector(".profile__note").textContent = !PROFILE.length
            ? "This version of the test draws no profile web."
            : drawn.found === PROFILE.length
              ? "All " + PROFILE.length + " dimensions revealed."
              : drawn.found + " of " + PROFILE.length + " dimensions revealed. Keep answering to fill in the rest."

        renderShare(into)
    }

    // A taste of the far end, for the landing page: the figures the levels
    // close on, each drawn from the same stand-ins a locked level is drawn
    // from, so every one is nobody's result — and unblurred, since a figure
    // with nothing earned in it has nothing to hide. Each is the figure alone,
    // without the standings and readings that only mean something once
    // earned. Returns the figures, uncaptioned — the page says "examples of
    // feedback" once, over all of them; app.js cycles them.
    function renderShowcase() {
        const slides = []
        const slide = (figure) => {
            if (figure) slides.push(figure)
        }
        const fresh = () => document.createElementNS(SVG, "svg")

        // A run with nothing on the web has none to show, rather than an empty
        // frame for the first of them.
        if (PROFILE.length) {
            const web = fresh()
            drawSpider(web, PROFILE, true)
            slide(web)
        }

        if (known("Bodily Awareness")) {
            const body = fresh()
            soma.drawSoma(body, true)
            slide(body)
        }
        // The temperament plane rather than the sea, which is too much picture
        // for a frame this size. The climb is not here at all: its hill wants
        // its bars beside it to be read, and the bars alone were a chart of
        // four names with nothing to look at.
        if (known("Extraversion")) slide(theories.renderOldTheories(true).querySelector("svg.theory__figure"))
        // Where You Stand as its plane and the four poles round it, which are
        // what make it read as a compass; the spectra under it are left out.
        if (known("Sharing")) slide(stance.renderStance(true).querySelector(".stance__map"))
        if (known("Sage")) slide(wheel.renderWheel(true).querySelector("svg"))
        if (known("Verbal")) slide(reasoning.renderReasoning(true).querySelector("svg"))
        return slides
    }

    /* -------------------------- the shelf's badges ------------------------ */

    // A badge shows one square of a figure, in the figure's own coordinates:
    // where to look, and how much of it to keep. The figure is redrawn into
    // that square rather than scaled down into it, so a badge is a detail of
    // the person's own drawing at full sharpness rather than a thumbnail of
    // the whole — which at 58 pixels would be a smudge. The numbers are read
    // against the constants the figure file draws with, and a crop that falls
    // somewhere else is a figure whose geometry has moved.
    function crop(figure, x, y, side) {
        if (!figure) return null

        figure.setAttribute("viewBox", [x - side / 2, y - side / 2, side, side].join(" "))
        // Fill the square and let it clip.
        figure.setAttribute("preserveAspectRatio", "xMidYMid slice")
        // The button around it carries the label; the crop is decoration.
        figure.removeAttribute("role")
        figure.setAttribute("aria-hidden", "true")
        return figure
    }

    const figureIn = (built, selector) => built.querySelector(selector || "svg")

    // A badge that is a mark rather than a drawing: the star sign, the robot.
    function emblem(mark) {
        const token = document.createElement("span")
        token.className = "shelf__badge-emblem"
        token.textContent = mark
        return token
    }

    // The figure a finished level closed on, cropped to a square: the badge
    // the shelf mints for that level. The dispatch is `renderResults`'s, read
    // at the size of a token — a figure stands in for a questionnaire, and
    // the first of this level's questionnaires to name one is what the level
    // looks like. The drawing is pulled back out of the section its figure
    // builds, the way `renderShowcase` does; the two figures that are not
    // drawings hand back an emblem of their own instead. Null for a level
    // with nothing drawn on it, which is a badge of its number alone.
    function renderBadge(level) {
        for (const name of RUN) {
            if (!onLevel(dimensionsIn(name), level)) continue

            // The walker, with the hill they are on and the weather over it.
            if (climb.CLIMB_OF.indexOf(name) !== -1) {
                if (!climb.climbed()) continue
                return crop(figureIn(climb.renderClimb(false)), 115, 295, 150)
            }
            // The chart of the `regulation` block is HTML, and names and bars
            // cannot be read this small: the two organs stand for it instead.
            if (heads.HEADS_OF.indexOf(name) !== -1) {
                if (!heads.headed()) continue
                return heads.badge()
            }
            // The point on the plane and the quadrant round it, kept inside
            // the plane so a point near an edge does not crop into nothing.
            if (stance.STANCE_OF.indexOf(name) !== -1) {
                if (!stance.ready()) continue
                const at = stance.youAt().map((one) => Math.min(250, Math.max(70, one)))
                return crop(figureIn(stance.renderStance(false), "svg.stance__plane"), at[0], at[1], 140)
            }
            // The summit of the volcano: the cleft, what pools in it and
            // whatever spills over its lips. Hidden, it leaves the badge to
            // the kinks.
            if (name === volcano.VOLCANO_OF) {
                if (!dimensionsOf(name).length || !volcano.ready()) continue
                return crop(figureIn(volcano.renderVolcano(false)), volcano.VENT[0], volcano.VENT[1] + 36, 160)
            }
            // The person's band in the crowd, and its neighbours above and
            // below, kept inside the figure.
            if (name === kinks.KINKS_OF) {
                if (!kinks.ready()) continue
                const at = kinks.youAt()
                return crop(figureIn(kinks.renderKinks(false), "svg.kinks__crowd"), at[0], Math.min(250, Math.max(70, at[1])), 130)
            }
            if (name === archetype.ARCHETYPE_OF) {
                if (!archetype.aiArchetype()) continue
                return archetype.badge()
            }
            // The heavier pan, and the crowd standing in it.
            if (name === balance.BALANCE_OF) {
                if (!balance.ready()) continue
                const at = balance.youAt()
                return crop(figureIn(balance.renderBalance(false), "svg.balance__scales"), at[0], at[1], balance.CROWD_HIGH + 70)
            }
            // The eye on its turret, and whatever the skin round it has
            // turned: the one part of the animal that is the same size
            // whatever the answers were.
            if (name === chameleon.CHAMELEON_OF) {
                if (!chameleon.ready()) continue
                return crop(chameleon.portrait(), chameleon.HEAD[0], chameleon.HEAD[1], 170)
            }
            // The hero's face, out of the top of its painting.
            if (name === hyborian.HYBORIAN_OF) {
                if (!hyborian.ready()) continue
                return hyborian.badge()
            }
            // The role's head, out of its drawing.
            if (lovecraftian.LOVECRAFTIAN_OF.indexOf(name) !== -1) {
                if (!lovecraftian.ready()) continue
                return lovecraftian.badge()
            }
            if (name === wheel.WHEEL_OF) {
                if (!wheel.leading().length) continue
                return crop(figureIn(wheel.renderWheel(false)), 220, 176, 220)
            }
            // The four arms out of the centre, which is the whole of what the
            // compass says: its names are room round the shape.
            if (name === reasoning.REASONING_OF) {
                if (!reasoning.ready()) continue
                return crop(figureIn(reasoning.renderReasoning(false)), 260, 160, 252)
            }
            // The pool the torch throws, which is the lit part of the sea and
            // the part the creature is in.
            if (name === sea.SEA) return crop(figureIn(sea.renderSea(false)), 180, 155, 130)
            // The brain and the glow over it, without the signals running up
            // the nerves, which a badge is too small to watch.
            if (name === soma.SOMA) {
                const figure = document.createElementNS(SVG, "svg")
                soma.drawSoma(figure, false, true)
                return crop(figure, soma.BADGE[0], soma.BADGE[1], soma.BADGE[2])
            }
            // The star sign, out of the woodcut its stretch of the sky shows
            // on hover — or its glyphs, where the sky names two signs it
            // could be — and the temperament plane where there is no
            // birthday to read a sign from, which is a battery without the
            // first demographics.
            if (name === theories.OLD_THEORIES_OF) {
                const built = theories.renderOldTheories(false)
                const sky = built.querySelector("[data-glyph]")
                if (sky) return theories.badge(sky) || emblem(sky.dataset.glyph)
                // The point and the quarter round it (`badgeCrop`, which
                // knows where the woodcut is on its drawing).
                const plane = figureIn(built, "svg.theory__figure")
                const square = theories.badgeCrop(plane)
                if (!square) continue
                return crop(plane, square[0], square[1], square[2])
            }

            const together = chartOf(name)
            if (together) {
                const owned = [].concat(...together.map(dimensionsOf))
                if (!owned.length) continue
                const figure = document.createElementNS(SVG, "svg")
                const drawn = drawSpider(figure, owned, false, together.length > 1, together.length > 1 ? false : "still")
                return crop(figure, drawn.at.x, drawn.at.y, 2 * (drawn.at.r + 14))
            }
        }
        return null
    }

    /* ---------------------------- what was voted on ----------------------- */

    // Every key a vote can be filed under, in the order the results read, so
    // the saved file carries the whole set with `null` against the unvoted and
    // a run that stopped early has the same shape as one that finished. It
    // follows the dispatch in `renderResults`: a figure standing in for a
    // questionnaire names its own key; elsewhere a vote follows a prediction.
    // **A key is never renamed** (a figure's `*_KEY`, a dimension's `key`):
    // the votes of every run stack under it.
    function feedbackKeys() {
        const keys = []
        const from = {}
        // Two readings filing under one key would quietly share a vote, and
        // nothing downstream could tell them apart — the same fault `levelKey`
        // refuses in app.js, and the reason a dimension that is fed back wants
        // a `key` written beside its norms rather than one derived from the
        // words on screen.
        const add = (key, name) => {
            if (from[key] !== undefined && from[key] !== name) {
                throw new Error('two readings file under "' + key + '": ' + from[key] + " and " + name)
            }
            if (keys.indexOf(key) === -1) keys.push(key)
            from[key] = name
        }

        for (const name of RUN) {
            if (climb.CLIMB_OF.indexOf(name) !== -1) {
                if (name === CLIMB_FIRST) add(climb.CLIMB_KEY, climb.CLIMB_KEY)
            } else if (heads.HEADS_OF.indexOf(name) !== -1) {
                if (name === HEADS_FIRST) {
                    add(heads.HEART_KEY, heads.HEART_KEY)
                    add(heads.MIND_KEY, heads.MIND_KEY)
                }
            } else if (stance.STANCE_OF.indexOf(name) !== -1) {
                if (name === STANCE_FIRST) {
                    add(stance.STANCE_KEY, stance.STANCE_KEY)
                    add(stance.BELIEFS_KEY, stance.BELIEFS_KEY)
                }
            } else if (name === volcano.VOLCANO_OF) {
                // Hidden, it is never voted on.
                if (dimensionsOf(name).length) add(volcano.VOLCANO_KEY, volcano.VOLCANO_KEY)
            } else if (name === kinks.KINKS_OF) add(kinks.KINKS_KEY, kinks.KINKS_KEY)
            else if (name === balance.BALANCE_OF) add(balance.BALANCE_KEY, balance.BALANCE_KEY)
            else if (name === chameleon.CHAMELEON_OF) add(chameleon.CHAMELEON_KEY, chameleon.CHAMELEON_KEY)
            else if (name === archetype.ARCHETYPE_OF) add(archetype.ARCHETYPE_KEY, archetype.ARCHETYPE_KEY)
            // The god's card is not shown for now, so it files no vote.
            else if (name === hyborian.HYBORIAN_OF) add(hyborian.HERO_KEY, hyborian.HERO_KEY)
            else if (lovecraftian.LOVECRAFTIAN_OF.indexOf(name) !== -1) {
                if (name === LOVECRAFTIAN_FIRST) add(lovecraftian.ROLE_KEY, lovecraftian.ROLE_KEY)
            }
            else if (name === wheel.WHEEL_OF) add(wheel.WHEEL_KEY, wheel.WHEEL_KEY)
            else if (name === reasoning.REASONING_OF) add(reasoning.REASONING_KEY, reasoning.REASONING_KEY)
            else if (name === sea.SEA) add(sea.SEA_KEY, sea.SEA_KEY)
            else if (name === theories.OLD_THEORIES_OF) {
                // The star card is read off the birthday, which a battery
                // without the first demographics never asks.
                if (RUN.indexOf(theories.STARS_FROM) !== -1) add(theories.STARS_KEY, theories.STARS_KEY)
                add(theories.TEMPERAMENT_KEY, theories.TEMPERAMENT_KEY)
            } else {
                for (const dimension of dimensionsOf(name)) if (normOf(dimension).interpretations) add(feedbackKey(dimension), dimension)
            }
        }
        return keys
    }

    // Written in at the start: the object handed over is the one the file is
    // made of, so voting only ever replaces a null.
    for (const key of feedbackKeys()) if (feedback[key] === undefined) feedback[key] = null

    return {
        renderShowcase: renderShowcase,
        renderResults: renderResults,
        renderTeaser: renderTeaser,
        renderBadge: renderBadge,
        sealSections: sealSections,
        openSections: openSections,
        renderProfile: renderProfile,
        profileShare: profileShare,
        readCardLink: readCardLink,
        showVisit: showVisit,
        readLevelLink: readLevelLink,
        levelLink: levelLink,
        showLevelVisit: showLevelVisit,
        hideTip: hideTip,
    }
}
