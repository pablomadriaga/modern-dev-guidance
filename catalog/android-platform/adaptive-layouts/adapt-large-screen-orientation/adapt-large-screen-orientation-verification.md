# Documentary evidence · Orientation and resize policy on large Android 17 displays

## Observed on 2026-11-30 in the Android lab app

The Android 17 AOSP ATD x86_64 emulator used 160 dpi. Each cell is the actual window dimensions of the foreground activity in the rotated attempt. Before the attempt all three APKs started in portrait at both widths. The two locked variants had the same manifest settings, including `PROPERTY_COMPAT_ALLOW_RESTRICTED_RESIZABILITY=true`.

| APK | `sw320dp` | `sw800dp` |
| --- | --- | --- |
| Target 36, locked | 320 × 690 dp. Display rotation stayed at 0°. | 800 × 1280 dp. Display rotation reached 90°. |
| Target 37, locked | 320 × 690 dp. Display rotation stayed at 0°. | 1280 × 800 dp. Display rotation reached 90°. |
| Target 37, adaptive | 690 × 320 dp. Display rotation reached 90°. | 1280 × 800 dp. Display rotation reached 90°. |

The archived run matched `topResumedActivity` to its `Hist` record so `CurrentConfiguration` described the app's window. The public verifier checks the measurements of the 12 captured combinations and the recorded APK targets and manifest settings. [Fixture](../../../../examples/android/adaptive-layouts/README.md)

```sh
node examples/android/adaptive-layouts/verify.mjs
```

## Pending application behavior checks

The catalog has not recorded cases at exactly 600 dp, on a physical device, or with two apps in split screen. State restoration, TalkBack, keyboard focus and large text remain pending. The emulator results cover activity geometry during rotation and startup UI.

[Evidence registry](../../../evidence.json) · [Guide](guide.md) · [Official sources](adapt-large-screen-orientation-sources.md)
