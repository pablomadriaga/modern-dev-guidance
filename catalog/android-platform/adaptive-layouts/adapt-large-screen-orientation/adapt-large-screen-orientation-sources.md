# Official sources · Orientation and resize policy on large Android 17 displays

| Used to check | Source |
| --- | --- |
| Effective date of Android 17 stable | [Android 17 is here](https://developer.android.com/blog/posts/android-17-is-here) |
| Target 37 behavior, exceptions and removal of the opt-out | [Android 17 window policy](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored) |
| Target 36 policy and temporary manifest property | [Android 16 behavior changes, Adaptive layouts](https://developer.android.com/about/versions/16/behavior-changes-16) |
| Adaptive design and preservation of user state | [Adaptive apps](https://developer.android.com/develop/adaptive-apps) · [Save UI state](https://developer.android.com/topic/libraries/architecture/saving-states) |

The Android 17 rule says the smallest display width is greater than 600 dp. Its exceptions exclude screens smaller than `sw600dp`, and the Android 16 notes describe target 37 as applying from 600 dp. The observed project used `sw320dp` and `sw800dp`. Treat exactly 600 dp as an open device check. [Android 16 behavior changes](https://developer.android.com/about/versions/16/behavior-changes-16) · [Android 17 window policy](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored)

[Guide](guide.md) · [Recorded changes](adapt-large-screen-orientation-changes.md) · [Documentary evidence](adapt-large-screen-orientation-verification.md) · [Source registry](../../../sources.json)
