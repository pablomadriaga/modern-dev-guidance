# Go module downloads and builds in GO-2026-4338

This guide documents `GO-2026-4338` (`CVE-2025-68119`). The Go vulnerability database published the advisory on 2026-01-28.

## Advisory scope

The advisory covers module downloads and builds performed by the Go command. Its version ranges apply to the Go toolchain used for the operation.

## Confirmed patch releases

| Release line | Confirmed patch | Published |
| --- | --- | --- |
| 1.24 | [1.24.13](https://go.dev/doc/devel/release#go1.24.13) | 2026-02-04 |
| 1.25 | [1.25.6](https://go.dev/doc/devel/release#go1.25.6) | 2026-01-15 |

## Published affected ranges

- Earlier versions covered by the advisory up to, excluding, `1.24.13`.
- From `1.25.0` up to, excluding, `1.25.6`.

## Release announcement discrepancy

The original announcement listed `1.24.12`. The official Go release log ties the exact backport to `1.24.13`, in agreement with the reviewed OSV and CVE ranges.

[Official source](https://go.dev/doc/devel/release#go1.25.6)

## Official updates

- 2026-12-08 · [Go 1.26.12](https://go.dev/doc/devel/release#go1.26.12) · Release — Includes security fixes.
- 2026-12-08 · [Go 1.27.5](https://go.dev/doc/devel/release#go1.27.5) · Release — Includes security fixes.
- 2026-08-19 · [Go 1.25.14](https://go.dev/doc/devel/release#go1.25.14) · Release — Fixes bugs in the net/http package.

## Explore this guide

[Changes](cmd-go-module-build-advisory-changes.md) · [Official sources](cmd-go-module-build-advisory-sources.md) · [Documentary evidence](cmd-go-module-build-advisory-verification.md) · [History](cmd-go-module-build-advisory-history.md)

[Browse this area](../README.md)
