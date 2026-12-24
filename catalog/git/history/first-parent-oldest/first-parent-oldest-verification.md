# Documentary evidence · Oldest entries in first-parent Git history

These records support the [guide](guide.md) and its [recorded changes](first-parent-oldest-changes.md).

## Observed on 2026-11-27 · Behavior

The native path and caller-side fallback selected the same earliest three first-parent commits, excluded the side branch, and matched when the limit exceeded the history. The ordinary max-count selected different IDs.

Environment — os Windows · git 2.55.0.windows.3 · node 24.19.0.

```text
node examples/git/first-parent-oldest/verify.mjs
```

[Open the fixture](../../../../examples/git/first-parent-oldest/verify.mjs) · [git.first-parent-oldest.behavior in the evidence registry](../../../evidence.json)

## Pending · Behavior · compatibility

The fallback was exercised on the installed Windows 2.55 client. A separate old-client run remains pending.

Environment — git <2.55.0 and other packaged distributions.

[git.first-parent-oldest.compatibility in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](first-parent-oldest-sources.md)
