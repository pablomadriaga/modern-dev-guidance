# Kotlin explicit API mode

The Kotlin compiler and Kotlin Gradle plugin introduced explicit API mode in **1.4**. It checks eligible public declarations for explicit visibility and types. A declaration such as `public fun readValue(): Value` includes both. The mode applies to production sources and excludes some declarations, including overrides and primary constructors.

The Gradle DSL provides `explicitApiWarning()` and `explicitApi()`. The command-line equivalents are `-Xexplicit-api=warning` and `-Xexplicit-api=strict`. These modes affect diagnostics. Binary compatibility depends on the signatures exposed to consumers.

## Explore this guide

[What changed](make-public-api-explicit-changes.md) · [Official sources](make-public-api-explicit-sources.md) · [Tests and pending checks](make-public-api-explicit-verification.md) · [History](make-public-api-explicit-history.md)

[Browse related tasks in this area](../README.md)
