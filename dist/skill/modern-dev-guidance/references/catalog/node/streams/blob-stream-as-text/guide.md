# Blob.textStream() and streaming UTF-8 decoding

`blob.textStream()` streams decoded UTF-8 text. It is available from **24.19.0** in Node.js 24 and **26.5.0** in Node.js 26. The form `blob.stream().pipeThrough(new TextDecoderStream())` streams decoding through an explicit decoder on runtimes with that API. The decoder accepts encoding and error options.

The catalog fixture splits a multibyte character across chunks and includes invalid bytes. The decoding paths produce UTF-8 text with replacement characters for invalid sequences in their default modes. Chunk counts are observations specific to the run.

## Explore this guide

[What changed](blob-stream-as-text-changes.md) · [Official sources](blob-stream-as-text-sources.md) · [Tests and pending checks](blob-stream-as-text-verification.md) · [History](blob-stream-as-text-history.md)

### Related guides

- [Node HTTP request signals and client disconnects](../../http/http-request-cancellation/guide.md)

[Browse this area](../README.md)
