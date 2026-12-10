# Collections and iteration

## Guides

- [Reverse slice traversal with slices.Backward](reverse-slice/guide.md). The iterator is available from Go 1.23 and yields values with their original indices in descending order. Go 1.27 separately added the `slicesbackward` analyzer. [Go 1.27 release notes](https://go.dev/doc/go1.27#go-fix)

## Build an independent slice

Go 1.22 added `slices.Concat`. It copies the elements of its input slices in order, returns a new slice for a nonempty result, and returns nil if the result is empty. A standard `append` can reuse capacity from its destination slice. [Go 1.22 release notes](https://go.dev/doc/go1.22#slices) · [Versioned API](https://pkg.go.dev/slices@go1.22.0#Concat) · [Go specification](https://go.dev/ref/spec#Appending_and_copying_slices)

For example, the following expression puts all prefix arguments first and the entire `lookup:` value in one final argument.

```go
args := slices.Concat(prefix, []string{"lookup:" + city})
```

In the recorded weather lab case, the two adapters passed 22 HTTP checks with each implementation on Go 1.22.12.

[Browse the technology](../README.md)
