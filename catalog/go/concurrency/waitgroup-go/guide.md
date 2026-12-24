# Go's WaitGroup.Go and task accounting

Go **1.25** introduced `WaitGroup.Go`. The method starts a goroutine, adds the task to the group and removes it once the function returns. The function must not panic. For an empty group, `Go` must happen before `Wait`. A group reused for independent tasks can start the next set after the preceding `Wait` calls return. `Add` and `Done` provide explicit task accounting. [Standard API](https://pkg.go.dev/sync#WaitGroup.Go)

Go **1.27** renamed the existing `go fix` analyzer from `waitgroup` to `waitgroupgo`. The **Documentary evidence** section describes a fixture with gated workers for comparing task completion observed after `Wait`.

## Official updates

- 2026-12-08 · [Go 1.26.12](https://go.dev/doc/devel/release#go1.26.12) · Release — Includes security fixes.
- 2026-12-08 · [Go 1.27.5](https://go.dev/doc/devel/release#go1.27.5) · Release — Includes security fixes.
- 2026-08-19 · [Go 1.25.14](https://go.dev/doc/devel/release#go1.25.14) · Release — Fixes bugs in the net/http package.

## Explore this guide

[Changes](waitgroup-go-changes.md) · [Official sources](waitgroup-go-sources.md) · [Documentary evidence](waitgroup-go-verification.md) · [History](waitgroup-go-history.md)

[Browse this area](../README.md)
