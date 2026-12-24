# Preserving existing downloads with curl --no-clobber

With `--no-clobber --output report.txt`, an existing `report.txt` keeps its contents, and curl writes to a numbered alternative. curl 8.23.0 uses `report-1.txt` when the name has an extension. The option dates to 7.83.0. In scripts that consume the downloaded file, `%{filename_effective}` reports the final output name. [curl command reference](https://curl.se/docs/manpage.html#--no-clobber)

[Official source](https://curl.se/changes.html)

## Official updates

- 2026-12-09 · [curl 8.24.0](https://curl.se/changes.html) · Release — The project removed NTLM support.

## Explore this guide

[Changes](no-clobber-output-names-changes.md) · [Official sources](no-clobber-output-names-sources.md) · [Documentary evidence](no-clobber-output-names-verification.md) · [History](no-clobber-output-names-history.md)

[Browse this area](../README.md)
