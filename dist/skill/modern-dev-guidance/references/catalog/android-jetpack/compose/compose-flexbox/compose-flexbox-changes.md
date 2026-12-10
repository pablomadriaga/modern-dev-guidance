# Changes that make Compose FlexBox usable

## Stable wrapping in Foundation Layout 1.13.0

On **2026-11-18**, Compose stabilized FlexBox for groups that need to wrap as available width changes. The November BOM maps to Foundation Layout **1.13.0**. The release requires **compileSdk 37.1** and **Kotlin 2.2 or later**. The [reflow and build checks](compose-flexbox-verification.md) cover the observed width and SDK boundaries. [Compose release announcement](https://developer.android.com/blog/posts/jetpack-compose-november-2026-release#stable-flexbox-and-grid)

## An explicit limit on items per line

The same release provides `maxItemsInEachLine`. With wrapping enabled, it sets a maximum count even when more items would fit. This was captured from the official release on **2026-11-27**, found as a candidate on **2026-11-28**, and recorded in this guide after the [the Android lab app control](compose-flexbox-verification.md). [FlexBox configuration API](https://developer.android.com/reference/kotlin/androidx/compose/foundation/layout/FlexBoxConfigScope)

The [guide](guide.md) uses both changes. See the [source notes](compose-flexbox-sources.md) and [release history](compose-flexbox-history.md). The [change registry](../../../events.json) records them as `android.compose.flexbox-stable` and `android.compose.flexbox-line-item-cap`.
