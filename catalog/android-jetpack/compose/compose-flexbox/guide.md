# Compose FlexBox wrapping and per-line item limits

`FlexBox` wraps small groups of elements according to the available width. `androidx.compose.foundation:foundation-layout` **1.13.0** stabilizes the API. BOM **2026.11.01** resolved that version in the fixture. The release requires **compileSdk 37.1** and **Kotlin 2.2 or later**. [Android FlexBox reference](https://developer.android.com/develop/adaptive-apps/guides/flexbox) · [Compose November release](https://developer.android.com/blog/posts/jetpack-compose-november-2026-release) · [BOM mapping](https://developer.android.com/develop/ui/compose/bom/bom-mapping)

The example uses `wrap(FlexWrap.Wrap)` with `maxItemsInEachLine(1)` to cap a line at one item. The cap is a positive integer. With the cap unset, the available width determines the line break. [FlexBox configuration API](https://developer.android.com/reference/kotlin/androidx/compose/foundation/layout/FlexBoxConfigScope)

With Gradle 9.6.0, JDK 21, SDK 37.1, and Robolectric 4.18.1 simulating API 37, the cards stacked at **200dp** and shared a row at **340dp**, with labels and values visible. The build rejected Foundation Layout 1.13.0 under SDK 37.0. In the cap case both cards stacked at **340dp** and kept their order at **200dp**. The portable test is `CounterCardsTest.lineCapWrapsCountersEvenWhenTheyFit`. Device accessibility and interaction checks remain open.

## Official updates

- 2026-12-02 · [Compose Foundation 1.13.1](https://developer.android.com/jetpack/androidx/versions/stable-channel?hl=en) · Stable — LazyLayoutCacheWindow now recognizes changes to isNonScrollCachingEnabled even when no other setting changes. [Details](https://developer.android.com/jetpack/androidx/releases/compose-foundation?hl=en)

## Explore this guide

[What changed in Foundation Layout 1.13.0](compose-flexbox-changes.md) · [Official sources and what they establish](compose-flexbox-sources.md) · [the Android lab app results and reproduction](compose-flexbox-verification.md) · [Release history](compose-flexbox-history.md)

### Related guides

- [Textarea sizing with CSS field-sizing](../../../web/css/autosize-textarea/guide.md)

[Browse this area](../README.md)
