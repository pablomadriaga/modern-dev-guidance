# Kotlin explicit API mode

The Kotlin compiler and Kotlin Gradle plugin introduced explicit API mode in **1.4**. It checks eligible public declarations for explicit visibility and types. A declaration such as `public fun readValue(): Value` includes both. The mode applies to production sources and excludes some declarations, including overrides and primary constructors.

The Gradle DSL provides `explicitApiWarning()` and `explicitApi()`. The command-line equivalents are `-Xexplicit-api=warning` and `-Xexplicit-api=strict`. These modes affect diagnostics. Binary compatibility depends on the signatures exposed to consumers.

When moving to Kotlin Gradle plugin 2.5.0, compare the wrapper and Android plugin separately. Kotlin lists Gradle 8.14–9.8.1 and Android Gradle Plugin 8.8.2–9.4.1 as fully supported ranges. Check the Android plugin’s own Gradle minimum before choosing a pair within those ranges. [JetBrains](https://kotlinlang.org/docs/gradle-configure-project.html)

## Official updates

- 2026-12-02 · [Kotlin 2.5.0](https://kotlinlang.org/docs/releases.html) · Release — Kotlin/Wasm reached stable status.

## Explore this guide

[What changed](make-public-api-explicit-changes.md) · [Official sources](make-public-api-explicit-sources.md) · [Tests and pending checks](make-public-api-explicit-verification.md) · [History](make-public-api-explicit-history.md)

[Browse related tasks in this area](../README.md)
