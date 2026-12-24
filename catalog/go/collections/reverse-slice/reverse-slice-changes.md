# What changed · Reverse slice traversal with slices.Backward

These are the dated changes that inform the [guide](guide.md). The dates mark when the changes occurred.

## 1.23 · Introduced

**2024-08-13** — Go added slices.Backward and range over iterator functions. [Go 1.23 release and slice iterator additions](https://go.dev/blog/go1.23) · [API and introduction version of slices.Backward](https://pkg.go.dev/slices#Backward)

## 1.27 · Detector available

**2026-08-19** — go fix gained a modernizer for eligible reverse loops over slices. [Stable release index and support policy](https://go.dev/doc/devel/release) · [Go 1.27 release notes and new analyzers](https://go.dev/doc/go1.27) · [Modernize analyzers and scope of slicesbackward](https://pkg.go.dev/golang.org/x/tools/go/analysis/passes/modernize)

See the [source notes](reverse-slice-sources.md), [Documentary evidence](reverse-slice-verification.md) and [history](reverse-slice-history.md). [Change registry](../../../events.json)
