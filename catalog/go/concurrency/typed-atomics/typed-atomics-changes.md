# What changed · Typed atomic counters in Go

These are the dated changes that inform the [guide](guide.md). The dates mark when the changes occurred.

## 1.19 · Introduced

**2022-08-02** — Go added typed atomic values including atomic.Uint64 and methods for frequent atomic operations. [Stable release index and support policy](https://go.dev/doc/devel/release) · [Go 1.19 introduction of typed atomic values](https://go.dev/doc/go1.19) · [Typed atomic wrappers, per-method versions and alignment notes](https://pkg.go.dev/sync/atomic#Uint64)

## 1.27 · Detector available

**2026-08-19** — go fix added the atomictypes modernizer for selected raw sync/atomic uses. [Stable release index and support policy](https://go.dev/doc/devel/release) · [Go 1.27 release notes and new analyzers](https://go.dev/doc/go1.27) · [Modernize analyzers and scope of slicesbackward](https://pkg.go.dev/golang.org/x/tools/go/analysis/passes/modernize)

See the [source notes](typed-atomics-sources.md), [Documentary evidence](typed-atomics-verification.md) and [history](typed-atomics-history.md). [Change registry](../../../events.json)
