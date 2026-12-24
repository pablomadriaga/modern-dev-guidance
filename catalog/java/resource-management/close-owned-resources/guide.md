# Java try-with-resources and close exceptions

Java **7** introduced try-with-resources for `AutoCloseable` resources declared in the try header, such as `try (InputStream input = openInput())`. Java **9** added the form `try (input)` for a previously declared final or effectively final variable. These are source-language requirements.

Resources close in the reverse order of acquisition, including when a later acquisition fails. If the body throws and closing also throws, the body exception remains primary and the close failure is available through `getSuppressed()`. A successful body can still be followed by a primary close exception.

## Official updates

- 2026-12-17 · [OpenJDK 28 build 29](https://jdk.java.net/28/) · Early access — General availability is scheduled for 2027-03-09. The feature list includes structured concurrency and an incubating JSON API. [Details](https://openjdk.org/projects/jdk/28/)
- 2026-09-15 · [OpenJDK 27](https://openjdk.org/projects/jdk/) · Release — G1 becomes the default garbage collector in all environments (JEP 523). [Details](https://openjdk.org/projects/jdk/27/)

## Explore this guide

[What changed](close-owned-resources-changes.md) · [Official sources](close-owned-resources-sources.md) · [Tests and pending checks](close-owned-resources-verification.md) · [History](close-owned-resources-history.md)

[Browse related tasks in this area](../README.md)
