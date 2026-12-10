# Check worker completion with a WaitGroup

Run Go 1.25 or later from the repository root to exercise the legacy `Add` and deferred `Done` pair and `sync.WaitGroup.Go` against the same three-worker scenario.

```sh
go -C examples/go/waitgroup-go test -json -count=1 -timeout=15s .
```

All three workers reach a barrier before any can finish. The test then releases them in a known order and checks that `Wait` returns only after their work completes. This covers the ordering and lifecycle of the tested non-panicking tasks.

With Go 1.22 through 1.24, the same command runs only the legacy control. The `go1.25` build constraint keeps the unavailable API out of those builds. Both launch styles passed in Go 1.27.0. The legacy control also passed in Go 1.22.12. [Go 1.25 release notes](https://go.dev/doc/go1.25#sync)

To check the detector separately, set the module language level to `1.25.0` in a disposable copy and run `go fix -diff -waitgroupgo .` with Go 1.27. The observed diff replaced the explicit `Add`, goroutine and deferred `Done` in `launchLegacy` with `group.Go`. Keep the module at its actual floor when evaluating a project. [Go 1.27 release notes](https://go.dev/doc/go1.27)
