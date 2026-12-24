# Documentary evidence · Typed atomic counters in Go

These records support the [guide](guide.md) and its [recorded changes](typed-atomics-changes.md).

## Observed on 2026-11-27 · Behavior

The legacy and typed counters both started at zero and reached the same expected total after eight goroutines performed 1,000 increments each.

Environment — os Windows · arch amd64 · go 1.27.0 · module language 1.19.

```text
go -C examples/go/typed-atomics test -p=1 -count=1 ./...
```

[Open the fixture](../../../../examples/go/typed-atomics/counter_test.go) · [go.typed-atomics.behavior in the evidence registry](../../../evidence.json)

## Observed on 2026-11-27 · Detector

The diff changed the private primitive field and its AddUint64/LoadUint64 calls to the typed Uint64 field and methods. The expected diff status was 1.

Environment — os Windows · arch amd64 · go 1.27.0 · module language 1.19.

```text
go -C examples/go/typed-atomics fix -p=1 -diff -atomictypes ./...
```

[Open the fixture](../../../../examples/go/typed-atomics/counter.go) · [go.typed-atomics.detector in the evidence registry](../../../evidence.json)

## Pending · Build · minimum

The current toolchain used a Go 1.19 module declaration. A native Go 1.19 toolchain and a 32-bit run were outside this snapshot.

Environment — go 1.19.x · arch amd64, 386.

[go.typed-atomics.minimum in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](typed-atomics-sources.md)
