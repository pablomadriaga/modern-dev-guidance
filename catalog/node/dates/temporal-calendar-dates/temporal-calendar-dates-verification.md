# Documentary evidence · Temporal.PlainDate in Node.js

These records support the [guide](guide.md) and its [recorded changes](temporal-calendar-dates-changes.md).

## Observed on 2026-11-27 · Behavior · fallback

The UTC fallback produced the expected leap, month, year and DST-transition dates and rejected invalid and out-of-contract inputs. The native path was skipped on these Node 24 runtimes.

Environment — os Windows · arch x64 · node 24.19.0, 24.22.3.

```text
node --test examples/node/temporal-calendar-dates/verify.mjs
```

[Open the fixture](../../../../examples/node/temporal-calendar-dates/verify.mjs) · [node.temporal-calendar-dates.fallback in the evidence registry](../../../evidence.json)

## Pending · Behavior · native

Run the native and fallback paths under Node 26 without startup flags and compare date results in more than one time zone.

Environment — node 26.0.0, 26.x LTS · flags default.

[Open the fixture](../../../../examples/node/temporal-calendar-dates/verify.mjs) · [node.temporal-calendar-dates.native in the evidence registry](../../../evidence.json)

[Back to the guide](guide.md) · [Official sources](temporal-calendar-dates-sources.md)
