# Blob.textStream() and streaming UTF-8 decoding

`blob.textStream()` streams decoded UTF-8 text. It is available from **24.19.0** in Node.js 24 and **26.5.0** in Node.js 26. The form `blob.stream().pipeThrough(new TextDecoderStream())` streams decoding through an explicit decoder on runtimes with that API. The decoder accepts encoding and error options.

The catalog fixture splits a multibyte character across chunks and includes invalid bytes. The decoding paths produce UTF-8 text with replacement characters for invalid sequences in their default modes. Chunk counts are observations specific to the run.

## Official updates

- 2026-12-23 · [Node.js 27.0.0-alpha.0.5.0](https://nodejs.org/dist/index.json) · Alpha — Adds UTIME_NOW and UTIME_OMIT constants to the file system module. [Details](https://nodejs.org/en/blog/release/v27.0.0-alpha.0.5.0)
- 2026-12-17 · [Node.js 26.15.1](https://nodejs.org/dist/index.json) · Release — Buffer.indexOf no longer limits byteOffset to a signed 32-bit integer. [Details](https://nodejs.org/en/blog/release/v26.15.1)
- Distribution dated 2026-12-07 · [Node.js 22.24.0](https://nodejs.org/dist/index.json) · Release — Fixes an HTTP/2 issue by keeping the file handle alive until pending reads finish. Release notes dated 2026-12-09. [Details](https://nodejs.org/en/blog/release/v22.24.0)
- Distribution dated 2026-12-07 · [Node.js 24.24.0](https://nodejs.org/dist/index.json) · Release — Fixes an HTTP/2 issue by keeping the file handle alive until pending reads finish. Release notes dated 2026-12-09. [Details](https://nodejs.org/en/blog/release/v24.24.0)

## Explore this guide

[What changed](blob-stream-as-text-changes.md) · [Official sources](blob-stream-as-text-sources.md) · [Tests and pending checks](blob-stream-as-text-verification.md) · [History](blob-stream-as-text-history.md)

### Related guides

- [Node HTTP request signals and client disconnects](../../http/http-request-cancellation/guide.md)

[Browse this area](../README.md)
