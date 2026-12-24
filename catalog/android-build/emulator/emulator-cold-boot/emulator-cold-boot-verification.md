# Documentary evidence · Android Emulator cold boot and snapshot controls

## Observed on 2026-12-01

The test used Windows x64 with WHPX, a fresh disposable AVD per run, two vCPUs, 4 GiB of guest RAM, the same AOSP ATD API 37 x86_64 system image, and the same headless settings. A dedicated ADB server polled `sys.boot_completed`. The clock started immediately before the emulator process launched and stopped at the first reading of `1`. The ABBA run order interleaved the two versions. Every guest reported the same Android build fingerprint.

| Android Emulator | First measured cold boot | Second measured cold boot | Mean |
| --- | ---: | ---: | ---: |
| 36.5.10 | 37.564 s | 35.592 s | 36.578 s |
| 37.3.10 | 30.443 s | 39.170 s | 34.807 s |

The accepted runs used `-no-snapshot -feature -QuickbootFileBacked` and stopped only the disposable emulator processes after collecting the measurements. All four AVDs had zero files under their snapshot directory after shutdown. A preliminary 37.3.10 run with `-no-snapshot` and ADB console shutdown produced a file in the temporary snapshot directory. The preliminary run is excluded. The accepted runs changed both the launch flags and the shutdown method, so the benchmark cannot isolate which change prevented that file.

## Replay and scope

The verifier replays the captured times, guest image identity and snapshot file counts offline. It prints the mean difference and does not launch Android Emulator.

```sh
node examples/android/emulator-cold-boot/verify.mjs
```

To repeat the live measurement, use identical fresh AVDs, the same host acceleration and system image, and a dedicated ADB server. Confirm the binary with `emulator -version`, poll with `adb -s <serial> shell getprop sys.boot_completed`, and inspect the temporary AVD snapshot directory after the emulator exits. The recorded sample does not isolate the reported hybrid Intel bug, measure Quick Boot restore or measure SSD use on other hosts.

[Captured observations](../../../../examples/android/emulator-cold-boot/results.json) · [Guide](guide.md) · [Official sources](emulator-cold-boot-sources.md) · [Evidence registry](../../../evidence.json)
