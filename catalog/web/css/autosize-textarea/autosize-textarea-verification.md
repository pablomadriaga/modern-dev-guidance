# Documentary evidence · Textarea sizing with CSS field-sizing

These records support the [guide](guide.md) and its [recorded changes](autosize-textarea-changes.md).

## Observed on 2026-11-27 · Behavior · chromium

CSS is applied. Height moves 48 → 90 → 112 → 48 px with a 320 px width, scroll at cap and intact form data. Removing the declaration preserves form data and fails autosizing.

Environment — os Windows · arch x64 · chrome 158.0.8127.36.

```text
node examples/web/verify.mjs --browser <CHROMIUM>
```

[Open the fixture](../../../../examples/web/verify.mjs) · [web.autosize.chromium in the evidence registry](../../../evidence.json)

## Pending · Behavior · firefox

Observations for the earlier Firefox behavior and the baseline threshold remain pending.

Environment — firefox 151, 152.

[web.autosize.firefox in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](autosize-textarea-sources.md)
