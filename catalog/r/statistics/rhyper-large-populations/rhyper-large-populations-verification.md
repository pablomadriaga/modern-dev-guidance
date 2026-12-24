# Documentary evidence

The archived response and the matched block identify this [official source](https://developer.r-project.org/). See the [change record](rhyper-large-populations-changes.md) and [capture metadata](rhyper-large-populations-sources.md).

## Reproduction notes

On R 4.6.2, `set.seed(293)` followed by `rhyper(32L, .Machine$integer.max, 1L, 2L)` returned 32 finite values within the legal interval `[1, 2]`. The recorded check covers bounds at a total population just above the integer limit. An earlier release and distribution backports remain untested.

[Browse this guide](guide.md)
