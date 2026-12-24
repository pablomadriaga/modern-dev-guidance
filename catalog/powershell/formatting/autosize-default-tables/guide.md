# Implicit table autosizing in PowerShell

`$PSStyle.AutoSizeDefaultFormatting = $true` enables autosizing for PowerShell's implicit table and wide formatting in the session. The setting is available from **7.6.7** in the LTS line. Autosizing buffers rows to compute widths, which affects when output appears. Explicit formatting and the object pipeline are separate from the implicit view.

On Windows x64 in PowerShell **7.7.0**, the fixture observed the implicit process table header match `Format-Table -AutoSize` after enabling the setting. Explicit columns and the raw process object stayed intact. The fixture also passed on **7.6.9** and **7.6.10**. The 7.6.6 and 7.6.7 boundaries and first-row latency on long streams remain pending. [PowerShell 7.7.0 release](https://github.com/PowerShell/PowerShell/releases/tag/v7.7.0)

## Official updates

- 2026-12-08 · [PowerShell 7.6.11](https://github.com/PowerShell/PowerShell/releases/tag/v7.6.11) · Stable — Updates the build to .NET SDK 10.0.405.
- 2026-12-08 · [PowerShell 7.7.1](https://github.com/PowerShell/PowerShell/releases/tag/v7.7.1) · Stable — Updates the build to .NET SDK 11.0.101.
- 2026-10-25 · [PowerShell 7.4.22](https://github.com/PowerShell/PowerShell/releases/tag/v7.4.22) · Stable — Updates the build to .NET SDK 8.0.427.
- 2026-10-25 · [PowerShell 7.5.13](https://github.com/PowerShell/PowerShell/releases/tag/v7.5.13) · Stable — Updates the build to .NET SDK 9.0.320.

## Explore this guide

[What changed](autosize-default-tables-changes.md) · [Official sources](autosize-default-tables-sources.md) · [Tests and pending checks](autosize-default-tables-verification.md) · [History](autosize-default-tables-history.md)

### Related guides

- [ConvertFrom-Json date parsing in PowerShell](../../serialization/preserve-json-timestamps/guide.md)

[Browse this area](../README.md)
