# ConvertFrom-Json date parsing in PowerShell

PowerShell **7.5** introduced `ConvertFrom-Json -DateKind`. The `String` mode preserves timestamp values as strings, including their written offset and fractional digits when serialized as string values. Default parsing can normalize offset timestamps before reserialization. [Microsoft PowerShell command reference](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.utility/convertfrom-json?view=powershell-7.5#-datekind)

The example compares parsed strings after a JSON round trip with an explicit-offset timestamp, a date, and ordinary text. The linked verification note records the behavior in PowerShell 7.6.9.

## Explore this guide

[What changed](preserve-json-timestamps-changes.md) · [Official sources](preserve-json-timestamps-sources.md) · [Tests and pending checks](preserve-json-timestamps-verification.md) · [History](preserve-json-timestamps-history.md)

### Related guides

- [Temporal.PlainDate in Node.js](../../../node/dates/temporal-calendar-dates/guide.md)
- [Implicit table autosizing in PowerShell](../../formatting/autosize-default-tables/guide.md)

[Browse this area](../README.md)
