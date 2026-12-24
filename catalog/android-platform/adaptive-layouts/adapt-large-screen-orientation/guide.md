# Orientation and resize policy on large Android 17 displays

Android 16 defaults to large-screen layout rules for apps targeting API 36 and offers a temporary compatibility opt-out. For apps targeting API 37 on Android 17, the opt-out no longer applies on displays with a smallest width greater than **600 dp**. The policy covers orientation, aspect ratio and resizability, with documented exceptions. The Android 16 and 17 pages describe the threshold differently at exactly 600 dp. [Android 16 behavior changes](https://developer.android.com/about/versions/16/behavior-changes-16) · [Android 17 window policy](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored)

On an Android 17 emulator at `sw800dp`, the target 36 APK with a portrait lock and an opt-out stayed at 800 × 1280 dp during rotation. The target 37 APK with the same declarations moved to 1280 × 800 dp. Both locked APKs stayed vertical at `sw320dp`. The adaptive target 37 APK rotated at both widths. These observations cover foreground activity configuration. [Window matrix](adapt-large-screen-orientation-verification.md)

## Official updates

- Documentation updated 2026-12-22 · [Android 17 QPR2 API 37.2](https://developer.android.com/about/versions/17/qpr2/release-notes?hl=en) · Documentation — Apps can no longer keep their processes alive by repeatedly broadcasting to themselves.
- 2026-12-16 · [Android 17 QPR3 Beta 6](https://developer.android.com/about/versions/17/qpr3/release-notes?hl=en) · Preview — Fixes microphone dropouts on VoIP calls with Bluetooth LE Audio headsets.

## Explore this guide

[What changed](adapt-large-screen-orientation-changes.md) · [Official sources](adapt-large-screen-orientation-sources.md) · [Observed checks and open cases](adapt-large-screen-orientation-verification.md) · [Change history](adapt-large-screen-orientation-history.md)

### Related guides

- [Compose FlexBox wrapping and per-line item limits](../../../android-jetpack/compose/compose-flexbox/guide.md)
- [Android compile SDK and AGP toolchain compatibility](../../../android-build/toolchain/align-agp-sdk-gradle/guide.md)

[Browse this area](../README.md)
