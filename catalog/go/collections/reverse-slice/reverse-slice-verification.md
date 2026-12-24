# Documentary evidence · Reverse slice traversal with slices.Backward

These records support the [guide](guide.md) and its [recorded changes](reverse-slice-changes.md).

## Observed on 2026-11-27 · Behavior

Baseline and rewrite preserve reverse order, original indices, empty inputs, early termination and input data. Forward iterator mutation fails the order test.

Environment — os Windows · arch amd64 · go 1.27.0 · module language 1.23.0.

```text
pwsh -NoProfile -File examples/go/reverse-events/verify.ps1
```

[Open the fixture](../../../../examples/go/reverse-events/verify.ps1) · [go.reverse.behavior in the evidence registry](../../../evidence.json)

## Observed on 2026-11-27 · Detector

The selected slicesbackward analyzer rewrites the isolated baseline and produces a range over slices.Backward.

Environment — os Windows · arch amd64 · go 1.27.0.

```text
pwsh -NoProfile -File examples/go/reverse-events/verify.ps1
```

[Open the fixture](../../../../examples/go/reverse-events/verify.ps1) · [go.reverse.detector in the evidence registry](../../../evidence.json)

## Observed on 2026-11-27 · Build · floor

The modern variant fails compilation with the expected language floor diagnostic. The compiler itself is 1.27.0.

Environment — os Windows · arch amd64 · go 1.27.0 · module language 1.22.0.

```text
pwsh -NoProfile -File examples/go/reverse-events/verify.ps1
```

[Open the fixture](../../../../examples/go/reverse-events/verify.ps1) · [go.reverse.floor in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](reverse-slice-sources.md)
