# Sampling large populations with R rhyper

`stats::rhyper(nn, m, n, k)` samples the number of successes in draws without replacement. R 4.6.2 corrected the case where the sum of the two population counts exceeds `.Machine$integer.max`. The release note establishes that boundary. It does not specify identical sequences across runtimes. [R 4.6.2 NEWS](https://cran.r-project.org/bin/windows/base/NEWS.R-4.6.2.html)

[Official source](https://developer.r-project.org/)

## Official updates

- 2026-10-29 · [R 4.6.2](https://developer.r-project.org/) · Release — Restores paragraph recognition in plain-text help when a paragraph starts with an unindented Rd comment. [Details](https://cran.r-project.org/bin/windows/base/NEWS.R-4.6.2.html)

## Explore this guide

[Changes](rhyper-large-populations-changes.md) · [Official sources](rhyper-large-populations-sources.md) · [Documentary evidence](rhyper-large-populations-verification.md) · [History](rhyper-large-populations-history.md)

[Browse this area](../README.md)
