# Android contact picker sessions

The Android contact picker introduced at **API 37** uses `ContactsPickerSessionContract.ACTION_PICK_CONTACTS`. The intent can specify the requested data MIME types. The returned session URI grants temporary access to the data the user selected. Compiling the API requires SDK 37, and executing it requires a device that exposes API 37. A field-specific `ACTION_PICK` is available through the earlier picker contract.

The catalog fixture compiled the guarded session picker with SDK 37.0 and the field-specific picker with SDK 36.1. The session class was unavailable under SDK 36.1. Device selection and cancellation observations remain open.

## Explore this guide

[What changed](contacts-picker-changes.md) · [Official sources](contacts-picker-sources.md) · [Tests and pending checks](contacts-picker-verification.md) · [History](contacts-picker-history.md)

### Related guides

- [WorkManager 2.12.0 and Android API 24](../../../android-jetpack/background-work/workmanager-min-sdk/guide.md)

[Browse this area](../README.md)
