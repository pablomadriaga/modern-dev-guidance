# Reverse slice traversal with slices.Backward

Go **1.23** introduced `slices.Backward`. It visits the elements of a slice from last to first and yields each value with its original index. A loop can stop an iterator early. Go **1.27** separately introduced the `slicesbackward` analyzer in `go fix`.

The catalog fixture compares a reverse index loop with the iterator for ordering, original indices, early exit, and unchanged slice contents. It also records the difference between the language floor of the API and the toolchain release that contains the analyzer.

## Official updates

- 2026-12-08 · [Go 1.26.12](https://go.dev/doc/devel/release#go1.26.12) · Release — Includes security fixes.
- 2026-12-08 · [Go 1.27.5](https://go.dev/doc/devel/release#go1.27.5) · Release — Includes security fixes.
- 2026-08-19 · [Go 1.25.14](https://go.dev/doc/devel/release#go1.25.14) · Release — Fixes bugs in the net/http package.

## Explore this guide

[What changed](reverse-slice-changes.md) · [Official sources](reverse-slice-sources.md) · [Tests and pending checks](reverse-slice-verification.md) · [History](reverse-slice-history.md)

### Related guides

- [Typed atomic counters in Go](../../concurrency/typed-atomics/guide.md)

[Browse this area](../README.md)
