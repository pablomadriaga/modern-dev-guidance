# Partial reads and Go HTTP/1 connection reuse

Starting in Go **1.27.0**, the standard HTTP transport can drain a bounded remainder of a short HTTP/1 response when the caller closes its body. Keep-alive settings and use of a shared transport also affect reuse. The documented change concerns the standard transport and a bounded body. [Go 1.27 release notes](https://go.dev/doc/go1.27#nethttp)

On Windows amd64, the catalog fixture partially reads a **2 KiB** response before closing it. The next request reused the connection under Go **1.27.0** and opened a new one under **1.26.11**. Explicitly draining the body allowed reuse on both. The fixture checked `httptrace.GotConn` and the next response body.

## Official updates

- 2026-12-08 · [Go 1.26.12](https://go.dev/doc/devel/release#go1.26.12) · Release — Includes security fixes.
- 2026-12-08 · [Go 1.27.5](https://go.dev/doc/devel/release#go1.27.5) · Release — Includes security fixes.
- 2026-08-19 · [Go 1.25.14](https://go.dev/doc/devel/release#go1.25.14) · Release — Fixes bugs in the net/http package.

## Explore this guide

[What changed](http1-short-response-reuse-changes.md) · [Official sources](http1-short-response-reuse-sources.md) · [Tests and pending checks](http1-short-response-reuse-verification.md) · [History](http1-short-response-reuse-history.md)

### Related guides

- [CrossOriginProtection in Go HTTP servers](../http-origin-protection/guide.md)

[Browse this area](../README.md)
