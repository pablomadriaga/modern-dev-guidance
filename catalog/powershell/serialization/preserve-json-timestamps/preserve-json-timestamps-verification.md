# Documentary evidence · ConvertFrom-Json date parsing in PowerShell

These records support the [guide](guide.md) and its [recorded changes](preserve-json-timestamps-changes.md).

## Observed on 2026-11-27 · Behavior · round trip

Default parsing converts the offset timestamp to a typed value. DateKind String preserves the full timestamp, date-only value and regular string through a JSON round trip.

Environment — os Windows · arch x64 · powershell 7.6.9.

```text
pwsh -NoProfile -File examples/powershell/verify-json-timestamps.ps1
```

[Open the fixture](../../../../examples/powershell/verify-json-timestamps.ps1) · [powershell.json-timestamps.round-trip in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](preserve-json-timestamps-sources.md)
