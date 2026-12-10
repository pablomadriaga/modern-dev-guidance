# Typed atomic counters in Go

Go **1.19** added typed atomic wrappers such as `atomic.Uint64`. Its zero value represents zero, and methods such as `Add` and `Load` are defined on the pointer to the wrapper. An atomic value must remain at the same address after its first use. A typed field also has a different declared type from a primitive `uint64`. Other methods can have their own introduction versions.

Go **1.27** added the `atomictypes` analyzer. The catalog fixture compares typed and primitive forms for zero-value reads and concurrent totals, and records the analyzer output on the fixture.

## Explore this guide

[What changed](typed-atomics-changes.md) · [Official sources](typed-atomics-sources.md) · [Tests and pending checks](typed-atomics-verification.md) · [History](typed-atomics-history.md)

### Related guides

- [Reverse slice traversal with slices.Backward](../../collections/reverse-slice/guide.md)

[Browse this area](../README.md)
