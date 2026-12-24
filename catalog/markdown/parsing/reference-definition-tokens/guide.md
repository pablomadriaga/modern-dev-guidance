# Inspecting link reference definitions with markdown-it

A definition such as `[manual]: https://example.org/manual` supplies the destination for `[Read the manual][manual]`. From markdown-it 15.0.0, `reference_definition` tokens can represent definitions during parsing. The default strips those tokens to preserve prior output. Inspecting parser metadata and checking the rendered link are separate operations. [Versioned markdown-it changelog](https://github.com/markdown-it/markdown-it/blob/15.0.0/CHANGELOG.md)

[Official source](https://raw.githubusercontent.com/markdown-it/markdown-it/master/CHANGELOG.md#L54)

## Official updates

- 2026-12-23 · [markdown-it 15.2.1](https://raw.githubusercontent.com/markdown-it/markdown-it/master/CHANGELOG.md) · Release — Shortcut and collapsed reference labels are limited to 999 Unicode code points.

## Explore this guide

[Changes](reference-definition-tokens-changes.md) · [Official sources](reference-definition-tokens-sources.md) · [Documentary evidence](reference-definition-tokens-verification.md) · [History](reference-definition-tokens-history.md)

[Browse this area](../README.md)
