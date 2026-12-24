# Node HTTP request signals and client disconnects

`IncomingMessage.signal` first shipped in Node **24.16.0** and **26.1.0**. Corrected behavior, where normal request-body completion leaves the signal active, starts at **24.20.0** and **26.7.0** on those branches. A downstream operation such as `fetch` honors a signal through its own API. Synchronous statements, worker processes, and child protocols have independent cancellation contracts. [Node 24 HTTP API](https://nodejs.org/download/release/v24.20.0/docs/api/http.html#messagesignal) · [Node 26 HTTP API](https://nodejs.org/download/release/v26.13.1/docs/api/http.html#messagesignal) · [Upstream fix](https://github.com/nodejs/node/pull/64392)

In the Windows x64 loopback fixture on Node **24.20.0**, ordinary body completion yielded an active signal and HTTP 200. A disconnect after the complete body caused the pending promise to reject with `AbortError`. On **24.19.0**, the raw signal aborted after normal completion. The example's response-close controller passed both cases. The native path also passed on **24.22.3**. Node 22, 24.16.0, and the Node 26 boundaries remain open.

## Official updates

- 2026-12-23 · [Node.js 27.0.0-alpha.0.5.0](https://nodejs.org/dist/index.json) · Alpha — Adds UTIME_NOW and UTIME_OMIT constants to the file system module. [Details](https://nodejs.org/en/blog/release/v27.0.0-alpha.0.5.0)
- 2026-12-17 · [Node.js 26.15.1](https://nodejs.org/dist/index.json) · Release — Buffer.indexOf no longer limits byteOffset to a signed 32-bit integer. [Details](https://nodejs.org/en/blog/release/v26.15.1)
- Distribution dated 2026-12-07 · [Node.js 22.24.0](https://nodejs.org/dist/index.json) · Release — Fixes an HTTP/2 issue by keeping the file handle alive until pending reads finish. Release notes dated 2026-12-09. [Details](https://nodejs.org/en/blog/release/v22.24.0)
- Distribution dated 2026-12-07 · [Node.js 24.24.0](https://nodejs.org/dist/index.json) · Release — Fixes an HTTP/2 issue by keeping the file handle alive until pending reads finish. Release notes dated 2026-12-09. [Details](https://nodejs.org/en/blog/release/v24.24.0)

## Explore this guide

[What changed](http-request-cancellation-changes.md) · [Official sources](http-request-cancellation-sources.md) · [Tests and pending checks](http-request-cancellation-verification.md) · [History](http-request-cancellation-history.md)

### Related guides

- [Blob.textStream() and streaming UTF-8 decoding](../../streams/blob-stream-as-text/guide.md)
- [asyncio.timeout() and deadlines across multiple awaits](../../../python/concurrency/asyncio-timeout-scope/guide.md)

[Browse this area](../README.md)
