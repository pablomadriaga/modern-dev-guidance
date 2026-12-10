# Reverse slice traversal with slices.Backward

Go **1.23** introduced `slices.Backward`. It visits the elements of a slice from last to first and yields each value with its original index. A loop can stop an iterator early. Go **1.27** separately introduced the `slicesbackward` analyzer in `go fix`.

The catalog fixture compares a reverse index loop with the iterator for ordering, original indices, early exit, and unchanged slice contents. It also records the difference between the language floor of the API and the toolchain release that contains the analyzer.

## Explore this guide

[What changed](reverse-slice-changes.md) · [Official sources](reverse-slice-sources.md) · [Tests and pending checks](reverse-slice-verification.md) · [History](reverse-slice-history.md)

### Related guides

- [Typed atomic counters in Go](../../concurrency/typed-atomics/guide.md)

[Browse this area](../README.md)
