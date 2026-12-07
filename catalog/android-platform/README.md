# Android platform

## Browse by area

- [Adaptive windows and orientation](adaptive-layouts/README.md). Device API, screen size and app target all affect window policy.
- [Device APIs and data access](device-apis/README.md). Contact picker contracts describe supported fields and permission scope.

- [Networking and profiles](networking/README.md)

## Android version and SDK identifiers

The Android platform API and patch level are properties of the device. The build's `compileSdk` controls APIs visible to the compiler. The app's `targetSdk` participates in Android's behavior changes, and `minSdk` sets the app's installation floor. [Android build constraints](../android-build/toolchain/README.md)

## Orientation and resize policy

Android 16 ignores certain orientation and resizability restrictions by default on large screens for apps targeting API 36, with documented exceptions and a temporary opt-out. On Android 17, apps targeting API 37 lose that opt-out at smallest widths greater than 600 dp. The Android 16 and Android 17 sources describe the exact 600 dp threshold differently. [Android 16 target behavior](https://developer.android.com/about/versions/16/behavior-changes-16) · [Android 17 target behavior](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored)

In the catalog fixture on an Android 17 emulator at `sw800dp`, the same orientation lock and opt-out yielded different window configurations after rotation at target 36 and target 37. [Observed window policy](adaptive-layouts/adapt-large-screen-orientation/guide.md) · [Compose layout observations](../android-jetpack/compose/README.md)

[Catalog home](../README.md)
