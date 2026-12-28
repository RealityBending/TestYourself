# The crowd the kinks are read against (`kinks` in `content/block_sex.js`): how
# many of the level's twenty-four items turn people on, worked out from the Big
# Kink Survey's public subsample by scoring its adults the way the level scores
# its own.
#
# STILL A PLACEHOLDER, and a better one. Nobody has been asked these items as
# the grid asks them, so every item is stood in for by the nearest thing the
# survey asked, under two rules that the first norm (September 2026) broke, and
# which made it far too kinky a crowd (somebody turned on by five of the
# twenty-four was told they were kinkier than 19% of people):
#
#   1. A TURN-ON IS NOT ANY AROUSAL AT ALL. The survey rates 0 (not arousing) to
#      5 (extremely) and the first norm counted anything above 0. Beside "I'm
#      open to it", which takes the lukewarm answers here, "It turns me on" is
#      nearer the upper half of that scale: 3 or more (`TURNS_ON`), and agreeing
#      at 2 or 3 of 3 for the two items asked as agreement (`AGREES`). Where
#      exactly the line falls is a judgement, so the script prints the norm a
#      step either side of it as well.
#   2. A SIDE IS AN ITEM. Tying somebody up and being tied up are two items
#      here and one interest there, so somebody who likes one side of it counts
#      one of two and not one of one. The survey's own "me or someone else?"
#      says which side, where it asked; where it did not (rough, anal, being
#      held back) the side is taken from whether somebody is more aroused by
#      dominating or by submitting, and both when neither.
#
# Two items have nothing like them in the survey (sexting, filming), so the
# share is of the other twenty-two. And whose crowd it is: people who chose to
# take a long survey about kinks. In a probability sample of US adults
# (Herbenick et al., 2017, PLoS ONE 12(7), e0181198, Table 5) 29% found tying up
# or being tied up at all appealing and 24% anal sex, where the survey has 57%
# and 73% aroused at all, so this crowd is, if anything, still too kinky. It is
# replaced by the app's own as soon as the app has one.
#
# The data are fetched, checked and described by `norms_bks.R`, which has to
# have been run once: this script only reads the file it leaves in `bks/`.

here <- local({
  run <- sub("^--file=", "", grep("^--file=", commandArgs(FALSE), value = TRUE))
  if (length(run) > 0) dirname(run[1]) else tryCatch(dirname(sys.frame(1)$ofile), error = function(e) ".")
})
if (!exists("paste_lines")) source(file.path(here, "common.R"))

rule("KINKS  ->  content/block_sex.js (`kinks`)")

TURNS_ON <- 3 # of 5
AGREES <- 2 # of 3
ITEMS <- 24 # on the level

BKS_FILE <- file.path(here, "bks", "BKSPublic.csv")
if (!file.exists(BKS_FILE)) stop("bks/BKSPublic.csv is not there: run norms_bks.R once, which fetches it")
raw <- utils::read.csv(BKS_FILE, check.names = FALSE, stringsAsFactors = FALSE, na.strings = "", encoding = "UTF-8")

# A column by its whole name or by the start of it, matched exactly once.
column <- function(prefix) {
  hit <- if (prefix %in% names(raw)) prefix else names(raw)[startsWith(names(raw), prefix)]
  if (length(hit) != 1) stop("BKS column '", prefix, "' matches ", length(hit), " columns")
  raw[[hit]]
}

# Adults, and those the category question was put to (as in `norms_bks.R`).
raw <- raw[!is.na(raw$age) & raw$age != "14-17" & !is.na(column("Common things: Check all")), ]

# A blank is an interest whose category was not ticked, which is a 0.
rated <- function(prefix) {
  x <- suppressWarnings(as.numeric(column(prefix)))
  ifelse(is.na(x), 0, x)
}
ticked <- function(prefix, words) {
  x <- column(prefix)
  !is.na(x) & Reduce(`|`, lapply(words, grepl, x = x, fixed = TRUE))
}
chose <- function(prefix, answer) {
  x <- column(prefix)
  !is.na(x) & x == answer
}

# Everybody by every item that has something to stand in for it: whether it
# turns them on, a rating of `on` or more being a turn-on.
turned_on <- function(on, agrees) {
  dominant <- rated('"I am aroused by being dominant')
  submissive <- rated('"I am aroused by being submissive')
  gives <- dominant >= submissive
  receives <- submissive >= dominant

  rough <- rated('"I find primal play') >= on
  anal <- rated('"I find anal sex') >= on
  held_back <- rated("frustration") >= on
  bondage <- rated("lightbondage") >= on
  nonconsent <- rated("nonconsent") >= on
  humiliation <- rated("humiliation") >= on

  tied <- "In general, I prefer when the person in bondage is"
  taken <- "In erotic scenarios involving nonconsent, you generally prefer"
  humiliated <- "In general, you find it most erotic when the subject of humiliation is"
  humiliations <- "Which of the following do you find erotic, in the context of humiliation"
  several <- "Which of the following do you find erotic? (88ox5nl)" # with multiple partners
  # Ticked in a list rather than rated, so with no threshold to them. The
  # survey's own `objects` is about things and not about people.
  object <- ticked(humiliations, "Objectification")

  data.frame(
    Rough_Giving = rough & gives,
    Rough_Receiving = rough & receives,
    Anal_Giving = anal & gives,
    Anal_Receiving = anal & receives,
    Power_Giving = dominant >= agrees,
    Power_Receiving = submissive >= agrees,
    Bondage_Giving = bondage & chose(tied, "Someone else"),
    Bondage_Receiving = bondage & chose(tied, "Me"),
    Toys = rated("toys") >= on,
    Group = rated("multiplepartners") >= on,
    Public = rated("exhibitionself") >= on,
    Resisting_Giving = nonconsent & chose(taken, "Someone else"),
    Resisting_Receiving = nonconsent & chose(taken, "Me"),
    Pain_Giving = rated("givepain") >= on,
    Pain_Receiving = rated("receivepain") >= on,
    Humiliation_Giving = humiliation & chose(humiliated, "Someone else"),
    Humiliation_Receiving = humiliation & chose(humiliated, "Me"),
    OrgasmControl_Giving = held_back & gives,
    OrgasmControl_Receiving = held_back & receives,
    PartnerWatched = ticked(several, c("Partner swapping", "Hotwifing", "Cuckolding")) | ticked(humiliations, "Cuckoldry"),
    Object_Giving = object & chose(humiliated, "Someone else"),
    Object_Receiving = object & chose(humiliated, "Me")
  )
}

# The share of people at each count of the level's items, from their counts on
# the survey's fewer: every count's people spread evenly over its part of the
# range, nought to all, and gathered into as many bins as the level has counts.
stretched <- function(counts, from, to) {
  people <- as.numeric(table(factor(counts, levels = 0:from)))
  reached <- stats::approxfun(((0:(from + 1)) - 0.5) / from, c(0, cumsum(people)) / length(counts), rule = 2)
  edges <- ((0:(to + 1)) - 0.5) / to
  at <- reached(edges)
  at[c(1, to + 2)] <- c(0, 1)
  round(100 * diff(at), 1)
}

# What a count is told, read the way the app reads it: everybody under it and
# half of those level with it.
standing <- function(count, shares) round(100 * (sum(shares[seq_len(count)]) + shares[count + 1] / 2) / sum(shares))

for (step in c(0, -1, 1)) {
  on <- turned_on(TURNS_ON + step, AGREES + step)
  counts <- rowSums(on)
  shares <- stretched(counts, ncol(on), ITEMS)
  if (step == 0) {
    cat(sprintf("  %d adults, %d of the level's %d items\n\n  %% turned on, item by item\n", nrow(on), ncol(on), ITEMS))
    print(round(100 * colMeans(on)))
    cat("\n")
  }
  paste_lines(
    "Kinkiness", mean(counts) / ncol(on), stats::sd(counts) / ncol(on),
    from = sprintf(
      "BKS, a turn-on being %d+ of 5%s", TURNS_ON + step,
      c("-1" = "; for comparison only", "0" = "", "1" = "; for comparison only")[[as.character(step)]]
    ),
    distribution = sprintf(
      "distribution: { from: -0.5 / %d, step: 1 / %d, shares: [%s] }",
      ITEMS, ITEMS, paste(format(shares, trim = TRUE), collapse = ", ")
    )
  )
  read <- c(0, 1, 2, 3, 5, 8, 10, 12, 15)
  cat("  kinkier than (%), by count\n")
  print(stats::setNames(vapply(read, standing, numeric(1), shares = shares), read))
  cat("\n")
}
