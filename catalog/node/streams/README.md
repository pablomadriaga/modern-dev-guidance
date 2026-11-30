# Streams and data encoding

## Guides

- [Blob.textStream() and streaming UTF-8 decoding](blob-stream-as-text/guide.md). `Blob.textStream()` emits decoded chunks. `json()` from `node:stream/consumers` instead resolves a complete parsed value after consuming its input stream. Writable stream backpressure is exposed through the return of `write()` and the `drain` event.

[Browse the technology](../README.md)
