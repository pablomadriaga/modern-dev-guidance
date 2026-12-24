# Documentary evidence · Android contact picker sessions

These records support the [guide](guide.md) and its [recorded changes](contacts-picker-changes.md).

## Observed on 2026-11-27 · Build · compile

The guarded variant compiles with SDK 37.0. The legacy-only variant compiles with 36.1, which rejects the modern contract with the expected unresolved class.

Environment — os Windows · arch x64 · javac 21.0.10 · java release 17 · sdk jars 37.0, 36.1.

```text
node examples/android/verify.mjs --sdk-root <SDK> --javac <JAVAC>
```

[Open the fixture](../../../../examples/android/verify.mjs) · [android.picker.compile in the evidence registry](../../../evidence.json)

## Pending · Behavior · device

Device observations for selection, cancellation, and the earlier picker path remain pending. Host acceleration is unavailable for the installed emulator.

Environment — device api 36, 37 · target sdk 36, 37.

[android.picker.device in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](contacts-picker-sources.md)
