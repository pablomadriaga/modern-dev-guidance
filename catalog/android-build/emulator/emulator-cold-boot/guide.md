# Android Emulator cold boot and snapshot controls

Quick Boot restores a saved virtual device state. Google recommends it for interactive sessions when restoring that state is useful. Cold boot starts Android again and is appropriate when measuring startup or reproducing a problem from a full boot. Snapshot settings belong to the virtual device (AVD). [Android snapshot documentation](https://developer.android.com/studio/run/emulator-snapshots)

| Task | Documented control | Result |
| --- | --- | --- |
| Measure startup and prevent automatic snapshot regeneration | `emulator -avd <name> -no-snapshot` | Performs a full boot and disables automatic loading and saving for that run. |
| Do one cold boot and keep automatic saving | `-no-snapshot-load` | Ignores the saved startup state and can save the resulting state on exit. |
| Reuse a snapshot without overwriting it | `-no-snapshot-save` | Loads Quick Boot when available and leaves the saved snapshot as it was. |
| Keep a manually opened AVD from saving on exit | **Snapshots → Settings → Auto-save current state to Quickboot → No** | Disables automatic saving for that AVD. **Device Manager → Edit → Show Advanced Settings → Cold boot** selects a full boot for future launches. |

Cold boot uses the AVD's persistent data partition. Starting a benchmark with a disposable AVD also controls the starting disk state. The snapshot deletion control in Android Studio removes saved state from the selected AVD. [Command-line options](https://developer.android.com/studio/run/emulator-commandline#common) · [Snapshots in Android Studio](https://developer.android.com/studio/run/emulator-snapshots)

## What changed in Android Emulator 37.3.10

The stable release fixes a slow headless cold boot on Windows with hybrid Intel CPUs. It also fixes a crash when loading a 37.2 Quick Boot snapshot after upgrading to 37.3 and corrupted launcher or wallpaper textures after snapshot restore on Windows with API 37.1. The cold-boot flags already existed in 36.5.10. [Android Emulator 37.3.10 release notes](https://developer.android.com/studio/releases/emulator#37-3-10)

## Recorded Windows benchmark

Four fresh AOSP ATD API 37 runs with WHPX reached `sys.boot_completed=1`. The mean was **36.6 s** on 36.5.10 and **34.8 s** on 37.3.10. The newer version recorded both the fastest and slowest run. The accepted runs left **zero files under the temporary AVD snapshot directories**. This benchmark covers cold boot on one host. Quick Boot restore and the hybrid Intel regression were outside its scope. [Benchmark setup and results](emulator-cold-boot-verification.md)

## Official updates

- 2026-11-19 · [Android Emulator 37.3.10](https://developer.android.com/studio/releases/emulator?hl=en) · Stable — Enables SD cards on ARM64 virtual devices running in QEMU.

## Explore this guide

[What changed](emulator-cold-boot-changes.md) · [Official sources](emulator-cold-boot-sources.md) · [Benchmark and pending checks](emulator-cold-boot-verification.md) · [History](emulator-cold-boot-history.md)

[Browse related Emulator tasks](../README.md) · [Android 17 orientation test on an AVD](../../../android-platform/adaptive-layouts/adapt-large-screen-orientation/guide.md)
