# Android compile SDK and AGP toolchain compatibility

The Android Gradle Plugin compatibility matrix relates a compile SDK to the AGP, Gradle and daemon JDK versions. AGP **8.13.0** supports API **36.1** and requires at least **Gradle 8.13** and **JDK 17**. In the Kotlin DSL, `compileSdk { version = release(36) { minorApiLevel = 1 } }` declares API 36.1.

The daemon JDK runs Gradle. The Java toolchain can supply a separate JDK for compilation or tests. `compileSdk` determines which Android APIs are available at build time, `minSdk` sets the installation floor, and `targetSdk` participates in platform behavior changes. Dependencies and plugins can add their own minimums.

Check the wrapper before changing `JAVA_HOME`. Gradle 8.4 can select a Java 21 toolchain while the daemon stays on a compatible earlier JVM. Running Gradle itself on Java 21 requires Gradle 8.5 or later. For Java 27, both roles require Gradle 9.8.0 or later. Check the compiler selected for the task separately from the daemon JVM. [Gradle project](https://docs.gradle.org/current/userguide/compatibility.html)

For Android Gradle Plugin 9.2, check three constraints together. The wrapper must use Gradle 9.4.1 or later, the build JVM needs JDK 17 or later, and the maximum supported Android API level is 37.0. If a dependency requires `compileSdk` 37.1, select an AGP line that supports that API level before updating the dependency. [AGP 9.2 release notes](https://developer.android.com/build/releases/agp-9-2-0-release-notes) · [Gradle minimums by plugin version](https://developer.android.com/build/releases/about-agp)

When moving to Kotlin Gradle plugin 2.5.0, compare the wrapper and Android plugin separately. Kotlin lists Gradle 8.14–9.8.1 and Android Gradle Plugin 8.8.2–9.4.1 as fully supported ranges. Check the Android plugin’s own Gradle minimum before choosing a pair within those ranges. [JetBrains](https://kotlinlang.org/docs/gradle-configure-project.html)

## Official updates

- Documentation updated 2026-12-22 · [Android API 37.2](https://developer.android.com/build/releases/about-agp?hl=en) · Documentation — Google lists Android Gradle Plugin 9.4.0 as the minimum for this API level.
- Index updated 2026-12-17 · [Android Gradle Plugin 9.7.0-alpha01](https://dl.google.com/dl/android/maven2/com/android/tools/build/gradle/maven-metadata.xml) · Alpha — Google lists an application packaging performance fix for this plugin build. [Details](https://developer.android.com/studio/releases/fixed-bugs/studio/2026.3.2?hl=en)
- Index updated 2026-12-17 · [Android Gradle Plugin 9.6.0-rc01](https://dl.google.com/dl/android/maven2/com/android/tools/build/gradle/maven-metadata.xml) · Release candidate — Shipped with Android Studio Stingray 1 RC 1. Google reports minor fixes without listing individual issues. [Details](https://developer.android.com/studio/releases/fixed-bugs/studio/2026.3.1?hl=en)
- Index updated 2026-12-17 · [Android Gradle Plugin 9.5.3](https://dl.google.com/dl/android/maven2/com/android/tools/build/gradle/maven-metadata.xml) · Stable — AGP 9.5 requires Gradle 9.6.0 or later. [Details](https://developer.android.com/build/releases/about-agp?hl=en)

## Explore this guide

[What changed](align-agp-sdk-gradle-changes.md) · [Official sources](align-agp-sdk-gradle-sources.md) · [Tests and pending checks](align-agp-sdk-gradle-verification.md) · [History](align-agp-sdk-gradle-history.md)

[Browse related tasks in this area](../README.md)
