# WorkManager 2.12.0 and Android API 24

WorkManager **2.12.0** raises the library minimum to Android **API 24**. The Android manifest merger enforces the minimum as part of the build. A per-library manifest override changes merger behavior and leaves the device's API surface unchanged. [Release change](workmanager-min-sdk-changes.md#workmanager-2120)

On Windows, the standalone fixture and an existing app copy both accepted **2.11.2 with API 23** and **2.12.0 with API 24**. The merger rejected **2.12.0 with API 23**. The [manifest merger results](workmanager-min-sdk-verification.md) record the observed combinations and the cases still open on a device.

## Official updates

- 2026-09-23 · [WorkManager 2.12.0](https://developer.android.com/jetpack/androidx/versions/stable-channel?hl=en) · Stable — Raises the minimum Android API level from 23 to 24. [Details](https://developer.android.com/jetpack/androidx/releases/work?hl=en)

## Explore this guide

[What changed](workmanager-min-sdk-changes.md) · [Official sources](workmanager-min-sdk-sources.md) · [Tests and pending checks](workmanager-min-sdk-verification.md) · [History](workmanager-min-sdk-history.md)

### Related guides

- [Compose FlexBox wrapping and per-line item limits](../../compose/compose-flexbox/guide.md)
- [Android contact picker sessions](../../../android-platform/device-apis/contacts-picker/guide.md)

[Browse this area](../README.md)
