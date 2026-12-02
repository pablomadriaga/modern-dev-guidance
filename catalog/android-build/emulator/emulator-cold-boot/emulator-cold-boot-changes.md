# Changes · Android Emulator cold boot and snapshot controls

| Effective date | Release | Change relevant to this guide |
| --- | --- | --- |
| 2026-11-19 | 37.3.10 stable | Fixed headless cold-boot latency on Windows with hybrid Intel CPUs, a crash loading a 37.2 Quick Boot snapshot after upgrading to 37.3, and corrupted textures after loading a snapshot on Windows with API 37.1. |

The release also fixes cases in which using `-snapshot` with a named snapshot saved to `default_boot` on exit. The date refers to the Emulator package. The guest system image has its own API level and version. [Official release notes](https://developer.android.com/studio/releases/emulator#37-3-10)

[Guide](guide.md) · [Official sources](emulator-cold-boot-sources.md) · [Benchmark and pending checks](emulator-cold-boot-verification.md) · [History](emulator-cold-boot-history.md)
