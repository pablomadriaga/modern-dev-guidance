# CrossOriginProtection in Go HTTP servers

Go **1.25.0** added `http.NewCrossOriginProtection().Handler`. The standard handler evaluates cross-origin protection for browser requests. The default policy permits safe HTTP methods and requests without origin metadata. Trusted origins and bypass patterns have explicit configuration methods. Authentication and authorization are independent of the origin policy. [Go 1.25 release notes](https://go.dev/doc/go1.25#nethttp) · [API reference](https://pkg.go.dev/net/http@go1.25.0#CrossOriginProtection)

On Windows amd64, the catalog fixture passed on Go **1.26.11** and **1.27.0**. It observed an accepted same-origin POST, a rejected cross-origin POST without a state change, a read-only GET, and an accepted client request without origin metadata.

## Official updates

- 2026-12-08 · [Go 1.26.12](https://go.dev/doc/devel/release#go1.26.12) · Release — Includes security fixes.
- 2026-12-08 · [Go 1.27.5](https://go.dev/doc/devel/release#go1.27.5) · Release — Includes security fixes.
- 2026-08-19 · [Go 1.25.14](https://go.dev/doc/devel/release#go1.25.14) · Release — Fixes bugs in the net/http package.

## Explore this guide

[What changed](http-origin-protection-changes.md) · [Official sources](http-origin-protection-sources.md) · [Tests and pending checks](http-origin-protection-verification.md) · [History](http-origin-protection-history.md)

### Related guides

- [Partial reads and Go HTTP/1 connection reuse](../http1-short-response-reuse/guide.md)

[Browse this area](../README.md)
