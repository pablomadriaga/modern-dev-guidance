# Temporal.PlainDate in Node.js

A `Temporal.PlainDate` represents a calendar date without a time or time zone. For example, `Temporal.PlainDate.from('2026-12-31').add({ days: 1 }).toString()` yields `'2027-01-01'`. Calendar arithmetic can cross leap days and month or year boundaries. A string contract that accepts only four-digit ISO dates has additional input and output constraints. [TC39 PlainDate](https://tc39.es/proposal-temporal/docs/plaindate.html)

Node **26.0.0** enables Temporal by default. In the catalog fixture, Node **24.19.0** and **24.22.3** exercised the UTC-based implementation. The native Node 26 fixture run remains pending. [Node.js 26.0.0 release](https://nodejs.org/en/blog/release/v26.0.0/#temporal-api) · [Upstream implementation](https://github.com/nodejs/node/pull/61806)

## Explore this guide

[What changed](temporal-calendar-dates-changes.md) · [Official sources](temporal-calendar-dates-sources.md) · [Tests and pending checks](temporal-calendar-dates-verification.md) · [History](temporal-calendar-dates-history.md)

### Related guides

- [ConvertFrom-Json date parsing in PowerShell](../../../powershell/serialization/preserve-json-timestamps/guide.md)

[Browse this area](../README.md)
