# Documentary evidence · Implicit table autosizing in PowerShell

These records support the [guide](guide.md) and its [recorded changes](autosize-default-tables-changes.md).

## Observed on 2026-11-27 · Behavior

The opted-in implicit process table matches explicit autosizing. Explicit selected columns and unformatted process objects are preserved.

Environment — os Windows · arch x64 · powershell 7.6.9, 7.6.10 · edition Core.

```text
pwsh -NoProfile -File examples/powershell/verify-implicit-table.ps1
```

[Open the fixture](../../../../examples/powershell/verify-implicit-table.ps1) · [powershell.autosize.behavior in the evidence registry](../../../evidence.json)

## Observed on 2026-11-27 · Behavior · stable 77

On the stable Windows x64 release, opting in changed the implicit process table header to match explicit autosizing. Explicit Id and ProcessName columns and the raw process object with its original ID were preserved.

Environment — os Windows · arch x64 · powershell 7.7.0 · edition Core.

```text
pwsh -NoProfile -File examples/powershell/verify-implicit-table.ps1
```

[Open the fixture](../../../../examples/powershell/verify-implicit-table.ps1) · [powershell.autosize.stable-77 in the evidence registry](../../../evidence.json)

## Observed on 2026-11-27 · Behavior · legacy

The setting is absent and the explicit formatting fallback works.

Environment — os Windows · arch x64 · powershell 5.1.26100.9818 · edition Desktop.

```text
powershell.exe -NoProfile -ExecutionPolicy RemoteSigned -File examples/powershell/verify-implicit-table.ps1
```

[Open the fixture](../../../../examples/powershell/verify-implicit-table.ps1) · [powershell.autosize.legacy in the evidence registry](../../../evidence.json)

## Pending · Behavior · matrix

The test covers finite process views. Version boundaries and first-row latency remain pending.

Environment — powershell 7.6.6, 7.6.7 · scenario Boundaries and latency of long streams.

[Open the fixture](../../../../examples/powershell/verify-implicit-table.ps1) · [powershell.autosize.matrix in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](autosize-default-tables-sources.md)
