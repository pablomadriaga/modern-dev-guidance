# Temporal.PlainDate in Node.js

A `Temporal.PlainDate` represents a calendar date without a time or time zone. For example, `Temporal.PlainDate.from('2026-12-31').add({ days: 1 }).toString()` yields `'2027-01-01'`. Calendar arithmetic can cross leap days and month or year boundaries. A string contract that accepts only four-digit ISO dates has additional input and output constraints. [TC39 PlainDate](https://tc39.es/proposal-temporal/docs/plaindate.html)

Node **26.0.0** enables Temporal by default. In the catalog fixture, Node **24.19.0** and **24.22.3** exercised the UTC-based implementation. The native Node 26 fixture run remains pending. [Node.js 26.0.0 release](https://nodejs.org/en/blog/release/v26.0.0/#temporal-api) · [Upstream implementation](https://github.com/nodejs/node/pull/61806)

## Official updates

- 2026-12-23 · [Node.js 27.0.0-alpha.0.5.0](https://nodejs.org/dist/index.json) · Alpha — Adds UTIME_NOW and UTIME_OMIT constants to the file system module. [Details](https://nodejs.org/en/blog/release/v27.0.0-alpha.0.5.0)
- 2026-12-17 · [Node.js 26.15.1](https://nodejs.org/dist/index.json) · Release — Buffer.indexOf no longer limits byteOffset to a signed 32-bit integer. [Details](https://nodejs.org/en/blog/release/v26.15.1)
- Distribution dated 2026-12-07 · [Node.js 22.24.0](https://nodejs.org/dist/index.json) · Release — Fixes an HTTP/2 issue by keeping the file handle alive until pending reads finish. Release notes dated 2026-12-09. [Details](https://nodejs.org/en/blog/release/v22.24.0)
- Distribution dated 2026-12-07 · [Node.js 24.24.0](https://nodejs.org/dist/index.json) · Release — Fixes an HTTP/2 issue by keeping the file handle alive until pending reads finish. Release notes dated 2026-12-09. [Details](https://nodejs.org/en/blog/release/v24.24.0)

## Explore this guide

[What changed](temporal-calendar-dates-changes.md) · [Official sources](temporal-calendar-dates-sources.md) · [Tests and pending checks](temporal-calendar-dates-verification.md) · [History](temporal-calendar-dates-history.md)

### Related guides

- [ConvertFrom-Json date parsing in PowerShell](../../../powershell/serialization/preserve-json-timestamps/guide.md)

[Browse this area](../README.md)
