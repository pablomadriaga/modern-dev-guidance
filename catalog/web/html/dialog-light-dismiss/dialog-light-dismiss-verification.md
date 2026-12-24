# Documentary evidence · Native modal dialog light dismissal

These records support the [guide](guide.md) and its [recorded changes](dialog-light-dismiss-changes.md).

## Observed on 2026-11-27 · Behavior · chromium

Browser-driven input verified inside and secondary clicks keep the dialog open, primary backdrop click and Escape dismiss it, and focus returns to the opener in the native and forced fallback paths.

Environment — os Windows · arch x64 · chrome 158.0.8127.36.

```text
node examples/web/dialog-light-dismiss/verify.mjs --browser <CHROME>
```

[Open the fixture](../../../../examples/web/dialog-light-dismiss/verify.mjs) · [web.dialog-light-dismiss.chromium in the evidence registry](../../../evidence.json)

## Pending · Behavior · matrix

Repeat the dismissal and focus checks, including scrolling gestures for touch-dependent dialogs, on the actual project targets.

Environment — targets Chrome 154 exact floor, Firefox, Safari, WebViews and physical touch devices.

[web.dialog-light-dismiss.matrix in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](dialog-light-dismiss-sources.md)
