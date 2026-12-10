# Java try-with-resources and close exceptions

Java **7** introduced try-with-resources for `AutoCloseable` resources declared in the try header, such as `try (InputStream input = openInput())`. Java **9** added the form `try (input)` for a previously declared final or effectively final variable. These are source-language requirements.

Resources close in the reverse order of acquisition, including when a later acquisition fails. If the body throws and closing also throws, the body exception remains primary and the close failure is available through `getSuppressed()`. A successful body can still be followed by a primary close exception.

## Explore this guide

[What changed](close-owned-resources-changes.md) · [Official sources](close-owned-resources-sources.md) · [Tests and pending checks](close-owned-resources-verification.md) · [History](close-owned-resources-history.md)

[Browse related tasks in this area](../README.md)
