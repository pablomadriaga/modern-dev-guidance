# Android contact picker sessions

The Android contact picker introduced at **API 37** uses `ContactsPickerSessionContract.ACTION_PICK_CONTACTS`. The intent can specify the requested data MIME types. The returned session URI grants temporary access to the data the user selected. Compiling the API requires SDK 37, and executing it requires a device that exposes API 37. A field-specific `ACTION_PICK` is available through the earlier picker contract.

The catalog fixture compiled the guarded session picker with SDK 37.0 and the field-specific picker with SDK 36.1. The session class was unavailable under SDK 36.1. Device selection and cancellation observations remain open.

## Official updates

- Documentation updated 2026-12-22 · [Android 17 QPR2 API 37.2](https://developer.android.com/about/versions/17/qpr2/release-notes?hl=en) · Documentation — Apps can no longer keep their processes alive by repeatedly broadcasting to themselves.
- 2026-12-16 · [Android 17 QPR3 Beta 6](https://developer.android.com/about/versions/17/qpr3/release-notes?hl=en) · Preview — Fixes microphone dropouts on VoIP calls with Bluetooth LE Audio headsets.

## Explore this guide

[What changed](contacts-picker-changes.md) · [Official sources](contacts-picker-sources.md) · [Tests and pending checks](contacts-picker-verification.md) · [History](contacts-picker-history.md)

### Related guides

- [WorkManager 2.12.0 and Android API 24](../../../android-jetpack/background-work/workmanager-min-sdk/guide.md)

[Browse this area](../README.md)
