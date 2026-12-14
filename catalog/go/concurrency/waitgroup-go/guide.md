# Go's WaitGroup.Go and task accounting

Go **1.25** introduced `WaitGroup.Go`. The method starts a goroutine, adds the task to the group and removes it once the function returns. The function must not panic. For an empty group, `Go` must happen before `Wait`. A group reused for independent tasks can start the next set after the preceding `Wait` calls return. `Add` and `Done` provide explicit task accounting. [Standard API](https://pkg.go.dev/sync#WaitGroup.Go)

Go **1.27** renamed the existing `go fix` analyzer from `waitgroup` to `waitgroupgo`. The verification note describes a fixture with gated workers for comparing task completion observed after `Wait`.

## Explore this guide

[Changes](waitgroup-go-changes.md) · [Official sources](waitgroup-go-sources.md) · [Verification](waitgroup-go-verification.md) · [History](waitgroup-go-history.md)

[Browse this area](../README.md)
