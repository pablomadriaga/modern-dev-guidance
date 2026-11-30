# WorkManager minimum Android API changes

## WorkManager 2.11.0

On October 22, 2025, the stable 2.11.0 release raised `minSdk` from API 21 in the 2.10 line to API 23. This historical change explains the API 23 floor in the [WorkManager guide](guide.md). The [manifest merger tests](workmanager-min-sdk-verification.md) exercised the later patch **2.11.2** at API 23. The release notes document the change in 2.11.0 itself. [Official 2.11.0 release notes](https://developer.android.com/jetpack/androidx/releases/work#2.11.0)

## WorkManager 2.12.0

On September 23, 2026, the stable 2.12.0 release raised `minSdk` from API 23 to 24. The [WorkManager guide](guide.md) documents this boundary and the earlier API 23 floor. The [manifest merger tests](workmanager-min-sdk-verification.md) exercised both sides of the boundary. [Official 2.12.0 release notes](https://developer.android.com/jetpack/androidx/releases/work#2.12.0)

The [change registry](../../../events.json) records `android.workmanager.min-sdk-23` and `android.workmanager.min-sdk-24`. [Official sources](workmanager-min-sdk-sources.md) · [Release history](workmanager-min-sdk-history.md)
