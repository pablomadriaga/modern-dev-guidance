# HTTP servers and clients

## Guides

- [CrossOriginProtection in Go HTTP servers](http-origin-protection/guide.md). Go 1.25 added the standard browser-origin middleware. The linked fixture records the default policy for safe requests, same-origin POSTs, and rejected cross-origin POSTs.
- [Partial reads and Go HTTP/1 connection reuse](http1-short-response-reuse/guide.md). Go 1.27 added a bounded drain on body closure in the standard transport. The fixture compares connection identity across toolchain versions.

[Browse the technology](../README.md)
