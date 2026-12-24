# Reading version and behavior evidence

A catalog guide links the documented behavior of an API with its version boundaries, source references and catalog examples. The **Documentary evidence** section identifies the exact environment and the cases covered by each observation.

Go **1.23** introduced `slices.Backward`, an iterator that yields the values in a slice in reverse order with their original indices. Go **1.27** added a separate `go fix` analyzer for reverse loops. The catalog records the API and the analyzer as distinct events. [Catalog guide](../catalog/go/collections/reverse-slice/guide.md) · [Recorded changes](../catalog/go/collections/reverse-slice/reverse-slice-changes.md) · [Official sources](../catalog/go/collections/reverse-slice/reverse-slice-sources.md)

```sh
node dist/skill/modern-dev-guidance/scripts/query.mjs show go.reverse-slice
```

The catalog fixture records reverse order, original indices, nil and empty inputs, early termination and unchanged input data. With the Go 1.27 compiler, the iterator case fails to compile at a Go 1.22 module language floor. The **Documentary evidence** section carries the toolchain, commands and results. [Observed results](../catalog/go/collections/reverse-slice/reverse-slice-verification.md) · [Original validation record](../VALIDACION.md#go--recorrer-los-eventos-desde-el-más-reciente)
