# Documentary evidence · WorkManager manifest merger tests

On November 27, 2026, the Windows run used Gradle 9.6.0, Android Gradle Plugin 9.5.3, JDK 21 and Android SDK 37.0. The existing app copy and the standalone fixture produced the same three results.

| `work-runtime` | App `minSdk` | Observed result |
| --- | ---: | --- |
| 2.11.2 | 23 | Accepted. The merged manifest kept API 23 and the WorkManager service. |
| 2.12.0 | 23 | Rejected. The diagnostic identified the artifact and its API 24 minimum. |
| 2.12.0 | 24 | Accepted. The merged manifest kept API 24 and the WorkManager service. |

Run the [standalone fixture](../../../../examples/android/workmanager-min-sdk/verify.ps1) from the repository root with the toolchain above. See the [existing-app validation](../../../../VALIDACION.md#piloto-android-sobre-una-app-existente) for the original pilot.

```powershell
pwsh -NoProfile -File examples/android/workmanager-min-sdk/verify.ps1
```

These results support the [WorkManager API floor documentation](guide.md) and check the [2.12.0 boundary](workmanager-min-sdk-changes.md#workmanager-2120). The device check is pending. It covers existing scheduled work, constraints and retries on supported API levels. The [evidence registry](../../../evidence.json) records `android.workmanager-min-sdk.merge` and `android.workmanager-min-sdk.device` separately.

The build environment also includes the [Gradle toolchain](../../../gradle/README.md) and [JDK](../../../java/README.md).
