# Win32 Per-Monitor V2 DPI awareness

Per-Monitor V2 starts in Windows **10 version 1703** (build 15063). The manifest `dpiAwareness` element and `GetDpiForWindow` start in **1607**. `WM_DPICHANGED` is documented from Windows **8.1** for per-monitor scenarios. These are different boundaries from the editions' servicing policy.

An ordered manifest value such as `PerMonitorV2, system` models the modes supported by systems parsing `dpiAwareness`. `WM_DPICHANGED` supplies the new DPI and suggested window rectangle. PMv2 provides scaling for certain system and common-control elements. Application-owned layout and drawing use the window DPI. For example, `MulDiv(basePixels, dpi, 96)` converts a distance defined at 96 DPI.

## Official updates

- 2026-12-08 · [Windows App SDK 2.7.2](https://learn.microsoft.com/windows/apps/windows-app-sdk/downloads) · Stable — Updates the Windows ML dependency to 2.5.103. [Details](https://learn.microsoft.com/en-us/windows/apps/windows-app-sdk/release-notes/windows-app-sdk-2-0?pivots=stable)

## Explore this guide

[What changed](per-monitor-dpi-changes.md) · [Official sources](per-monitor-dpi-sources.md) · [Tests and pending checks](per-monitor-dpi-verification.md) · [History](per-monitor-dpi-history.md)

[Browse related tasks in this area](../README.md)
