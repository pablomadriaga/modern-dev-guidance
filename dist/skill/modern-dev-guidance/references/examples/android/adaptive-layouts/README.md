# Android 17 window policy observation

Run `node examples/android/adaptive-layouts/verify.mjs` from the repository root. The check reads a summary of the window measurements recorded in an Android lab app on November 30, 2026. It compares geometry and display rotation for three APK variants at `sw320dp` and `sw800dp`, before and after a rotation request.

The archived run used an Android 17 AOSP ATD emulator at 160 dpi. The measurements came from the foreground activity's `CurrentConfiguration`, with target SDK and control settings confirmed against each APK. The public verifier checks those recorded values. [Android 17 window policy](https://developer.android.com/about/versions/17/changes/ff-restrictions-ignored)
