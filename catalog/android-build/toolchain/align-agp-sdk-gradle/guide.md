# Android compile SDK and AGP toolchain compatibility

The Android Gradle Plugin compatibility matrix relates a compile SDK to the AGP, Gradle and daemon JDK versions. AGP **8.13.0** supports API **36.1** and requires at least **Gradle 8.13** and **JDK 17**. In the Kotlin DSL, `compileSdk { version = release(36) { minorApiLevel = 1 } }` declares API 36.1.

The daemon JDK runs Gradle. The Java toolchain can supply a separate JDK for compilation or tests. `compileSdk` determines which Android APIs are available at build time, `minSdk` sets the installation floor, and `targetSdk` participates in platform behavior changes. Dependencies and plugins can add their own minimums.

## Explore this guide

[What changed](align-agp-sdk-gradle-changes.md) · [Official sources](align-agp-sdk-gradle-sources.md) · [Tests and pending checks](align-agp-sdk-gradle-verification.md) · [History](align-agp-sdk-gradle-history.md)

[Browse related tasks in this area](../README.md)
