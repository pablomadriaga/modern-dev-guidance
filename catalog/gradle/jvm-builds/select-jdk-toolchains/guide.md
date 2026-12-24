# Java toolchains in Gradle JVM builds

Gradle **6.7** introduced Java toolchains. A declaration such as `java { toolchain { languageVersion.set(JavaLanguageVersion.of(17)) } }` selects Java 17 for JVM tasks that use the project's toolchain. Task-specific configuration can override it. The wrapper's supported daemon JVM and the compilation and test JVMs are separate. The language version constraint by itself leaves vendor and patch level open.

`options.release` restricts Java language features, available APIs, and bytecode to the specified release when the selected compiler supports it. Offline toolchain selection depends on locally available, discoverable JDKs. `./gradlew --version` shows the Gradle and JVM versions, and `./gradlew -q javaToolchains` lists discovered toolchains.

Check the wrapper before changing `JAVA_HOME`. Gradle 8.4 can select a Java 21 toolchain while the daemon stays on a compatible earlier JVM. Running Gradle itself on Java 21 requires Gradle 8.5 or later. For Java 27, both roles require Gradle 9.8.0 or later. Check the compiler selected for the task separately from the daemon JVM. [Gradle project](https://docs.gradle.org/current/userguide/compatibility.html)

For Android Gradle Plugin 9.2, check three constraints together. The wrapper must use Gradle 9.4.1 or later, the build JVM needs JDK 17 or later, and the maximum supported Android API level is 37.0. If a dependency requires `compileSdk` 37.1, select an AGP line that supports that API level before updating the dependency. [AGP 9.2 release notes](https://developer.android.com/build/releases/agp-9-2-0-release-notes) · [Gradle minimums by plugin version](https://developer.android.com/build/releases/about-agp)

## Official updates

- 2026-12-23 · [Gradle 9.10.0-milestone-3](https://docs.gradle.org/9.10.0-milestone-3/release-notes.html) · Milestone — The Test task can retry failures without a separate retry plugin.
- 2026-12-10 · [Gradle 8.14.9](https://docs.gradle.org/8.14.9/release-notes.html) · Release — This release addresses two security vulnerabilities.
- 2026-12-10 · [Gradle 9.9.4](https://docs.gradle.org/9.9.4/release-notes.html) · Release — This release addresses two security vulnerabilities.

## Explore this guide

[What changed](select-jdk-toolchains-changes.md) · [Official sources](select-jdk-toolchains-sources.md) · [Tests and pending checks](select-jdk-toolchains-verification.md) · [History](select-jdk-toolchains-history.md)

[Browse related tasks in this area](../README.md)
