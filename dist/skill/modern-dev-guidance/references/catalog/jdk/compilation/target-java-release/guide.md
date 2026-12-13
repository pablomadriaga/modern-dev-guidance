# Compile against an earlier Java SE release

JDK 9 introduced `javac --release N`. For a supported target, the compiler applies that release's language rules, class file target and documented platform APIs. The available targets depend on the compiler. `javac --help` lists them. The option cannot be combined with `--source` or `--target`.

A build using JDK 21 can target Java 8. A call to `List.of("one")` then fails at compile time because the targeted platform lacks that method. The same source compiled with `--release 9` in the recorded check. Setting only a class file target leaves the choice of available APIs unresolved.

In Gradle the JVM running the build, the compiler selected by a Java toolchain and the target selected by `options.release` have distinct roles. Dependencies, deployment runtimes and Android SDK APIs have their own requirements.

Check the wrapper before changing `JAVA_HOME`. Gradle 8.4 can select a Java 21 toolchain while the daemon stays on a compatible earlier JVM. Running Gradle itself on Java 21 requires Gradle 8.5 or later. For Java 27, both roles require Gradle 9.8.0 or later. Check the compiler selected for the task separately from the daemon JVM. [Gradle project](https://docs.gradle.org/current/userguide/compatibility.html)

## Explore this guide

[What changed](target-java-release-changes.md) · [Official sources](target-java-release-sources.md) · [Tests and pending checks](target-java-release-verification.md) · [History](target-java-release-history.md)

[Browse related tasks in this area](../README.md)
