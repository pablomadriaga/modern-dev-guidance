# Android SDK, Gradle and plugin alignment

## Guides

- [Android compile SDK and AGP toolchain compatibility](align-agp-sdk-gradle/guide.md). AAR metadata can state a minimum compile SDK, including a minor API level. The manifest merger separately enforces dependency `minSdk` requirements. The Gradle daemon JVM, Java toolchain and Kotlin compiler have distinct roles. [AGP compatibility tables](https://developer.android.com/build/releases/about-agp) · [WorkManager manifest results](../../android-jetpack/background-work/workmanager-min-sdk/workmanager-min-sdk-verification.md) · [Android target behavior](../../android-platform/README.md#orientation-and-resize-policy)

[Browse the technology](../README.md)
