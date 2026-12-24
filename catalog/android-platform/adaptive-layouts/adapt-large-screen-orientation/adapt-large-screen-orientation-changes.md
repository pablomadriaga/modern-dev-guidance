# What changed · Orientation and resize policy on large Android 17 displays

## Android 17 stable and target 37

On 2026-06-16 Android 17 reached stable. At target 37 the temporary Android 16 compatibility property no longer preserves orientation and resizability restrictions on large displays. Review the merged manifest and runtime orientation calls during a target SDK upgrade. [Android 17 stable announcement](https://developer.android.com/blog/posts/android-17-is-here) · [Android 17 window policy](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored)

The Android 17 source describes the change at a smallest display width greater than 600 dp. The catalog has no observation at exactly 600 dp. The original discovery capture located the change in the target-behavior notes under `large-screen-ignore-constraints`. [Official sources and boundary wording](adapt-large-screen-orientation-sources.md)

[Guide](guide.md) · [Documentary evidence](adapt-large-screen-orientation-verification.md) · [History](adapt-large-screen-orientation-history.md) · [Change registry](../../../events.json)
