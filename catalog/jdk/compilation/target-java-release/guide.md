# Compile against an earlier Java SE release

JDK 9 introduced `javac --release N`. For a supported target, the compiler applies that release's language rules, class file target and documented platform APIs. The available targets depend on the compiler. `javac --help` lists them. The option cannot be combined with `--source` or `--target`.

A build using JDK 21 can target Java 8. A call to `List.of("one")` then fails at compile time because the targeted platform lacks that method. The same source compiled with `--release 9` in the recorded check. Setting only a class file target leaves the choice of available APIs unresolved.

In Gradle the JVM running the build, the compiler selected by a Java toolchain and the target selected by `options.release` have distinct roles. Dependencies, deployment runtimes and Android SDK APIs have their own requirements.

Check the wrapper before changing `JAVA_HOME`. Gradle 8.4 can select a Java 21 toolchain while the daemon stays on a compatible earlier JVM. Running Gradle itself on Java 21 requires Gradle 8.5 or later. For Java 27, both roles require Gradle 9.8.0 or later. Check the compiler selected for the task separately from the daemon JVM. [Gradle project](https://docs.gradle.org/current/userguide/compatibility.html)

## Official updates

- 2026-12-17 · [OpenJDK 28 build 29](https://jdk.java.net/28/) · Early access — General availability is scheduled for 2027-03-09. The feature list includes structured concurrency and an incubating JSON API. [Details](https://openjdk.org/projects/jdk/28/)
- 2026-12-17 · [OpenJDK 29 build 3](https://jdk.java.net/29/) · Early access — Fixes an HttpClient bug that treated an interim response as final after an Expect-Continue request (JDK-8398818). [Details](https://bugs.openjdk.org/issues/?jql=project%20%3D%20JDK%20AND%20fixversion%20%3D%2029%20and%20%22resolved%20in%20build%22%20%3D%20b03%20order%20by%20component%2C%20subcomponent)
- 2026-11-17 · [Oracle JDK 11.0.33.1](https://www.oracle.com/java/technologies/javase/11all-relnotes.html) · Release — Enables cross-realm path checks for Kerberos service tickets that lack the TRANSIT_POLICY_CHECKED flag.
- 2026-11-17 · [Oracle JDK 17.0.21.1](https://www.oracle.com/java/technologies/javase/17all-relnotes.html) · Release — Enables cross-realm path checks for Kerberos service tickets that lack the TRANSIT_POLICY_CHECKED flag.
- 2026-11-17 · [Oracle JDK 21.0.13.1](https://www.oracle.com/java/technologies/javase/21all-relnotes.html) · Release — Enables cross-realm path checks for Kerberos service tickets that lack the TRANSIT_POLICY_CHECKED flag.
- 2026-11-17 · [Oracle JDK 25.0.5.1](https://www.oracle.com/java/technologies/javase/25all-relnotes.html) · Release — Enables cross-realm path checks for Kerberos service tickets that lack the TRANSIT_POLICY_CHECKED flag.
- 2026-11-17 · [Oracle JDK 27.0.1.1](https://www.oracle.com/java/technologies/javase/27all-relnotes.html) · Release — Enables cross-realm path checks for Kerberos service tickets that lack the TRANSIT_POLICY_CHECKED flag.
- 2026-11-17 · [Oracle JDK 8u513](https://www.oracle.com/java/technologies/javase/8all-relnotes.html) · Release — Enables cross-realm path checks for Kerberos service tickets that lack the TRANSIT_POLICY_CHECKED flag.
- 2026-09-15 · [OpenJDK 27](https://openjdk.org/projects/jdk/) · Release — G1 becomes the default garbage collector in all environments (JEP 523). [Details](https://openjdk.org/projects/jdk/27/)
- 2026-08-18 · [Oracle JDK 26.0.2.1](https://www.oracle.com/java/technologies/javase/26all-relnotes.html) · Release — Includes security fixes from the Oracle Critical Patch Update.

## Explore this guide

[What changed](target-java-release-changes.md) · [Official sources](target-java-release-sources.md) · [Tests and pending checks](target-java-release-verification.md) · [History](target-java-release-history.md)

[Browse related tasks in this area](../README.md)
