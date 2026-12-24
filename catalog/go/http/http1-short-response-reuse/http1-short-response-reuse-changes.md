# What changed · Partial reads and Go HTTP/1 connection reuse

These are the dated changes that inform the [guide](guide.md). The dates mark when the changes occurred.

## 1.27.0 · Introduced

**2026-08-19** — The HTTP/1 transport can drain short unused responses on close to improve connection reuse. [Stable release index and support policy](https://go.dev/doc/devel/release) · [Go 1.27 release notes and new analyzers](https://go.dev/doc/go1.27)

See the [source notes](http1-short-response-reuse-sources.md), [Documentary evidence](http1-short-response-reuse-verification.md) and [history](http1-short-response-reuse-history.md). [Change registry](../../../events.json)
