# Documentary evidence · Compose FlexBox checks in the Android lab app

The Windows tests used Foundation Layout 1.13.0, Kotlin 2.2.10, Gradle 9.6.0 and Robolectric 4.18.1. The device API was simulated at 37.

| Scope | What was observed |
| --- | --- |
| Reflow | At 200 dp the cards stacked. At 340 dp they fit on one row. The labels and values stayed visible after resizing. |
| Line cap | At 340 dp both counters fit on one line without a cap. With `maxItemsInEachLine(1)`, the second moved below the first at 340 dp and 200 dp. Removing the call failed the wide-width assertion. |
| Build floor | The build rejected compileSdk 37.0 and named 37.1 as the minimum. The same fixture built and ran the layout tests with 37.1. |
| Device checks pending | Split-screen resizing, large fonts, keyboard focus and TalkBack on devices remain pending. |

Run from the repository root with Gradle, JDK 21 and Android SDK 37.1. The commands run the full fixture, the line-cap test and the build control with SDK 37.0, respectively. The build control is expected to reject that SDK. [Kotlin test fixture](../../../../examples/android/flexbox-layout/src/test/java/dev/moderndev/flexlayout/CounterCardsTest.kt) · [Gradle fixture](../../../../examples/android/flexbox-layout/build.gradle)

```powershell
gradle -p examples/android/flexbox-layout :testDebugUnitTest
gradle -p examples/android/flexbox-layout :testDebugUnitTest --tests '*CounterCardsTest.lineCapWrapsCountersEvenWhenTheyFit'
gradle -p examples/android/flexbox-layout -PsdkMinor=0 :checkDebugAarMetadata
```

The [evidence registry](../../../evidence.json) records the original review and candidate capture under `android.compose-flexbox.line-item-cap`. See the [recorded changes](compose-flexbox-changes.md) and the [guide that uses these results](guide.md).
