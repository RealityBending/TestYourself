# The norms Desire is read against (`sisses` in `content/block_sex.js`), and why
# it asks the items it does: the best three of each of the SIS/SES-SF's
# subscales, chosen on the raw answers of a German validation, and a fourth
# score, arousal by the imagination, tested on the same answers.
#
# The scale's own norms (Carpenter et al., 2010: 2,045 American undergraduates,
# mean age 19.8) are for the whole subscales, and the chapter gives no means
# item by item, so on their own they cannot say what three of the items come
# to. Three items are not the four or six: they can be easier or harder to
# agree with, and a mean of fewer spreads wider. The German answers say by how
# much. So the chapter's crowd is kept, being nearer the app's than a sample
# with a mean age of 51, and moved by what the same people score on the three
# against the whole: the difference added to its mean, the ratio of the two
# spreads multiplied into its SD. Worked out in the Germans up to 35
# (`UP_TO`), the nearest to the chapter's students; everybody's is printed
# beside it.
#
# STILL APPROXIMATE: another language and another country, and the published
# wordings where the level has adapted ones (item 8 above all, asked there of
# thinking of somebody attractive and here of seeing them).
#
# THE IMAGINATION'S IS A GUESS and is printed as one: nobody has been asked its
# items, so it is stood in for by three of the Germans' answers about the idea of
# sex (`IDEA`), moved in the same way. The end of the script asks whether that
# idea is a second factor at all, beside arousal by a person (`PERSON`); it needs
# {lavaan}, and is passed over without it.
#
# The data are Velten, J., Scholten, S. & Margraf, J. (2018). Psychometric
# properties of the SESII-W/M and the SIS/SES-SF in a population-based sample
# in Germany. PLoS ONE, 13(3), e0193080, S1 File (CC BY): 2,708 adults, already
# recoded so that high is more excitation or more inhibition. Half a megabyte,
# fetched each time and not kept.

here <- local({
  run <- sub("^--file=", "", grep("^--file=", commandArgs(FALSE), value = TRUE))
  if (length(run) > 0) dirname(run[1]) else tryCatch(dirname(sys.frame(1)$ofile), error = function(e) ".")
})
if (!exists("paste_lines")) source(file.path(here, "common.R"))

rule("DESIRE (SIS/SES-SF)  ->  content/block_sex.js (`sisses`)")

SISSES_URL <- "https://journals.plos.org/plosone/article/file?type=supplementary&id=10.1371/journal.pone.0193080.s002"
SISSES_MD5 <- "21ca4c596e52000d6886b1c5d2fc4f67"
UP_TO <- 35

# By published item number: the whole subscale, the three asked, and the
# chapter's mean and SD as item means, pooled over the sexes.
SUBSCALES <- list(
  "Sexual Excitation" = list(whole = c(1, 3, 8, 10, 11, 14), asked = c(1, 8, 14), mean = 2.667, sd = 0.498),
  "Sexual Inhibition: Performance" = list(whole = c(4, 9, 12, 13), asked = c(4, 12, 13), mean = 2.115, sd = 0.466),
  "Sexual Inhibition: Consequences" = list(whole = c(2, 5, 6, 7), asked = c(2, 5, 7), mean = 2.821, sd = 0.582)
)

file <- tempfile(fileext = ".sav")
utils::download.file(SISSES_URL, file, mode = "wb", quiet = TRUE)
if (unname(tools::md5sum(file)) != SISSES_MD5) stop("the file at PLoS is not the one this script was written on")
raw <- suppressWarnings(foreign::read.spss(file, to.data.frame = TRUE, use.value.labels = FALSE))
items <- stats::setNames(raw[paste0("sisses", 1:14)], 1:14)
young <- !is.na(raw$age) & raw$age <= UP_TO

of <- function(numbers, who = TRUE) items[who, as.character(numbers)]
alpha <- function(x) {
  x <- stats::na.omit(x)
  ncol(x) / (ncol(x) - 1) * (1 - sum(apply(x, 2, stats::var)) / stats::var(rowSums(x)))
}

for (name in names(SUBSCALES)) {
  one <- SUBSCALES[[name]]
  cat("  ", name, "\n  every choice of three: alpha, alpha up to ", UP_TO, ", r with the whole subscale\n", sep = "")
  cat(sprintf("    %-12s %.2f  %.2f\n", "whole", alpha(of(one$whole)), alpha(of(one$whole, young))))
  sets <- utils::combn(one$whole, 3, simplify = FALSE)
  sets <- sets[order(-vapply(sets, function(set) alpha(of(set)), numeric(1)))]
  for (set in utils::head(sets, 5)) {
    r <- stats::cor(rowMeans(of(set)), rowMeans(of(one$whole)), use = "complete.obs")
    asked <- if (setequal(set, one$asked)) "  <- asked" else ""
    cat(sprintf("    %-12s %.2f  %.2f  %.2f%s\n", paste(set, collapse = ", "), alpha(of(set)), alpha(of(set, young)), r, asked))
  }
  cat("\n")
  for (group in c("young", "all")) {
    who <- stats::complete.cases(of(one$whole)) & (group == "all" | young)
    three <- rowMeans(of(one$asked, who))
    whole <- rowMeans(of(one$whole, who))
    moved <- mean(three) - mean(whole)
    wider <- stats::sd(three) / stats::sd(whole)
    cat(sprintf(
      "  %s, n = %d: three %.3f (%.3f), whole %.3f (%.3f), so %+.3f and x %.3f\n  %smean: %.3f, sd: %.3f\n",
      if (group == "young") paste("up to", UP_TO) else "everybody, for comparison only", sum(who),
      mean(three), stats::sd(three), mean(whole), stats::sd(whole), moved, wider,
      if (group == "young") "PASTE  " else "       ", one$mean + moved, one$sd * wider
    ))
  }
  cat("\n")
}

# The second questionnaire of the same study (the SESII-W/M) has two of the
# three: "I think about sex a lot when I am bored" (9) and "Just talking about sex
# is enough to put me in a sexual mood" (12), beside the SIS/SES-SF's fantasising.
PERSON <- raw[c("sisses1", "sisses14", "sisses3")]
IDEA <- raw[c("sisses10", "sesiiwm9", "sesiiwm12")]

who <- young & stats::complete.cases(of(SUBSCALES[[1]]$whole), IDEA)
idea <- rowMeans(IDEA[who, ])
whole <- rowMeans(of(SUBSCALES[[1]]$whole, who))
cat("  Sexual Excitation: Imagination\n")
cat(sprintf(
  "  up to %d, n = %d: the idea of sex %.3f (%.3f), whole Excitation %.3f (%.3f)\n  A GUESS, PASTE  mean: %.2f, sd: %.2f\n",
  UP_TO, sum(who), mean(idea), stats::sd(idea), mean(whole), stats::sd(whole),
  SUBSCALES[[1]]$mean + mean(idea) - mean(whole), SUBSCALES[[1]]$sd * stats::sd(idea) / stats::sd(whole)
))
cat(sprintf(
  "  alpha: a person %.2f, the idea %.2f; agreeing that fantasising arouses, up to %d: %.0f%%\n\n",
  alpha(PERSON), alpha(IDEA), UP_TO, 100 * mean(raw$sisses10[young] >= 3, na.rm = TRUE)
))

if (requireNamespace("lavaan", quietly = TRUE)) {
  both <- cbind(PERSON, IDEA)
  models <- c(
    "one factor" = paste("all =~", paste(names(both), collapse = " + ")),
    "two factors" = paste0("person =~ ", paste(names(PERSON), collapse = " + "), "\n idea =~ ", paste(names(IDEA), collapse = " + "))
  )
  for (group in c("everybody", "young")) for (model in names(models)) {
    fit <- lavaan::cfa(models[[model]], both[group == "everybody" | young, ], ordered = TRUE, std.lv = TRUE)
    index <- lavaan::fitMeasures(fit, c("cfi.scaled", "rmsea.scaled"))
    r <- lavaan::lavInspect(fit, "cor.lv")
    cat(sprintf(
      "  %-9s  %-11s  CFI %.3f  RMSEA %.3f%s\n", group, model, index[1], index[2],
      if (nrow(r) == 2) sprintf("  r = %.2f", r[2, 1]) else ""
    ))
  }
}
