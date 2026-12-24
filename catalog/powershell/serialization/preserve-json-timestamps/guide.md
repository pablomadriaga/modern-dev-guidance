# ConvertFrom-Json date parsing in PowerShell

PowerShell **7.5** introduced `ConvertFrom-Json -DateKind`. The `String` mode preserves timestamp values as strings, including their written offset and fractional digits when serialized as string values. Default parsing can normalize offset timestamps before reserialization. [Microsoft PowerShell command reference](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertfrom-json?view=powershell-7.5#-datekind)

The example compares parsed strings after a JSON round trip with an explicit-offset timestamp, a date, and ordinary text. The **Documentary evidence** section records the behavior in PowerShell 7.6.9.

## Official updates

- 2026-12-08 · [PowerShell 7.6.11](https://github.com/PowerShell/PowerShell/releases/tag/v7.6.11) · Stable — Updates the build to .NET SDK 10.0.405.
- 2026-12-08 · [PowerShell 7.7.1](https://github.com/PowerShell/PowerShell/releases/tag/v7.7.1) · Stable — Updates the build to .NET SDK 11.0.101.
- 2026-10-25 · [PowerShell 7.4.22](https://github.com/PowerShell/PowerShell/releases/tag/v7.4.22) · Stable — Updates the build to .NET SDK 8.0.427.
- 2026-10-25 · [PowerShell 7.5.13](https://github.com/PowerShell/PowerShell/releases/tag/v7.5.13) · Stable — Updates the build to .NET SDK 9.0.320.

## Explore this guide

[What changed](preserve-json-timestamps-changes.md) · [Official sources](preserve-json-timestamps-sources.md) · [Documentary evidence](preserve-json-timestamps-verification.md) · [History](preserve-json-timestamps-history.md)

### Related guides

- [Temporal.PlainDate in Node.js](../../../node/dates/temporal-calendar-dates/guide.md)
- [Implicit table autosizing in PowerShell](../../formatting/autosize-default-tables/guide.md)

[Browse this area](../README.md)
