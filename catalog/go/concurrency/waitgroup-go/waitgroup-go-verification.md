# Documentary evidence

Gate and release workers in both forms and compare output after Wait. Compile the fallback with the project's actual minimum toolchain. Separately inspect the analyzer's diff before applying it.

Observed on 2026-11-30. Both the explicit Add/Done and WaitGroup.Go implementations completed all registered worker tasks and exposed their results after Wait.

[Change record](waitgroup-go-changes.md) · [Test setup and scope](../../../../examples/go/waitgroup-go/README.md) · [Reproduction fixture](../../../../examples/go/waitgroup-go/waitgroup_test.go)

```text
go -C examples/go/waitgroup-go test -json -count=1 -timeout=15s .
```

[Browse this guide](guide.md)
