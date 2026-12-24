# Directory metadata under os.Root in GO-2026-4602

This guide documents `GO-2026-4602` (`CVE-2026-27139`). The Go vulnerability database published the advisory on 2026-03-06.

## Advisory scope

The documented impact concerns file metadata when listing directories under a Root on Unix with File.ReadDir or File.Readdir. The advisory limits the impact to reading metadata. The advisory names `OpenInRoot`, `Root.Open`, `Root.ReadFile` among its affected symbols.

## Confirmed patch releases

| Release line | Confirmed patch | Published |
| --- | --- | --- |
| 1.25 | [1.25.8](https://go.dev/doc/devel/release#go1.25.8) | 2026-03-05 |
| 1.26 | [1.26.1](https://go.dev/doc/devel/release#go1.26.1) | 2026-03-05 |

## Published affected ranges

- Earlier versions covered by the advisory up to, excluding, `1.25.8`.
- From `1.26.0-0` up to, excluding, `1.26.1`.

[Official source](https://go.dev/doc/devel/release#go1.26.1)

## Official updates

- 2026-12-08 · [Go 1.26.12](https://go.dev/doc/devel/release#go1.26.12) · Release — Includes security fixes.
- 2026-12-08 · [Go 1.27.5](https://go.dev/doc/devel/release#go1.27.5) · Release — Includes security fixes.
- 2026-08-19 · [Go 1.25.14](https://go.dev/doc/devel/release#go1.25.14) · Release — Fixes bugs in the net/http package.

## Explore this guide

[Changes](os-root-directory-advisory-changes.md) · [Official sources](os-root-directory-advisory-sources.md) · [Documentary evidence](os-root-directory-advisory-verification.md) · [History](os-root-directory-advisory-history.md)

[Browse this area](../README.md)
